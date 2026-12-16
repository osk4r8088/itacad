import type { Exchange, LayerInstance, Source, Step } from '../../shared/schema';
import { bgpKeepalive, bgpNotification, bgpOpen, bgpUpdate } from '../../shared/headers/bgp';
import { TcpConversation, type Side } from './conversation';

// Addresses: IPv4 RFC 5737, MAC RFC 9542, AS numbers RFC 5398 (64496 to 64511 and 65536 to 65551).
// BGP Identifiers are taken from 198.51.100.0/24, as loopback addresses of the routers.
const R1 = { mac: '00:00:5e:00:53:01', ip: '192.0.2.1', id: '198.51.100.1', as: 65536 };
const R2 = { mac: '00:00:5e:00:53:02', ip: '192.0.2.2', id: '198.51.100.2', as: 64500 };
const PREFIX = '203.0.113.0/24';

const S = (section: string): Source => ({ rfc: 4271, section });

// R2 opens the TCP connection, so it is the "client" of the conversation; R1 listens on port 179.
const conn = new TcpConversation({
  client: { mac: R2.mac, ip: R2.ip, port: 50123, isn: 1820744561 },
  server: { mac: R1.mac, ip: R1.ip, port: 179, isn: 3302871409 },
  link: 'link',
  gatewayMac: R1.mac,
  hops: 0,
  ttl: 1,
  ipId: { client: 0x2a10, server: 0x6c40 },
  window: { client: 502, server: 509 },
  ip: {
    dscp: 48,
    unverified: {
      ttl: 'Most implementations send eBGP with TTL 1 unless the peer is configured as several hops away; RFC 4271 does not fix the value.',
      dscp: 'Most implementations mark BGP as Class Selector 6 (Internetwork Control); RFC 4271 does not require it.',
    },
  },
});

const side = (router: 'r1' | 'r2'): Side => (router === 'r2' ? 'client' : 'server');
const note = (router: 'r1' | 'r2') => `As sent by ${router.toUpperCase()}.`;

const openR2 = bgpOpen({ as: R2.as, holdTime: 90, bgpId: R2.id, capabilities: [{ kind: 'mp-ipv4-unicast' }, { kind: 'as4', as: R2.as }] });
const openR1 = bgpOpen({
  as: R1.as,
  holdTime: 180,
  bgpId: R1.id,
  capabilities: [{ kind: 'mp-ipv4-unicast' }, { kind: 'as4', as: R1.as }],
  notes: { myAs: '65536 does not fit into two octets, so R1 sends AS_TRANS here; its real AS number is in the capability.' },
});
const CAPS_NOTE = 'Real routers advertise more capabilities, for example route refresh (RFC 2918) and graceful restart (RFC 4724). This list keeps the two the example needs.';
const announce = bgpUpdate({ announce: { origin: 0, asPath: [R1.as], nextHop: R1.ip, prefixes: [PREFIX] } });
const withdraw = bgpUpdate({ withdrawn: [PREFIX] });
const notification = bgpNotification({ code: 4, subcode: 0, name: 'Hold Timer Expired' });

const capture = (router: 'r1' | 'r2', msg?: LayerInstance, flags?: Parameters<TcpConversation['segment']>[2]) =>
  conn.segment(side(router), msg, flags, note(router));

const open = (field: string) => ({ layer: 'bgp-open', field });
const upd = (field: string) => ({ layer: 'bgp-update', field });

const steps: Step[] = [
  {
    id: 'syn',
    from: 'r2',
    to: 'r1',
    path: ['r2', 'r1'],
    label: 'SYN to port 179',
    time: 0,
    category: 'tcp',
    protocol: 'TCP',
    info: '50123 → 179 [SYN]',
    captures: [capture('r2', undefined, ['SYN'])],
    sources: [S('8'), S('8.2.2')],
    details: {
      what: 'Both routers are configured as BGP peers of each other: R1 in AS 65536, R2 in AS 64500. R2 opens a TCP connection to R1, port 179. R1 waits for it in state Active. The SYN-ACK and ACK that complete the handshake are not shown.',
      why: 'BGP leaves reliable, ordered delivery to TCP. It has no retransmissions or acknowledgments of its own, unlike OSPF.',
      keyFields: [{ layer: 'tcp', field: 'dstPort' }, { layer: 'tcp', field: 'flagSYN' }, { layer: 'ipv4', field: 'ttl' }],
      typical: 'Both peers may try to connect at the same time. Then two connections come up, and the one opened by the router with the higher BGP Identifier survives (connection collision, RFC 4271 section 6.8). A real SYN also carries TCP options such as MSS; they are left out here.',
      insight: 'Peers are configured by hand, on both sides. BGP has no discovery like the OSPF Hello: a router only talks to the neighbors it was told about.',
    },
  },
  {
    id: 'open-r2',
    from: 'r2',
    to: 'r1',
    path: ['r2', 'r1'],
    label: 'OPEN (AS 64500)',
    states: { r2: 'OpenSent', r1: 'OpenSent' },
    time: 1.2,
    category: 'open',
    protocol: 'BGP',
    info: openR2.summary!,
    captures: [capture('r2', openR2)],
    sources: [S('4.2'), { rfc: 5492, section: '4' }, { rfc: 6793, section: '3' }],
    details: {
      what: 'As soon as the TCP connection is up, R2 sends its OPEN: version 4, AS 64500, a proposed hold time of 90 seconds, its BGP Identifier 198.51.100.2, and two capabilities: IPv4 unicast routes (Multiprotocol Extensions) and four-octet AS numbers. R1 sends its own OPEN at the same moment.',
      why: 'The OPEN lets each side check that it talks to the peer it expects. R1 is configured with "neighbor 192.0.2.2 in AS 64500"; if the AS in the OPEN differed, R1 would answer with a NOTIFICATION (OPEN Message Error, Bad Peer AS) and close the connection.',
      keyFields: [open('myAs'), open('holdTime'), open('bgpId'), open('optParams'), { layer: 'bgp-open', field: 'marker' }],
      typical: 'Every BGP message starts with 16 octets of ones and a length, so the receiver can find message boundaries in the TCP byte stream. After sending its OPEN each side is in OpenSent.',
      wrong: CAPS_NOTE,
    },
  },
  {
    id: 'open-r1',
    from: 'r1',
    to: 'r2',
    path: ['r1', 'r2'],
    label: 'OPEN (AS 65536)',
    states: { r1: 'OpenConfirm', r2: 'OpenConfirm' },
    time: 1.4,
    category: 'open',
    protocol: 'BGP',
    info: openR1.summary!,
    captures: [capture('r1', openR1)],
    sources: [S('4.2'), S('8.2.2'), { rfc: 6793, section: '4.1' }],
    details: {
      what: 'R1\'s OPEN proposes a hold time of 180 seconds. Its AS number 65536 needs four octets, so the two-octet My Autonomous System field carries AS_TRANS (23456), and the four-octet AS capability carries 65536. Each router has now sent and received an OPEN and found it acceptable: both move to OpenConfirm.',
      why: 'Both routers use the smaller hold time, 90 seconds. Both sent the four-octet AS capability, so from now on they encode every AS number in four octets, and each takes the peer\'s AS from the capability instead of the My Autonomous System field.',
      keyFields: [open('myAs'), open('holdTime'), open('optParams')],
      typical: 'RFC 4271 suggests a hold time of 90 seconds and keepalives every third of it; many routers use 180 seconds instead. A hold time of 0 means no keepalives at all.',
      insight: 'AS_TRANS lets a router with a four-octet AS number peer with old routers that only know two octets: they see AS 23456 and keep working.',
    },
  },
  {
    id: 'keepalive-r1',
    from: 'r1',
    to: 'r2',
    path: ['r1', 'r2'],
    label: 'KEEPALIVE',
    states: { r2: 'Established' },
    time: 2.0,
    category: 'keepalive',
    protocol: 'BGP',
    info: 'KEEPALIVE',
    captures: [capture('r1', bgpKeepalive())],
    sources: [S('4.4'), S('8.2.2')],
    details: {
      what: 'R1 accepts R2\'s OPEN and confirms it with a KEEPALIVE: just the 19-octet header. When R2 receives it, its session with R1 is Established.',
      why: 'The KEEPALIVE closes the handshake: each side knows the other accepted its OPEN. Only in Established may routes be exchanged.',
      keyFields: [{ layer: 'bgp-keepalive', field: 'length' }, { layer: 'bgp-keepalive', field: 'type' }],
    },
  },
  {
    id: 'keepalive-r2',
    from: 'r2',
    to: 'r1',
    path: ['r2', 'r1'],
    label: 'KEEPALIVE',
    states: { r1: 'Established' },
    time: 2.2,
    category: 'keepalive',
    protocol: 'BGP',
    info: 'KEEPALIVE',
    captures: [capture('r2', bgpKeepalive())],
    sources: [S('4.4'), S('8.2.2')],
    details: {
      what: 'R2 confirms R1\'s OPEN the same way. Both sides are Established.',
      why: 'From here on each router restarts its hold timer whenever a KEEPALIVE or UPDATE arrives from the peer.',
      keyFields: [{ layer: 'bgp-keepalive', field: 'type' }],
      insight: 'The session is up, but no routes have been exchanged yet. BGP sessions and routes are separate things: a session can stay up for months while routes come and go.',
    },
  },
  {
    id: 'update',
    from: 'r1',
    to: 'r2',
    path: ['r1', 'r2'],
    label: 'UPDATE 203.0.113.0/24',
    time: 2.5,
    category: 'update',
    protocol: 'BGP',
    info: announce.summary!,
    captures: [capture('r1', announce)],
    sources: [S('4.3'), S('5.1.1'), S('5.1.2'), S('5.1.3'), S('9.1'), { rfc: 6793, section: '4.1' }],
    learned: [{ label: 'R2 routing table', value: `${PREFIX} via ${R1.ip}, AS path ${R1.as}` }],
    details: {
      what: 'R1 announces the network of its AS, 203.0.113.0/24, with three mandatory attributes: ORIGIN IGP (the route comes from inside AS 65536), AS_PATH 65536 (R1 adds its own AS when it sends to an external peer), and NEXT_HOP 192.0.2.1 (send traffic for this prefix to R1). R2 checks the route against its import policy, runs its decision process, and installs 203.0.113.0/24 via 192.0.2.1 in its routing table.',
      why: 'BGP does not describe links like OSPF; it announces reachability plus the path of ASes. The AS_PATH is what keeps BGP loop-free: a router that finds its own AS in a received AS_PATH ignores the route.',
      keyFields: [upd('attrs'), upd('nlri'), upd('attrLen'), upd('withdrawnLen')],
      typical: 'When R2 passes the route on to another external peer, it prepends its own AS: the AS_PATH becomes 64500 65536, and NEXT_HOP becomes R2\'s own address on that link. To an internal (iBGP) peer in AS 64500, R2 passes the route unchanged; because iBGP peers do not pass routes on to each other, larger networks use a full mesh of iBGP sessions or route reflectors (RFC 4456).',
      wrong: 'With RFC 8212, eBGP routes are neither accepted nor sent unless an import and an export policy are configured for the peer. A new session that comes up but carries no routes often lacks one of them.',
      insight: 'Among several routes to the same prefix, the decision process prefers, after local preference, the one with the shortest AS_PATH. That is BGP\'s rough measure of distance: ASes, not links or delay.',
    },
  },
  {
    id: 'keepalive',
    from: 'r2',
    to: 'r1',
    path: ['r2', 'r1'],
    label: 'KEEPALIVE (30 s)',
    time: 30000,
    category: 'keepalive',
    protocol: 'BGP',
    info: 'KEEPALIVE',
    captures: [capture('r2', bgpKeepalive())],
    sources: [S('4.4'), S('10')],
    details: {
      what: 'Nothing has changed for 30 seconds, a third of the hold time. R2 sends a KEEPALIVE, and R1 restarts its hold timer for R2. R1 sends its own keepalives the same way; they are not shown.',
      why: 'TCP alone does not notice when the peer\'s BGP process hangs or the path breaks quietly. Without a KEEPALIVE or UPDATE within the hold time, a router declares the peer dead.',
      keyFields: [{ layer: 'bgp-keepalive', field: 'length' }],
      typical: 'RFC 4271 asks for jitter on the keepalive timer: each interval is the base value times a random factor between 0.75 and 1. KEEPALIVEs must not be sent more often than once per second.',
      insight: 'A hold time of 90 seconds means a failure can take up to 90 seconds to notice. Networks that need faster reaction add BFD (RFC 5880), which detects a broken link in well under a second.',
    },
  },
  {
    id: 'withdraw',
    from: 'r1',
    to: 'r2',
    path: ['r1', 'r2'],
    label: 'UPDATE withdraw',
    time: 45000,
    category: 'update',
    protocol: 'BGP',
    info: withdraw.summary!,
    captures: [capture('r1', withdraw)],
    sources: [S('4.3'), S('9')],
    learned: [{ label: 'R2 routing table', value: `no route to ${PREFIX}` }],
    details: {
      what: 'AS 65536 no longer reaches 203.0.113.0/24. R1 sends an UPDATE with the prefix in Withdrawn Routes and no path attributes. R2 removes the route and, had it passed the route on, would withdraw it from its own peers too.',
      why: 'A withdrawal only needs the prefix: the route is identified by its destination within this session. That is why a withdrawal UPDATE is so short, 27 octets here.',
      keyFields: [upd('withdrawnLen'), upd('withdrawn'), upd('attrLen')],
      typical: 'One UPDATE can withdraw some prefixes and announce others at the same time. A new announcement for a prefix that is already known simply replaces the old route; no withdrawal is needed first.',
      insight: 'BGP is incremental: after the initial exchange, peers only send changes. A router that takes the full table of the Internet receives it once, when the session comes up, and then only updates.',
    },
  },
  {
    id: 'notification',
    from: 'r2',
    to: 'r1',
    path: ['r2', 'r1'],
    label: 'NOTIFICATION (hold timer)',
    states: { r1: 'Idle', r2: 'Idle' },
    time: 135000,
    category: 'notification',
    protocol: 'BGP',
    info: notification.summary!,
    captures: [capture('r2', notification)],
    sources: [S('4.5'), S('6.5'), S('8.2.2')],
    details: {
      what: 'Later R1\'s BGP process stops responding, while the link stays up. Ninety seconds after the last message from R1, R2\'s hold timer expires. R2 sends a NOTIFICATION with error code 4 (Hold Timer Expired), closes the TCP connection and drops every route it learned from R1. Both sides go back to Idle and will try to set up the session again later.',
      why: 'The NOTIFICATION tells the peer why the session ends, if it can still read it. Then the session ends at once; BGP has no way to keep a session after an error.',
      keyFields: [{ layer: 'bgp-notification', field: 'code' }, { layer: 'bgp-notification', field: 'subcode' }],
      typical: 'Other common NOTIFICATIONs: 2/2 Bad Peer AS for a misconfigured AS number, and 6 Cease when an operator shuts the session down (RFC 4486 adds subcodes for it).',
      insight: 'A session that goes down takes all its routes with it, and every router that learned them sends withdrawals in turn. One failing session can ripple across many networks.',
    },
  },
];

export const bgpExchange: Exchange = {
  id: 'bgp',
  title: 'BGP',
  summary: 'Two routers in different autonomous systems set up a BGP session, announce a route, withdraw it, and see the hold timer expire.',
  group: 'Internet',
  scenario:
    'Router R1 belongs to AS 65536 and is connected to router R2 of AS 64500 by a direct link, 192.0.2.0/30 in this example. AS 65536 runs the network 203.0.113.0/24. Both routers are configured as BGP peers of each other.',
  intro:
    'The Internet is made of tens of thousands of autonomous systems (ASes), networks under one administration each. Inside an AS, a protocol like OSPF finds the routes; between ASes, BGP does. BGP routers announce which prefixes they can reach and the path of ASes a route has taken, and each AS picks routes by its own policy.\n\nBGP runs over a TCP connection to port 179. After OPEN and KEEPALIVE messages set up the session, UPDATE messages announce and withdraw routes, KEEPALIVE messages show that the peer is still there, and a NOTIFICATION ends the session on an error. This example shows external BGP (eBGP) between two directly connected routers; the state shown for each router is its BGP state for the other.',
  sources: [
    { rfc: 4271, note: 'BGP-4' },
    { rfc: 5492, note: 'Capabilities Advertisement' },
    { rfc: 6793, note: 'Four-octet AS numbers' },
    { rfc: 4760, section: '8', note: 'Multiprotocol Extensions capability' },
    { rfc: 6286, note: 'AS-wide unique BGP Identifier' },
    { rfc: 8212, note: 'Default eBGP route propagation without policies' },
    { rfc: 5398, note: 'Documentation AS numbers used here' },
    { rfc: 5737, note: 'Documentation IPv4 addresses used here' },
    { rfc: 9542, section: '2.1.4', note: 'Documentation MAC addresses used here' },
  ],
  participants: [
    { id: 'r1', label: 'R1', kind: 'router', addr: { mac: R1.mac, ipv4: R1.ip }, pos: { x: 0, y: 0 }, lifeline: true, note: `AS ${R1.as}, BGP Identifier ${R1.id}; announces ${PREFIX}` },
    { id: 'r2', label: 'R2', kind: 'router', addr: { mac: R2.mac, ipv4: R2.ip }, pos: { x: 4, y: 0 }, lifeline: true, note: `AS ${R2.as}, BGP Identifier ${R2.id}` },
  ],
  links: [{ id: 'link', a: 'r1', b: 'r2', label: 'eBGP link' }],
  initialStates: { r1: 'Active', r2: 'Connect' },
  categories: [
    { id: 'tcp', label: 'TCP connection', color: 'gray' },
    { id: 'open', label: 'OPEN', color: 'blue' },
    { id: 'keepalive', label: 'KEEPALIVE', color: 'purple' },
    { id: 'update', label: 'UPDATE', color: 'green' },
    { id: 'notification', label: 'NOTIFICATION', color: 'red' },
  ],
  steps,
};
