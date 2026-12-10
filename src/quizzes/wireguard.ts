import type { Quiz } from './schema';
import { WG_PAPER, WG_PAPER_URL } from '../shared/headers/wireguard';

const paper = (section: string) => ({ spec: WG_PAPER, section, url: WG_PAPER_URL });

export const wireguardQuiz: Quiz = {
  id: 'wireguard',
  questions: [
    {
      id: 'round-trips',
      prompt: 'How many messages does the WireGuard handshake take before data can flow?',
      options: ['One', 'Two: initiation and response', 'Three, as in TCP', 'Four, with a certificate exchange'],
      answer: 1,
      explanation: 'The initiator already knows the static public key of the responder from its configuration, so one round trip of two messages is enough to authenticate both sides and derive the session keys.',
      step: 'response',
      source: paper('5.4'),
    },
    {
      id: 'timestamp',
      prompt: 'Why does the initiation carry an encrypted timestamp?',
      options: [
        'To synchronize the clocks of both peers',
        'So that a recorded initiation cannot be replayed: the responder accepts only a newer timestamp per peer',
        'To measure the round-trip time',
        'To set the lifetime of the session',
      ],
      answer: 1,
      explanation: 'The responder remembers the newest timestamp of each peer. A replayed initiation is not newer and is ignored, so it cannot make the responder drop the current session.',
      step: 'initiation',
      source: paper('5.1'),
    },
    {
      id: 'confirmation',
      prompt: 'After the handshake, which side sends the first transport data message?',
      options: [
        'The responder, as soon as it has sent the response',
        'Whichever side has data first',
        'The initiator: its first data message confirms the keys, and only then may the responder send',
        'Neither: a third handshake message comes first',
      ],
      answer: 2,
      explanation: 'Until the responder receives a valid data message on the new session, it has no proof that the initiator completed the handshake. If the initiator has nothing to send, it sends an empty keepalive.',
      step: 'data-out',
      source: paper('5.4.6'),
    },
    {
      id: 'allowed-ips',
      prompt: 'The gateway decrypts a packet with source 192.0.2.7 that came from the peer allowed only 192.0.2.2. What happens?',
      options: ['It is forwarded, because it decrypted correctly', 'It is dropped', 'It is forwarded with a new source address', 'The gateway answers with a cookie reply'],
      answer: 1,
      explanation: 'Cryptokey routing binds inner addresses to keys. A packet is accepted only if its inner source address belongs to the peer whose key decrypted it.',
      step: 'forward',
      source: paper('3'),
    },
    {
      id: 'counter',
      prompt: 'What is the counter in a transport data message used for?',
      options: [
        'Only for statistics',
        'As the nonce of ChaCha20-Poly1305, and to reject replayed messages',
        'To count the hops to the peer',
        'As a sequence number for retransmission, as in TCP',
      ],
      answer: 1,
      explanation: 'The counter must never repeat under one key, because it is the nonce of the cipher. The receiver keeps a sliding window of seen counters and drops repeats. WireGuard does not retransmit transport data; that is left to the protocols inside the tunnel.',
      step: 'data-out',
      source: paper('5.4.6'),
    },
  ],
};
