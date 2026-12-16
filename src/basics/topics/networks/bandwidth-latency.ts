import type { Topic } from '../../schema';

export const bandwidthLatency: Topic = {
  id: 'bandwidth-latency',
  category: 'networks',
  title: 'Bandwidth, latency and throughput',
  level: 1,
  definition: 'Bandwidth is how many bits per second a link can carry, latency is how long a bit takes to get from one end to the other, and throughput is the rate at which useful data actually arrives. A connection can be wide but slow to answer, or quick to answer but narrow.',
  why: 'A faster contract does not make a video call smoother or a website feel snappier when the delay is the problem, and a low ping does not help a large download on a narrow link. Telling the three apart, and knowing what limits each, is the base for judging any "the network is slow" complaint.',
  sections: [
    {
      heading: 'Three different numbers',
      blocks: [
        {
          kind: 'text',
          text: 'Picture a motorway. Bandwidth is the number of lanes: how many cars can pass per second. Latency is the time one car needs from entrance to exit. Throughput is how many cars really arrive per second, which depends on traffic, roadworks and how fast drivers dare to go. Adding lanes does not shorten the trip of a single car.',
        },
        {
          kind: 'table',
          caption: 'Bandwidth, latency and throughput',
          columns: ['Measure', 'Unit', 'Question it answers', 'Limited by'],
          rows: [
            ['Bandwidth', 'bit/s (Mbit/s, Gbit/s)', 'How much can the link carry at most?', 'The link technology: cable, radio, the contract'],
            ['Latency', 'ms or µs, often as round-trip time', 'How long until data arrives, or an answer comes back?', 'Distance, number of hops, queues in routers'],
            ['Throughput', 'bit/s', 'How fast does my transfer actually run?', 'The slowest link on the path, latency, packet loss, the sender\'s TCP window'],
          ],
        },
      ],
    },
    {
      heading: 'Where latency comes from',
      blocks: [
        {
          kind: 'list',
          items: [
            'Propagation: light in fiber covers about 200,000 km per second, so every kilometer adds about 5 microseconds. No upgrade can beat this.',
            'Serialization: putting a packet onto the wire takes time. 1500 bytes need 12 microseconds at 1 Gbit/s, but 1.2 milliseconds at 10 Mbit/s.',
            'Processing: each router looks up the route and forwards, usually in microseconds.',
            'Queuing: when a link is busy, packets wait in a buffer. Under load this is the part that grows, sometimes to hundreds of milliseconds when buffers are large (bufferbloat).',
          ],
        },
        {
          kind: 'text',
          text: 'Tools usually show the round-trip time (RTT): the time for a packet to go there and an answer to come back, which is what ping measures. Jitter is how much the delay varies from packet to packet, and packet loss is the share of packets that never arrive. Both matter more for calls and games than the average delay.',
        },
        {
          kind: 'figure',
          figure: 'latency',
          caption: 'A round trip in a local network and one across the Atlantic, next to the delays inside a computer. Stretch the scale to human time to compare them.',
        },
      ],
    },
    {
      heading: 'Why throughput is lower than bandwidth',
      blocks: [
        {
          kind: 'text',
          text: 'Headers take their share: on gigabit Ethernet with full-size packets, TCP delivers about 940 Mbit/s of payload, because every 1500-byte packet also carries Ethernet framing, an IP and a TCP header. The slowest link on the path sets the ceiling; a gigabit LAN does not help behind a 100 Mbit/s internet line.',
        },
        {
          kind: 'text',
          text: 'Latency limits throughput too. TCP may only have a certain amount of unacknowledged data in flight, its window. To fill a link, the window must hold the bandwidth-delay product: bandwidth times round-trip time. At 100 Mbit/s and 50 ms RTT that is 5 Mbit, about 625 KB in flight. A window of only 64 KiB would cap the same connection at about 10 Mbit/s, however wide the link. Modern systems scale the window automatically, but loss makes TCP shrink it again.',
        },
        {
          kind: 'note',
          text: 'The TCP congestion control model in Explore and understand shows how the window grows, meets the limit of the path and shrinks again, round trip by round trip.',
        },
      ],
    },
    {
      heading: 'What matters for which application',
      blocks: [
        {
          kind: 'table',
          caption: 'Needs of common applications',
          columns: ['Application', 'Most sensitive to', 'Rule of thumb'],
          rows: [
            ['Large downloads, backups', 'Bandwidth and loss', 'Latency hardly matters once the window is large enough'],
            ['Web pages', 'Latency', 'Many small requests, each costing round trips; HTTP/2 and HTTP/3 reduce them'],
            ['Video calls, VoIP', 'Latency, jitter and loss', 'One-way delay up to about 150 ms feels natural (ITU-T G.114); bandwidth needs are modest'],
            ['Online games', 'Latency and jitter', 'Tens of kilobits per second, but every millisecond of delay counts'],
            ['Video streaming', 'Sustained throughput', 'Buffers hide latency and short drops'],
          ],
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A faster internet plan lowers the ping.', truth: 'More bandwidth shortens serialization and can reduce queuing, but propagation and the number of hops stay. A 1 Gbit/s line to a server on another continent still has the RTT of that distance.' },
    { myth: 'A 100 Mbit/s line downloads 100 megabytes per second.', truth: 'Lines are sold in bits, files measured in bytes. 100 Mbit/s are at most 12.5 MB/s, and after headers about 11.5 to 12 MB/s.' },
    { myth: 'Throughput is the same as bandwidth when nothing else is running.', truth: 'Headers, the slowest link, the TCP window and packet loss all keep throughput below the link rate, even on an idle network.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ping -c 5 example.com', shows: 'Round-trip time of each packet, with minimum, average, maximum and deviation (jitter) at the end.' },
      { os: 'Linux', command: 'mtr example.com', shows: 'Latency and loss to every router on the path, updated continuously.' },
      { os: 'Linux', command: 'ss -ti', shows: 'For each TCP connection: rtt, congestion window (cwnd) and delivery rate as the kernel measures them.' },
      { os: 'Windows', command: 'ping -n 5 example.com', shows: 'Round-trip times, with minimum, maximum and average.' },
      { os: 'Windows', command: 'pathping example.com', shows: 'Latency and loss per hop, after a measuring period of a few minutes.' },
      { os: 'macOS', command: 'networkQuality', shows: 'Upload and download capacity and responsiveness under load, which reveals bufferbloat.' },
    ],
    numbers: [
      { label: 'Round trip in a local network', value: 'below 1 ms', note: 'Wi-Fi adds a few milliseconds and more jitter' },
      { label: 'Round trip within one country', value: 'about 5 to 30 ms', note: 'depends on distance and the access technology' },
      { label: 'Round trip Europe to the US east coast', value: 'about 70 to 90 ms' },
      { label: 'Round trip over a geostationary satellite', value: 'about 600 ms or more', note: 'the satellite is about 36,000 km up, twice there and back' },
      { label: 'Delay per kilometer of fiber', value: 'about 5 µs' },
    ],
    examples: [
      'A video call stutters although a speed test shows plenty of bandwidth: the cause is usually jitter or queuing delay while someone else uploads.',
      'Copying a large file between two data centers far apart runs far below the line rate until the TCP window is large enough for the bandwidth-delay product.',
    ],
  },
  terms: [
    { term: 'Bandwidth', definition: 'The maximum rate at which a link can carry data, in bits per second.' },
    { term: 'Latency', definition: 'The time data needs to get from one point to another; in networks often given as round-trip time.' },
    { term: 'Round-trip time (RTT)', definition: 'The time from sending a packet until the answer to it arrives, as ping measures it.' },
    { term: 'Throughput', definition: 'The rate at which useful data actually arrives, always at or below the bandwidth of the slowest link.' },
    { term: 'Jitter', definition: 'The variation in delay from one packet to the next.' },
    { term: 'Packet loss', definition: 'The share of packets that are sent but never arrive, for example because a full queue drops them.' },
    { term: 'Bandwidth-delay product', definition: 'Bandwidth times round-trip time: the amount of data that must be in flight to keep a link full.' },
  ],
  related: [{ entry: 'bandwidth' }, { entry: 'congestion' }, { entry: 'mtu' }, { topic: 'data-units' }, { topic: 'network-types' }, { protocol: 'tcp' }, { protocol: 'icmp' }, { protocol: 'http3' }],
  sources: [
    { rfc: 2681, note: 'round-trip delay metric' },
    { rfc: 7679, note: 'one-way delay metric' },
    { rfc: 3393, note: 'packet delay variation (jitter)' },
    { rfc: 7680, note: 'one-way loss metric' },
    { rfc: 7323, section: '1.1', note: 'the bandwidth-delay product and the 64 KiB window limit' },
    { rfc: 9293, section: '3.8.6', note: 'TCP window management' },
    { spec: 'ITU-T Recommendation G.114: One-way transmission time', url: 'https://www.itu.int/rec/T-REC-G.114', note: 'up to 150 ms one-way delay acceptable for most interactive applications' },
    { spec: 'IEEE 802.3-2022, Ethernet', section: 'Clause 3 (frame format) and Clause 4 (interpacket gap)', note: 'the framing overhead behind the 940 Mbit/s' },
  ],
  quiz: [
    {
      id: 'upgrade',
      prompt: 'A video call to a colleague on another continent has a noticeable delay. Would upgrading from 100 Mbit/s to 1 Gbit/s fix it?',
      options: ['Yes, ten times the bandwidth means a tenth of the delay', 'Mostly not: the delay comes from distance, which bandwidth does not change', 'Yes, but only for the upload', 'Only if the colleague upgrades too'],
      answer: 1,
      explanation: 'Propagation over thousands of kilometers of fiber costs tens of milliseconds each way. More bandwidth shortens serialization, which is already tiny for a call.',
    },
    {
      id: 'bdp',
      prompt: 'A link has 100 Mbit/s and an RTT of 50 ms. How much data must TCP have in flight to keep it full?',
      options: ['About 64 KiB', 'About 625 KB', 'About 5 GB', '100 Mbit'],
      answer: 1,
      explanation: 'The bandwidth-delay product is 100 Mbit/s times 0.05 s, which is 5 Mbit or 625 KB.',
    },
    {
      id: 'ping',
      prompt: 'What does ping report as "time=24 ms"?',
      options: ['The one-way delay to the server', 'The round-trip time of one echo request and reply', 'The download speed', 'The jitter'],
      answer: 1,
      explanation: 'Ping measures from sending the ICMP echo request until the echo reply arrives: a round trip.',
    },
    {
      id: 'calls',
      prompt: 'For a voice call, which matters most?',
      options: ['High bandwidth', 'Low latency, low jitter and little loss', 'A large TCP window', 'A large MTU'],
      answer: 1,
      explanation: 'Voice needs little bandwidth but suffers from delay, variation in delay and lost packets, which are heard as gaps or echo.',
    },
  ],
};
