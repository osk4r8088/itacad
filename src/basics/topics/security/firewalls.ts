import type { Topic } from '../../schema';

const NIST_FW = { spec: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy (2009)', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' };

export const firewalls: Topic = {
  id: 'firewalls',
  category: 'security',
  title: 'Firewalls and network segmentation',
  level: 2,
  definition: 'A firewall checks every packet or connection against an ordered list of rules and lets it pass or blocks it. Network segmentation splits a network into zones, such as internet, DMZ and internal network, and puts a firewall between them, so that each zone can reach only what it needs.',
  why: 'Most networks are protected less by any single device than by which connections are possible at all. Knowing how rules are evaluated, what a stateful firewall remembers and how zones limit the damage after a break-in explains why a server cannot be reached, why one rule too many opens a hole, and why an attacker on one laptop should not reach the database.',
  sections: [
    {
      heading: 'Rules, order and the default',
      blocks: [
        {
          kind: 'text',
          text: 'A rule names what it matches and what to do: source and destination address, protocol, destination port, often the interface or direction, and an action such as accept or drop. Most firewalls go through the rules from top to bottom and apply the first rule that matches; whatever no rule matches gets the default policy at the end.',
        },
        {
          kind: 'table',
          caption: 'Rules for a web server in a DMZ, first match wins',
          columns: ['#', 'Source', 'Destination', 'Protocol and port', 'Action'],
          rows: [
            ['1', 'Admin network 10.0.9.0/24', 'Web server 192.0.2.80', 'TCP 22 (SSH)', 'Accept'],
            ['2', 'Any', 'Web server 192.0.2.80', 'TCP 443 (HTTPS)', 'Accept'],
            ['3', 'Web server 192.0.2.80', 'Database 10.0.5.20', 'TCP 5432', 'Accept'],
            ['4', 'Any', 'Any', 'Any', 'Drop (default deny)'],
          ],
        },
        {
          kind: 'text',
          text: 'Order matters. A broad rule placed early shadows every narrower rule below it: if a rule "accept any to 192.0.2.80" stood first, the SSH rule would never decide anything, and SSH would be open to the world. A good rule set starts with the most specific rules, ends with a default deny, and allows only what is needed.',
        },
        {
          kind: 'note',
          text: 'The firewall rule evaluator in Explore and understand runs packets through a rule set like this one, step by step, and lets you reorder the rules.',
        },
      ],
    },
    {
      heading: 'Stateless and stateful',
      blocks: [
        {
          kind: 'text',
          text: 'A stateless packet filter judges every packet on its own. To let a client in the office open web pages, it needs a rule for the outgoing requests and a second rule for the answers, which come back from port 443 to some ephemeral port. That second rule has to allow a wide range of ports, and an attacker can send packets that look like answers.',
        },
        {
          kind: 'text',
          text: 'A stateful firewall keeps a connection table (connection tracking). When a packet starts a new connection and a rule accepts it, the firewall records the connection; packets that belong to it, in both directions, pass without being checked against the rules again. A packet that claims to be an answer but belongs to no recorded connection is dropped. For UDP, which has no connections, the firewall treats packets between the same addresses and ports within a timeout as one connection.',
        },
        {
          kind: 'table',
          caption: 'Packet filter, stateful firewall and application firewall',
          columns: ['Kind', 'Decides by', 'Return traffic', 'Example'],
          rows: [
            ['Stateless packet filter', 'Headers of each packet alone', 'Needs its own rules', 'Router access lists, cloud network ACLs'],
            ['Stateful firewall', 'Headers plus the connection table', 'Allowed automatically', 'nftables, Windows Defender Firewall, cloud security groups'],
            ['Application firewall', 'Also the content of the application protocol', 'Allowed automatically', 'A web application firewall (WAF) in front of a website'],
          ],
        },
      ],
    },
    {
      heading: 'Drop or reject',
      blocks: [
        {
          kind: 'text',
          text: 'A blocked packet can be dropped silently or rejected with an answer: a TCP RST or an ICMP Destination Unreachable. To the client, a drop looks like a timeout and a reject like "connection refused". Rejecting is friendlier inside a company network, where it makes faults quick to diagnose; dropping is common towards the internet, where it gives scanners less information.',
        },
        {
          kind: 'text',
          text: 'Blocking all ICMP is a classic mistake. Path MTU Discovery depends on ICMP "fragmentation needed" (IPv4) and "packet too big" (IPv6) messages, and IPv6 cannot work at all without Neighbor Discovery, which is ICMPv6. Allow the ICMP types that the network needs, and filter the rest.',
        },
      ],
    },
    {
      heading: 'Zones and segmentation',
      blocks: [
        {
          kind: 'text',
          text: 'A flat network, where every device can reach every other one, turns one infected laptop into access to everything. Segmentation puts devices with similar trust and purpose into their own zone, usually its own VLAN and subnet, and routes all traffic between zones through a firewall with rules for exactly the connections that are needed.',
        },
        {
          kind: 'table',
          caption: 'Typical zones',
          columns: ['Zone', 'Contains', 'May reach'],
          rows: [
            ['Internet', 'Everyone', 'Only the public services in the DMZ'],
            ['DMZ', 'Servers the internet must reach: web, mail, VPN gateway', 'The few internal services they need, such as one database port'],
            ['Internal', 'Office clients', 'The internet through a proxy or the firewall, internal applications'],
            ['Server', 'Applications and databases', 'Each other only where needed'],
            ['Management', 'Admin access, switch and server management interfaces', 'Everything it manages; reachable only from admin workstations'],
          ],
        },
        {
          kind: 'text',
          text: 'Filtering applies in both directions. Ingress filtering decides what may come in; egress filtering decides what may go out, and stops malware on an internal host from reaching its control server or sending data out on an unusual port. Microsegmentation goes further and puts a firewall policy on every single workload, as host firewalls or cloud security groups do; it is a building block of zero trust.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A firewall at the edge keeps the network safe.', truth: 'It controls only the traffic that crosses it. Phishing, an infected laptop or a compromised VPN account start inside, where a flat network lets the attacker move freely. Segmentation and host firewalls limit that.' },
    { myth: 'Opening port 443 opens the server to attacks only on that port.', truth: 'It also opens everything the program behind the port can be made to do. The firewall allows the connection; whether a request is harmful is up to the application, or a web application firewall in front of it.' },
    { myth: 'More rules mean more security.', truth: 'Rule sets grow with exceptions nobody removes, and a broad rule hidden in the middle can shadow the rules below it. A short, reviewed rule set with a default deny is safer than a long one.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'sudo nft list ruleset', shows: 'All nftables tables, chains and rules, with the default policy of each chain.' },
      { os: 'Linux', command: 'sudo ufw status verbose', shows: 'On Ubuntu with ufw: the default policies and allowed ports.' },
      { os: 'Linux', command: 'sudo conntrack -L', shows: 'The connection tracking table of a stateful Linux firewall (from the conntrack-tools package).' },
      { os: 'Windows', command: 'Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction', shows: 'Each firewall profile with its default actions (PowerShell).' },
      { os: 'Windows', command: 'netsh advfirewall show allprofiles', shows: 'State and policy of the Domain, Private and Public profiles.' },
      { os: 'macOS', command: '/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate', shows: 'Whether the application firewall is on.' },
      { os: 'macOS', command: 'sudo pfctl -s rules', shows: 'The rules loaded into the pf packet filter.' },
    ],
    examples: [
      'A new web server cannot be reached: the rule for TCP 443 exists, but below a broader drop rule for the server\'s subnet, which matches first.',
      'In the cloud, a database gets a security group that accepts port 5432 only from the security group of the application servers, not from any address.',
    ],
  },
  terms: [
    { term: 'Firewall rule', definition: 'An entry of a rule set that matches packets by addresses, protocol and ports and names an action such as accept or drop.' },
    { term: 'Packet filter', definition: 'A firewall that judges each packet by its headers alone, without remembering connections.' },
    { term: 'Connection tracking', definition: 'The table in which a stateful firewall records open connections, so that their packets pass in both directions.' },
    { term: 'Demilitarized zone (DMZ)', definition: 'A network zone between the internet and the internal network for servers that must be reachable from outside.' },
    { term: 'Network segmentation', definition: 'Dividing a network into zones with firewalls between them, so each zone reaches only what it needs.' },
    { term: 'Egress filtering', definition: 'Filtering traffic that leaves a network or host, to limit what compromised systems can reach.' },
    { term: 'Web application firewall (WAF)', definition: 'A firewall that inspects HTTP requests to a web application and blocks known attack patterns.' },
  ],
  related: [{ entry: 'firewall' }, { topic: 'network-devices' }, { topic: 'least-privilege' }, { topic: 'sockets' }, { topic: 'private-addresses' }, { protocol: 'vlan' }, { protocol: 'icmp' }, { entry: 'ports' }],
  sources: [
    { ...NIST_FW, section: 'Section 2.1 (packet filtering, stateful inspection, application firewalls)' },
    { ...NIST_FW, section: 'Section 3 (firewall placement, DMZ and network architecture)' },
    { ...NIST_FW, section: 'Section 4 (firewall policy: default deny, ingress and egress filtering)' },
    { spec: 'NIST Special Publication 800-207: Zero Trust Architecture, August 2020', url: 'https://csrc.nist.gov/pubs/sp/800/207/final', note: 'microsegmentation as a deployment approach' },
    { rfc: 2827, note: 'ingress filtering against spoofed source addresses (BCP 38)' },
    { rfc: 4890, note: 'which ICMPv6 messages a firewall must let through' },
    { rfc: 1191, note: 'Path MTU Discovery depends on ICMP' },
    { spec: 'nftables wiki', url: 'https://wiki.nftables.org/', note: 'chains, rules, default policies, connection tracking on Linux' },
  ],
  quiz: [
    {
      id: 'first-match',
      prompt: 'A rule set has, in this order: "drop any to 192.0.2.0/24", then "accept any to 192.0.2.80 TCP 443". What happens to an HTTPS request to 192.0.2.80?',
      options: ['It is accepted by the second rule', 'It is dropped by the first rule, which matches first', 'The more specific rule wins automatically', 'It depends on the default policy'],
      answer: 1,
      explanation: 'With first match, the drop rule decides before the accept rule is reached. The accept rule has to move above it. (Routing works differently: there the longest prefix wins, not the first.)',
    },
    {
      id: 'stateful-return',
      prompt: 'An office client opens a web page through a stateful firewall that allows outgoing TCP 443. Is a separate rule needed for the answers?',
      options: ['Yes, for all ports above 1024', 'No: the answers belong to a recorded connection and pass automatically', 'Yes, for port 443 inbound', 'Only for the first answer'],
      answer: 1,
      explanation: 'The stateful firewall recorded the connection when the client opened it. Packets that belong to it pass in both directions.',
    },
    {
      id: 'dmz',
      prompt: 'Why does a public web server go into a DMZ instead of the internal network?',
      options: ['To make it faster', 'So that a break-in on the server does not give direct access to the internal network', 'Because the internet cannot reach internal addresses', 'To save IP addresses'],
      answer: 1,
      explanation: 'The DMZ is a zone of its own. If the exposed server is compromised, the firewall between DMZ and internal network still allows only the few connections the server needs.',
    },
    {
      id: 'drop-reject',
      prompt: 'A client gets a timeout when connecting, not "connection refused". What does that suggest?',
      options: ['A firewall drops the packets silently', 'The service is running', 'A firewall rejects with RST', 'DNS failed'],
      answer: 0,
      explanation: 'A drop gives no answer, so the client waits until it gives up. A reject sends RST or ICMP, and the client reports the connection as refused at once.',
    },
  ],
};
