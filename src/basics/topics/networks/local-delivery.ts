import type { Topic } from '../../schema';

export const localDelivery: Topic = {
  id: 'local-delivery',
  category: 'networks',
  title: 'Local delivery and the default gateway',
  level: 1,
  definition: 'Before a host sends an IP packet, it decides whether the destination is in its own network. If it is, the host delivers the packet directly to the destination\'s MAC address; if not, it hands the packet to a router, usually the default gateway, which forwards it on.',
  why: 'This one decision explains a large share of everyday network faults: a wrong subnet mask, a missing gateway or a wrong route makes a host either look for a distant server on its own cable or send a neighbour\'s packets to the router. It is also the reason ARP asks for the router\'s address so often.',
  sections: [
    {
      heading: 'The decision: same network or not?',
      blocks: [
        {
          kind: 'text',
          text: 'A host knows its own address and prefix length, for example 192.0.2.10/24. To send a packet to 192.0.2.77, it compares the first 24 bits of both addresses: they match, so the destination is on the same link. For 198.51.100.5 they differ, so the destination is somewhere else and a router has to carry the packet.',
        },
        {
          kind: 'text',
          text: 'The comparison is a bitwise AND with the subnet mask, the prefix written as an address (255.255.255.0 for /24). If own address AND mask equals destination AND mask, the destination is local.',
        },
        {
          kind: 'table',
          caption: 'Host 192.0.2.10/24 with default gateway 192.0.2.1',
          columns: ['Destination', 'Same network?', 'Next hop', 'ARP asks for'],
          rows: [
            ['192.0.2.77', 'Yes, same /24', 'The destination itself', '192.0.2.77'],
            ['192.0.2.1', 'Yes, it is the router', 'The router', '192.0.2.1'],
            ['198.51.100.5', 'No', 'The default gateway', '192.0.2.1'],
            ['203.0.113.80', 'No', 'The default gateway', '192.0.2.1'],
          ],
        },
      ],
    },
    {
      heading: 'Direct delivery',
      blocks: [
        {
          kind: 'text',
          text: 'For a local destination the host needs its MAC address. It looks in its ARP cache (Neighbor Discovery cache for IPv6); if the address is not there, it broadcasts an ARP request "who has 192.0.2.77?" and the owner answers with its MAC address. Then the host sends an Ethernet frame with that MAC address as destination, and the switches carry it to the right port.',
        },
      ],
    },
    {
      heading: 'Delivery through the gateway',
      blocks: [
        {
          kind: 'text',
          text: 'For a remote destination the host builds the same IP packet, with the remote server as destination IP address, but puts it into a frame addressed to the router\'s MAC address. The router takes the frame, looks at the IP destination, and repeats the same decision with its own routing table: deliver directly if the destination is in one of its networks, otherwise pass it to the next router.',
        },
        {
          kind: 'text',
          text: 'This is why ARP on a client mostly asks for the gateway: every packet to the internet goes to the same next hop. The IP destination never changes on the way, only the MAC addresses of each leg.',
        },
      ],
    },
    {
      heading: 'The routing table of a host',
      blocks: [
        {
          kind: 'text',
          text: 'The decision is really a lookup in a small routing table. A typical host has a route for its own network ("directly connected, on interface eth0") and a default route 0.0.0.0/0 via the gateway, which matches every destination. When several routes match, the one with the longest prefix wins, so the local network beats the default route.',
        },
        {
          kind: 'table',
          caption: 'A typical host routing table',
          columns: ['Destination', 'Via', 'Interface', 'Meaning'],
          rows: [
            ['192.0.2.0/24', 'Directly connected', 'eth0', 'The own network: deliver directly'],
            ['0.0.0.0/0 (default)', '192.0.2.1', 'eth0', 'Everything else: send to the gateway'],
          ],
        },
        {
          kind: 'text',
          text: 'Hosts with a VPN or several interfaces have more routes, for example 10.0.0.0/8 via the VPN tunnel. The address, prefix length, gateway and DNS servers usually all come from DHCP in one answer.',
        },
      ],
    },
    {
      heading: 'Typical faults',
      blocks: [
        {
          kind: 'list',
          items: [
            'No default gateway: the host reaches everything in its own network but nothing outside it.',
            'Gateway not in the own network: the host cannot reach it at all, because it only sends frames to local addresses.',
            'Prefix too long (/25 instead of /24): some local hosts look remote and their packets go needlessly through the router, or fail if the router does not send them back.',
            'Prefix too short (/16 instead of /24): remote hosts look local; the host sends ARP requests for them, nobody answers, and those destinations are unreachable.',
          ],
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'To reach a server on the internet, the host asks ARP for the server\'s MAC address.', truth: 'ARP only works on the local link. For a remote server, the host asks for the MAC address of its default gateway and sends the frame there; the server\'s MAC address is never needed.' },
    { myth: 'The default gateway is a special kind of device.', truth: 'It is an ordinary router interface in the local network. "Default" only means the host uses it for every destination that no more specific route covers.' },
    { myth: 'The subnet mask is only a formality.', truth: 'It decides for every single packet whether the host delivers directly or through the router. A wrong mask breaks reachability in ways that look random.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ip route', shows: 'The routing table: the line "default via" names the gateway, the others are directly connected networks.' },
      { os: 'Linux', command: 'ip route get 198.51.100.5', shows: 'Which route, gateway and interface the host would use for this destination.' },
      { os: 'Linux', command: 'ip neigh', shows: 'The ARP and Neighbor Discovery cache; the gateway is almost always in it.' },
      { os: 'Windows', command: 'route print -4', shows: 'The IPv4 routing table, with the default route 0.0.0.0 and its gateway.' },
      { os: 'Windows', command: 'arp -a', shows: 'The ARP cache per interface.' },
      { os: 'macOS', command: 'route -n get default', shows: 'The default gateway and the interface used for it.' },
    ],
    examples: [
      'A printer with a static address and no gateway can be used from the same office network but not from a branch office.',
      'After a VPN connects, ip route shows new routes through the tunnel interface; a split tunnel sends only those prefixes through the VPN and everything else to the normal gateway.',
    ],
  },
  terms: [
    { term: 'Subnet mask', definition: 'The prefix length written as an address, such as 255.255.255.0 for /24; ANDed with an address it gives the network.' },
    { term: 'Routing table', definition: 'The list of prefixes a host or router knows, each with the next hop and interface to use; the longest matching prefix wins.' },
    { term: 'Next hop', definition: 'The device a packet is handed to next: the destination itself if it is local, otherwise a router.' },
    { term: 'Default route', definition: 'The route 0.0.0.0/0 (or ::/0), which matches every destination and is used when no more specific route does.' },
    { term: 'Directly connected network', definition: 'A network a host or router has an interface in, so it delivers to it without another router.' },
  ],
  related: [{ topic: 'addresses' }, { topic: 'network-devices' }, { entry: 'routing' }, { protocol: 'arp' }, { protocol: 'dhcp' }, { protocol: 'ipv4' }, { entry: 'subnet' }, { entry: 'url-to-page' }],
  sources: [
    { rfc: 1122, section: '3.3.1.1', note: 'the local or remote decision' },
    { rfc: 1122, section: '3.3.1.2', note: 'choosing a gateway' },
    { rfc: 826, note: 'ARP' },
    { rfc: 4861, section: '5.2', note: 'next-hop determination in IPv6' },
    { rfc: 950, note: 'subnet masks' },
    { rfc: 1812, section: '5.2.4.3', note: 'longest match in the routing table' },
    { rfc: 2132, section: '3.3 and 3.5', note: 'subnet mask and router options of DHCP' },
  ],
  quiz: [
    {
      id: 'local',
      prompt: 'Host 192.0.2.10/24 sends a packet to 192.0.2.200. What does it do?',
      options: ['Sends it to the default gateway', 'Asks ARP for 192.0.2.200 and sends the frame directly', 'Asks DNS for the MAC address', 'Broadcasts the packet'],
      answer: 1,
      explanation: 'The first 24 bits match, so the destination is in the own network. The host resolves its MAC address with ARP and delivers directly.',
    },
    {
      id: 'remote-mac',
      prompt: 'Host 192.0.2.10/24 with gateway 192.0.2.1 sends a packet to 203.0.113.80. Which destination MAC address does the frame carry?',
      options: ['The MAC address of 203.0.113.80', 'The broadcast address', 'The MAC address of 192.0.2.1', 'Its own MAC address'],
      answer: 2,
      explanation: 'The destination is remote, so the frame goes to the gateway. The IP destination stays 203.0.113.80; only the frame is addressed to the router.',
    },
    {
      id: 'no-gateway',
      prompt: 'A host can ping every device in its office network but nothing on the internet. What is the most likely cause?',
      options: ['A broken network cable', 'A missing or wrong default gateway', 'A wrong MAC address', 'The DNS server is down'],
      answer: 1,
      explanation: 'Local delivery works, so cable, MAC and IP address are fine. Everything outside goes through the gateway, and that is where it fails. A DNS fault would still allow pinging an internet IP address.',
    },
    {
      id: 'mask-short',
      prompt: 'A host in 192.0.2.0/24 is set to /16 by mistake. What happens when it sends to 192.0.5.9, which is in another network?',
      options: ['It sends the packet to the gateway as usual', 'It thinks the destination is local, sends ARP requests that nobody answers, and fails', 'It works, only slower', 'The switch corrects the mask'],
      answer: 1,
      explanation: 'With /16, 192.0.5.9 looks like part of the own network. The host tries to deliver directly, but the destination is not on the link, so ARP gets no answer.',
    },
  ],
};
