import type { Topic } from '../../schema';

export const time: Topic = {
  id: 'time',
  category: 'data',
  title: 'Time on computers',
  level: 2,
  definition: 'Computers count time as a number: Unix time, for example, is the seconds since 1970-01-01 00:00 UTC. Turning that number into a date and a clock time for people needs a time zone and its rules. Keeping the number right needs a hardware clock, which drifts, and time synchronization over the network.',
  why: 'Wrong or misread time breaks more than calendars. Certificates are rejected, Kerberos and one-time codes stop working, log entries from two servers no longer line up, and a scheduled job runs twice or not at all on the night the clocks change.',
  sections: [
    {
      heading: 'Time as a number',
      blocks: [
        {
          kind: 'text',
          text: 'Unix time counts the seconds since the epoch, 1970-01-01 00:00:00 UTC. At that moment it was 0; 1 000 000 000 was reached on 2001-09-09, and in late 2026 the count is near 1 800 000 000. The number is the same everywhere on Earth at the same instant, which makes it ideal for storing and comparing. Other systems use other epochs and units: Windows counts 100-nanosecond steps since 1601, NTP seconds since 1900, JavaScript milliseconds since 1970.',
        },
        {
          kind: 'text',
          text: 'Stored as a signed 32-bit integer, Unix time reaches its largest value, 2 147 483 647, on 2038-01-19 at 03:14:07 UTC. One second later it wraps to a negative number, which reads as December 1901. Current operating systems use 64 bits, but old file formats, databases, embedded devices and 32-bit software still carry the limit.',
        },
      ],
    },
    {
      heading: 'UTC, leap seconds and time zones',
      blocks: [
        {
          kind: 'text',
          text: 'UTC, Coordinated Universal Time, is the reference all civil time is derived from. It runs at the rate of atomic clocks (TAI), and so far has been kept within 0.9 seconds of the Earth\'s rotation by inserting leap seconds: 27 since 1972, the last at the end of 2016, so UTC is now 37 seconds behind TAI. Unix time ignores them and counts every day as exactly 86 400 seconds, so a leap second is repeated or smeared over hours by servers. In 2022 the General Conference on Weights and Measures decided to stop adding leap seconds by 2035.',
        },
        {
          kind: 'text',
          text: 'Local time is UTC plus an offset, but a time zone is more than an offset. Europe/Berlin is UTC+1 in winter and UTC+2 in summer, and governments change such rules with short notice. Systems therefore use the IANA time zone database, which records the rules of every region since 1970 under names like Europe/Berlin or America/New_York and is updated several times a year.',
        },
        {
          kind: 'table',
          caption: 'Ways to write a moment',
          columns: ['Form', 'Example', 'Unambiguous?'],
          rows: [
            ['Unix time', '1797429600', 'Yes, but not readable'],
            ['RFC 3339 / ISO 8601 in UTC', '2026-12-16T14:00:00Z', 'Yes'],
            ['RFC 3339 with offset', '2026-12-16T15:00:00+01:00', 'Yes, the same instant'],
            ['Local time with zone name', '2026-12-16 15:00 Europe/Berlin', 'Yes, except in the hour clocks go back'],
            ['Local time alone', '12/16/2026 3:00 PM', 'No: which zone, and is it month/day or day/month?'],
          ],
        },
        {
          kind: 'text',
          text: 'The usual rule: store and exchange instants in UTC, convert to local time only for display. The exception is a future appointment in local time, such as a meeting at 9:00 in Berlin next year. Store it with its zone name, because if the rules change before then, the meeting should stay at 9:00, not at a precomputed UTC instant.',
        },
        {
          kind: 'note',
          text: 'Daylight saving time makes local time jump. When clocks go forward, 02:30 does not exist that night; when they go back, 02:30 happens twice. A job scheduled at a local time in that hour may be skipped or run twice.',
        },
      ],
    },
    {
      heading: 'Clocks drift',
      blocks: [
        {
          kind: 'text',
          text: 'A computer keeps time with quartz oscillators. The real-time clock (RTC) on the mainboard runs from a small battery while the computer is off; once running, the kernel keeps its own system clock. Quartz is not exact: an error of 20 parts per million, ordinary for such crystals, is about 1.7 seconds per day, or ten minutes a year, and it changes with temperature.',
        },
        {
          kind: 'text',
          text: 'Time synchronization with NTP corrects this. The client asks time servers, measures the round trip, estimates its offset and adjusts. Small offsets are slewed: the clock runs slightly faster or slower until it is right, so time never jumps. Large offsets, for example after boot, are stepped at once. Well-synchronized servers on the internet stay within a few milliseconds of UTC.',
        },
        {
          kind: 'text',
          text: 'Because the clock can be stepped, programs measure durations with a monotonic clock, which only ever moves forward and is not touched by time changes. Wall-clock time is for timestamps people read; a timeout measured with wall-clock time can fire early or never when the clock is corrected.',
        },
      ],
    },
    {
      heading: 'Where wrong time breaks things',
      blocks: [
        {
          kind: 'list',
          items: [
            'TLS certificates: each has a validity period. A clock far in the past or future makes valid certificates look expired or not yet valid.',
            'Kerberos and Active Directory logins: rejected if client and server clocks differ by more than five minutes by default.',
            'One-time codes (TOTP): computed from the current 30-second step, so a phone a minute off produces wrong codes.',
            'Logs and distributed systems: events from several machines can only be put in order if their clocks agree, and even then only to within the sync accuracy.',
            'Dual boot: Windows sets the RTC to local time by default, Linux to UTC, so the clock is off by the zone offset after switching.',
          ],
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'Every day has 86 400 seconds.', truth: 'Days with a leap second had 86 401 in UTC, and in local time the days when clocks change have 23 or 25 hours. Unix time pretends every day has 86 400 seconds, which is why it repeats or smears a leap second.' },
    { myth: 'A time zone is an offset like +01:00.', truth: 'An offset is valid for one moment. A zone such as Europe/Berlin is a set of rules that changes the offset twice a year and has changed over history.' },
    { myth: 'Subtracting two wall-clock timestamps gives the elapsed time.', truth: 'Only if the clock was not adjusted in between. NTP steps, manual changes and leap seconds can make the difference too small or even negative; durations belong on a monotonic clock.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'date +%s', shows: 'The current Unix time in seconds.' },
      { os: 'Linux', command: 'date -u -d @2147483647', shows: 'The last second a signed 32-bit Unix time can hold: Tue Jan 19 03:14:07 UTC 2038 (GNU date).' },
      { os: 'Linux', command: 'TZ=America/New_York date; TZ=Asia/Tokyo date', shows: 'The same instant in two time zones, computed from the IANA database.' },
      { os: 'Linux', command: 'timedatectl', shows: 'Local time, UTC, the RTC time, the time zone and whether the clock is synchronized.' },
      { os: 'Linux', command: 'chronyc tracking', shows: 'With chrony: the current offset from the time source and the measured frequency error of the local clock in ppm.' },
      { os: 'Windows', command: 'w32tm /query /status', shows: 'The time source, its stratum and when the clock was last synchronized.' },
      { os: 'Windows', command: 'tzutil /g', shows: 'The current time zone ID, such as W. Europe Standard Time.' },
      { os: 'macOS', command: 'date -u -r 0', shows: 'The epoch: Thu Jan 1 00:00:00 UTC 1970 (BSD date takes seconds with -r).' },
    ],
    numbers: [
      { label: 'Largest signed 32-bit Unix time', value: '2038-01-19 03:14:07 UTC', note: '2^31 - 1 seconds' },
      { label: 'Leap seconds since 1972', value: '27, the last on 2016-12-31', note: 'TAI - UTC = 37 s' },
      { label: 'Drift of a 20 ppm quartz', value: 'about 1.7 s per day', note: '20 x 10^-6 x 86 400 s' },
      { label: 'Kerberos clock skew allowed', value: '5 minutes', note: 'common default in MIT Kerberos and Active Directory' },
    ],
    examples: [
      'A laptop that sat without battery for a month boots with the clock in 2020. Every HTTPS site reports an invalid certificate until NTP corrects the time.',
      'A backup job runs at 02:30 local time every night. On the night the clocks go forward it does not run, and on the night they go back it runs twice. Scheduling it in UTC avoids both.',
    ],
  },
  terms: [
    { term: 'Unix time', definition: 'The number of seconds since 1970-01-01 00:00:00 UTC, not counting leap seconds.' },
    { term: 'Epoch', definition: 'The moment a time count starts from, such as 1970-01-01 for Unix time.' },
    { term: 'UTC', definition: 'Coordinated Universal Time, the reference time all time zones are defined against.' },
    { term: 'Leap second', definition: 'A second inserted into UTC to keep it close to the Earth\'s rotation; none since 2016, and to be discontinued by 2035.' },
    { term: 'Time zone', definition: 'A region with common rules for its offset from UTC, including daylight saving time changes.' },
    { term: 'Clock drift', definition: 'The gradual difference between a clock and true time, caused by its oscillator running slightly fast or slow.' },
    { term: 'Real-time clock (RTC)', definition: 'A battery-backed clock on the mainboard that keeps time while the computer is off.' },
    { term: 'Monotonic clock', definition: 'A clock that only moves forward and is not changed by time adjustments, used to measure durations.' },
    { term: 'Year 2038 problem', definition: 'The overflow of signed 32-bit Unix time on 2038-01-19 at 03:14:07 UTC.' },
  ],
  related: [{ protocol: 'ntp' }, { topic: 'number-systems' }, { topic: 'certificates-pki' }, { topic: 'mainboard' }, { topic: 'serialization' }],
  sources: [
    { spec: 'POSIX.1-2024, Base Definitions, section "Seconds Since the Epoch"', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html', note: 'Unix time counts every day as 86 400 seconds' },
    { rfc: 3339, note: 'date and time on the internet, with Z or an offset' },
    { rfc: 5905, note: 'NTPv4: offset, round-trip delay, epoch 1900' },
    { rfc: 5280, section: '4.1.2.5', note: 'certificate validity period' },
    { rfc: 4120, note: 'Kerberos: timestamps and acceptable clock skew' },
    { spec: 'IANA Time Zone Database', url: 'https://www.iana.org/time-zones' },
    { spec: 'IERS: leap seconds list', url: 'https://hpiers.obspm.fr/iers/bul/bulc/ntp/leap-seconds.list', note: '27 leap seconds, the last at the end of 2016, TAI - UTC = 37 s' },
    { spec: 'BIPM: CGPM 2022, Resolution 4 on the use and future development of UTC', url: 'https://www.bipm.org/en/cgpm-2022/resolution-4', note: 'leap seconds to stop by or before 2035' },
    { spec: 'POSIX.1-2024: clock_getres, clock_gettime', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/functions/clock_getres.html', note: 'CLOCK_REALTIME and CLOCK_MONOTONIC' },
  ],
  quiz: [
    {
      id: 'store',
      prompt: 'A web shop stores the time of each order. Which form fits best?',
      options: ['Local time of the server', 'Local time of the customer, without zone', 'UTC, converted to local time for display', 'Day and month only'],
      answer: 2,
      explanation: 'UTC is the same everywhere and has no gaps or repeats, so orders sort and compare correctly. Display can still use any time zone.',
    },
    {
      id: 'y2038',
      prompt: 'Why does 2038-01-19 03:14:07 UTC matter?',
      options: ['A leap second is planned', 'Signed 32-bit Unix time reaches its largest value', 'NTP stops working', 'The IANA database expires'],
      answer: 1,
      explanation: '2^31 - 1 seconds after the epoch. One second later a 32-bit counter wraps to a negative value.',
    },
    {
      id: 'tls',
      prompt: 'After a mainboard battery dies, a PC starts with the date 2020-01-01 and HTTPS sites fail. Why?',
      options: ['TLS needs the battery', 'The certificates appear not yet valid, because their validity starts after the PC\'s date', 'The browser cache is too old', 'DNS stops working without the correct time'],
      answer: 1,
      explanation: 'Every certificate has a validity period. Before its start date, the browser rejects it.',
    },
    {
      id: 'mono',
      prompt: 'Which clock should a program use to measure how long a request took?',
      options: ['The wall clock in local time', 'The wall clock in UTC', 'A monotonic clock', 'The RTC'],
      answer: 2,
      explanation: 'A monotonic clock is never stepped by NTP or by hand, so differences between two readings are real durations.',
    },
  ],
};
