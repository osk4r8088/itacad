import type { Topic } from '../../schema';

export const cabling: Topic = {
  id: 'cabling',
  category: 'networks',
  title: 'Cables, fiber and Power over Ethernet',
  level: 1,
  definition: 'Wired networks run over twisted-pair copper cables with RJ45 plugs or over optical fiber. The cable category decides which Ethernet speeds work over which length, fiber carries light over far longer distances, and Power over Ethernet sends electrical power over the same copper cable as the data.',
  why: 'A cable that is too long, of the wrong category or badly terminated gives errors and slow links that look like software problems. Knowing the limits of copper and fiber, and what PoE can power, helps to plan a network, read a link speed and find the cause of a link that will not come up.',
  sections: [
    {
      heading: 'Twisted pair copper',
      blocks: [
        {
          kind: 'text',
          text: 'An Ethernet cable has four pairs of copper wires; each pair is twisted so that interference from outside affects both wires equally and cancels out. The plug is an 8-pin modular connector, commonly called RJ45. Gigabit and faster Ethernet use all four pairs in both directions at once.',
        },
        {
          kind: 'text',
          text: 'A copper link may be at most 100 meters long: 90 meters of fixed cable in the wall and up to 10 meters of patch cords at both ends. The cable category says up to which frequency the cable is specified, and so which speeds it carries.',
        },
        {
          kind: 'table',
          caption: 'Cable categories and Ethernet speeds',
          columns: ['Category', 'Specified up to', 'Carries over 100 m', 'Notes'],
          rows: [
            ['Cat 5e', '100 MHz', '1 Gbit/s, 2.5 Gbit/s', 'Still common in older buildings'],
            ['Cat 6', '250 MHz', '1 Gbit/s, 2.5 and 5 Gbit/s', '10 Gbit/s only up to about 55 m'],
            ['Cat 6A', '500 MHz', '10 Gbit/s', 'The usual choice for new installations'],
            ['Cat 8', '2000 MHz', 'Not specified for 100 m', '25 and 40 Gbit/s up to 30 m, for data center racks'],
          ],
        },
      ],
    },
    {
      heading: 'Optical fiber',
      blocks: [
        {
          kind: 'text',
          text: 'Fiber carries light in a glass core. It is immune to electrical interference, does not connect the electrical ground of two buildings, and reaches much further than copper. Each link usually uses two fibers, one per direction.',
        },
        {
          kind: 'table',
          caption: 'Multimode and single-mode fiber',
          columns: ['Kind', 'Core', 'Light source', 'Reach at 10 Gbit/s', 'Typical use'],
          rows: [
            ['Multimode (OM3, OM4)', '50 µm, light takes many paths', 'Cheap lasers at 850 nm', 'About 300 m (OM3) to 400 m (OM4)', 'Inside buildings and data centers'],
            ['Single-mode (OS2)', 'About 9 µm, one path', 'Lasers at 1310 or 1550 nm', '10 km and far more with suitable optics', 'Between buildings, campuses, providers'],
          ],
        },
        {
          kind: 'text',
          text: 'Switches and servers take fiber through pluggable transceivers: small modules (SFP, SFP+, QSFP) that hold the laser and receiver and plug into a port. The transceiver decides speed, fiber type and reach, so the same switch port can take a short-range module today and a long-range one tomorrow. Both ends must match. For a few meters inside a rack, direct attach copper cables with fixed modules at both ends are cheaper.',
        },
      ],
    },
    {
      heading: 'Power over Ethernet',
      blocks: [
        {
          kind: 'text',
          text: 'Power over Ethernet (PoE) lets a switch supply devices through the network cable: access points, IP phones, cameras. Before it switches power on, the switch checks for a signature that only a PoE device presents, so a normal laptop on the same port is safe. The device then announces its class, and the switch reserves power from its budget.',
        },
        {
          kind: 'table',
          caption: 'PoE types',
          columns: ['Standard', 'Type', 'Power at the switch port', 'Power at the device', 'Example devices'],
          rows: [
            ['IEEE 802.3af', 'Type 1', '15.4 W', '12.95 W', 'IP phones, simple cameras'],
            ['IEEE 802.3at (PoE+)', 'Type 2', '30 W', '25.5 W', 'Access points, cameras with pan and tilt'],
            ['IEEE 802.3bt', 'Type 3', '60 W', '51 W', 'Large access points, small displays'],
            ['IEEE 802.3bt', 'Type 4', '90 W', '71.3 W', 'Displays, thin clients, lighting'],
          ],
        },
        {
          kind: 'text',
          text: 'The difference between the two power columns is lost in the cable over 100 meters. A switch rarely has enough budget to give every port the maximum at once, which is the first thing to check when PoE devices keep restarting.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A Cat 6 cable always carries 10 Gbit/s.', truth: 'Only up to about 55 meters, and only if the whole link, including wall outlets and patch cords, meets the category. For 10 Gbit/s over the full 100 meters, Cat 6A is needed.' },
    { myth: 'Fiber is always faster than copper.', truth: 'Speed depends on the transceivers at both ends, not on the medium alone. Fiber\'s advantages are reach, immunity to interference and electrical separation; over a few meters, copper reaches the same speeds.' },
    { myth: 'PoE can damage devices that do not support it.', truth: 'Standard PoE switches on power only after detecting a valid PoE signature on the port. Non-standard "passive" injectors that always apply power are a different matter.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ethtool eth0', shows: 'Negotiated speed and duplex, port type (twisted pair or fiber) and whether a link is detected.' },
      { os: 'Linux', command: 'ethtool -m eth0', shows: 'For a port with a transceiver: its type, vendor, wavelength and the light levels it measures, where the module supports it.' },
      { os: 'Windows', command: 'Get-NetAdapter | Select-Object Name, LinkSpeed, MediaType', shows: 'Link speed and media type of each adapter (PowerShell).' },
      { os: 'macOS', command: 'ifconfig en0 | grep media', shows: 'The negotiated media type and speed of a wired interface, for example 1000baseT full-duplex.' },
    ],
    numbers: [
      { label: 'Maximum copper channel length', value: '100 m', note: '90 m fixed cable plus 10 m of patch cords' },
      { label: 'Multimode fiber at 10 Gbit/s (10GBASE-SR)', value: 'about 300 to 400 m', note: 'depends on OM3 or OM4' },
      { label: 'Single-mode fiber at 10 Gbit/s (10GBASE-LR)', value: '10 km' },
      { label: 'PoE+ power at the device', value: '25.5 W' },
    ],
    examples: [
      'A link that comes up at 100 Mbit/s instead of 1 Gbit/s usually has a broken wire in one of the pairs that gigabit needs; auto-negotiation falls back to the speed that still works.',
      'A new Wi-Fi 6 access point that needs more than 30 W stays in a reduced mode on a PoE+ switch port.',
    ],
  },
  terms: [
    { term: 'Twisted pair', definition: 'A copper cable whose wires are twisted in pairs to cancel interference; the usual Ethernet cable with RJ45 plugs.' },
    { term: 'Cable category', definition: 'The class of a twisted-pair cable, such as Cat 6A, which states the frequency it is specified for and so the speeds it carries.' },
    { term: 'Optical fiber', definition: 'A glass fiber that carries data as light, over long distances and immune to electrical interference.' },
    { term: 'Single-mode fiber', definition: 'Fiber with a thin core in which light travels on one path, for distances of kilometers.' },
    { term: 'Multimode fiber', definition: 'Fiber with a wider core in which light takes many paths, for distances of a few hundred meters.' },
    { term: 'Transceiver', definition: 'A pluggable module, such as an SFP, that sends and receives the signal of a switch or network card port.' },
    { term: 'Power over Ethernet (PoE)', definition: 'Supplying electrical power to a device over its Ethernet cable, after the switch detects that the device supports it.' },
  ],
  related: [{ topic: 'nic' }, { topic: 'network-devices' }, { topic: 'power' }, { topic: 'wifi' }, { entry: 'layers' }],
  sources: [
    { spec: 'IEEE 802.3-2022, Ethernet', section: 'Clause 40 (1000BASE-T), Clause 55 (10GBASE-T), Clause 126 (2.5GBASE-T and 5GBASE-T), Clause 113 (25GBASE-T and 40GBASE-T)', note: 'speeds over twisted pair and their reach' },
    { spec: 'IEEE 802.3-2022, Ethernet', section: 'Clause 52 (10GBASE-SR and 10GBASE-LR)', note: 'reach over multimode and single-mode fiber' },
    { spec: 'IEEE 802.3-2022, Ethernet', section: 'Clause 33 (Power over Ethernet, Types 1 and 2) and Clause 145 (Types 3 and 4)', note: 'detection, classification and power levels' },
    { spec: 'ANSI/TIA-568.2-D, Balanced Twisted-Pair Telecommunications Cabling and Components Standard', note: 'cable categories and the 100 m channel' },
    { spec: 'ISO/IEC 11801-1:2017, Generic cabling for customer premises', note: 'cabling classes and fiber categories OM3, OM4, OS2' },
  ],
  quiz: [
    {
      id: 'length',
      prompt: 'What is the maximum length of a twisted-pair Ethernet link?',
      options: ['30 m', '100 m', '500 m', '2 km'],
      answer: 1,
      explanation: 'A channel may be 100 meters: 90 meters of fixed cable and 10 meters of patch cords. Longer distances need a switch in between or fiber.',
    },
    {
      id: 'cat6a',
      prompt: 'An office needs 10 Gbit/s to desks up to 90 meters from the switch. Which cable category is needed?',
      options: ['Cat 5e', 'Cat 6', 'Cat 6A', 'Any category works'],
      answer: 2,
      explanation: 'Cat 6 carries 10GBASE-T only to about 55 meters. Cat 6A is specified for 10 Gbit/s over the full 100 meters.',
    },
    {
      id: 'buildings',
      prompt: 'Two buildings 2 km apart need a 10 Gbit/s link. What fits?',
      options: ['Cat 8 copper', 'Multimode fiber', 'Single-mode fiber with long-range transceivers', 'Wi-Fi 7'],
      answer: 2,
      explanation: 'Copper ends at 100 meters and multimode fiber at a few hundred meters at this speed. Single-mode fiber with 10GBASE-LR optics reaches 10 km.',
    },
    {
      id: 'poe-budget',
      prompt: 'Several access points on a PoE switch keep restarting when all are busy. What should be checked first?',
      options: ['The DNS server', 'The switch\'s total PoE budget against what the devices draw', 'The Wi-Fi channel', 'The MAC address table'],
      answer: 1,
      explanation: 'A switch can supply only a limited total. When the devices draw more than the budget, the switch cuts power to some ports.',
    },
  ],
};
