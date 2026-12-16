import type { Topic } from '../../schema';

export const checksums: Topic = {
  id: 'checksums',
  category: 'data',
  title: 'Checksums and error detection',
  level: 2,
  definition: 'A checksum is a short value computed from a block of data and sent or stored with it. The receiver computes it again over what arrived; if the two differ, the data was damaged on the way. Parity bits, the Internet checksum and cyclic redundancy checks (CRCs) are the common kinds.',
  why: 'Bits flip: through noise on a cable, radio interference, failing memory or a worn disk. Every frame, packet and file format carries a check value for this, and nearly every header in the packet views has a checksum field. Knowing what each kind catches, and what it does not, explains why a corrupted download is noticed, why Ethernet drops frames silently, and why a checksum is no protection against an attacker.',
  sections: [
    {
      heading: 'Detecting a change',
      blocks: [
        {
          kind: 'text',
          text: 'The sender computes a check value over the data and appends it. The receiver repeats the computation over the received data and compares. Equal values mean the data is very likely intact; different values mean it certainly is not. The check value adds redundancy: a few extra bits that carry no new information but let the receiver test the rest.',
        },
        {
          kind: 'figure',
          figure: 'error-detection',
          caption: 'The four bytes of "Data" with three check values. Flip bits in the received copy, or pick an example, and see which method notices.',
        },
        {
          kind: 'text',
          text: 'Detection is not correction. When a check fails, the receiver usually throws the data away, and a higher layer asks for it again: TCP retransmits a lost segment, a download is restarted. Error-correcting codes go further and add enough redundancy to repair a few bad bits on the spot; ECC memory, RAID 6 and the forward error correction of fast Ethernet and Wi-Fi links work this way.',
        },
      ],
    },
    {
      heading: 'Three kinds of check',
      blocks: [
        {
          kind: 'table',
          caption: 'Parity, Internet checksum and CRC',
          columns: ['Method', 'Size', 'How it works', 'Catches', 'Misses', 'Used in'],
          rows: [
            ['Parity bit', '1 bit', 'Makes the number of ones even (or odd)', 'Any odd number of flipped bits', 'Any even number of flipped bits', 'Serial lines, old memory, RAID parity across disks'],
            ['Internet checksum', '16 bits', 'Adds the data as 16-bit words in ones\' complement and inverts the sum', 'Single flips and most small errors', 'Words swapped in order, changes that cancel out in the sum', 'IPv4 header, TCP, UDP, ICMP'],
            ['CRC-32', '32 bits', 'Divides the data, read as a polynomial, by a fixed generator polynomial; the remainder is the check', 'All single and double flips in any Ethernet frame, every burst up to 32 bits', 'About one in 4 billion random larger errors', 'Ethernet FCS, Wi-Fi, ZIP, PNG, storage'],
          ],
        },
        {
          kind: 'text',
          text: 'The Internet checksum is simple enough to compute fast in software, and it can be updated cheaply when a router changes one field, such as the TTL. The CRC is stronger, especially against bursts of neighbouring bad bits, which is what noise on a line produces, and is easy to compute in hardware as the bits stream past. That is why the network card checks the Ethernet FCS on every frame, while IP and TCP carry the lighter checksum.',
        },
      ],
    },
    {
      heading: 'Checks on the way of a packet',
      blocks: [
        {
          kind: 'list',
          items: [
            'Ethernet: a CRC-32 in the frame check sequence (FCS) at the end of every frame. A frame with a wrong FCS is dropped by the receiving card and counted as a CRC error; nobody is told.',
            'IPv4: a checksum over the header only, recomputed by every router because the TTL changes. IPv6 dropped it and relies on the link layer and the upper-layer checksums.',
            'TCP and UDP: a checksum over the header, the data and a pseudo-header with the IP addresses, so a packet delivered to the wrong address is also caught. A bad segment is discarded, and TCP retransmits it later.',
            'Applications: file formats, archives and downloads add their own checks, from CRC-32 in ZIP to SHA-256 hashes published next to a download.',
          ],
        },
        {
          kind: 'text',
          text: 'Several layers of checks are not redundant. Each covers a different stretch: the FCS protects only one link, and a router that corrupts a packet in its memory computes a fresh, correct FCS for the damaged data. Only the end-to-end checksum of TCP or UDP, or of the application, notices that.',
        },
      ],
    },
    {
      heading: 'Accidents, not attackers',
      blocks: [
        {
          kind: 'text',
          text: 'Checksums and CRCs are designed against random damage. Anyone who changes data on purpose can simply compute the new check value and replace the old one; for a CRC it is even easy to change data so that the CRC stays the same. Protection against deliberate changes needs a cryptographic hash published over a trusted channel, or a message authentication code or signature that uses a key, as TLS and SSH do for every record.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A matching checksum proves the data is correct.', truth: 'It shows the data is very likely unchanged by accident. Different data can have the same checksum, and an attacker can produce matching values on purpose. Only cryptographic hashes, MACs and signatures protect against that.' },
    { myth: 'With CRCs on every link, the TCP checksum is unnecessary.', truth: 'The link CRC is recomputed on every hop, so damage inside a router, a NIC or memory gets a valid new CRC. The end-to-end checksum catches what happens between the links.' },
    { myth: 'Wireshark shows bad TCP checksums, so packets are being corrupted.', truth: 'On the sending host, captures often see packets before the network card fills in the checksum (checksum offload). Only errors seen on the receiving side point to real corruption.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ip -s link show eth0', shows: 'Receive errors per interface; frames dropped for a bad FCS are among them (replace eth0 with your interface).' },
      { os: 'Linux', command: 'ethtool -S eth0 | grep -i crc', shows: 'The CRC error counter of the network card, where the driver reports it.' },
      { os: 'Linux', command: 'sha256sum file.iso', shows: 'The SHA-256 hash of a download, to compare with the one the publisher lists.' },
      { os: 'Windows', command: 'netstat -e', shows: 'Ethernet statistics with received and sent errors.' },
      { os: 'Windows', command: 'Get-FileHash file.iso', shows: 'The SHA-256 hash of a file (PowerShell).' },
      { os: 'macOS', command: 'netstat -I en0', shows: 'Packets and input errors (Ierrs) of an interface.' },
      { os: 'macOS', command: 'shasum -a 256 file.iso', shows: 'The SHA-256 hash of a file.' },
    ],
    numbers: [
      { label: 'Random error missed by a 16-bit checksum', value: 'about 1 in 65,536', note: 'for random damage; real error patterns can make it worse' },
      { label: 'Random error missed by CRC-32', value: 'about 1 in 4.3 billion', note: 'bursts up to 32 bits are always caught' },
    ],
    examples: [
      'A switch port whose CRC error counter keeps growing points to a bad cable, connector or transceiver on that link.',
      'Linux distributions publish SHA-256 sums of their images; a mismatch after download means the file is damaged or not the one published.',
    ],
  },
  terms: [
    { term: 'Checksum', definition: 'A short value computed from data and sent or stored with it, so that accidental changes can be detected.' },
    { term: 'Parity bit', definition: 'One extra bit that makes the number of ones even or odd; it detects any odd number of flipped bits.' },
    { term: 'Internet checksum', definition: 'The 16-bit ones\' complement sum used by IPv4, TCP, UDP and ICMP (RFC 1071).' },
    { term: 'Cyclic redundancy check (CRC)', definition: 'A check value computed as the remainder of a polynomial division; strong against bursts of errors and cheap in hardware.' },
    { term: 'Frame check sequence (FCS)', definition: 'The CRC-32 at the end of every Ethernet frame, checked by the receiving network card.' },
    { term: 'Error-correcting code', definition: 'Redundancy that lets the receiver not only detect but also repair a limited number of bad bits.' },
  ],
  related: [{ topic: 'hashing-encryption' }, { topic: 'number-systems' }, { topic: 'nic' }, { protocol: 'ipv4' }, { protocol: 'udp' }, { protocol: 'tcp' }, { entry: 'decoder' }, { entry: 'raid' }],
  sources: [
    { rfc: 1071, note: 'computing the Internet checksum' },
    { rfc: 1624, note: 'updating the checksum incrementally when a field changes' },
    { rfc: 791, section: '3.1', note: 'the IPv4 header checksum' },
    { rfc: 8200, section: '8.1', note: 'no header checksum in IPv6; the upper-layer checksum and its pseudo-header' },
    { rfc: 9293, section: '3.1', note: 'the TCP checksum and pseudo-header' },
    { rfc: 768, note: 'the UDP checksum' },
    { spec: 'IEEE 802.3-2022, Ethernet', section: 'Clause 3.2.9 (frame check sequence)', note: 'the CRC-32 generator polynomial' },
    { spec: 'Stone, Partridge: When the CRC and TCP Checksum Disagree, ACM SIGCOMM 2000', note: 'errors that only the end-to-end checksum caught' },
    { spec: 'Hamming: Error Detecting and Error Correcting Codes, Bell System Technical Journal 29 (1950)', note: 'parity and the first error-correcting codes' },
  ],
  quiz: [
    {
      id: 'parity-two',
      prompt: 'Two bits of a byte flip on the way. Does an even parity bit notice?',
      options: ['Yes, always', 'No: the number of ones stays even or odd as before', 'Only if the bits are next to each other', 'Only for the highest bit'],
      answer: 1,
      explanation: 'Each flip changes the count of ones by one, so two flips change it by an even number. Parity only catches an odd number of flipped bits.',
    },
    {
      id: 'fcs-drop',
      prompt: 'A network card receives a frame whose FCS does not match. What happens?',
      options: ['The card repairs the frame', 'The card drops the frame and counts a CRC error; a higher layer such as TCP has to retransmit', 'The sender is told with an ICMP message', 'The frame is passed on with a warning'],
      answer: 1,
      explanation: 'Ethernet only detects errors. The frame is discarded silently, and recovery is left to the upper layers.',
    },
    {
      id: 'attacker',
      prompt: 'A download page lists a CRC-32 for each file. Does it protect against an attacker who replaces the file?',
      options: ['Yes, a CRC cannot be forged', 'No: anyone can compute a new CRC or craft data with the same one; a cryptographic hash or signature from a trusted source is needed', 'Only if the file is compressed', 'Yes, if the file is larger than 4 GB'],
      answer: 1,
      explanation: 'A CRC is designed for accidents. An attacker who controls the file, or the page, can make the values match. A signature or a hash obtained over a trusted channel is what helps.',
    },
    {
      id: 'end-to-end',
      prompt: 'Every Ethernet link checks a CRC-32. Why does TCP still carry its own checksum?',
      options: ['For compatibility with old routers', 'Because data can be damaged inside a router or host, where every link CRC is computed fresh', 'To encrypt the data', 'Because Ethernet has no checksum for the payload'],
      answer: 1,
      explanation: 'The link CRC covers one hop. A router that damages a packet in memory sends it on with a new, correct CRC. Only an end-to-end check notices.',
    },
  ],
};
