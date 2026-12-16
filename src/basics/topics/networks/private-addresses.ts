import type { Topic } from '../../schema';

export const privateAddresses: Topic = {
  id: 'private-addresses',
  category: 'networks',
  title: 'Private addresses and NAT',
  level: 2,
  definition: 'Private addresses are IPv4 ranges that anyone may use inside their own network but that are never routed on the internet. Network address translation (NAT) on the router replaces them with a public address on the way out, so a whole network can share one public address.',
  why: 'Almost every home and office network runs on private addresses behind NAT, because IPv4 addresses ran out. Recognizing the private ranges at a glance, and knowing what NAT does to addresses and ports, explains why a server at home cannot be reached from outside without port forwarding, and why IPv6 works differently.',
  sections: [
    {
      heading: 'Why private addresses exist',
      blocks: [
        {
          kind: 'text',
          text: 'IPv4 has 32-bit addresses, about 4.3 billion in total, and many of them are reserved. That was never enough for every phone, laptop and sensor. The central pool of IANA was used up in 2011, and the regional registries followed in the years after. Private address ranges, set aside in RFC 1918 already in 1996, let every organization number its internal devices freely and use only a few public addresses at the edge.',
        },
        {
          kind: 'table',
          caption: 'Address ranges that are not routed on the internet',
          columns: ['Range', 'Size', 'Purpose', 'Typical use'],
          rows: [
            ['10.0.0.0/8', 'About 16.7 million addresses', 'Private (RFC 1918)', 'Companies, data centers, cloud networks'],
            ['172.16.0.0/12', 'About 1 million addresses (172.16.0.0 to 172.31.255.255)', 'Private (RFC 1918)', 'Companies, container networks'],
            ['192.168.0.0/16', '65,536 addresses', 'Private (RFC 1918)', 'Home routers, usually one /24 out of it'],
            ['100.64.0.0/10', 'About 4.2 million addresses', 'Shared address space (RFC 6598)', 'Between a provider\'s carrier-grade NAT and its customers'],
            ['169.254.0.0/16', '65,536 addresses', 'Link-local (RFC 3927)', 'Self-assigned when no DHCP server answers'],
          ],
        },
        {
          kind: 'text',
          text: 'Because thousands of networks use the same private ranges, a private address only means something inside its own network. Routers on the internet drop packets to these ranges, and providers filter them at their borders.',
        },
      ],
    },
    {
      heading: 'What NAT does',
      blocks: [
        {
          kind: 'text',
          text: 'A home router has one public address on its WAN side, say 203.0.113.7, and the LAN behind it uses 192.168.1.0/24. When the laptop 192.168.1.20 opens a connection from its port 50122 to a web server, the router rewrites the source of the outgoing packet to 203.0.113.7 and a port of its own choice, for example 40001, and notes the pair in its translation table. The answer from the server arrives at 203.0.113.7 port 40001; the router looks up the entry and rewrites the destination back to 192.168.1.20 port 50122.',
        },
        {
          kind: 'table',
          caption: 'A translation table with two laptops',
          columns: ['Inside address and port', 'Outside address and port', 'Remote server'],
          rows: [
            ['192.168.1.20:50122', '203.0.113.7:40001', '198.51.100.80:443'],
            ['192.168.1.21:50122', '203.0.113.7:40002', '198.51.100.80:443'],
          ],
        },
        {
          kind: 'text',
          text: 'Translating ports as well as addresses is called NAPT or PAT, and it is what home routers do; the ports keep the two laptops apart even when they choose the same local port. Because the router changes IP addresses and ports, it also recomputes the IP, TCP and UDP checksums.',
        },
      ],
    },
    {
      heading: 'Consequences',
      blocks: [
        {
          kind: 'list',
          items: [
            'Connections from outside fail by default: a packet that arrives without a matching table entry has nowhere to go. A server behind NAT needs port forwarding, a fixed entry such as "TCP 443 on the public address goes to 192.168.1.30:443".',
            'Entries expire: a UDP mapping that sees no traffic for a while is removed, which is why VoIP and VPN clients send keepalives.',
            'Two devices behind different NATs cannot simply connect to each other; video calls and games use helper servers and techniques such as STUN to find a way through.',
            'Logs and abuse reports name the public address. To find the device behind it, the router\'s translation log with exact times is needed.',
          ],
        },
      ],
    },
    {
      heading: 'Carrier-grade NAT and IPv6',
      blocks: [
        {
          kind: 'text',
          text: 'Many providers no longer have enough public addresses even for each customer. With carrier-grade NAT (CGNAT), the customer\'s router gets an address from 100.64.0.0/10, and the provider translates once more to a public address shared by many customers. Port forwarding on the home router then has no effect, because the outer NAT is out of the customer\'s control.',
        },
        {
          kind: 'text',
          text: 'IPv6 has enough addresses for every device to have a globally unique one, so it needs no NAT. A home network typically gets a /56 or /64 prefix from the provider, and every device forms its own public address. The protection that NAT gives as a side effect comes from a stateful firewall on the router instead. For internal-only use, IPv6 has unique local addresses in fd00::/8, which are not routed on the internet either.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'NAT is a security feature.', truth: 'It translates addresses. That unsolicited packets from outside find no table entry is a side effect, not a policy, and it does not stop anything a device inside starts itself. A stateful firewall gives the same protection on purpose, with or without NAT.' },
    { myth: '192.168.x.x addresses are only used in homes.', truth: 'All three RFC 1918 ranges may be used by anyone. Homes mostly use 192.168 because routers ship with it; companies and clouds prefer 10.0.0.0/8 because it is the largest.' },
    { myth: 'A device with a private address cannot use the internet.', truth: 'It can start any connection it likes: NAT on the router gives its packets a public source address. It only cannot be reached from outside without a port forwarding rule, and it cannot be routed on the internet by its private address.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ip -4 addr', shows: 'Your own IPv4 address: most likely from one of the private ranges.' },
      { os: 'Linux', command: 'curl -4 https://ifconfig.me', shows: 'The public address a server on the internet sees for you; it differs from your own if NAT is in between. Any "what is my IP" service works.' },
      { os: 'Linux', command: 'sudo conntrack -L', shows: 'On a Linux router: the connection tracking table, including the NAT translations (from the conntrack-tools package).' },
      { os: 'Windows', command: 'ipconfig', shows: 'The IPv4 address of each adapter; compare it with the public address a website reports.' },
      { os: 'macOS', command: 'ipconfig getifaddr en0', shows: 'The IPv4 address of the first interface.' },
    ],
    numbers: [
      { label: 'RFC 1918 address space in total', value: 'about 17.9 million addresses' },
      { label: 'Ports a NAT can use per public address and protocol', value: 'up to about 64,000', note: 'the 16-bit port space, minus reserved ports' },
    ],
    examples: [
      'A home server is reachable from the internet only after a port forwarding rule on the router, and not at all if the provider uses CGNAT.',
      'Two companies that both use 10.0.0.0/8 merge, and their networks cannot be connected without renumbering or translating one side.',
    ],
  },
  terms: [
    { term: 'Private address', definition: 'An IPv4 address from 10.0.0.0/8, 172.16.0.0/12 or 192.168.0.0/16, free for use inside any network and never routed on the internet.' },
    { term: 'Network address translation (NAT)', definition: 'Rewriting IP addresses, and with NAPT also ports, in packets that cross a router, so many devices can share one public address.' },
    { term: 'Translation table', definition: 'The table in which a NAT router records which inside address and port belongs to which outside port.' },
    { term: 'Port forwarding', definition: 'A fixed NAT entry that sends traffic arriving on a public port to a device inside the network.' },
    { term: 'Carrier-grade NAT (CGNAT)', definition: 'NAT run by a provider for many customers at once, with 100.64.0.0/10 between the customer router and the provider.' },
    { term: 'Unique local address (ULA)', definition: 'An IPv6 address from fd00::/8 for use inside a site, not routed on the internet.' },
  ],
  related: [{ protocol: 'nat' }, { topic: 'addresses' }, { topic: 'network-devices' }, { protocol: 'ipv6' }, { protocol: 'dhcp' }, { entry: 'subnet' }, { entry: 'ipv6' }],
  sources: [
    { rfc: 1918, section: '3', note: 'the private address ranges' },
    { rfc: 6598, note: 'shared address space 100.64.0.0/10 for carrier-grade NAT' },
    { rfc: 3927, note: 'IPv4 link-local addresses' },
    { rfc: 6890, note: 'special-purpose address registries' },
    { rfc: 3022, section: '2', note: 'traditional NAT and NAPT' },
    { rfc: 4787, section: '4.3', note: 'UDP mapping timeouts' },
    { rfc: 6888, note: 'requirements for carrier-grade NAT' },
    { rfc: 4193, section: '3', note: 'unique local IPv6 addresses' },
    { rfc: 4864, section: '4.2', note: 'protection without NAT in IPv6' },
    { spec: 'IANA IPv4 Address Space Registry', url: 'https://www.iana.org/assignments/ipv4-address-space/', note: 'the last /8 blocks were allocated in February 2011' },
  ],
  quiz: [
    {
      id: 'which-private',
      prompt: 'Which of these addresses is a private RFC 1918 address?',
      options: ['172.32.0.5', '172.20.4.9', '192.169.1.1', '100.64.0.1'],
      answer: 1,
      explanation: '172.16.0.0/12 runs from 172.16.0.0 to 172.31.255.255, so 172.20.4.9 is inside and 172.32.0.5 is not. 192.169 is outside 192.168.0.0/16, and 100.64.0.1 is shared address space for CGNAT, not RFC 1918.',
    },
    {
      id: 'two-laptops',
      prompt: 'Two laptops behind one NAT router connect to the same server, both from local port 50122. How does the router tell the answers apart?',
      options: ['By their MAC addresses', 'It gives each connection a different port on the public side', 'It cannot; one connection fails', 'By the TTL'],
      answer: 1,
      explanation: 'NAPT translates ports too. Each connection gets its own outside port, and the translation table maps it back to the right laptop and local port.',
    },
    {
      id: 'inbound',
      prompt: 'A web server at 192.168.1.30 behind a home router is not reachable from the internet. What is needed (without CGNAT)?',
      options: ['A second DHCP server', 'A port forwarding rule on the router', 'A public MAC address', 'Nothing, NAT forwards it automatically'],
      answer: 1,
      explanation: 'An incoming connection finds no translation table entry. A port forwarding rule creates a fixed one that sends the public port to the server.',
    },
    {
      id: 'ipv6',
      prompt: 'Why does a home network with IPv6 usually work without NAT?',
      options: ['IPv6 encrypts everything', 'There are enough IPv6 addresses for every device to have a global one; a stateful firewall blocks unsolicited traffic', 'IPv6 has no ports', 'IPv6 routers cannot change addresses'],
      answer: 1,
      explanation: 'The provider hands out a prefix with room for every device. The reason for NAT, the address shortage, is gone, and the firewall on the router provides the filtering.',
    },
  ],
};
