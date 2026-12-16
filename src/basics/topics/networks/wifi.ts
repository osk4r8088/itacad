import type { Topic } from '../../schema';

export const wifi: Topic = {
  id: 'wifi',
  category: 'networks',
  title: 'Wireless LAN basics',
  level: 1,
  definition: 'A wireless LAN (Wi-Fi, IEEE 802.11) connects devices by radio to an access point, which bridges them to the wired network. All devices on one channel share the same radio medium and take turns, so a Wi-Fi network behaves very differently from a switched cable.',
  why: 'Most devices reach the network over Wi-Fi, and most complaints about "the network" are really about radio: distance, walls, crowded channels, old devices slowing down new ones. Knowing how bands, channels and the shared medium work explains why the advertised speed is never reached and what actually helps.',
  sections: [
    {
      heading: 'Access point, SSID and association',
      blocks: [
        {
          kind: 'text',
          text: 'An access point sends beacons several times per second that announce its network name, the SSID, and its capabilities. A device that wants to join picks a network, authenticates, and associates with the access point. From then on the access point forwards its frames to the wired LAN, where they look like any other Ethernet frame with the device\'s MAC address.',
        },
        {
          kind: 'text',
          text: 'Larger networks use many access points with the same SSID. Each radio has its own MAC address, the BSSID, and devices roam: they move their association to a stronger access point as they walk around. The decision to roam is made by the device, not by the network, which is why a laptop sometimes clings to a distant access point.',
        },
      ],
    },
    {
      heading: 'Bands and channels',
      blocks: [
        {
          kind: 'table',
          caption: 'The three Wi-Fi bands',
          columns: ['Band', 'Range through walls', 'Channels', 'Typical use'],
          rows: [
            ['2.4 GHz', 'Best', 'Few: only three 20 MHz channels that do not overlap (1, 6, 11 in most regions)', 'Older and simple devices, long distance; crowded in apartment buildings'],
            ['5 GHz', 'Medium', 'Many 20 MHz channels, combined to 40, 80 or 160 MHz', 'The usual band for laptops and phones'],
            ['6 GHz', 'Shortest', 'Many wide channels, up to 320 MHz with Wi-Fi 7', 'Wi-Fi 6E and 7 devices only; little interference'],
          ],
        },
        {
          kind: 'text',
          text: 'A channel is a slice of the band. Two networks on overlapping channels interfere with each other; two on the same channel share it and take turns. Wider channels carry more data but leave fewer channels to choose from, so in a crowded building a narrower channel can be faster in practice.',
        },
      ],
    },
    {
      heading: 'A shared medium',
      blocks: [
        {
          kind: 'text',
          text: 'On a switched cable, every device has its own full-duplex link. On a Wi-Fi channel, only one device can transmit at a time, the access point included. Before sending, a station listens; if the channel is busy, it waits a random time and tries again (CSMA/CA). Every frame to a single receiver is acknowledged, and lost frames are sent again.',
        },
        {
          kind: 'list',
          items: [
            'The capacity of a channel is shared by all devices on it, in both directions.',
            'A slow device, far away or old, needs more airtime for the same data and slows everyone down.',
            'Each device picks its data rate from the signal quality: close to the access point it uses complex modulations and high rates, far away it falls back to robust, slow ones.',
            'Real throughput is often half or less of the link rate the device shows, because of the shared medium, acknowledgements and retransmissions.',
          ],
        },
      ],
    },
    {
      heading: 'Generations and security',
      blocks: [
        {
          kind: 'table',
          caption: 'Wi-Fi generations',
          columns: ['Name', 'Standard', 'Bands', 'Notable for'],
          rows: [
            ['Wi-Fi 4', 'IEEE 802.11n', '2.4 and 5 GHz', 'Several antennas (MIMO), 40 MHz channels'],
            ['Wi-Fi 5', 'IEEE 802.11ac', '5 GHz', '80 and 160 MHz channels, downlink to several devices at once'],
            ['Wi-Fi 6', 'IEEE 802.11ax', '2.4 and 5 GHz', 'OFDMA: many devices served in one transmission, better in crowded places'],
            ['Wi-Fi 6E', 'IEEE 802.11ax', 'Adds 6 GHz', 'The new band'],
            ['Wi-Fi 7', 'IEEE 802.11be', '2.4, 5 and 6 GHz', '320 MHz channels, using several bands at once (multi-link operation)'],
          ],
        },
        {
          kind: 'text',
          text: 'Radio reaches everyone nearby, so Wi-Fi is encrypted. WPA2 uses AES and derives a fresh key per session from the password in a four-way handshake; WPA3 replaces the password step with SAE, which resists offline guessing of the password from a recorded handshake. In companies, WPA2 or WPA3 Enterprise logs in each user individually with 802.1X instead of one shared password. Open networks without encryption leave all traffic that is not otherwise encrypted, such as by TLS, readable to anyone in range.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A Wi-Fi 6 router with "up to 2400 Mbit/s" gives each device that speed.', truth: 'That is the maximum link rate of one device under ideal conditions, with the widest channel and the best signal. All devices share the channel, and real throughput is usually half or less.' },
    { myth: 'More transmit power at the access point fixes bad coverage.', truth: 'The connection works in both directions. A phone with a weak transmitter still cannot be heard by a loud access point far away. More access points closer to the devices help; more power mostly adds interference for the neighbours.' },
    { myth: 'Hiding the SSID makes a network secure.', truth: 'Devices that know the network still call its name in their probe requests, and any capture shows it. Security comes from WPA2 or WPA3 with a strong password, not from hiding the name.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'iw dev wlan0 link', shows: 'The connected SSID, BSSID, frequency, signal strength and current bit rates (replace wlan0 with your interface from iw dev).' },
      { os: 'Linux', command: 'nmcli dev wifi list', shows: 'Networks in range with channel, rate, signal and security.' },
      { os: 'Windows', command: 'netsh wlan show interfaces', shows: 'SSID, BSSID, radio type, channel, receive and transmit rate, and signal quality.' },
      { os: 'Windows', command: 'netsh wlan show networks mode=bssid', shows: 'Every access point in range with its channel and signal.' },
      { os: 'macOS', command: 'system_profiler SPAirPortDataType', shows: 'The current network with channel, band and width, signal and noise, and other networks nearby.' },
    ],
    numbers: [
      { label: 'Good signal for calls and video', value: 'about -67 dBm or stronger', note: 'a common planning value; -80 dBm and below is barely usable' },
      { label: 'Non-overlapping 20 MHz channels at 2.4 GHz', value: '3 (1, 6, 11)', note: 'in most regions' },
      { label: 'Maximum SSID length', value: '32 octets' },
    ],
    examples: [
      'In an apartment building, the 2.4 GHz band shows dozens of networks; moving to 5 or 6 GHz often helps more than a new router.',
      'A meeting room with 30 laptops on one access point is slow although each laptop shows a high link rate: they all share one channel.',
    ],
  },
  terms: [
    { term: 'Wi-Fi', definition: 'Wireless LAN technology based on IEEE 802.11; Wi-Fi is the brand name of the Wi-Fi Alliance.' },
    { term: 'SSID', definition: 'Service set identifier: the name of a wireless network, up to 32 octets, announced in beacons.' },
    { term: 'BSSID', definition: 'The MAC address of one access point radio, which identifies it among all radios with the same SSID.' },
    { term: 'Wi-Fi channel', definition: 'A slice of a frequency band that one wireless network uses; networks on overlapping channels interfere.' },
    { term: 'CSMA/CA', definition: 'Carrier sense multiple access with collision avoidance: listen before sending, and wait a random time when the channel is busy.' },
    { term: 'Roaming', definition: 'A wireless device moving its association from one access point to another with the same SSID.' },
    { term: 'WPA3', definition: 'The current Wi-Fi security standard; its SAE handshake protects the password against offline guessing.' },
  ],
  related: [{ topic: 'network-devices' }, { topic: 'nic' }, { topic: 'bandwidth-latency' }, { topic: 'symmetric-asymmetric' }, { entry: 'layers' }],
  sources: [
    { spec: 'IEEE 802.11-2020, Wireless LAN', section: 'Clause 4 (architecture: BSS, ESS, access point), Clause 10.3 (distributed coordination function, CSMA/CA) and Clause 12 (security, four-way handshake, SAE)' },
    { spec: 'IEEE 802.11ax-2021 (high efficiency WLAN)', note: 'Wi-Fi 6 and 6E' },
    { spec: 'IEEE 802.11be (extremely high throughput)', note: 'Wi-Fi 7: 320 MHz channels, multi-link operation' },
    { spec: 'Wi-Fi Alliance: WPA3 Specification', note: 'SAE, required for networks in the 6 GHz band' },
    { spec: 'Wi-Fi Alliance: generational naming (Wi-Fi 4, 5, 6, 6E, 7)', note: 'the names mapped to the IEEE amendments' },
    { spec: 'IEEE 802.1X-2020, Port-Based Network Access Control', note: 'individual login in WPA2 and WPA3 Enterprise' },
  ],
  quiz: [
    {
      id: 'shared',
      prompt: 'Ten laptops are connected to one access point on the same channel. What happens when all download at once?',
      options: ['Each gets the full link rate', 'They take turns on the shared channel and share its capacity', 'The access point opens ten channels', 'Only the first laptop gets data'],
      answer: 1,
      explanation: 'A Wi-Fi channel is one shared medium. Only one device transmits at a time, so all of them share the capacity.',
    },
    {
      id: 'channels',
      prompt: 'Which three 20 MHz channels at 2.4 GHz do not overlap in most regions?',
      options: ['1, 2, 3', '1, 6, 11', '36, 40, 44', '1, 7, 13'],
      answer: 1,
      explanation: 'Channels are 5 MHz apart but 20 MHz wide, so only every fifth one is clear of its neighbours: 1, 6 and 11. 36, 40 and 44 are 5 GHz channels.',
    },
    {
      id: 'slow-device',
      prompt: 'An old device far from the access point uses a very low data rate. How does that affect the other devices?',
      options: ['Not at all', 'It needs more airtime for its data, which leaves less for everyone else', 'It makes the others faster', 'It disconnects them'],
      answer: 1,
      explanation: 'Airtime is the shared resource. A device that sends slowly occupies the channel longer for the same amount of data.',
    },
    {
      id: 'wpa3',
      prompt: 'What does WPA3 improve over WPA2 for a network with a shared password?',
      options: ['It hides the SSID', 'Its SAE handshake prevents guessing the password offline from a recorded handshake', 'It removes encryption for speed', 'It needs no password'],
      answer: 1,
      explanation: 'With WPA2, a recorded four-way handshake lets an attacker test passwords offline. SAE in WPA3 forces every guess to be an online attempt with the network.',
    },
  ],
};
