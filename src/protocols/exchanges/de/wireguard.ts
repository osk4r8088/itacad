import type { Overlay } from '../../overlay';

// German texts of the WireGuard exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'A laptop sets up a tunnel to an office gateway in one round trip and sends the first ping through it.':
    'Ein Laptop baut in einem Umlauf einen Tunnel zu einem Büro-Gateway auf und sendet den ersten Ping hindurch.',
  'A laptop on the Internet has a WireGuard tunnel configured to the gateway of an office network. Its tunnel address is 192.0.2.2, and the office network is 192.0.2.128/25. No session exists yet when the laptop pings the office server 192.0.2.130.':
    'Ein Laptop im Internet hat einen WireGuard-Tunnel zum Gateway eines Büronetzes konfiguriert. Seine Tunneladresse ist 192.0.2.2, das Büronetz ist 192.0.2.128/25. Es besteht noch keine Sitzung, als der Laptop den Büroserver 192.0.2.130 anpingt.',
  'WireGuard connects two peers with a tunnel that carries IP packets, encrypted, inside UDP. Each peer is identified by a static Curve25519 public key, configured on the other side together with the inner addresses the peer may use (cryptokey routing). There is no negotiation: the algorithms are fixed, and the handshake is one round trip of two messages, after which both peers derive a key for each direction. A peer that receives a message without a valid MAC from a known key stays silent, so a scanner cannot even tell that WireGuard is listening. WireGuard has no RFC; its specification is the whitepaper by Jason Donenfeld and the protocol page on wireguard.com. Keys, MACs and ciphertext here are stand-ins with the correct sizes, not real cryptographic output. Times are illustrative, with a one-way delay of 15 ms.':
    'WireGuard verbindet zwei Peers mit einem Tunnel, der IP-Pakete verschlüsselt in UDP trägt. Jeder Peer wird durch einen statischen öffentlichen Curve25519-Schlüssel identifiziert, der auf der anderen Seite zusammen mit den inneren Adressen konfiguriert ist, die der Peer verwenden darf (Cryptokey Routing). Es gibt kein Aushandeln: Die Algorithmen sind fest, und der Handshake ist ein Umlauf aus zwei Nachrichten, nach dem beide Peers einen Schlüssel für jede Richtung ableiten. Ein Peer, der eine Nachricht ohne gültigen MAC von einem bekannten Schlüssel empfängt, schweigt, also kann ein Scanner nicht einmal erkennen, dass WireGuard lauscht. WireGuard hat keinen RFC; seine Spezifikation sind das Whitepaper von Jason Donenfeld und die Protokollseite auf wireguard.com. Schlüssel, MACs und Chiffretext sind hier Platzhalter in der richtigen Größe, keine echten kryptografischen Ergebnisse. Die Zeiten dienen der Veranschaulichung, mit einer Laufzeit von 15 ms pro Richtung.',
  Laptop: 'Laptop',
  'Peer A, tunnel address 192.0.2.2': 'Peer A, Tunneladresse 192.0.2.2',
  Router: 'Router',
  Internet: 'Internet',
  Gateway: 'Gateway',
  'Peer B, UDP port 51820, office side 192.0.2.129': 'Peer B, UDP-Port 51820, Büroseite 192.0.2.129',
  'Office server': 'Büroserver',
  'Laptop LAN': 'Laptop-LAN',
  Uplink: 'Uplink',
  'Gateway uplink': 'Gateway-Uplink',
  'Office LAN': 'Büro-LAN',
  Handshake: 'Handshake',
  'Through the tunnel': 'Durch den Tunnel',
  'Unencrypted in the office': 'Unverschlüsselt im Büro',

  // ---- step initiation
  'Handshake initiation': 'Handshake Initiation',
  'The ping to 192.0.2.130 goes to the tunnel interface. Its cryptokey routing table says that 192.0.2.128/25 belongs to the peer with the public key of the gateway, so this is the peer to encrypt for. There is no session yet, so the laptop holds the packet and starts a handshake: it makes an ephemeral key pair and sends its ephemeral public key in clear, its static public key encrypted, and an encrypted timestamp.':
    'Der Ping an 192.0.2.130 geht an das Tunnel-Interface. Dessen Cryptokey-Routing-Tabelle sagt, dass 192.0.2.128/25 zum Peer mit dem öffentlichen Schlüssel des Gateways gehört, also wird für diesen Peer verschlüsselt. Es gibt noch keine Sitzung, also hält der Laptop das Paket zurück und beginnt einen Handshake: Er erzeugt ein ephemeres Schlüsselpaar und sendet seinen ephemeren öffentlichen Schlüssel im Klartext, seinen statischen öffentlichen Schlüssel verschlüsselt und einen verschlüsselten Zeitstempel.',
  'The laptop already knows the static public key of the gateway from its configuration. That lets it encrypt its own identity in the very first message and authenticate itself right away, so the handshake needs only one round trip.':
    'Der Laptop kennt den statischen öffentlichen Schlüssel des Gateways bereits aus seiner Konfiguration. Dadurch kann er seine eigene Identität schon in der allerersten Nachricht verschlüsseln und sich sofort authentifizieren, also braucht der Handshake nur einen Umlauf.',
  '148 octets of WireGuard in a 176-octet IP packet. The gateway listens on the UDP port set in its configuration, here 51820; the laptop sends from a port it chose, here 41414. mac2 is zero because the laptop holds no cookie.':
    '148 Oktette WireGuard in einem IP-Paket von 176 Oktetten. Das Gateway lauscht auf dem UDP-Port aus seiner Konfiguration, hier 51820; der Laptop sendet von einem selbst gewählten Port, hier 41414. mac2 ist null, weil der Laptop kein Cookie hat.',
  'If no response arrives, the laptop sends a new initiation after 5 seconds (Rekey-Timeout), with a new ephemeral key, and gives up after 90 seconds. If the gateway does not know the static key, or mac1 is wrong, it drops the message without any answer. A gateway under load may answer with a cookie reply instead of a response; the laptop then repeats the initiation with mac2 set, which proves that it really owns its source address.':
    'Kommt keine Antwort, sendet der Laptop nach 5 Sekunden (Rekey-Timeout) eine neue Initiation mit einem neuen ephemeren Schlüssel und gibt nach 90 Sekunden auf. Kennt das Gateway den statischen Schlüssel nicht oder ist mac1 falsch, verwirft es die Nachricht ohne jede Antwort. Ein Gateway unter Last kann statt mit einer Response mit einem Cookie Reply antworten; der Laptop wiederholt dann die Initiation mit gesetztem mac2, was beweist, dass ihm seine Quelladresse wirklich gehört.',
  'The timestamp makes a recorded initiation useless: the gateway remembers the newest timestamp of each peer and ignores any initiation that is not newer. Without it, an attacker could replay the message and make the gateway throw away its current session.':
    'Der Zeitstempel macht eine aufgezeichnete Initiation nutzlos: Das Gateway merkt sich den neuesten Zeitstempel jedes Peers und ignoriert jede Initiation, die nicht neuer ist. Ohne ihn könnte ein Angreifer die Nachricht wiederholt einspielen und das Gateway dazu bringen, seine aktuelle Sitzung wegzuwerfen.',
  'As sent by the laptop.': 'So, wie der Laptop es sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '198.51.100.10 to 203.0.113.20, TTL 64': '198.51.100.10 an 203.0.113.20, TTL 64',
  '41414 to 51820, length 156': '41414 an 51820, Länge 156',
  'Stand-in octets of the right size, not real cryptographic output.':
    'Platzhalter-Oktette in der richtigen Größe, keine echten kryptografischen Ergebnisse.',
  'Initiation, sender 0x5a3c91e2': 'Initiation, Sender 0x5a3c91e2',
  'As delivered to the gateway, after 6 routers.': 'So, wie es beim Gateway ankommt, nach 6 Routern.',
  '00:00:5e:00:53:20 to 00:00:5e:00:53:21': '00:00:5e:00:53:20 an 00:00:5e:00:53:21',
  '64 minus 6 routers. The hop count is illustrative.': '64 minus 6 Router. Die Zahl der Hops dient nur der Veranschaulichung.',
  '198.51.100.10 to 203.0.113.20, TTL 58': '198.51.100.10 an 203.0.113.20, TTL 58',

  // ---- step response
  'Handshake response': 'Handshake Response',
  'The gateway checks mac1, decrypts the static key of the laptop, finds it among its configured peers and checks that the timestamp is newer than the last one. It makes its own ephemeral key pair and answers with its ephemeral public key and an empty encrypted payload. From the four Diffie-Hellman results of static and ephemeral keys, both sides now derive two session keys, one for each direction.':
    'Das Gateway prüft mac1, entschlüsselt den statischen Schlüssel des Laptops, findet ihn unter seinen konfigurierten Peers und prüft, ob der Zeitstempel neuer ist als der letzte. Es erzeugt sein eigenes ephemeres Schlüsselpaar und antwortet mit seinem ephemeren öffentlichen Schlüssel und leeren verschlüsselten Nutzdaten. Aus den vier Diffie-Hellman-Ergebnissen der statischen und ephemeren Schlüssel leiten jetzt beide Seiten zwei Sitzungsschlüssel ab, einen für jede Richtung.',
  'Both ephemeral keys go into the session keys, so the keys are new for every handshake and recorded traffic cannot be decrypted later, even with the static private keys (forward secrecy). The empty encrypted payload proves that the gateway derived the same state.':
    'Beide ephemeren Schlüssel fließen in die Sitzungsschlüssel ein, also sind die Schlüssel bei jedem Handshake neu, und aufgezeichneter Verkehr lässt sich später nicht entschlüsseln, auch nicht mit den statischen privaten Schlüsseln (Forward Secrecy). Die leeren verschlüsselten Nutzdaten beweisen, dass das Gateway denselben Zustand abgeleitet hat.',
  '92 octets of WireGuard. receiver_index echoes the sender_index of the initiation, so the laptop can match the answer to its handshake.':
    '92 Oktette WireGuard. receiver_index gibt den sender_index der Initiation zurück, damit der Laptop die Antwort seinem Handshake zuordnen kann.',
  'If the response is lost, the laptop retries the initiation after 5 seconds. The gateway keeps the new session but may not use it for sending yet, see the next step.':
    'Geht die Response verloren, wiederholt der Laptop die Initiation nach 5 Sekunden. Das Gateway behält die neue Sitzung, darf sie aber noch nicht zum Senden verwenden, siehe nächster Schritt.',
  'Two messages are enough because the initiator knows the static key of the responder in advance. TLS needs certificates to learn that key during the handshake; WireGuard moves this to the configuration.':
    'Zwei Nachrichten genügen, weil der Initiator den statischen Schlüssel des Responders vorher kennt. TLS braucht Zertifikate, um diesen Schlüssel während des Handshakes zu erfahren; WireGuard verlegt das in die Konfiguration.',
  'As sent by the gateway.': 'So, wie das Gateway es sendet.',
  '00:00:5e:00:53:21 to 00:00:5e:00:53:20': '00:00:5e:00:53:21 an 00:00:5e:00:53:20',
  '203.0.113.20 to 198.51.100.10, TTL 64': '203.0.113.20 an 198.51.100.10, TTL 64',
  '51820 to 41414, length 100': '51820 an 41414, Länge 100',
  'Response, sender 0x0e7d44b9, receiver 0x5a3c91e2': 'Response, Sender 0x0e7d44b9, Empfänger 0x5a3c91e2',
  'As delivered to the laptop, after 6 routers.': 'So, wie es beim Laptop ankommt, nach 6 Routern.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.20 to 198.51.100.10, TTL 58': '203.0.113.20 an 198.51.100.10, TTL 58',

  // ---- step data-out
  'Ping, encrypted': 'Ping, verschlüsselt',
  'The laptop encrypts the waiting ping, a 84-octet IP packet from 192.0.2.2 to 192.0.2.130, with its sending key and counter 0. The packet is padded to a multiple of 16 and gets a 16-octet tag. Outside, only the outer addresses, receiver_index and the counter are visible.':
    'Der Laptop verschlüsselt den wartenden Ping, ein IP-Paket von 84 Oktetten von 192.0.2.2 an 192.0.2.130, mit seinem Sendeschlüssel und Zähler 0. Das Paket wird auf ein Vielfaches von 16 aufgefüllt und bekommt ein Tag von 16 Oktetten. Außen sind nur die äußeren Adressen, receiver_index und der Zähler sichtbar.',
  'This first transport message is also the key confirmation. Until it arrives, the gateway has no proof that the laptop really completed the handshake, so it must not send data on the new session yet.':
    'Diese erste Transportnachricht ist zugleich die Schlüsselbestätigung. Bis sie ankommt, hat das Gateway keinen Beweis, dass der Laptop den Handshake wirklich abgeschlossen hat, also darf es auf der neuen Sitzung noch keine Daten senden.',
  '84 octets of inner packet become 112 octets of ciphertext and tag, 128 octets of WireGuard, and an outer IP packet of 156 octets: 72 octets more than the ping alone.':
    'Aus 84 Oktetten innerem Paket werden 112 Oktette Chiffretext und Tag, 128 Oktette WireGuard und ein äußeres IP-Paket von 156 Oktetten: 72 Oktette mehr als der Ping allein.',
  'A message whose tag does not verify, or whose counter was already seen, is dropped silently. If the laptop has nothing to send, it sends an empty transport message (a keepalive) so that the gateway still gets its confirmation.':
    'Eine Nachricht, deren Tag sich nicht bestätigen lässt oder deren Zähler schon gesehen wurde, wird stillschweigend verworfen. Hat der Laptop nichts zu senden, sendet er eine leere Transportnachricht (ein Keepalive), damit das Gateway trotzdem seine Bestätigung bekommt.',
  'The counter is the nonce of the cipher, so it must never repeat under one key. That is why a session key is used for at most 2^64 minus 2^13 minus 1 messages, and why a peer starts a new handshake when it sends on a session that is 2 minutes old.':
    'Der Zähler ist die Nonce der Verschlüsselung, also darf er sich unter einem Schlüssel nie wiederholen. Deshalb wird ein Sitzungsschlüssel für höchstens 2^64 minus 2^13 minus 1 Nachrichten verwendet, und deshalb beginnt ein Peer einen neuen Handshake, wenn er auf einer Sitzung sendet, die 2 Minuten alt ist.',
  '41414 to 51820, length 136': '41414 an 51820, Länge 136',
  'Transport data, receiver 0x0e7d44b9, counter 0': 'Transportdaten, Empfänger 0x0e7d44b9, Zähler 0',

  // ---- step forward
  'Ping, decrypted': 'Ping, entschlüsselt',
  'The gateway decrypts the message and finds the inner packet. Before it forwards it, it checks the inner source address 192.0.2.2 against the allowed IPs of the peer whose key decrypted it. It matches, so the gateway routes the ping onto the office LAN like any other packet.':
    'Das Gateway entschlüsselt die Nachricht und findet das innere Paket. Bevor es weiterleitet, prüft es die innere Quelladresse 192.0.2.2 gegen die Allowed IPs des Peers, dessen Schlüssel sie entschlüsselt hat. Sie passt, also routet das Gateway den Ping wie jedes andere Paket ins Büro-LAN.',
  'The check binds addresses to keys: a packet with source 192.0.2.2 is accepted only if it was encrypted by the one peer allowed to use that address. Firewall rules on the gateway can therefore trust the inner source address.':
    'Die Prüfung bindet Adressen an Schlüssel: Ein Paket mit Quelle 192.0.2.2 wird nur angenommen, wenn es von dem einen Peer verschlüsselt wurde, der diese Adresse verwenden darf. Firewall-Regeln auf dem Gateway können der inneren Quelladresse deshalb vertrauen.',
  'The office server sees an ordinary ping from 192.0.2.2. It does not know that a tunnel was involved; its route back to 192.0.2.2 points to the gateway.':
    'Der Büroserver sieht einen gewöhnlichen Ping von 192.0.2.2. Er weiß nicht, dass ein Tunnel beteiligt war; seine Route zurück zu 192.0.2.2 zeigt auf das Gateway.',
  'If the inner source address is not among the allowed IPs of that peer, the gateway drops the packet. A common mistake is missing allowed IPs on one side, which looks like a tunnel that works in one direction only.':
    'Steht die innere Quelladresse nicht unter den Allowed IPs dieses Peers, verwirft das Gateway das Paket. Ein häufiger Fehler sind fehlende Allowed IPs auf einer Seite; das sieht aus wie ein Tunnel, der nur in eine Richtung funktioniert.',
  'This is also why the gateway updates the endpoint of the laptop to the outer source address of any authenticated message: the laptop can change networks, and the tunnel follows it (roaming).':
    'Aus demselben Grund setzt das Gateway den Endpunkt des Laptops auf die äußere Quelladresse jeder authentifizierten Nachricht: Der Laptop kann das Netz wechseln, und der Tunnel folgt ihm (Roaming).',
  'As forwarded by the gateway onto the office LAN.': 'So, wie das Gateway es ins Büro-LAN weiterleitet.',
  '00:00:5e:00:53:81 to 00:00:5e:00:53:82': '00:00:5e:00:53:81 an 00:00:5e:00:53:82',
  'The gateway is a router for the inner packet and decrements TTL.': 'Für das innere Paket ist das Gateway ein Router und verringert die TTL.',
  '192.0.2.2 to 192.0.2.130, TTL 63': '192.0.2.2 an 192.0.2.130, TTL 63',
  'Echo request, id 0x2b17, seq 1': 'Echo Request, ID 0x2b17, Seq 1',

  // ---- step reply
  'Reply, through the tunnel': 'Antwort, durch den Tunnel',
  'The server answers with an echo reply to 192.0.2.2. The gateway routes it into the tunnel, where cryptokey routing picks the laptop as the peer for 192.0.2.2. It now has its confirmation, so it encrypts the reply with its own sending key, counter 0, and sends it to the endpoint where the laptop was last seen.':
    'Der Server antwortet mit einem Echo Reply an 192.0.2.2. Das Gateway routet ihn in den Tunnel, wo das Cryptokey Routing den Laptop als Peer für 192.0.2.2 wählt. Es hat jetzt seine Bestätigung, also verschlüsselt es die Antwort mit seinem eigenen Sendeschlüssel, Zähler 0, und sendet sie an den Endpunkt, an dem der Laptop zuletzt gesehen wurde.',
  'Each direction has its own key and its own counter, so both start at 0 without a nonce ever repeating under the same key.':
    'Jede Richtung hat ihren eigenen Schlüssel und ihren eigenen Zähler, also beginnen beide bei 0, ohne dass sich je eine Nonce unter demselben Schlüssel wiederholt.',
  'The round trip of the ping is about 60 ms here, of which 30 ms was the handshake. Later pings take one round trip of 30 ms, because the session is reused until the next rekey.':
    'Der Umlauf des Pings dauert hier etwa 60 ms, davon 30 ms für den Handshake. Spätere Pings brauchen einen Umlauf von 30 ms, weil die Sitzung bis zum nächsten Rekey wiederverwendet wird.',
  'If nothing comes back through the tunnel for 10 seconds after a packet was received, the receiving side sends an empty keepalive. If a peer has sent data and received nothing for 15 seconds (Keepalive-Timeout plus Rekey-Timeout), it starts a new handshake.':
    'Kommt nach einem empfangenen Paket 10 Sekunden lang nichts durch den Tunnel zurück, sendet die empfangende Seite ein leeres Keepalive. Hat ein Peer Daten gesendet und 15 Sekunden lang nichts empfangen (Keepalive-Timeout plus Rekey-Timeout), beginnt er einen neuen Handshake.',
  'The capture on the office LAN shows the reply unencrypted, the one on the gateway uplink shows only WireGuard. Between the two, the gateway removed nothing but added 72 octets.':
    'Der Mitschnitt im Büro-LAN zeigt die Antwort unverschlüsselt, der am Gateway-Uplink nur WireGuard. Zwischen beiden hat das Gateway nichts entfernt, aber 72 Oktette hinzugefügt.',
  '51820 to 41414, length 136': '51820 an 41414, Länge 136',
  'Transport data, receiver 0x5a3c91e2, counter 0': 'Transportdaten, Empfänger 0x5a3c91e2, Zähler 0',
  'As sent by the server on the office LAN.': 'So, wie der Server es im Büro-LAN sendet.',
  '00:00:5e:00:53:82 to 00:00:5e:00:53:81': '00:00:5e:00:53:82 an 00:00:5e:00:53:81',
  '192.0.2.130 to 192.0.2.2, TTL 64': '192.0.2.130 an 192.0.2.2, TTL 64',
  'Echo reply, id 0x2b17, seq 1': 'Echo Reply, ID 0x2b17, Seq 1',
};
