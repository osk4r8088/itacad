import type { Topic } from '../../schema';

export const vulnerabilities: Topic = {
  id: 'vulnerabilities',
  category: 'security',
  title: 'Vulnerabilities and patching',
  level: 2,
  definition: 'A vulnerability is a flaw in software or configuration that an attacker can use. Publicly known ones get a CVE number and a CVSS severity score, and the vendor ships a fix as a patch. Patch management is the routine of learning about them, deciding what to fix first, and installing fixes before attackers use the flaws.',
  why: 'Many break-ins use flaws for which a patch had been available for weeks or months. Fixing everything at once is impossible, so knowing what the identifiers and scores mean, and what they do not say, decides which patch goes first.',
  sections: [
    {
      heading: 'From flaw to fix',
      blocks: [
        {
          kind: 'list',
          items: [
            'Discovery: a researcher, the vendor, or an attacker finds the flaw. If attackers use it before a fix exists, it is a zero-day.',
            'Coordinated disclosure: the finder reports it privately to the vendor and agrees on a date for publication, often 90 days later, so a fix can be ready.',
            'Identifier: a CVE Numbering Authority, often the vendor itself, assigns a CVE ID such as CVE-2021-44228.',
            'Advisory and patch: the vendor publishes a security advisory with affected versions, the fix and possible workarounds.',
            'Exploit: once the patch is public, attackers compare old and new versions and often have working attacks within days.',
            'Patching: every operator of the software has to install the fix. This last step takes the longest.',
          ],
        },
        {
          kind: 'text',
          text: 'The time between publication and patching is the window attackers aim at. Large campaigns scan the whole internet for a vulnerable version within hours of a public exploit. Vendors bundle fixes on fixed dates to make planning easier: Microsoft on Patch Tuesday, the second Tuesday of each month; Oracle quarterly. Urgent flaws get out-of-band fixes in between.',
        },
      ],
    },
    {
      heading: 'CVE, CVSS and what they say',
      blocks: [
        {
          kind: 'text',
          text: 'A CVE ID is only a name: one flaw, one number, so that advisories, scanners and patches can refer to the same thing. The number says nothing about severity. That is the job of CVSS, the Common Vulnerability Scoring System, which rates a flaw from 0.0 to 10.0 from properties such as whether it can be attacked over the network, whether a login or user interaction is needed, and what an attacker gains.',
        },
        {
          kind: 'table',
          caption: 'CVSS severity ratings',
          columns: ['Score', 'Rating'],
          rows: [
            ['0.0', 'None'],
            ['0.1 to 3.9', 'Low'],
            ['4.0 to 6.9', 'Medium'],
            ['7.0 to 8.9', 'High'],
            ['9.0 to 10.0', 'Critical'],
          ],
        },
        {
          kind: 'text',
          text: 'The base score describes the flaw in general, not your situation. A critical flaw in a service that only listens on localhost may matter less than a medium one on the internet-facing login page. Two more sources help to prioritize: the Known Exploited Vulnerabilities catalog of the US agency CISA lists flaws that are being attacked in practice, and EPSS estimates the probability that a flaw will be exploited in the next 30 days. Only a small share of all CVEs is ever exploited.',
        },
        {
          kind: 'note',
          text: 'Severity scores and exploitation data change over time. Check the current advisory of the vendor and the KEV catalog rather than a number copied months ago.',
        },
      ],
    },
    {
      heading: 'Patch management in practice',
      blocks: [
        {
          kind: 'list',
          items: [
            'Know what you run: an inventory of systems, software versions and libraries, including dependencies of dependencies. Without it, an advisory cannot be matched.',
            'Prioritize: known exploited and internet-facing first, then by severity and by how important the system is.',
            'Test, then roll out in rings: a few systems first, then the rest, so a broken patch does not take everything down.',
            'Restart what needs it: a patched library on disk does not help a process that still runs the old code in memory; kernels need a reboot or live patching.',
            'Verify: scan again to confirm the fix is installed everywhere.',
            'When no patch exists or it cannot be installed yet: mitigate, for example by turning off the affected feature, blocking the port, or isolating the system.',
          ],
        },
        {
          kind: 'text',
          text: 'Automatic updates are the right default for clients and most servers. The risk of an update breaking something is real but usually smaller than the risk of running known flaws, and it can be limited by rings and backups. Software that has reached its end of life gets no patches at all and has to be replaced.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A CVSS score of 9.8 means the flaw is being attacked.', truth: 'CVSS rates how bad a flaw would be, not whether anyone uses it. The KEV catalog and EPSS answer that question.' },
    { myth: 'After the update the system is safe.', truth: 'Only once the running programs use the new code. Services must be restarted, kernels rebooted, and containers rebuilt from a patched image.' },
    { myth: 'No CVE means no vulnerability.', truth: 'Many flaws are fixed without a CVE, and unknown ones have none yet. A CVE only exists for publicly known, catalogued flaws.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'apt list --upgradable', shows: 'On Debian and Ubuntu: installed packages with a newer version available.' },
      { os: 'Linux', command: 'dnf updateinfo list --security', shows: 'On Fedora and RHEL with dnf 4: pending security updates with their advisory IDs and severity.' },
      { os: 'Linux', command: 'npm audit', shows: 'Known vulnerabilities in a Node.js project\'s dependencies, with severity and the version that fixes them.' },
      { os: 'Linux', command: 'uname -r', shows: 'The running kernel version; if it differs from the newest installed one, a reboot is pending.' },
      { os: 'Windows', command: 'Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5', shows: 'The most recently installed Windows updates with their KB numbers (PowerShell).' },
      { os: 'Windows', command: 'winget upgrade', shows: 'Installed applications with a newer version available.' },
      { os: 'macOS', command: 'softwareupdate --list', shows: 'Available system updates, including security updates.' },
    ],
    numbers: [
      { label: 'Patch Tuesday', value: 'Second Tuesday of each month', note: 'Microsoft' },
      { label: 'Typical disclosure deadline', value: '90 days', note: 'for example Google Project Zero' },
      { label: 'Log4Shell, CVE-2021-44228', value: 'CVSS 10.0', note: 'a logging library inside countless Java applications' },
    ],
    examples: [
      'Log4Shell was published in December 2021. Within days, attackers scanned the internet for it, and the hard part for most teams was not installing the fix but finding every application that bundled the library.',
      'A scanner reports 400 findings. Twelve are on internet-facing systems and three of those are in the KEV catalog: these three are patched today, the rest in the next regular cycle.',
    ],
  },
  terms: [
    { term: 'CVE', definition: 'Common Vulnerabilities and Exposures: a public identifier for one known vulnerability, such as CVE-2021-44228.' },
    { term: 'CVSS', definition: 'Common Vulnerability Scoring System: a score from 0.0 to 10.0 for the severity of a vulnerability.' },
    { term: 'Zero-day', definition: 'A vulnerability that attackers use before the vendor has a fix available.' },
    { term: 'Exploit', definition: 'Code or a technique that uses a vulnerability to do something the software should not allow.' },
    { term: 'Security patch', definition: 'An update that fixes a vulnerability in software.' },
    { term: 'Coordinated disclosure', definition: 'Reporting a vulnerability privately to the vendor and publishing it only after a fix is available or an agreed deadline has passed.' },
    { term: 'Security advisory', definition: 'A vendor\'s notice about a vulnerability: affected versions, severity, fix and workarounds.' },
    { term: 'End of life (EOL)', definition: 'The date after which a product no longer receives updates, including security fixes.' },
  ],
  related: [{ topic: 'cia-triad' }, { topic: 'least-privilege' }, { topic: 'build-systems' }, { topic: 'ci-cd' }, { topic: 'backup' }],
  sources: [
    { spec: 'CVE Program: Process', url: 'https://www.cve.org/About/Process', note: 'CVE IDs, CVE Numbering Authorities' },
    { spec: 'FIRST: CVSS v4.0 Specification', url: 'https://www.first.org/cvss/v4.0/specification-document', note: 'metrics and the qualitative severity rating scale' },
    { spec: 'CISA: Known Exploited Vulnerabilities Catalog', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
    { spec: 'FIRST: Exploit Prediction Scoring System (EPSS)', url: 'https://www.first.org/epss/', note: 'probability of exploitation in the next 30 days' },
    { spec: 'NIST SP 800-40 revision 4: Guide to Enterprise Patch Management Planning', url: 'https://csrc.nist.gov/pubs/sp/800/40/r4/final' },
    { spec: 'Google Project Zero: Vulnerability Disclosure Policy', url: 'https://googleprojectzero.blogspot.com/p/vulnerability-disclosure-policy.html', note: '90-day deadline' },
    { spec: 'CVE-2021-44228 (Log4Shell)', url: 'https://www.cve.org/CVERecord?id=CVE-2021-44228' },
  ],
  quiz: [
    {
      id: 'cve',
      prompt: 'What does the CVE ID CVE-2021-44228 tell you about the flaw\'s severity?',
      options: ['It is critical, because the number is high', 'Nothing; a CVE ID is only a name', 'It was exploited in 2021', 'It affects 44 228 systems'],
      answer: 1,
      explanation: 'The year shows when the ID was reserved or the flaw was made public, and the rest is a number. Severity comes from CVSS and the vendor\'s advisory.',
    },
    {
      id: 'priority',
      prompt: 'Which finding should be patched first?',
      options: ['CVSS 9.1 in a service reachable only from localhost', 'CVSS 7.5 on the internet-facing VPN gateway, listed in the KEV catalog', 'CVSS 5.0 in a test system', 'The one with the oldest CVE ID'],
      answer: 1,
      explanation: 'Known exploitation and exposure to the internet outweigh a higher base score on a system attackers cannot reach.',
    },
    {
      id: 'restart',
      prompt: 'The OpenSSL package was updated, but a scanner still finds the old version in a running web server. Why?',
      options: ['The update failed', 'The server process still has the old library loaded and needs a restart', 'Scanners cannot detect updates', 'OpenSSL cannot be patched'],
      answer: 1,
      explanation: 'A process loads libraries at start. Until it restarts, it keeps running the old code from memory.',
    },
    {
      id: 'zeroday',
      prompt: 'What makes a vulnerability a zero-day?',
      options: ['It was found on the first day of a release', 'It is being exploited before a fix is available', 'Its CVSS score is 0', 'It is fixed on the day it is published'],
      answer: 1,
      explanation: 'Defenders have had zero days to patch. Mitigations such as disabling a feature are the only defense until the fix arrives.',
    },
  ],
};
