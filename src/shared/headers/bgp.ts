import type { FieldDef, LayerDef, LayerInstance, Source, StructDef, StructInstance } from '../schema';
import { buildStruct, type Annotations, type FieldInputs } from '../lib/build';
import { concat, pack, parseIpv4 } from '../lib/encode';

// BGP-4, RFC 4271. Capabilities: RFC 5492. Four-octet AS numbers: RFC 6793. Multiprotocol
// capability: RFC 4760. Each message type is its own LayerDef so the header diagram shows its fields.

const S = (section: string): Source => ({ rfc: 4271, section });

const OSI_NOTE =
  'BGP is an application protocol in the strict sense: it runs on top of TCP, port 179. What it carries is routing information for the network layer, so it is often discussed together with IP and OSPF.';

const ABOUT =
  'The Border Gateway Protocol exchanges routes between autonomous systems (AS), the separately run networks that make up the Internet. Two BGP speakers open a TCP connection, agree on parameters with OPEN messages, and then send each other UPDATE messages that announce or withdraw prefixes, each with the path of ASes it has passed.';

const header = (type: number, name: string): FieldDef[] => [
  { id: 'marker', name: 'Marker', bits: 128, compact: true, about: '16 octets, all ones. Kept for compatibility with older versions of BGP.', source: S('4.1') },
  { id: 'length', name: 'Length', bits: 16, about: 'Total length of the message in octets, header included: at least 19, at most 4096. It is how the receiver finds the next message in the TCP byte stream.', source: S('4.1') },
  { id: 'type', name: 'Type', bits: 8, about: `Message type: 1 OPEN, 2 UPDATE, 3 NOTIFICATION, 4 KEEPALIVE. This message is ${type} (${name}).`, source: S('4.1') },
];

const def = (id: string, type: number, name: string, about: string, fields: FieldDef[], sources: Source[]): LayerDef => ({
  id,
  name: `BGP ${name} message`,
  short: 'BGP',
  osi: [7],
  tcpip: 'application',
  osiNote: OSI_NOTE,
  about: `${ABOUT}\n\n${about}`,
  fields: [...header(type, name), ...fields],
  sources: [S('4.1'), ...sources],
});

export const bgpOpenDef = def(
  'bgp-open',
  1,
  'OPEN',
  'The first message each side sends once the TCP connection is up. It names the sender\'s AS, proposes a hold time, carries the BGP Identifier, and lists optional capabilities. A KEEPALIVE in return confirms that the OPEN was accepted.',
  [
    { id: 'version', name: 'Version', bits: 8, about: 'BGP version, 4.', source: S('4.2') },
    { id: 'myAs', name: 'My Autonomous System', bits: 16, about: 'AS number of the sender, in two octets. A speaker whose AS number needs four octets puts AS_TRANS (23456) here and its real number in the four-octet AS capability.', source: { rfc: 6793, section: '3' } },
    { id: 'holdTime', name: 'Hold Time', bits: 16, about: 'Seconds the sender proposes for the hold timer. Both sides use the smaller of the two proposals. It must be 0 (no keepalives at all) or at least 3.', source: S('4.2') },
    { id: 'bgpId', name: 'BGP Identifier', bits: 32, about: 'Identifier of the sender, a non-zero 32-bit number written like an IPv4 address. It is the same for all peers and must be unique within the AS (RFC 6286). Routers usually take one of their own addresses, often that of a loopback interface.', source: { rfc: 6286, section: '2.1' } },
    { id: 'optLen', name: 'Opt Parm Len', bits: 8, about: 'Length of the Optional Parameters field in octets; 0 if there are none.', source: S('4.2') },
    { id: 'optParams', name: 'Optional Parameters', bits: 'variable', about: 'A list of <type, length, value> parameters. Today the only one in use is type 2, Capabilities, which announces optional features of the sender.', source: { rfc: 5492, section: '4' } },
  ],
  [S('4.2'), { rfc: 5492, section: '4' }, { rfc: 6793, section: '3' }],
);

export const bgpUpdateDef = def(
  'bgp-update',
  2,
  'UPDATE',
  'UPDATE messages carry the routes. One message can withdraw prefixes, and announce prefixes that all share one set of path attributes.',
  [
    { id: 'withdrawnLen', name: 'Withdrawn Routes Length', bits: 16, about: 'Length of the Withdrawn Routes field in octets; 0 if no routes are withdrawn.', source: S('4.3') },
    { id: 'withdrawn', name: 'Withdrawn Routes', bits: 'variable', about: 'Prefixes that are no longer reachable through the sender, each as a length in bits followed by just enough octets of the prefix.', source: S('4.3') },
    { id: 'attrLen', name: 'Total Path Attribute Length', bits: 16, about: 'Length of the Path Attributes field in octets; 0 in an UPDATE that only withdraws routes.', source: S('4.3') },
    { id: 'attrs', name: 'Path Attributes', bits: 'variable', about: 'Attributes that apply to every prefix in the NLRI field, each as flags, type code, length and value. ORIGIN, AS_PATH and NEXT_HOP are mandatory when routes are announced.', source: S('4.3') },
    { id: 'nlri', name: 'Network Layer Reachability Information', bits: 'variable', about: 'The announced prefixes, encoded like the withdrawn routes. Its length is what remains of the message after the other fields.', source: S('4.3') },
  ],
  [S('4.3'), S('5.1'), { rfc: 6793, section: '4.1' }],
);

export const bgpNotificationDef = def(
  'bgp-notification',
  3,
  'NOTIFICATION',
  'Reports an error. The sender closes the TCP connection right after it, and both sides drop the routes they learned over the session.',
  [
    { id: 'code', name: 'Error code', bits: 8, about: '1 Message Header Error, 2 OPEN Message Error, 3 UPDATE Message Error, 4 Hold Timer Expired, 5 Finite State Machine Error, 6 Cease.', source: S('4.5') },
    { id: 'subcode', name: 'Error subcode', bits: 8, about: 'Detail for the error code, or 0 (Unspecific) when none is defined. Hold Timer Expired has no subcodes.', source: S('4.5') },
    { id: 'data', name: 'Data', bits: 'variable', about: 'Information about the error, depending on code and subcode. Empty here.', source: S('4.5') },
  ],
  [S('4.5'), S('6.5')],
);

export const bgpKeepaliveDef = def(
  'bgp-keepalive',
  4,
  'KEEPALIVE',
  'Only the 19-octet header. A KEEPALIVE confirms an OPEN, and after that it tells the peer that the sender is still there, so the peer\'s hold timer does not run out.',
  [],
  [S('4.4')],
);

// ---- sub-structures

const capabilityDef: StructDef = {
  id: 'bgp-capability',
  name: 'Capabilities parameter',
  about: 'An optional parameter of type 2 holding one capability. A sender may also put several capabilities into one parameter.',
  fields: [
    { id: 'paramType', name: 'Parm. Type', bits: 8, about: '2: Capabilities.', source: { rfc: 5492, section: '4' } },
    { id: 'paramLen', name: 'Parm. Length', bits: 8, about: 'Length of the parameter value in octets.', source: S('4.2') },
    { id: 'code', name: 'Capability Code', bits: 8, about: '1 Multiprotocol Extensions (RFC 4760), 65 four-octet AS numbers (RFC 6793), among others.', source: { rfc: 5492, section: '4' } },
    { id: 'capLen', name: 'Capability Length', bits: 8, about: 'Length of the capability value in octets.', source: { rfc: 5492, section: '4' } },
    { id: 'value', name: 'Capability Value', bits: 'variable', about: 'Depends on the capability.', source: { rfc: 5492, section: '4' } },
  ],
  sources: [{ rfc: 5492, section: '4' }],
};

const attributeDef: StructDef = {
  id: 'bgp-attribute',
  name: 'Path attribute',
  about: 'One path attribute: flags, type code, length and value.',
  fields: [
    { id: 'flags', name: 'Attr. Flags', bits: 8, about: 'Optional (0x80), Transitive (0x40), Partial (0x20), Extended Length (0x10). Well-known attributes have Optional clear and Transitive set: 0x40.', source: S('4.3') },
    { id: 'typeCode', name: 'Attr. Type Code', bits: 8, about: '1 ORIGIN, 2 AS_PATH, 3 NEXT_HOP, 4 MULTI_EXIT_DISC, 5 LOCAL_PREF, among others.', source: S('4.3') },
    { id: 'attrLength', name: 'Attr. Length', bits: 8, about: 'Length of the value in octets (one octet, because Extended Length is clear).', source: S('4.3') },
    { id: 'value', name: 'Attr. Value', bits: 'variable', about: 'Depends on the type code.', source: S('4.3') },
  ],
  sources: [S('4.3'), S('5.1')],
};

// ---- builders

const MARKER = new Uint8Array(16).fill(0xff);

function message(d: LayerDef, type: number, body: FieldInputs, bodyOctets: number, ann: Annotations, summary: string): LayerInstance {
  const len = 19 + bodyOctets;
  const name = d.name.replace(/^BGP | message$/g, '');
  return buildStruct(d, {
    marker: { raw: MARKER, display: 'ff ff ... ff (16 octets of ones)' },
    length: { raw: len, display: String(len) },
    type: { raw: type, display: `${type} (${name})` },
    ...body,
  }, ann, summary);
}

export type Capability = { kind: 'mp-ipv4-unicast' } | { kind: 'as4'; as: number };

function capability(c: Capability): StructInstance {
  const [code, value, display, summary] =
    c.kind === 'as4'
      ? [65, pack([{ bits: 32, raw: c.as }]), `AS ${c.as}`, `Four-octet AS number: ${c.as}`]
      : [1, pack([{ bits: 16, raw: 1 }, { bits: 8, raw: 0 }, { bits: 8, raw: 1 }]), 'AFI 1 (IPv4), SAFI 1 (unicast)', 'Multiprotocol: IPv4 unicast'];
  return buildStruct(capabilityDef, {
    paramType: { raw: 2, display: '2 (Capabilities)' },
    paramLen: { raw: 2 + value.length, display: String(2 + value.length) },
    code: { raw: code, display: code === 65 ? '65 (four-octet AS number)' : '1 (Multiprotocol Extensions)' },
    capLen: { raw: value.length, display: String(value.length) },
    value: { raw: value, display },
  }, {}, summary);
}

/** AS_TRANS, the two-octet stand-in for an AS number that needs four octets (RFC 6793). */
export const AS_TRANS = 23456;

export function bgpOpen(p: Annotations & { as: number; holdTime: number; bgpId: string; capabilities: Capability[] }): LayerInstance {
  const caps = p.capabilities.map(capability);
  const opt = concat(...caps.map((c) => c.bytes));
  const myAs = p.as > 0xffff ? AS_TRANS : p.as;
  return message(bgpOpenDef, 1, {
    version: { raw: 4, display: '4' },
    myAs: { raw: myAs, display: myAs === p.as ? String(myAs) : `${AS_TRANS} (AS_TRANS)` },
    holdTime: { raw: p.holdTime, display: `${p.holdTime} s` },
    bgpId: { raw: parseIpv4(p.bgpId), display: p.bgpId },
    optLen: { raw: opt.length, display: String(opt.length) },
    optParams: { raw: opt, display: caps.map((c) => c.summary).join('; '), items: caps },
  }, 10 + opt.length, p, `OPEN, AS ${p.as}, hold time ${p.holdTime} s, ID ${p.bgpId}`);
}

export function bgpKeepalive(ann: Annotations = {}): LayerInstance {
  return message(bgpKeepaliveDef, 4, {}, 0, ann, 'KEEPALIVE');
}

export function bgpNotification(p: Annotations & { code: number; subcode: number; name: string }): LayerInstance {
  return message(bgpNotificationDef, 3, {
    code: { raw: p.code, display: `${p.code} (${p.name})` },
    subcode: { raw: p.subcode, display: p.subcode === 0 ? '0 (Unspecific)' : String(p.subcode) },
    data: { raw: new Uint8Array(0), display: 'none' },
  }, 2, p, `NOTIFICATION, ${p.name}`);
}

/** A prefix as length in bits followed by the octets the length needs, RFC 4271 section 4.3. */
export function prefixBytes(prefix: string): Uint8Array {
  const [addr, bits] = prefix.split('/');
  const len = Number(bits);
  return concat(Uint8Array.of(len), parseIpv4(addr).subarray(0, Math.ceil(len / 8)));
}

const ORIGINS = ['IGP', 'EGP', 'INCOMPLETE'];

function attribute(typeCode: number, name: string, value: Uint8Array, display: string): StructInstance {
  return buildStruct(attributeDef, {
    flags: { raw: 0x40, display: '0x40 (well-known, transitive)' },
    typeCode: { raw: typeCode, display: `${typeCode} (${name})` },
    attrLength: { raw: value.length, display: String(value.length) },
    value: { raw: value, display },
  }, {}, `${name} ${display}`);
}

export interface Announcement {
  origin: 0 | 1 | 2;
  /** AS_PATH as one AS_SEQUENCE, encoded with four-octet AS numbers (both peers sent the capability). */
  asPath: number[];
  nextHop: string;
  prefixes: string[];
}

export function bgpUpdate(p: Annotations & { withdrawn?: string[]; announce?: Announcement }): LayerInstance {
  const wd = concat(...(p.withdrawn ?? []).map(prefixBytes));
  const a = p.announce;
  const attrs = a
    ? [
        attribute(1, 'ORIGIN', Uint8Array.of(a.origin), ORIGINS[a.origin]),
        attribute(2, 'AS_PATH', concat(Uint8Array.of(2, a.asPath.length), ...a.asPath.map((n) => pack([{ bits: 32, raw: n }]))), a.asPath.join(' ')),
        attribute(3, 'NEXT_HOP', parseIpv4(a.nextHop), a.nextHop),
      ]
    : [];
  const attrBytes = concat(...attrs.map((x) => x.bytes));
  const nlri = concat(...(a?.prefixes ?? []).map(prefixBytes));
  const list = (prefixes: string[] | undefined) => (prefixes?.length ? prefixes.join(', ') : 'none');
  const summary = [p.withdrawn?.length && `withdraw ${list(p.withdrawn)}`, a && `announce ${list(a.prefixes)}, AS path ${a.asPath.join(' ')}`].filter(Boolean).join('; ');
  return message(bgpUpdateDef, 2, {
    withdrawnLen: { raw: wd.length, display: String(wd.length) },
    withdrawn: { raw: wd, display: list(p.withdrawn) },
    attrLen: { raw: attrBytes.length, display: String(attrBytes.length) },
    attrs: { raw: attrBytes, display: attrs.length ? attrs.map((x) => x.summary).join('; ') : 'none', items: attrs },
    nlri: { raw: nlri, display: list(a?.prefixes) },
  }, 4 + wd.length + attrBytes.length + nlri.length, p, `UPDATE, ${summary}`);
}
