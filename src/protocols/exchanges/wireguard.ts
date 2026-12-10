import type { Capture, Exchange, LayerInstance } from '../../shared/schema';
import { ethIpv4, ethIpv4Udp, nestedBytes } from '../../shared/headers/stacks';
import { ipv4 } from '../../shared/headers/ipv4';
import { icmpEcho } from '../../shared/headers/icmp';
import { WG_PAPER, WG_PAPER_URL, WG_PROTOCOL_URL, wgEncryptedLength, wgInitiation, wgResponse, wgTransport } from '../../shared/headers/wireguard';
import { hex } from '../../shared/lib/encode';
import { linuxPingData, LINUX_PING_DISPLAY, randomBytes } from './common';

// Addresses: IPv4 RFC 5737, MAC RFC 9542. Outer addresses are on the Internet; the tunnel
// address of the laptop and the office network share 192.0.2.0/24, split in two halves.
const LAPTOP = { mac: '00:00:5e:00:53:0a', ip: '198.51.100.10', port: 41414, tunnel: '192.0.2.2' };
const ROUTER = { mac: '00:00:5e:00:53:01' };
const GW = { wanMac: '00:00:5e:00:53:21', wanIp: '203.0.113.20', port: 51820, lanMac: '00:00:5e:00:53:81', lanIp: '192.0.2.129' };
const UPLINK_MAC = '00:00:5e:00:53:20';
const SERVER = { mac: '00:00:5e:00:53:82', ip: '192.0.2.130' };

const HOPS = 6;
const LAPTOP_INDEX = 0x5a3c91e2;
const GW_INDEX = 0x0e7d44b9;

const PAPER = (section: string) => ({ spec: WG_PAPER, section, url: WG_PAPER_URL });

const PATH_OUT = ['laptop', 'router', 'internet', 'gateway'];
const PATH_BACK = [...PATH_OUT].reverse();

/** A WireGuard message in a UDP datagram between the outer addresses, as seen on the given link. */
function outer(dir: 'out' | 'back', link: 'lan-a' | 'wan-b', ipId: number, app: LayerInstance): Capture {
  const out = dir === 'out';
  const atLaptop = link === 'lan-a';
  const sentHere = out === atLaptop;
  return ethIpv4Udp({
    link,
    note: sentHere ? `As sent by the ${out ? 'laptop' : 'gateway'}.` : `As delivered to the ${out ? 'gateway' : 'laptop'}, after ${HOPS} routers.`,
    eth: atLaptop
      ? out
        ? { src: LAPTOP.mac, dst: ROUTER.mac }
        : { src: ROUTER.mac, dst: LAPTOP.mac }
      : out
        ? { src: UPLINK_MAC, dst: GW.wanMac }
        : { src: GW.wanMac, dst: UPLINK_MAC },
    ip: {
      src: out ? LAPTOP.ip : GW.wanIp,
      dst: out ? GW.wanIp : LAPTOP.ip,
      id: ipId,
      ttl: sentHere ? 64 : 64 - HOPS,
      notes: sentHere ? {} : { ttl: `64 minus ${HOPS} routers. The hop count is illustrative.` },
    },
    udp: out ? { srcPort: LAPTOP.port, dstPort: GW.port } : { srcPort: GW.port, dstPort: LAPTOP.port },
    app,
  });
}

// ---- the inner packets: one ping from the laptop to the office server, and its reply

const PING = { identifier: 0x2b17, sequence: 1, data: linuxPingData(1_780_000_000, 271_828), dataDisplay: LINUX_PING_DISPLAY };
const request = icmpEcho({ kind: 'request', ...PING });
const reply = icmpEcho({ kind: 'reply', ...PING });

/** The inner IPv4 packet and the ICMP message in it. */
function innerPacket(src: string, dst: string, ttl: number, id: number, icmp: LayerInstance): LayerInstance[] {
  return [ipv4({ src, dst, ttl, id, protocol: 1 }, icmp.bytes), icmp];
}

const requestInner = innerPacket(LAPTOP.tunnel, SERVER.ip, 64, 0x4d02, request);
const replyInner = innerPacket(SERVER.ip, LAPTOP.tunnel, 64, 0x91c4, reply);
const INNER_LEN = nestedBytes(requestInner).length;

// ---- WireGuard messages. Keys, MACs and ciphertext are stand-ins of the right size.

const initiation = wgInitiation({
  sender: LAPTOP_INDEX,
  ephemeral: randomBytes(32, 701),
  static: randomBytes(48, 702),
  timestamp: randomBytes(28, 703),
  mac1: randomBytes(16, 704),
});
const response = wgResponse({ sender: GW_INDEX, receiver: LAPTOP_INDEX, ephemeral: randomBytes(32, 711), empty: randomBytes(16, 712), mac1: randomBytes(16, 713) });
const dataOut = wgTransport({ receiver: GW_INDEX, counter: 0, inner: INNER_LEN, ciphertext: randomBytes(wgEncryptedLength(INNER_LEN), 721) });
const dataBack = wgTransport({ receiver: LAPTOP_INDEX, counter: 0, inner: INNER_LEN, ciphertext: randomBytes(wgEncryptedLength(INNER_LEN), 731) });

const office = (note: string, eth: { src: string; dst: string }, inner: LayerInstance[]): Capture => {
  const [ip, icmp] = inner;
  return ethIpv4({ link: 'office', note, eth, ip: ipParams(ip), inner: [icmp] });
};

/** Rebuilds the parameters of an inner IPv4 header, with TTL decremented when the gateway forwards it. */
function ipParams(ip: LayerInstance) {
  const v = (id: string) => ip.values[id].display;
  const forwarded = v('src') === LAPTOP.tunnel;
  return {
    src: v('src'),
    dst: v('dst'),
    id: Number(v('id').split(' ')[0]),
    protocol: 1,
    ttl: forwarded ? 63 : 64,
    ...(forwarded ? { notes: { ttl: 'The gateway is a router for the inner packet and decrements TTL.' } } : {}),
  };
}

export const wireguardExchange: Exchange = {
  id: 'wireguard',
  title: 'WireGuard',
  summary: 'A laptop sets up a tunnel to an office gateway in one round trip and sends the first ping through it.',
  group: 'Security',
  scenario: `A laptop on the Internet has a WireGuard tunnel configured to the gateway of an office network. Its tunnel address is ${LAPTOP.tunnel}, and the office network is 192.0.2.128/25. No session exists yet when the laptop pings the office server ${SERVER.ip}.`,
  intro:
    'WireGuard connects two peers with a tunnel that carries IP packets, encrypted, inside UDP. Each peer is identified by a static Curve25519 public key, configured on the other side together with the inner addresses the peer may use (cryptokey routing). There is no negotiation: the algorithms are fixed, and the handshake is one round trip of two messages, after which both peers derive a key for each direction. A peer that receives a message without a valid MAC from a known key stays silent, so a scanner cannot even tell that WireGuard is listening. WireGuard has no RFC; its specification is the whitepaper by Jason Donenfeld and the protocol page on wireguard.com. Keys, MACs and ciphertext here are stand-ins with the correct sizes, not real cryptographic output. Times are illustrative, with a one-way delay of 15 ms.',
  sources: [
    { spec: WG_PAPER, url: WG_PAPER_URL, note: 'the specification; first published at NDSS 2017' },
    { spec: 'WireGuard protocol and cryptography', url: WG_PROTOCOL_URL, note: 'message layouts and the construction string' },
    { spec: 'The Noise Protocol Framework, revision 34', url: 'https://noiseprotocol.org/noise.html', note: 'the IK handshake pattern' },
    { rfc: 7539, note: 'ChaCha20 and Poly1305' },
    { rfc: 7693, note: 'BLAKE2' },
    { rfc: 7748, note: 'Curve25519 (X25519)' },
    { rfc: 5869, note: 'HKDF' },
    { rfc: 768, note: 'UDP' },
    { rfc: 792, note: 'ICMP echo inside the tunnel' },
    { rfc: 5737, note: 'Documentation IPv4 addresses used here' },
    { rfc: 9542, section: '2.1.4', note: 'Documentation MAC addresses used here' },
  ],
  participants: [
    { id: 'laptop', label: 'Laptop', kind: 'host', addr: { mac: LAPTOP.mac, ipv4: LAPTOP.ip }, pos: { x: 0, y: 0 }, lifeline: true, note: `Peer A, tunnel address ${LAPTOP.tunnel}` },
    { id: 'router', label: 'Router', kind: 'router', addr: { mac: ROUTER.mac }, pos: { x: 2, y: 0 }, lifeline: false },
    { id: 'internet', label: 'Internet', kind: 'internet', pos: { x: 4, y: 0 }, lifeline: false },
    { id: 'gateway', label: 'Gateway', kind: 'router', addr: { mac: GW.wanMac, ipv4: GW.wanIp }, pos: { x: 6, y: 0 }, lifeline: true, note: `Peer B, UDP port ${GW.port}, office side ${GW.lanIp}` },
    { id: 'server', label: 'Office server', kind: 'server', addr: { mac: SERVER.mac, ipv4: SERVER.ip }, pos: { x: 8, y: 0 }, lifeline: true },
  ],
  links: [
    { id: 'lan-a', a: 'laptop', b: 'router', label: 'Laptop LAN' },
    { id: 'up', a: 'router', b: 'internet', label: 'Uplink' },
    { id: 'wan-b', a: 'internet', b: 'gateway', label: 'Gateway uplink' },
    { id: 'office', a: 'gateway', b: 'server', label: 'Office LAN' },
  ],
  categories: [
    { id: 'handshake', label: 'Handshake', color: 'green' },
    { id: 'tunnel', label: 'Through the tunnel', color: 'yellow' },
    { id: 'plain', label: 'Unencrypted in the office', color: 'gray' },
  ],
  steps: [
    // ---------------------------------------------------------------- 1 initiation
    {
      id: 'initiation',
      from: 'laptop',
      to: 'gateway',
      path: PATH_OUT,
      label: 'Handshake initiation',
      time: 0,
      category: 'handshake',
      protocol: 'WireGuard',
      info: `Handshake Initiation, sender=${hex(LAPTOP_INDEX, 8)}`,
      details: {
        what: `The ping to ${SERVER.ip} goes to the tunnel interface. Its cryptokey routing table says that 192.0.2.128/25 belongs to the peer with the public key of the gateway, so this is the peer to encrypt for. There is no session yet, so the laptop holds the packet and starts a handshake: it makes an ephemeral key pair and sends its ephemeral public key in clear, its static public key encrypted, and an encrypted timestamp.`,
        why: 'The laptop already knows the static public key of the gateway from its configuration. That lets it encrypt its own identity in the very first message and authenticate itself right away, so the handshake needs only one round trip.',
        keyFields: [
          { layer: 'wg-initiation', field: 'type' },
          { layer: 'wg-initiation', field: 'sender' },
          { layer: 'wg-initiation', field: 'ephemeral' },
          { layer: 'wg-initiation', field: 'static' },
          { layer: 'wg-initiation', field: 'timestamp' },
          { layer: 'wg-initiation', field: 'mac1' },
        ],
        typical: `148 octets of WireGuard in a 176-octet IP packet. The gateway listens on the UDP port set in its configuration, here ${GW.port}; the laptop sends from a port it chose, here ${LAPTOP.port}. mac2 is zero because the laptop holds no cookie.`,
        wrong:
          'If no response arrives, the laptop sends a new initiation after 5 seconds (Rekey-Timeout), with a new ephemeral key, and gives up after 90 seconds. If the gateway does not know the static key, or mac1 is wrong, it drops the message without any answer. A gateway under load may answer with a cookie reply instead of a response; the laptop then repeats the initiation with mac2 set, which proves that it really owns its source address.',
        insight:
          'The timestamp makes a recorded initiation useless: the gateway remembers the newest timestamp of each peer and ignores any initiation that is not newer. Without it, an attacker could replay the message and make the gateway throw away its current session.',
      },
      captures: [outer('out', 'lan-a', 0x7c10, initiation), outer('out', 'wan-b', 0x7c10, initiation)],
      sources: [PAPER('2'), PAPER('5.4.2'), PAPER('5.1'), PAPER('5.4.4'), PAPER('6.4')],
    },
    // ---------------------------------------------------------------- 2 response
    {
      id: 'response',
      from: 'gateway',
      to: 'laptop',
      path: PATH_BACK,
      label: 'Handshake response',
      time: 15.2,
      category: 'handshake',
      protocol: 'WireGuard',
      info: `Handshake Response, sender=${hex(GW_INDEX, 8)}, receiver=${hex(LAPTOP_INDEX, 8)}`,
      details: {
        what: 'The gateway checks mac1, decrypts the static key of the laptop, finds it among its configured peers and checks that the timestamp is newer than the last one. It makes its own ephemeral key pair and answers with its ephemeral public key and an empty encrypted payload. From the four Diffie-Hellman results of static and ephemeral keys, both sides now derive two session keys, one for each direction.',
        why: 'Both ephemeral keys go into the session keys, so the keys are new for every handshake and recorded traffic cannot be decrypted later, even with the static private keys (forward secrecy). The empty encrypted payload proves that the gateway derived the same state.',
        keyFields: [
          { layer: 'wg-response', field: 'type' },
          { layer: 'wg-response', field: 'sender' },
          { layer: 'wg-response', field: 'receiver' },
          { layer: 'wg-response', field: 'ephemeral' },
          { layer: 'wg-response', field: 'empty' },
        ],
        typical: '92 octets of WireGuard. receiver_index echoes the sender_index of the initiation, so the laptop can match the answer to its handshake.',
        wrong: 'If the response is lost, the laptop retries the initiation after 5 seconds. The gateway keeps the new session but may not use it for sending yet, see the next step.',
        insight: 'Two messages are enough because the initiator knows the static key of the responder in advance. TLS needs certificates to learn that key during the handshake; WireGuard moves this to the configuration.',
      },
      captures: [outer('back', 'wan-b', 0x2e55, response), outer('back', 'lan-a', 0x2e55, response)],
      sources: [PAPER('5.4.3'), PAPER('5.4.5')],
    },
    // ---------------------------------------------------------------- 3 first data
    {
      id: 'data-out',
      from: 'laptop',
      to: 'gateway',
      path: PATH_OUT,
      label: 'Ping, encrypted',
      time: 30.3,
      category: 'tunnel',
      protocol: 'WireGuard',
      info: `Transport Data, receiver=${hex(GW_INDEX, 8)}, counter=0, datalen=${wgEncryptedLength(INNER_LEN)}`,
      details: {
        what: `The laptop encrypts the waiting ping, a ${INNER_LEN}-octet IP packet from ${LAPTOP.tunnel} to ${SERVER.ip}, with its sending key and counter 0. The packet is padded to a multiple of 16 and gets a 16-octet tag. Outside, only the outer addresses, receiver_index and the counter are visible.`,
        why: 'This first transport message is also the key confirmation. Until it arrives, the gateway has no proof that the laptop really completed the handshake, so it must not send data on the new session yet.',
        keyFields: [
          { layer: 'wg-transport', field: 'receiver' },
          { layer: 'wg-transport', field: 'counter' },
          { layer: 'wg-transport', field: 'packet' },
        ],
        typical: `${INNER_LEN} octets of inner packet become ${wgEncryptedLength(INNER_LEN)} octets of ciphertext and tag, 128 octets of WireGuard, and an outer IP packet of 156 octets: 72 octets more than the ping alone.`,
        wrong: 'A message whose tag does not verify, or whose counter was already seen, is dropped silently. If the laptop has nothing to send, it sends an empty transport message (a keepalive) so that the gateway still gets its confirmation.',
        insight: 'The counter is the nonce of the cipher, so it must never repeat under one key. That is why a session key is used for at most 2^64 minus 2^13 minus 1 messages, and why a peer starts a new handshake when it sends on a session that is 2 minutes old.',
      },
      captures: [outer('out', 'lan-a', 0x7c11, dataOut), outer('out', 'wan-b', 0x7c11, dataOut)],
      sources: [PAPER('5.4.6'), PAPER('6.2'), PAPER('6.3'), PAPER('6.1')],
    },
    // ---------------------------------------------------------------- 4 forward
    {
      id: 'forward',
      from: 'gateway',
      to: 'server',
      path: ['gateway', 'server'],
      label: 'Ping, decrypted',
      time: 45.4,
      category: 'plain',
      protocol: 'ICMP',
      info: `Echo (ping) request id=0x${PING.identifier.toString(16)}, seq=1, ttl=63`,
      details: {
        what: `The gateway decrypts the message and finds the inner packet. Before it forwards it, it checks the inner source address ${LAPTOP.tunnel} against the allowed IPs of the peer whose key decrypted it. It matches, so the gateway routes the ping onto the office LAN like any other packet.`,
        why: 'The check binds addresses to keys: a packet with source 192.0.2.2 is accepted only if it was encrypted by the one peer allowed to use that address. Firewall rules on the gateway can therefore trust the inner source address.',
        keyFields: [
          { layer: 'ipv4', field: 'src' },
          { layer: 'ipv4', field: 'dst' },
          { layer: 'ipv4', field: 'ttl' },
        ],
        typical: 'The office server sees an ordinary ping from 192.0.2.2. It does not know that a tunnel was involved; its route back to 192.0.2.2 points to the gateway.',
        wrong: 'If the inner source address is not among the allowed IPs of that peer, the gateway drops the packet. A common mistake is missing allowed IPs on one side, which looks like a tunnel that works in one direction only.',
        insight: 'This is also why the gateway updates the endpoint of the laptop to the outer source address of any authenticated message: the laptop can change networks, and the tunnel follows it (roaming).',
      },
      captures: [office('As forwarded by the gateway onto the office LAN.', { src: GW.lanMac, dst: SERVER.mac }, requestInner)],
      sources: [PAPER('2'), PAPER('2.1'), PAPER('3'), { rfc: 792 }],
    },
    // ---------------------------------------------------------------- 5 reply
    {
      id: 'reply',
      from: 'server',
      to: 'laptop',
      path: ['server', 'gateway', 'internet', 'router', 'laptop'],
      label: 'Reply, through the tunnel',
      time: 45.5,
      category: 'tunnel',
      protocol: 'WireGuard',
      info: `Transport Data, receiver=${hex(LAPTOP_INDEX, 8)}, counter=0, datalen=${wgEncryptedLength(INNER_LEN)}`,
      details: {
        what: `The server answers with an echo reply to ${LAPTOP.tunnel}. The gateway routes it into the tunnel, where cryptokey routing picks the laptop as the peer for 192.0.2.2. It now has its confirmation, so it encrypts the reply with its own sending key, counter 0, and sends it to the endpoint where the laptop was last seen.`,
        why: 'Each direction has its own key and its own counter, so both start at 0 without a nonce ever repeating under the same key.',
        keyFields: [
          { layer: 'wg-transport', field: 'receiver' },
          { layer: 'wg-transport', field: 'counter' },
          { layer: 'wg-transport', field: 'packet' },
        ],
        typical: 'The round trip of the ping is about 60 ms here, of which 30 ms was the handshake. Later pings take one round trip of 30 ms, because the session is reused until the next rekey.',
        wrong: 'If nothing comes back through the tunnel for 10 seconds after a packet was received, the receiving side sends an empty keepalive. If a peer has sent data and received nothing for 15 seconds (Keepalive-Timeout plus Rekey-Timeout), it starts a new handshake.',
        insight: 'The capture on the office LAN shows the reply unencrypted, the one on the gateway uplink shows only WireGuard. Between the two, the gateway removed nothing but added 72 octets.',
      },
      captures: [
        outer('back', 'wan-b', 0x2e56, dataBack),
        office('As sent by the server on the office LAN.', { src: SERVER.mac, dst: GW.lanMac }, replyInner),
      ],
      sources: [PAPER('5.4.6'), PAPER('6.5'), PAPER('6.1')],
    },
  ],
};
