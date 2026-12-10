import type { FieldDef, LayerDef, LayerInstance, Source } from '../schema';
import { buildStruct } from '../lib/build';
import { hex } from '../lib/encode';

// WireGuard has no RFC. Its specification is the whitepaper (Donenfeld, NDSS 2017; revision of
// 2020-06-01) together with the protocol page on wireguard.com. Multi-octet integers are little-endian.

export const WG_PAPER = 'WireGuard: Next Generation Kernel Network Tunnel (Donenfeld), revision 2020-06-01';
export const WG_PAPER_URL = 'https://www.wireguard.com/papers/wireguard.pdf';
export const WG_PROTOCOL_URL = 'https://www.wireguard.com/protocol/';

const P = (section: string): Source => ({ spec: WG_PAPER, section, url: WG_PAPER_URL });

const WG_OSI_NOTE =
  'WireGuard carries IP packets between networks, so its job is that of a network layer tunnel. On the wire it is the payload of UDP, which places it above the transport layer. The OSI model has no place for a layer 3 tunnel inside layer 4.';

const SOURCES: Source[] = [P('5.4'), { spec: 'WireGuard protocol and cryptography', url: WG_PROTOCOL_URL }];

const typeField = (n: number, name: string): FieldDef => ({ id: 'type', name: 'message_type', bits: 8, about: `${n} = ${name}.`, source: P('5.4') });
const reserved: FieldDef = { id: 'reserved', name: 'reserved_zero', bits: 24, about: 'Three zero octets, so that the fields after them start at a multiple of 4.', source: P('5.4') };
const sender: FieldDef = {
  id: 'sender',
  name: 'sender_index',
  bits: 32,
  about: 'A random number the sender picks to name this session. The peer puts it into the receiver_index of every message it sends back, so the sender finds the session without looking at addresses. Little-endian.',
  source: P('5.4.2'),
};
const receiver: FieldDef = {
  id: 'receiver',
  name: 'receiver_index',
  bits: 32,
  about: 'The sender_index the peer chose for this session, echoed back. Little-endian.',
  source: P('5.4.3'),
};
const ephemeral = (section: string): FieldDef => ({
  id: 'ephemeral',
  name: 'unencrypted_ephemeral',
  bits: 256,
  compact: true,
  about: 'A Curve25519 public key made for this handshake only. Combined with the static keys of both peers it yields the session keys, and because it is thrown away afterwards, recorded traffic stays safe even if a static key leaks later (forward secrecy).',
  source: P(section),
});
const macs: FieldDef[] = [
  {
    id: 'mac1',
    name: 'mac1',
    bits: 128,
    compact: true,
    about: 'Keyed BLAKE2s over the message so far, keyed with a hash of the receiver static public key. A peer that does not know the public key cannot produce it, so the receiver can drop junk before doing any expensive Curve25519 work.',
    source: P('5.4.4'),
  },
  {
    id: 'mac2',
    name: 'mac2',
    bits: 128,
    compact: true,
    about: 'Zero unless the sender holds a cookie from a cookie reply that is less than 120 seconds old. Then it is a MAC keyed with that cookie, which proves to a responder under load that the sender owns its source address.',
    source: P('5.4.4'),
  },
];

const layer = (id: string, name: string, short: string, about: string, fields: FieldDef[]): LayerDef => ({
  id,
  name,
  short,
  osi: [3],
  osiNote: WG_OSI_NOTE,
  tcpip: 'application',
  about,
  fields,
  sources: SOURCES,
});

export const wgInitiationDef = layer(
  'wg-initiation',
  'WireGuard handshake initiation',
  'WireGuard',
  'The first message of the handshake, 148 octets. It carries the ephemeral public key of the initiator in clear, and its static public key and a timestamp encrypted. It follows the IK pattern of the Noise framework (Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s): the initiator already knows the static public key of the responder.',
  [
    typeField(1, 'handshake initiation'),
    reserved,
    sender,
    ephemeral('5.4.2'),
    {
      id: 'static',
      name: 'encrypted_static',
      bits: 384,
      compact: true,
      about: 'The static public key of the initiator (32 octets), encrypted with ChaCha20-Poly1305 plus a 16-octet tag. The responder learns from it who is calling, and only peers whose public key it has configured are accepted.',
      source: P('5.4.2'),
    },
    {
      id: 'timestamp',
      name: 'encrypted_timestamp',
      bits: 224,
      compact: true,
      about: 'A 12-octet TAI64N timestamp, encrypted, plus a 16-octet tag. The responder keeps the latest timestamp of each peer and rejects any initiation that is not newer, so a recorded initiation cannot be replayed.',
      source: P('5.1'),
    },
    ...macs,
  ],
);

export const wgResponseDef = layer(
  'wg-response',
  'WireGuard handshake response',
  'WireGuard',
  'The second and last message of the handshake, 92 octets. After it both peers can derive the two session keys, one for each direction.',
  [
    typeField(2, 'handshake response'),
    reserved,
    sender,
    receiver,
    ephemeral('5.4.3'),
    {
      id: 'empty',
      name: 'encrypted_nothing',
      bits: 128,
      compact: true,
      about: 'An empty plaintext, encrypted: only the 16-octet Poly1305 tag. It proves that the responder computed the same handshake state as the initiator.',
      source: P('5.4.3'),
    },
    ...macs,
  ],
);

export const wgTransportDef = layer(
  'wg-transport',
  'WireGuard transport data',
  'WireGuard',
  'Every IP packet through the tunnel travels in a transport data message: 16 octets of header followed by the encrypted packet. Its size is 32 octets plus the inner packet padded to a multiple of 16.',
  [
    typeField(4, 'transport data'),
    reserved,
    receiver,
    {
      id: 'counter',
      name: 'counter',
      bits: 64,
      about: 'A 64-bit counter, starting at 0 for each session key and increasing by one per message. It is the nonce for ChaCha20-Poly1305, and the receiver uses a sliding window to reject replayed counters. Little-endian.',
      source: P('5.4.6'),
    },
    {
      id: 'packet',
      name: 'encrypted_encapsulated_packet',
      bits: 'variable',
      compact: true,
      about: 'The inner IP packet, zero-padded to a multiple of 16 octets and encrypted with ChaCha20-Poly1305, followed by the 16-octet tag. The padding hides the exact length; the receiver finds the real end from the length field of the inner IP header.',
      source: P('5.4.6'),
    },
  ],
);

// ---- builders

/** A 32-bit or 64-bit unsigned integer in little-endian order. */
export function le(n: number | bigint, octets: 4 | 8): Uint8Array {
  const out = new Uint8Array(octets);
  let x = BigInt(n);
  for (let i = 0; i < octets; i++, x >>= 8n) out[i] = Number(x & 0xffn);
  return out;
}

const STAND_IN = 'Stand-in octets of the right size, not real cryptographic output.';
const indexValue = (n: number) => ({ raw: le(n, 4), display: `${hex(n, 8)} (${n})` });
const opaque = (b: Uint8Array, what: string) => ({ raw: b, display: `${b.length} octets: ${what}`, note: STAND_IN });
const head = (type: number, name: string) => ({ type: { raw: type, display: `${type} (${name})` }, reserved: { raw: 0, display: '0' } });

export function wgInitiation(p: { sender: number; ephemeral: Uint8Array; static: Uint8Array; timestamp: Uint8Array; mac1: Uint8Array }): LayerInstance {
  return buildStruct(
    wgInitiationDef,
    {
      ...head(1, 'handshake initiation'),
      sender: indexValue(p.sender),
      ephemeral: opaque(p.ephemeral, 'ephemeral public key'),
      static: opaque(p.static, 'static public key, encrypted, and tag'),
      timestamp: opaque(p.timestamp, 'TAI64N timestamp, encrypted, and tag'),
      mac1: opaque(p.mac1, 'mac1'),
      mac2: { raw: new Uint8Array(16), display: '16 zero octets (no cookie)' },
    },
    {},
    `Initiation, sender ${hex(p.sender, 8)}`,
  );
}

export function wgResponse(p: { sender: number; receiver: number; ephemeral: Uint8Array; empty: Uint8Array; mac1: Uint8Array }): LayerInstance {
  return buildStruct(
    wgResponseDef,
    {
      ...head(2, 'handshake response'),
      sender: indexValue(p.sender),
      receiver: indexValue(p.receiver),
      ephemeral: opaque(p.ephemeral, 'ephemeral public key'),
      empty: opaque(p.empty, 'tag over an empty plaintext'),
      mac1: opaque(p.mac1, 'mac1'),
      mac2: { raw: new Uint8Array(16), display: '16 zero octets (no cookie)' },
    },
    {},
    `Response, sender ${hex(p.sender, 8)}, receiver ${hex(p.receiver, 8)}`,
  );
}

/** Size of the encrypted field for an inner packet: padded to a multiple of 16, plus the tag. */
export const wgEncryptedLength = (inner: number) => Math.ceil(inner / 16) * 16 + 16;

export function wgTransport(p: { receiver: number; counter: number; inner: number; ciphertext: Uint8Array }): LayerInstance {
  const padded = Math.ceil(p.inner / 16) * 16;
  if (p.ciphertext.length !== wgEncryptedLength(p.inner)) throw new Error('wgTransport: ciphertext length does not match the inner packet');
  return buildStruct(
    wgTransportDef,
    {
      ...head(4, 'transport data'),
      receiver: indexValue(p.receiver),
      counter: { raw: le(p.counter, 8), display: String(p.counter) },
      packet: {
        raw: p.ciphertext,
        display: `${p.ciphertext.length} octets: ${p.inner}-octet inner packet, ${padded - p.inner} octets of padding, 16-octet tag`,
        note: STAND_IN,
      },
    },
    {},
    `Transport data, receiver ${hex(p.receiver, 8)}, counter ${p.counter}`,
  );
}
