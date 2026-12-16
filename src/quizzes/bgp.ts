import type { Quiz } from './schema';

const S = (section: string) => ({ rfc: 4271, section });

export const bgpQuiz: Quiz = {
  id: 'bgp',
  questions: [
    {
      id: 'transport',
      prompt: 'How are BGP messages carried?',
      options: ['Directly in IP, as protocol 89', 'Over UDP port 179', 'Over TCP port 179', 'In Ethernet frames to a multicast address'],
      answer: 2,
      explanation: 'BGP leaves reliable, ordered delivery to TCP. Protocol 89 is OSPF, which brings its own acknowledgments instead.',
      step: 'syn',
      source: S('8'),
    },
    {
      id: 'hold',
      prompt: 'R2 proposes a hold time of 90 seconds, R1 one of 180 seconds. Which hold time does the session use?',
      options: ['90 seconds, the smaller one', '180 seconds, the larger one', '135 seconds, the average', 'Each router uses its own proposal'],
      answer: 0,
      explanation: 'Each side calculates the hold timer as the smaller of its configured value and the value in the peer\'s OPEN, so both arrive at 90 seconds.',
      step: 'open-r1',
      source: S('4.2'),
    },
    {
      id: 'as-trans',
      prompt: 'Why does R1 send 23456 in the My Autonomous System field of its OPEN?',
      options: [
        'Its AS number 65536 does not fit into the two-octet field, so it sends AS_TRANS and its real number in a capability.',
        '23456 is the AS number reserved for documentation.',
        'The field holds a random session number.',
        'R1 hides its AS number until the session is Established.',
      ],
      answer: 0,
      explanation: 'AS_TRANS (23456) stands in for four-octet AS numbers. A peer that understands the four-octet AS capability takes the real number from there.',
      step: 'open-r1',
      source: { rfc: 6793, section: '3' },
    },
    {
      id: 'established',
      prompt: 'After R2 has sent its OPEN and received R1\'s, what still has to happen before routes may be exchanged?',
      options: ['A three-way handshake of UPDATE messages', 'A KEEPALIVE from the peer confirming the OPEN', 'A NOTIFICATION with code 0', 'Nothing, routes may follow right away'],
      answer: 1,
      explanation: 'In OpenConfirm a router waits for the peer\'s KEEPALIVE. Only then is the session Established and UPDATE messages are allowed.',
      step: 'keepalive-r1',
      source: S('8.2.2'),
    },
    {
      id: 'as-path',
      prompt: 'R2 passes the route to 203.0.113.0/24 on to a router in another AS. What is the AS_PATH it sends?',
      options: ['65536', '64500 65536', '65536 64500', 'Empty, because the route is not R2\'s own'],
      answer: 1,
      explanation: 'A router prepends its own AS when it sends a route to an external peer, so the newest AS is on the left.',
      step: 'update',
      source: S('5.1.2'),
    },
    {
      id: 'hold-expired',
      prompt: 'What happens when no KEEPALIVE or UPDATE arrives from the peer within the hold time?',
      options: [
        'The router sends another OPEN and keeps its routes.',
        'TCP retransmits the last message.',
        'The router sends a NOTIFICATION (Hold Timer Expired), closes the connection and drops the routes learned from that peer.',
        'Nothing; the hold timer only matters during the OPEN exchange.',
      ],
      answer: 2,
      explanation: 'The hold timer is how BGP notices a dead peer. The session ends, and with it all routes it carried.',
      step: 'notification',
      source: S('6.5'),
    },
  ],
};
