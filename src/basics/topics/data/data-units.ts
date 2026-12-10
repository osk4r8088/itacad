import type { Topic } from '../../schema';

export const dataUnits: Topic = {
  id: 'data-units',
  category: 'data',
  title: 'Data units',
  level: 1,
  definition: 'Data is counted in bits and bytes, with prefixes for large amounts; the prefixes come in two families, decimal (kilo = 1000) and binary (kibi = 1024), and transfer rates are usually given in bits while sizes are given in bytes.',
  why: 'A "1 TB" disk that shows 931 GB, a "100 Mbit" line that downloads 12 MB per second, a quota that is off by seven percent: none of these is an error. They are the two prefix families and the factor of eight between bits and bytes, and mixing them up leads to wrong capacity planning.',
  sections: [
    {
      heading: 'Bits and bytes',
      blocks: [
        {
          kind: 'text',
          text: 'A bit is one binary digit, a byte is eight of them. In unit symbols a lowercase b means bit and an uppercase B means byte, so Mb and MB differ by a factor of eight. To avoid any doubt, writing Mbit/s and MB is clearer.',
        },
        {
          kind: 'text',
          text: 'By convention, storage and file sizes are given in bytes, and line speeds in bits per second. A line of 100 Mbit/s therefore carries at most 100 / 8 = 12.5 MB per second, before protocol overhead. Network standards say octet instead of byte, to be exact about the eight bits.',
        },
      ],
    },
    {
      heading: 'Two families of prefixes',
      blocks: [
        {
          kind: 'text',
          text: 'The SI prefixes kilo, mega, giga and tera mean powers of 1000 everywhere in science. Memory, however, is built in powers of two, and 2^10 = 1024 is close to 1000, so "kilobyte" came to mean 1024 bytes in many contexts. The gap grows with every step: 2.4 % for kilo, 7.4 % for giga, 10 % for tera.',
        },
        {
          kind: 'text',
          text: 'To end the ambiguity, the IEC standardized separate binary prefixes: kibi (Ki), mebi (Mi), gibi (Gi), tebi (Ti), each a power of 1024. With them, kB always means 1000 bytes and KiB always means 1024 bytes.',
        },
        {
          kind: 'table',
          caption: 'Decimal and binary prefixes',
          columns: ['Decimal (SI)', 'Bytes', 'Binary (IEC)', 'Bytes', 'Difference'],
          rows: [
            ['kB, kilobyte', '10^3 = 1,000', 'KiB, kibibyte', '2^10 = 1,024', '2.4 %'],
            ['MB, megabyte', '10^6 = 1,000,000', 'MiB, mebibyte', '2^20 = 1,048,576', '4.9 %'],
            ['GB, gigabyte', '10^9', 'GiB, gibibyte', '2^30 = 1,073,741,824', '7.4 %'],
            ['TB, terabyte', '10^12', 'TiB, tebibyte', '2^40', '10.0 %'],
          ],
        },
      ],
    },
    {
      heading: 'Who uses which',
      blocks: [
        {
          kind: 'list',
          items: [
            'Drive makers use decimal prefixes: a 1 TB drive has 10^12 bytes.',
            'RAM is counted in binary: 16 GB of memory means 16 GiB.',
            'Windows computes in binary but labels the result GB, so the 1 TB drive appears as 931 GB. macOS shows decimal units, and Linux tools offer both.',
            'Network speeds are decimal and in bits: 1 Gbit/s is 10^9 bits per second.',
            'Cloud providers and container platforms usually write Gi and Mi when they mean binary.',
          ],
        },
        {
          kind: 'text',
          text: 'The 931 is simply 10^12 / 2^30. Nothing is missing from the drive; the same number of bytes is divided by a larger unit.',
        },
      ],
    },
    {
      heading: 'Calculating with units',
      blocks: [
        {
          kind: 'text',
          text: 'Most everyday questions are one division. How long does a 4.7 GB image take over a 50 Mbit/s line? 4.7 GB are 4.7 x 8 = 37.6 Gbit, or 37,600 Mbit; divided by 50 Mbit/s that is 752 seconds, about twelve and a half minutes, plus some overhead. The mistakes to avoid are forgetting the factor of eight and mixing GB with GiB.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A new 1 TB drive that shows 931 GB has lost space to formatting.', truth: 'The drive has 10^12 bytes. Divided by 2^30 that is 931 GiB, which some systems label GB. The file system takes a little more, but not 69 GB.' },
    { myth: 'A 100 Mbit/s line downloads 100 MB per second.', truth: 'Line speeds are in bits. 100 Mbit/s is at most 12.5 MB per second.' },
    { myth: 'A kilobyte is always 1024 bytes.', truth: 'By the SI and for drives, networks and most modern tools it is 1000. The unit for 1024 bytes is the kibibyte, KiB.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'df -h / ; df -H /', shows: 'The same file system once with binary units (-h: G means GiB) and once with decimal units (-H).' },
      { os: 'Linux', command: 'numfmt --to=iec-i --suffix=B 1000000000000; numfmt --to=si --suffix=B 1000000000000', shows: 'One trillion bytes as 932GiB and as 1.0TB.' },
      { os: 'Linux', command: 'ls -l --block-size=1 file; ls -lh file; ls -l --si file', shows: 'A file size in bytes, in binary units and in decimal units.' },
      { os: 'Windows', command: '1TB / 1GB; 1e12 / 1GB', shows: 'PowerShell treats KB, MB, GB and TB as binary: the first gives 1024, the second 931.32, the "GB" Windows shows for a 1 TB drive.' },
      { os: 'macOS', command: 'df -H /', shows: 'Sizes in decimal units, as the Finder shows them.' },
    ],
    numbers: [
      { label: '1 GiB', value: '1,073,741,824 bytes', note: 'calculated: 2^30' },
      { label: 'A 1 TB drive in GiB', value: '931.3', note: 'calculated: 10^12 / 2^30' },
      { label: '100 Mbit/s in bytes', value: '12.5 MB/s', note: 'calculated: 100 / 8' },
      { label: '1 Gbit/s in bytes', value: '125 MB/s', note: 'calculated: 1000 / 8; about 119 MiB/s' },
    ],
    examples: [
      'A backup of 2 TB over a 1 Gbit/s link takes at least 2,000,000 MB / 125 MB/s = 16,000 s, about four and a half hours.',
      'A container with a memory limit of 512Mi may use 536,870,912 bytes, not 512,000,000.',
    ],
  },
  terms: [
    { term: 'Octet', definition: 'Exactly eight bits; the word network standards use for byte.' },
    { term: 'SI prefix', definition: 'A decimal prefix such as kilo, mega or giga: a power of 1000.' },
    { term: 'Binary prefix', definition: 'A prefix such as kibi, mebi or gibi, defined by the IEC: a power of 1024.' },
    { term: 'Kibibyte (KiB)', definition: '1024 bytes. The following steps are the mebibyte (MiB, 1024 KiB) and the gibibyte (GiB, 1024 MiB).' },
    { term: 'Bit rate', definition: 'The number of bits transferred per second, for example 100 Mbit/s.' },
  ],
  related: [{ entry: 'bandwidth' }, { topic: 'number-systems' }, { topic: 'storage' }, { topic: 'memory' }],
  sources: [
    { spec: 'IEC 80000-13: Quantities and units, Part 13: Information science and technology', note: 'bit, byte and the binary prefixes such as kibi, mebi and gibi' },
    { spec: 'NIST Reference on Constants, Units, and Uncertainty: Prefixes for binary multiples', url: 'https://physics.nist.gov/cuu/Units/binary.html' },
    { spec: 'Apple Support: How storage capacity is measured on Apple devices', url: 'https://support.apple.com/102119', note: 'macOS since Snow Leopard and iOS since 11 report decimal units' },
    { spec: 'Microsoft Learn: about_Numeric_Literals (PowerShell)', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_numeric_literals', note: 'the multipliers kb, mb, gb, tb and pb are powers of 1024' },
    { spec: 'BIPM: The International System of Units (SI Brochure)', section: '3', url: 'https://www.bipm.org/en/publications/si-brochure', note: 'SI prefixes refer strictly to powers of ten and should not be used for powers of two' },
  ],
  quiz: [
    {
      id: 'tb',
      prompt: 'Why does a 2 TB drive show about 1.82 "TB" in Windows?',
      options: ['Formatting used the rest', 'The maker counts 10^12 bytes per TB, Windows divides by 2^40', 'The drive is defective', 'Hidden partitions take 180 GB'],
      answer: 1,
      explanation: '2 x 10^12 bytes divided by 2^40 is 1.82. Both numbers describe the same amount of bytes.',
    },
    {
      id: 'mbit',
      prompt: 'How many megabytes per second does a 250 Mbit/s line carry at most?',
      options: ['250', '31.25', '25', '2000'],
      answer: 1,
      explanation: 'Eight bits make a byte: 250 / 8 = 31.25 MB/s, before protocol overhead.',
    },
    {
      id: 'kib',
      prompt: 'How many bytes are 4 KiB?',
      options: ['4000', '4096', '4024', '32768'],
      answer: 1,
      explanation: 'A kibibyte is 1024 bytes, so 4 x 1024 = 4096, the usual page and block size.',
    },
    {
      id: 'time',
      prompt: 'A file of 9 GB is copied over a link of 100 Mbit/s. How long does it take at least?',
      options: ['90 seconds', '9 minutes', '12 minutes', '72 minutes'],
      answer: 2,
      explanation: '9 GB are 72,000 Mbit. At 100 Mbit/s that takes 720 seconds, which is 12 minutes.',
    },
  ],
};
