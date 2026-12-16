import type { Topic } from '../../schema';
import { IEEE_802 } from './sources';

export const addresses: Topic = {
  id: 'addresses',
  category: 'networks',
  title: 'MAC, IP and port: three kinds of address',
  level: 1,
  definition: 'Data on a network is addressed three times: a MAC address names the network interface on the local link, an IP address names the host anywhere on the internet, and a port number names the program on that host that should get the data.',
  why: 'Almost every network question is about one of these three: is it the right device on the cable, the right host on the internet, or the right program on the host? Knowing which layer uses which address explains why MAC addresses change at every router while IP addresses stay, and why one server can run a web server and a mail server at once.',
  sections: [
    {
      heading: 'One packet, three addresses',
      blocks: [
        {
          kind: 'text',
          text: 'When a browser sends a request to a web server, the data is wrapped three times on its way down the layers. The TCP header carries source and destination ports, the IP header source and destination IP addresses, and the Ethernet header source and destination MAC addresses. Each layer reads only its own address.',
        },
        {
          kind: 'table',
          caption: 'The three addresses compared',
          columns: ['Address', 'Layer', 'Size', 'Names', 'Valid', 'Example'],
          rows: [
            ['MAC address', '2 (link)', '48 bits', 'A network interface', 'On one link (one LAN segment)', '00-00-5E-00-53-01'],
            ['IPv4 address', '3 (network)', '32 bits', 'An interface of a host, inside a network', 'End to end, across all networks', '192.0.2.10'],
            ['IPv6 address', '3 (network)', '128 bits', 'An interface of a host, inside a network', 'End to end, across all networks', '2001:db8::10'],
            ['Port number', '4 (transport)', '16 bits', 'A program (a socket) on a host', 'On one host, for TCP or UDP', '443'],
          ],
        },
        {
          kind: 'text',
          text: 'A good picture is a letter to an office building: the IP address is the street address that every post office along the way reads, the port is the room number that only matters once the letter is in the building, and the MAC address is the label each courier sticks on for the next leg of the trip and removes at the next depot.',
        },
      ],
    },
    {
      heading: 'MAC addresses',
      blocks: [
        {
          kind: 'text',
          text: 'A MAC address is written as six octets in hexadecimal. The manufacturer of a network card assigns it from a block registered with the IEEE; the first three octets of that block (the OUI) name the manufacturer. Two bits of the first octet are special: one marks group (multicast) addresses, the other locally administered addresses set by software, as phones do when they pick a random address per Wi-Fi network.',
        },
        {
          kind: 'text',
          text: 'A MAC address has no structure that says where a device is. That is fine within one LAN, where switches learn which port leads to which address, but it could never be used to find a host on the other side of the world. That is the job of the IP address.',
        },
      ],
    },
    {
      heading: 'IP addresses',
      blocks: [
        {
          kind: 'text',
          text: 'An IP address has two parts: a network prefix that names the network, and a host part that names the interface inside it. The prefix length says where the split is: in 192.0.2.10/24 the first 24 bits (192.0.2) are the network, the last 8 bits (10) the host. Routers only look at prefixes; that is what makes routing across millions of networks possible.',
        },
        {
          kind: 'text',
          text: 'IP addresses are assigned by whoever runs the network, usually automatically with DHCP (IPv4) or SLAAC and DHCPv6 (IPv6). A laptop that moves from home to the office keeps its MAC address but gets a new IP address, because it is now in a different network.',
        },
        {
          kind: 'table',
          caption: 'Who an IP packet is for',
          columns: ['Kind', 'Delivered to', 'Example'],
          rows: [
            ['Unicast', 'One interface', '192.0.2.10'],
            ['Broadcast (IPv4 only)', 'Every host in the local network', '255.255.255.255, or the last address of the subnet'],
            ['Multicast', 'Every host that joined a group', '224.0.0.251 for mDNS, ff02::1 for all IPv6 nodes on the link'],
            ['Loopback', 'The host itself, never leaves it', '127.0.0.1, ::1'],
          ],
        },
      ],
    },
    {
      heading: 'Port numbers',
      blocks: [
        {
          kind: 'text',
          text: 'Once a packet has reached the right host, the operating system has to hand it to the right program. TCP and UDP carry a 16-bit source and destination port for this. Servers listen on fixed, well-known ports (443 for HTTPS, 53 for DNS, 22 for SSH); clients use a temporary port that the operating system picks for each connection.',
        },
        {
          kind: 'text',
          text: 'Ports of TCP and UDP are separate: TCP port 53 and UDP port 53 are two different things, both used by DNS. Ports belong to the transport protocol, not to IP; ICMP, for example, has no ports at all.',
        },
      ],
    },
    {
      heading: 'How they are tied together',
      blocks: [
        {
          kind: 'list',
          items: [
            'Name to IP address: DNS turns www.example.com into an IP address before anything is sent.',
            'IP address to MAC address: ARP (IPv4) or Neighbor Discovery (IPv6) finds the MAC address of the next hop on the local link.',
            'Port to program: the operating system keeps a table of which program owns which port.',
          ],
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A MAC address travels with the packet to the server.', truth: 'It is only valid on one link. Every router removes the Ethernet header and writes a new one with its own MAC address as source, so the server never sees the MAC address of a client outside its own network.' },
    { myth: 'An IP address identifies a computer.', truth: 'It identifies an interface in a network. A computer with Wi-Fi and Ethernet has two, a server can have many, and the same laptop gets a different address in every network it joins. Behind NAT, many devices share one public address.' },
    { myth: 'A port is a physical connector on the device.', truth: 'Switch ports are physical, but a TCP or UDP port is just a 16-bit number in a header that the operating system uses to find the right program. The same word means two different things.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ip addr', shows: 'Every interface with its MAC address (link/ether) and its IPv4 and IPv6 addresses with prefix length.' },
      { os: 'Linux', command: 'ss -tln', shows: 'The TCP ports on which programs listen, with the local address.' },
      { os: 'Windows', command: 'ipconfig /all', shows: 'Each adapter with its physical (MAC) address, IP addresses, subnet mask and gateway.' },
      { os: 'Windows', command: 'netstat -an', shows: 'Open connections and listening ports with local and remote address and port.' },
      { os: 'macOS', command: 'ifconfig en0', shows: 'MAC address (ether) and IP addresses (inet, inet6) of the first interface.' },
    ],
    numbers: [
      { label: 'MAC address', value: '48 bits, 6 octets' },
      { label: 'IPv4 address', value: '32 bits, about 4.3 billion addresses' },
      { label: 'IPv6 address', value: '128 bits' },
      { label: 'Port number', value: '16 bits, 0 to 65535', note: 'port 0 is reserved' },
    ],
    examples: [
      'A web server at 192.0.2.10 runs HTTPS on port 443 and SSH on port 22: one IP address, two ports, two programs.',
      'Behind a home router, every device has its own private IP address, but all of them appear on the internet with the router\'s one public address.',
    ],
  },
  terms: [
    { term: 'IP address', definition: 'The address of an interface in an IP network, made of a network prefix and a host part, and valid end to end.' },
    { term: 'Network prefix', definition: 'The leading bits of an IP address that name its network, written with a prefix length such as /24.' },
    { term: 'Port number', definition: 'A 16-bit number in the TCP or UDP header that names the program on a host that sends or receives the data.' },
    { term: 'Unicast', definition: 'Delivery to exactly one receiver, as opposed to broadcast (all hosts in a network) and multicast (a group of hosts).' },
    { term: 'Loopback address', definition: 'An address that always means the host itself, such as 127.0.0.1 or ::1; packets to it never leave the machine.' },
  ],
  related: [{ topic: 'nic' }, { topic: 'local-delivery' }, { topic: 'sockets' }, { protocol: 'arp' }, { protocol: 'ipv4' }, { protocol: 'ipv6' }, { entry: 'subnet' }, { entry: 'ports' }],
  sources: [
    IEEE_802('Clause 8', 'MAC address structure, OUI, group and local bits'),
    { rfc: 9542, section: '2.1', note: 'MAC addresses, documentation range 00-00-5E-00-53-00 to 00-00-5E-00-53-FF' },
    { rfc: 791, section: '2.3', note: 'IPv4 addressing' },
    { rfc: 4291, section: '2', note: 'IPv6 address types and text form' },
    { rfc: 4632, section: '3.1', note: 'prefixes and prefix length (CIDR)' },
    { rfc: 5737, note: 'IPv4 documentation addresses' },
    { rfc: 3849, note: 'IPv6 documentation prefix' },
    { rfc: 9293, section: '3.1', note: 'TCP ports in the header' },
    { rfc: 768, note: 'UDP ports' },
    { rfc: 6335, section: '6', note: 'port number ranges' },
    { rfc: 1122, section: '3.2.1.3', note: 'loopback and broadcast addresses' },
  ],
  quiz: [
    {
      id: 'which-changes',
      prompt: 'A packet travels from a laptop through three routers to a server. Which addresses in it are the same at the server as at the laptop (without NAT)?',
      options: ['The MAC addresses', 'The IP addresses and ports', 'Only the ports', 'None of them'],
      answer: 1,
      explanation: 'IP addresses and ports are end to end. The Ethernet header, with the MAC addresses, is rebuilt by every router for the next link.',
    },
    {
      id: 'two-programs',
      prompt: 'A server with one IP address runs a web server and a mail server. How does the operating system know which program gets an incoming packet?',
      options: ['By the MAC address', 'By the destination port number', 'By the TTL', 'By the source IP address'],
      answer: 1,
      explanation: 'The destination port (443 for HTTPS, 25 for SMTP) tells the operating system which listening program the data is for.',
    },
    {
      id: 'move',
      prompt: 'A laptop moves from the home network to the office network. What usually changes?',
      options: ['Its MAC address', 'Its IP address', 'Both', 'Neither'],
      answer: 1,
      explanation: 'The IP address belongs to the network, so the office assigns a new one. The MAC address belongs to the interface and stays, unless the operating system randomizes it per network.',
    },
    {
      id: 'prefix',
      prompt: 'In 192.0.2.10/24, which part names the network?',
      options: ['192.0.2', '10', '192', 'The whole address'],
      answer: 0,
      explanation: 'The prefix length /24 means the first 24 bits, the first three octets, are the network prefix. The last octet is the host part.',
    },
  ],
};
