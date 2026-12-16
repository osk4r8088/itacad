import type { Topic } from '../../schema';

const NIST_FW = { spec: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy (2009)', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' };

export const networkDevices: Topic = {
  id: 'network-devices',
  category: 'hardware',
  title: 'Switch, router, firewall, access point',
  level: 1,
  definition: 'A switch connects devices within one network and forwards frames by MAC address, a router connects networks and forwards packets by IP address, a firewall decides which traffic may pass, and an access point connects wireless devices to a wired network.',
  why: 'Most network problems come down to which box made which decision. Knowing what each device looks at, and what it ignores, tells you where to look: a switch never sees an IP route, and a router never learns which port a MAC address sits on.',
  sections: [
    {
      heading: 'Switch: one network, forwarding by MAC address',
      blocks: [
        {
          kind: 'text',
          text: 'A switch (in the standards: a bridge) has many ports and connects the devices of one local network. For every frame it receives, it notes the source MAC address and the port it came in on, and so builds a MAC address table. To forward a frame, it looks up the destination MAC address: if the address is known, the frame goes out of that one port only; if it is unknown, or the broadcast address, the switch floods it out of all other ports.',
        },
        {
          kind: 'figure',
          figure: 'switch-learning',
          caption: 'A switch with four hosts. Send frames between them and watch the MAC address table fill: the first frame to an unknown address is flooded, the answer already goes out of one port only.',
        },
        {
          kind: 'text',
          text: 'Entries age out after a few minutes without traffic, so the table follows devices that move. VLANs split one physical switch into several separate networks, and the Spanning Tree Protocol keeps redundant links between switches from forming loops in which broadcast frames would circle forever.',
        },
      ],
    },
    {
      heading: 'Router: between networks, forwarding by IP address',
      blocks: [
        {
          kind: 'text',
          text: 'A router connects different IP networks, for example a home network and the provider\'s network. For every packet it looks up the destination IP address in its routing table and picks the most specific matching entry (longest prefix match); the default route 0.0.0.0/0 matches everything else. Before forwarding, it decrements the TTL (IPv4) or hop limit (IPv6) and drops the packet when it reaches zero, which ends routing loops.',
        },
        {
          kind: 'text',
          text: 'On each hop the router removes the old Ethernet header and builds a new one with its own MAC address as source and the next hop\'s MAC address as destination. The IP addresses stay the same end to end (unless NAT changes them); the MAC addresses change at every router.',
        },
      ],
    },
    {
      heading: 'Firewall: deciding what may pass',
      blocks: [
        {
          kind: 'text',
          text: 'A firewall applies a rule set to traffic between networks or into a host. A stateless packet filter judges each packet alone by addresses, protocol and ports. A stateful firewall also keeps a table of open connections, so it can allow replies to connections started from inside while blocking unsolicited traffic from outside. Application firewalls look further into the application protocol, for example at HTTP requests.',
        },
        {
          kind: 'text',
          text: 'Firewall functions run in dedicated appliances, inside routers, and on every host: Windows Defender Firewall, nftables on Linux and the macOS application firewall are host firewalls.',
        },
      ],
    },
    {
      heading: 'Access point: Wi-Fi to Ethernet',
      blocks: [
        {
          kind: 'text',
          text: 'An access point lets wireless devices join a network using IEEE 802.11 (Wi-Fi) and bridges their frames to the wired Ethernet network. By itself it works at layer 2, like a switch: it does not route, and wireless clients end up in the same IP network as the wired ones.',
        },
      ],
    },
    {
      heading: 'Compared',
      blocks: [
        {
          kind: 'table',
          caption: 'What each device decides by',
          columns: ['Device', 'OSI layer', 'Decides by', 'Keeps a table of'],
          rows: [
            ['Hub (historic)', '1', 'Nothing: repeats every signal to all ports', 'Nothing'],
            ['Switch', '2', 'Destination MAC address', 'MAC address to port'],
            ['Access point', '2', 'Destination MAC address, wireless or wired side', 'Associated wireless clients'],
            ['Router', '3', 'Destination IP address', 'Routes: prefix to next hop and interface'],
            ['Firewall', '3 and 4, application firewalls up to 7', 'Rules on addresses, protocols, ports, connection state', 'Rules and, if stateful, open connections'],
          ],
        },
        {
          kind: 'text',
          text: 'A home "router" combines all of these in one box: a router with NAT towards the provider, a small switch for the wired ports, an access point, a stateful firewall, and usually a DHCP server and a DNS forwarder.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A switch sends every frame to every port.', truth: 'That is what a hub did. A switch sends a frame only out of the port where the destination MAC address was learned; it floods only broadcasts and frames to unknown addresses.' },
    { myth: 'NAT is a firewall.', truth: 'NAT translates addresses. That unsolicited inbound packets find no mapping is a side effect, not a security policy, and it disappears with IPv6 without NAT. A stateful firewall provides the same protection deliberately.' },
    { myth: 'Switches show up in traceroute.', truth: 'Traceroute lists routers, because each one decrements the TTL and reports when it reaches zero. Switches and access points forward frames without touching the IP header, so they never appear.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ip route', shows: 'The routing table of your own machine; the default via line names your router (default gateway).' },
      { os: 'Linux', command: 'ip neigh', shows: 'The ARP cache: IP and MAC addresses of neighbours on the local network, including the router.' },
      { os: 'Linux', command: 'traceroute example.com', shows: 'Every router on the path, one line per TTL value.' },
      { os: 'Windows', command: 'route print', shows: 'The routing table; the route to 0.0.0.0 names the default gateway.' },
      { os: 'Windows', command: 'tracert example.com', shows: 'The routers on the path.' },
      { os: 'macOS', command: 'netstat -rn', shows: 'The routing table, with the default route.' },
    ],
    examples: [
      'A computer that can reach devices in its own network but nothing outside usually has a wrong or missing default gateway, which is a routing problem, not a switch problem.',
      'In a data center, top-of-rack switches connect the servers of one rack; layer 3 switches combine switching and routing in one device for speed.',
    ],
  },
  terms: [
    { term: 'Switch', definition: 'A device that forwards frames within one network by destination MAC address, learning which address sits behind which port.' },
    { term: 'MAC address table', definition: 'The table in which a switch records which MAC address was last seen on which port.' },
    { term: 'Flooding', definition: 'Sending a frame out of all ports except the one it arrived on, for broadcasts and unknown destinations.' },
    { term: 'Router', definition: 'A device that forwards packets between IP networks by destination IP address, using a routing table.' },
    { term: 'Longest prefix match', definition: 'The routing rule that the most specific matching route wins.' },
    { term: 'Default gateway', definition: 'The router a host sends packets to when the destination is not in its own network.' },
    { term: 'Stateful firewall', definition: 'A firewall that tracks open connections and decides on packets in the context of their connection.' },
    { term: 'Access point', definition: 'A device that connects Wi-Fi clients to a wired network at layer 2.' },
  ],
  related: [{ entry: 'routing' }, { topic: 'firewalls' }, { protocol: 'vlan' }, { protocol: 'stp' }, { protocol: 'ipv4' }, { protocol: 'nat' }, { protocol: 'icmp' }, { topic: 'nic' }, { entry: 'layers' }],
  sources: [
    { spec: 'IEEE 802.1Q-2022, Bridges and Bridged Networks', section: 'Clause 8 (bridge operation: forwarding, learning, filtering database ageing)' },
    { rfc: 1812, section: '5.2.4.3', note: 'longest match in the routing table' },
    { rfc: 1812, section: '5.3.1', note: 'TTL decrement by routers' },
    { ...NIST_FW, section: 'Section 2.1 (packet filtering, stateful inspection, application firewalls)' },
    { rfc: 4864, section: '2.2', note: 'filtering as a side effect of NAT' },
    { rfc: 4864, section: '4.2', note: 'the same protection with a stateful filter, without NAT' },
    { spec: 'IEEE 802.11-2020, Wireless LAN', section: 'Clause 4 (access point, distribution system)' },
  ],
  quiz: [
    {
      id: 'switch-unknown',
      prompt: 'A switch receives a frame for a MAC address that is not in its table. What does it do?',
      options: ['Drops the frame', 'Sends it to the router', 'Floods it out of all ports except the one it came in on', 'Asks with an ARP request'],
      answer: 2,
      explanation: 'An unknown destination is flooded. When the destination answers, the switch learns its port from the source address of the reply and forwards directly from then on.',
    },
    {
      id: 'mac-change',
      prompt: 'A packet crosses two routers on its way to a server. Which addresses change on the way?',
      options: ['The source and destination IP addresses', 'The source and destination MAC addresses, at every router', 'Nothing changes', 'Only the destination MAC address, once'],
      answer: 1,
      explanation: 'Each router builds a new Ethernet header for the next link, with its own MAC address as source and the next hop as destination. The IP addresses stay the same, unless NAT rewrites them.',
    },
    {
      id: 'lpm',
      prompt: 'A router has routes for 10.0.0.0/8, 10.1.0.0/16 and 0.0.0.0/0. Which one does it use for 10.1.2.3?',
      options: ['10.0.0.0/8', '10.1.0.0/16', '0.0.0.0/0', 'The first one in the table'],
      answer: 1,
      explanation: 'All three match, and the longest prefix wins: /16 is more specific than /8 and /0.',
    },
    {
      id: 'traceroute',
      prompt: 'Between your laptop and the internet there are an access point, two switches and one router. How many of them does traceroute show?',
      options: ['All four', 'Only the router', 'The access point and the router', 'None of them'],
      answer: 1,
      explanation: 'Only routers decrement the TTL and answer with ICMP Time Exceeded. Access points and switches forward frames without touching the IP header.',
    },
  ],
};
