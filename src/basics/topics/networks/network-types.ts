import type { Topic } from '../../schema';
import { IEEE_802 } from './sources';

export const networkTypes: Topic = {
  id: 'network-types',
  category: 'networks',
  title: 'Networks and topologies',
  level: 1,
  definition: 'A network is a set of devices that can exchange data over shared links. Networks are told apart by their reach (a local area network in one building, a wide area network across cities) and by their topology, the pattern in which devices and links are connected.',
  why: 'Every networking term, from MAC address to BGP, belongs to a certain kind of network. Knowing whether you are inside one local network, crossing a provider\'s network or travelling between providers tells you which devices, addresses and protocols are involved, and where a problem can sit.',
  sections: [
    {
      heading: 'Local and wide area networks',
      blocks: [
        {
          kind: 'text',
          text: 'A local area network (LAN) connects devices in a limited area: a home, an office floor, a data center hall. The devices reach each other directly over Ethernet or Wi-Fi, through switches and access points, and one organization owns all of it. Inside a LAN, frames are delivered by MAC address.',
        },
        {
          kind: 'text',
          text: 'A wide area network (WAN) connects places that are far apart: branch offices, cities, countries. Its links are usually rented from a provider (fiber, cable, DSL, mobile networks), and routers connect the LANs at each end to it. In a home, the router\'s WAN port is the one that leads to the provider.',
        },
        {
          kind: 'table',
          caption: 'Kinds of networks by reach',
          columns: ['Kind', 'Reach', 'Typical technology', 'Example'],
          rows: [
            ['PAN (personal area network)', 'A few meters', 'Bluetooth, USB', 'Headphones and a phone'],
            ['LAN (local area network)', 'A building or campus', 'Ethernet, Wi-Fi', 'The network at home or in an office'],
            ['MAN (metropolitan area network)', 'A city', 'Fiber rings, Metro Ethernet', 'A city network connecting schools'],
            ['WAN (wide area network)', 'Countries and continents', 'Leased lines, MPLS, the internet', 'A company network joining its branches'],
          ],
        },
      ],
    },
    {
      heading: 'Topologies',
      blocks: [
        {
          kind: 'text',
          text: 'The physical topology describes how cables and devices are connected; the logical topology describes how data flows. Early Ethernet used a bus: one coaxial cable that every device was attached to, so all devices shared the medium. Today\'s wired networks are stars: every device has its own cable to a switch port.',
        },
        {
          kind: 'table',
          caption: 'Common topologies',
          columns: ['Topology', 'Shape', 'Strength', 'Weakness'],
          rows: [
            ['Bus', 'All devices on one shared cable', 'Little cable', 'One break or one noisy device stops everyone; historic'],
            ['Ring', 'Each device connected to two neighbours', 'Predictable access', 'A break needs a second ring or a protocol to heal'],
            ['Star', 'All devices to one central switch', 'A broken cable affects one device', 'The center is a single point of failure'],
            ['Tree (hierarchical star)', 'Stars of stars: access, distribution, core switches', 'Scales to large buildings', 'Uplinks become bottlenecks'],
            ['Mesh', 'Many or all devices connected to each other', 'Many paths, survives failures', 'Many links; loops must be handled'],
          ],
        },
        {
          kind: 'text',
          text: 'Real networks mix them. A campus is a tree of switches with redundant uplinks, which forms loops; the Spanning Tree Protocol blocks some links so that frames cannot circle. The core of a provider network is a partial mesh of routers, and routing protocols such as OSPF pick the paths.',
        },
      ],
    },
    {
      heading: 'The internet: a network of networks',
      blocks: [
        {
          kind: 'text',
          text: 'The internet is not one network but tens of thousands of independent ones that agree to exchange traffic. Each network under one administration with one routing policy is an autonomous system (AS) with its own number: an internet service provider, a large company, a university, a cloud provider.',
        },
        {
          kind: 'list',
          items: [
            'Inside an autonomous system, an interior routing protocol such as OSPF finds paths between its own routers.',
            'Between autonomous systems, BGP announces which address blocks each one can reach, and every AS decides by its own policy which announcements it accepts and passes on.',
            'Networks meet at internet exchange points (IXPs), where many of them connect to one shared switching fabric, or over direct private links. Small providers pay larger ones for transit; networks of similar size often exchange traffic without payment (peering).',
          ],
        },
        {
          kind: 'text',
          text: 'A page request from home therefore crosses several networks: the home LAN, the access network of the provider, its core, perhaps a transit provider or an exchange point, and the network of the data center that hosts the server.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'The internet and the web are the same thing.', truth: 'The internet is the global network of networks that carries IP packets. The web is one application on top of it, using HTTP; mail, DNS, video calls and games use the internet without being part of the web.' },
    { myth: 'A star topology has no single point of failure.', truth: 'Each cable affects only one device, but the central switch affects all of them. Redundant switches and links remove that, and bring back loops that Spanning Tree or routing has to handle.' },
    { myth: 'The internet has a center that controls it.', truth: 'Every autonomous system runs its own network and decides with whom it exchanges routes. Coordination exists for numbers and names (IANA, the regional registries), but no central router or operator carries all traffic.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'traceroute -A example.com', shows: 'Every router on the path, with the autonomous system number that announces its address, so you can see where one network ends and the next begins.' },
      { os: 'Linux', command: 'ip -br addr', shows: 'Your interfaces and their addresses: usually one LAN interface, and on a router also a WAN interface.' },
      { os: 'Windows', command: 'tracert example.com', shows: 'The routers between you and the destination; the first one is your own router.' },
      { os: 'macOS', command: 'traceroute example.com', shows: 'The routers on the path, one line per hop.' },
    ],
    examples: [
      'An office network: desks and printers on access switches (star), access switches on two distribution switches (tree with redundant uplinks), a router and firewall towards the WAN.',
      'A home network: one box that is router, switch and access point at once, with one WAN port towards the provider.',
    ],
  },
  terms: [
    { term: 'Local area network (LAN)', definition: 'A network in a limited area, such as a building, in which devices reach each other directly over switches and access points.' },
    { term: 'Wide area network (WAN)', definition: 'A network that connects distant sites, usually over links rented from a provider.' },
    { term: 'Network topology', definition: 'The pattern in which the devices and links of a network are connected: bus, ring, star, tree or mesh.' },
    { term: 'Internet service provider (ISP)', definition: 'A company that connects customers and other networks to the internet.' },
    { term: 'Autonomous system (AS)', definition: 'A network under one administration with one routing policy, identified by an AS number and connected to others with BGP.' },
    { term: 'Internet exchange point (IXP)', definition: 'A place where many networks connect to a shared switching fabric to exchange traffic directly.' },
  ],
  related: [{ topic: 'network-devices' }, { topic: 'addresses' }, { protocol: 'stp' }, { protocol: 'ospf' }, { protocol: 'bgp' }, { entry: 'layers' }],
  sources: [
    IEEE_802(undefined, 'local and metropolitan area networks, the scope of the IEEE 802 standards'),
    { rfc: 1930, section: '3', note: 'definition of an autonomous system' },
    { rfc: 6793, note: 'four-octet AS numbers' },
    { rfc: 4271, section: '1', note: 'BGP between autonomous systems' },
    { rfc: 1122, section: '1.1.1', note: 'the internet as interconnected networks joined by gateways (routers)' },
    { spec: 'IEEE 802.1D-2004, MAC Bridges', section: 'Clause 17 (Rapid Spanning Tree Protocol)', note: 'blocking redundant links in a bridged LAN' },
  ],
  quiz: [
    {
      id: 'star-failure',
      prompt: 'In an office wired as a star, one patch cable breaks. Who is affected?',
      options: ['Everyone on the switch', 'Only the device on that cable', 'Every device on the floor', 'Nobody, the switch reroutes'],
      answer: 1,
      explanation: 'In a star, every device has its own cable to the switch. A broken cable cuts off that one device; only a failure of the switch itself affects all of them.',
    },
    {
      id: 'as',
      prompt: 'What is an autonomous system?',
      options: ['A router that configures itself', 'A network under one administration and routing policy, with its own AS number', 'A LAN without a default gateway', 'A data center that runs without staff'],
      answer: 1,
      explanation: 'An AS is one administrative network, such as a provider or a large company. BGP carries routes between autonomous systems; inside one, an interior protocol such as OSPF is used.',
    },
    {
      id: 'wan-port',
      prompt: 'A home router has four LAN ports and one WAN port. Where does the WAN port lead?',
      options: ['To the provider\'s network and from there to the internet', 'To the Wi-Fi access point', 'To a second home network', 'To the printer'],
      answer: 0,
      explanation: 'The LAN ports form the local network. The WAN port connects the router to the provider, which is where the wide area begins.',
    },
    {
      id: 'mesh',
      prompt: 'Why do networks with many redundant links need Spanning Tree or a routing protocol?',
      options: ['To encrypt traffic', 'To handle the loops that the extra links form, so traffic does not circle', 'To assign IP addresses', 'To count the devices'],
      answer: 1,
      explanation: 'Redundant links create loops. Switches would forward broadcasts around them forever, so Spanning Tree blocks some links; routers use routing protocols and the TTL to avoid and end loops.',
    },
  ],
};
