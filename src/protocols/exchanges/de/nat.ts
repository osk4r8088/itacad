import type { Overlay } from '../../overlay';

// German texts of the NAT exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Two laptops share one public address: rewritten addresses and ports, a translation table, a dropped packet from outside, port forwarding.':
    'Zwei Laptops teilen sich eine öffentliche Adresse: umgeschriebene Adressen und Ports, eine Übersetzungstabelle, ein verworfenes Paket von außen, Portweiterleitung.',
  'Two laptops in a home LAN with private addresses use the Internet through a router with one public address. Both connect to the same web server, one also asks DNS, a stranger knocks from outside, and a port forwarding rule lets one connection in.':
    'Zwei Laptops in einem Heim-LAN mit privaten Adressen nutzen das Internet über einen Router mit einer öffentlichen Adresse. Beide verbinden sich mit demselben Webserver, einer fragt außerdem DNS, ein Fremder klopft von außen an, und eine Portweiterleitung lässt eine Verbindung herein.',
  'Network address translation lets a whole private network share one public IPv4 address. The router rewrites source addresses and ports on the way out, remembers each rewrite in a table, and uses that table to send replies to the right host. Every step here has two captures, inside and outside the router: compare them to see exactly what changes.\n\nThe "known so far" panel shows the router\'s translation table as it fills up: inside address and port on the left, outside address and port and the remote end on the right.':
    'Network Address Translation lässt ein ganzes privates Netz eine öffentliche IPv4-Adresse teilen. Der Router schreibt auf dem Weg nach draußen Quelladressen und Ports um, merkt sich jede Umschreibung in einer Tabelle und schickt Antworten anhand dieser Tabelle an den richtigen Host. Jeder Schritt hier hat zwei Mitschnitte, innerhalb und außerhalb des Routers: Vergleiche sie, um genau zu sehen, was sich ändert.\n\nDas Feld "Bisher bekannt" zeigt die Übersetzungstabelle des Routers, wie sie sich füllt: links innere Adresse und Port, rechts äußere Adresse und Port und die Gegenstelle.',
  'Laptop A': 'Laptop A',
  'Laptop B': 'Laptop B',
  Switch: 'Switch',
  'Router (NAT)': 'Router (NAT)',
  Internet: 'Internet',
  'Web server': 'Webserver',
  'DNS resolver': 'DNS-Resolver',
  'The provider\'s resolver': 'Der Resolver des Providers',
  'Internet host': 'Internet-Host',
  'LAN (inside)': 'LAN (innen)',
  'WAN (outside)': 'WAN (außen)',
  'Outgoing, source rewritten': 'Ausgehend, Quelle umgeschrieben',
  'Reply, destination rewritten': 'Antwort, Ziel umgeschrieben',
  'No entry, dropped': 'Kein Eintrag, verworfen',
  'Port forwarding': 'Portweiterleitung',

  // ---- step a-syn
  'Laptop A opens a connection to the web server from its private address 192.168.1.10, port 51000. The router replaces the source address with its own public address 198.51.100.20 and records the translation in its table. Port 51000 is still free on the outside, so it keeps it.':
    'Laptop A öffnet von seiner privaten Adresse 192.168.1.10, Port 51000, eine Verbindung zum Webserver. Der Router ersetzt die Quelladresse durch seine eigene öffentliche Adresse 198.51.100.20 und trägt die Übersetzung in seine Tabelle ein. Port 51000 ist außen noch frei, also behält er ihn.',
  '192.168.1.0/24 is a private range (RFC 1918): it can be used in any LAN, and routers on the Internet do not route it. To talk to the Internet, the LAN has to borrow the router\'s public address.':
    '192.168.1.0/24 ist ein privater Bereich (RFC 1918): Er darf in jedem LAN verwendet werden, und Router im Internet routen ihn nicht. Um mit dem Internet zu sprechen, muss sich das LAN die öffentliche Adresse des Routers leihen.',
  'Compare the two captures: source address and the IPv4 and TCP checksums differ, everything else of the TCP segment is the same. Keeping the port when possible is called port preservation; RFC 4787 and RFC 5382 recommend it but do not require it.':
    'Vergleiche die beiden Mitschnitte: Quelladresse sowie IPv4- und TCP-Prüfsumme unterscheiden sich, alles andere am TCP-Segment ist gleich. Den Port nach Möglichkeit zu behalten heißt Port Preservation; RFC 4787 und RFC 5382 empfehlen es, verlangen es aber nicht.',
  'The TCP checksum changes although the router only touched the IP address: TCP\'s checksum covers a pseudo-header with both IP addresses. Every NAT has to fix transport checksums too.':
    'Die TCP-Prüfsumme ändert sich, obwohl der Router nur die IP-Adresse angefasst hat: Die Prüfsumme von TCP deckt einen Pseudo-Header mit beiden IP-Adressen ab. Jedes NAT muss auch die Prüfsummen der Transportschicht korrigieren.',
  'Inside, as sent by the LAN host.': 'Innen, so, wie der Host im LAN es sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.168.1.10 to 203.0.113.80, TTL 64': '192.168.1.10 an 203.0.113.80, TTL 64',
  'SACK-Permitted': 'SACK-Permitted',
  '51000 to 80, [SYN]': '51000 an 80, [SYN]',
  'Outside, after translation, as sent to the Internet.': 'Außen, nach der Übersetzung, so, wie es ins Internet geht.',
  '00:00:5e:00:53:02 to 00:00:5e:00:53:03': '00:00:5e:00:53:02 an 00:00:5e:00:53:03',
  'Recomputed by the router: the address and port it changed are covered by this checksum.':
    'Vom Router neu berechnet: Die Adresse und der Port, die er geändert hat, fließen in diese Prüfsumme ein.',
  'Rewritten by the router.': 'Vom Router umgeschrieben.',
  '198.51.100.20 to 203.0.113.80, TTL 63': '198.51.100.20 an 203.0.113.80, TTL 63',

  // ---- step a-synack
  'The server answers the address it saw: 198.51.100.20, port 51000. The router looks up that port in its table, finds laptop A, and rewrites the destination back to 192.168.1.10.':
    'Der Server antwortet an die Adresse, die er gesehen hat: 198.51.100.20, Port 51000. Der Router sucht diesen Port in seiner Tabelle, findet Laptop A und schreibt das Ziel zurück auf 192.168.1.10.',
  'The table entry created by the outgoing packet is what lets the reply in. The server never learns the private address.':
    'Der Tabelleneintrag, den das ausgehende Paket angelegt hat, lässt die Antwort herein. Der Server erfährt die private Adresse nie.',
  'Inside, after translation, as delivered to the LAN host.': 'Innen, nach der Übersetzung, so, wie es beim Host im LAN ankommt.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.80 to 192.168.1.10, TTL 54': '203.0.113.80 an 192.168.1.10, TTL 54',
  '80 to 51000, [ACK, SYN]': '80 an 51000, [ACK, SYN]',
  'Outside, as it arrives from the Internet.': 'Außen, so, wie es aus dem Internet ankommt.',
  '00:00:5e:00:53:03 to 00:00:5e:00:53:02': '00:00:5e:00:53:03 an 00:00:5e:00:53:02',
  '203.0.113.80 to 198.51.100.20, TTL 55': '203.0.113.80 an 198.51.100.20, TTL 55',

  // ---- step a-ack
  'Laptop A completes the handshake; the router translates it with the same entry.':
    'Laptop A schließt den Handshake ab; der Router übersetzt das mit demselben Eintrag.',
  'The router watches the TCP flags. An established connection keeps its entry much longer than a half-open one: RFC 5382 asks for at least 2 hours 4 minutes of idle time for established connections.':
    'Der Router beobachtet die TCP-Flags. Eine aufgebaute Verbindung behält ihren Eintrag viel länger als eine halboffene: RFC 5382 verlangt für aufgebaute Verbindungen mindestens 2 Stunden 4 Minuten Leerlauf.',
  '51000 to 80, [ACK]': '51000 an 80, [ACK]',

  // ---- step b-syn
  'Laptop B happens to use the same source port, 51000, to the same server. On the outside both would become 198.51.100.20:51000 to 203.0.113.80:80, the same connection. So the router picks another port, 62210, for laptop B.':
    'Laptop B verwendet zufällig denselben Quellport, 51000, zum selben Server. Außen würden beide zu 198.51.100.20:51000 an 203.0.113.80:80, also zur selben Verbindung. Darum wählt der Router für Laptop B einen anderen Port, 62210.',
  'This is port address translation (PAT, or NAPT in RFC 3022): the router multiplexes many inside hosts onto one public address by giving each connection its own outside port. Without the port, the router could not tell the replies apart.':
    'Das ist Port Address Translation (PAT, in RFC 3022 NAPT): Der Router bündelt viele innere Hosts auf eine öffentliche Adresse, indem er jeder Verbindung einen eigenen äußeren Port gibt. Ohne den Port könnte der Router die Antworten nicht auseinanderhalten.',
  'One public address offers about 64000 ports per protocol and remote end, so a home router rarely runs out. Large carrier NATs, shared by thousands of customers, have to ration ports.':
    'Eine öffentliche Adresse bietet pro Protokoll und Gegenstelle etwa 64000 Ports, also gehen sie einem Heimrouter selten aus. Große Carrier-NATs, die sich Tausende Kunden teilen, müssen Ports zuteilen.',
  'The private side and the public side are two different connections as far as addresses go; only the router knows they belong together.':
    'Was die Adressen angeht, sind private und öffentliche Seite zwei verschiedene Verbindungen; nur der Router weiß, dass sie zusammengehören.',
  '00:00:5e:00:53:0b to 00:00:5e:00:53:01': '00:00:5e:00:53:0b an 00:00:5e:00:53:01',
  '192.168.1.11 to 203.0.113.80, TTL 64': '192.168.1.11 an 203.0.113.80, TTL 64',
  '62210 to 80, [SYN]': '62210 an 80, [SYN]',

  // ---- step b-synack
  'The reply for port 62210 goes to laptop B, port 51000; the reply for port 51000 went to laptop A. The destination port on the outside is what tells them apart.':
    'Die Antwort für Port 62210 geht an Laptop B, Port 51000; die Antwort für Port 51000 ging an Laptop A. Der Zielport auf der Außenseite hält sie auseinander.',
  'Both replies come from the same server address and port to the same public address. The translation table is keyed by the outside port.':
    'Beide Antworten kommen von derselben Serveradresse und demselben Port an dieselbe öffentliche Adresse. Die Übersetzungstabelle ist nach dem äußeren Port geordnet.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0b': '00:00:5e:00:53:01 an 00:00:5e:00:53:0b',
  '203.0.113.80 to 192.168.1.11, TTL 54': '203.0.113.80 an 192.168.1.11, TTL 54',
  '80 to 62210, [ACK, SYN]': '80 an 62210, [ACK, SYN]',

  // ---- step b-dns
  'DNS query, B': 'DNS-Anfrage, B',
  'Laptop B sends a DNS query over UDP. UDP has no connection and no flags, but the router creates a table entry all the same, from the first outgoing datagram.':
    'Laptop B sendet eine DNS-Anfrage über UDP. UDP hat keine Verbindung und keine Flags, aber der Router legt trotzdem einen Tabelleneintrag an, aus dem ersten ausgehenden Datagramm.',
  'For UDP the router cannot see when a "connection" ends, so it simply removes the entry after a period without traffic.':
    'Bei UDP kann der Router nicht sehen, wann eine "Verbindung" endet, also entfernt er den Eintrag einfach nach einer Zeit ohne Verkehr.',
  'RFC 4787 asks for a UDP mapping timeout of at least 2 minutes, recommends 5 minutes, and allows shorter values only for well-known ports such as DNS. Many home routers use 30 to 180 seconds.':
    'RFC 4787 verlangt für UDP-Zuordnungen einen Timeout von mindestens 2 Minuten, empfiehlt 5 Minuten und erlaubt kürzere Werte nur für bekannte Ports wie DNS. Viele Heimrouter verwenden 30 bis 180 Sekunden.',
  'The UDP checksum is recomputed as well. It also covers the pseudo-header with the IP addresses.':
    'Auch die UDP-Prüfsumme wird neu berechnet. Sie deckt ebenfalls den Pseudo-Header mit den IP-Adressen ab.',
  '192.168.1.11 to 198.51.100.53, TTL 64': '192.168.1.11 an 198.51.100.53, TTL 64',
  '53211 to 53, length 41': '53211 an 53, Länge 41',
  'www.example.com A': 'www.example.com A',
  'Query 0x2b7e: www.example.com A': 'Anfrage 0x2b7e: www.example.com A',
  '198.51.100.20 to 198.51.100.53, TTL 63': '198.51.100.20 an 198.51.100.53, TTL 63',

  // ---- step b-dns-reply
  'DNS answer, B': 'DNS-Antwort, B',
  'The answer comes back to the public address and port 53211, and the router delivers it to laptop B.':
    'Die Antwort kommt an die öffentliche Adresse und Port 53211 zurück, und der Router stellt sie Laptop B zu.',
  'The mapping is still there, so the reply passes. If the answer came after the timeout, the router would have forgotten it and drop the datagram.':
    'Die Zuordnung ist noch da, also kommt die Antwort durch. Käme sie nach dem Timeout, hätte der Router die Zuordnung vergessen und würde das Datagramm verwerfen.',
  '198.51.100.53 to 192.168.1.11, TTL 54': '198.51.100.53 an 192.168.1.11, TTL 54',
  '53 to 53211, length 57': '53 an 53211, Länge 57',
  'www.example.com A 203.0.113.80': 'www.example.com A 203.0.113.80',
  'Response 0x2b7e: 1 answer, 0 authority, 0 additional': 'Antwort 0x2b7e: 1 Answer, 0 Authority, 0 Additional',
  '198.51.100.53 to 198.51.100.20, TTL 55': '198.51.100.53 an 198.51.100.20, TTL 55',

  // ---- step unsolicited
  'Unsolicited SYN': 'Unerwartetes SYN',
  'A host on the Internet tries to connect to 198.51.100.20, port 22. No inside host ever opened a connection that would match, so the router has no entry and does not know where to send the packet. It drops it.':
    'Ein Host im Internet versucht, sich mit 198.51.100.20, Port 22, zu verbinden. Kein innerer Host hat je eine passende Verbindung geöffnet, also hat der Router keinen Eintrag und weiß nicht, wohin mit dem Paket. Er verwirft es.',
  'Translation entries are created only by outgoing traffic. A packet that starts a connection from outside has nothing to match.':
    'Übersetzungseinträge entstehen nur durch ausgehenden Verkehr. Ein Paket, das von außen eine Verbindung beginnt, findet nichts, wozu es passt.',
  'RFC 5382 says a NAT must not answer such a SYN for at least 6 seconds, in case an inside host opens the same connection at that moment, and should then send ICMP Port Unreachable. Many home routers drop it silently instead, so port scanners see the port as filtered.':
    'Laut RFC 5382 darf ein NAT auf ein solches SYN mindestens 6 Sekunden lang nicht antworten, falls ein innerer Host gerade dieselbe Verbindung öffnet, und sollte danach ICMP Port Unreachable senden. Viele Heimrouter verwerfen es stattdessen stillschweigend, deshalb sehen Portscanner den Port als gefiltert.',
  'This is why NAT is often mistaken for a firewall. The protection is a side effect of not knowing where to deliver; the router\'s actual firewall rules are a separate thing.':
    'Deshalb wird NAT oft mit einer Firewall verwechselt. Der Schutz ist eine Nebenwirkung davon, dass der Router nicht weiß, wohin er zustellen soll; die eigentlichen Firewall-Regeln des Routers sind etwas anderes.',
  '203.0.113.99 to 198.51.100.20, TTL 55': '203.0.113.99 an 198.51.100.20, TTL 55',
  '44123 to 22, [SYN]': '44123 an 22, [SYN]',

  // ---- step forward-syn
  'SYN to forwarded port': 'SYN an weitergeleiteten Port',
  'Laptop A runs a test web server on port 80. The router\'s owner has configured a port forwarding rule: TCP 8080 on the public address goes to 192.168.1.10, port 80. Now a SYN from outside to port 8080 has an entry to match, and the router rewrites the destination address and port.':
    'Auf Laptop A läuft ein Test-Webserver auf Port 80. Der Besitzer des Routers hat eine Portweiterleitung eingerichtet: TCP 8080 auf der öffentlichen Adresse geht an 192.168.1.10, Port 80. Jetzt hat ein SYN von außen an Port 8080 einen passenden Eintrag, und der Router schreibt Zieladresse und Zielport um.',
  'Port forwarding is a static entry in the translation table, created by configuration instead of by outgoing traffic. It is the explicit exception to "nothing gets in that was not asked for".':
    'Eine Portweiterleitung ist ein statischer Eintrag in der Übersetzungstabelle, angelegt durch Konfiguration statt durch ausgehenden Verkehr. Sie ist die ausdrückliche Ausnahme von "es kommt nichts herein, wonach nicht gefragt wurde".',
  'Here the destination is rewritten, not the source; this is sometimes called destination NAT. The outside port does not have to match the inside port.':
    'Hier wird das Ziel umgeschrieben, nicht die Quelle; das heißt manchmal Destination NAT. Der äußere Port muss nicht mit dem inneren übereinstimmen.',
  'Behind a carrier-grade NAT (shared address space 100.64.0.0/10, RFC 6598) the home router itself has no public address, and port forwarding on it cannot work: the packets never reach it.':
    'Hinter einem Carrier-Grade NAT (Shared Address Space 100.64.0.0/10, RFC 6598) hat der Heimrouter selbst keine öffentliche Adresse, und eine Portweiterleitung auf ihm kann nicht funktionieren: Die Pakete erreichen ihn nie.',
  '203.0.113.99 to 192.168.1.10, TTL 54': '203.0.113.99 an 192.168.1.10, TTL 54',
  '44124 to 80, [SYN]': '44124 an 80, [SYN]',
  '44124 to 8080, [SYN]': '44124 an 8080, [SYN]',
  'NAT TCP forwarding (static)': 'NAT-TCP-Weiterleitung (statisch)',

  // ---- step forward-synack
  'SYN-ACK from A': 'SYN-ACK von A',
  'Laptop A answers from 192.168.1.10, port 80. On the way out, the router rewrites the source back to 198.51.100.20:8080, the address the client connected to.':
    'Laptop A antwortet von 192.168.1.10, Port 80. Auf dem Weg nach draußen schreibt der Router die Quelle zurück auf 198.51.100.20:8080, die Adresse, mit der sich der Client verbunden hat.',
  'The client expects the answer from the address and port it sent its SYN to. An answer from any other address would not match its connection.':
    'Der Client erwartet die Antwort von der Adresse und dem Port, an die er sein SYN gesendet hat. Eine Antwort von irgendeiner anderen Adresse würde nicht zu seiner Verbindung passen.',
  'IPv6 normally needs none of this: there are enough addresses for every device to have a public one, and a stateful firewall on the router provides the "nothing gets in unasked" part on purpose.':
    'IPv6 braucht davon normalerweise nichts: Es gibt genug Adressen, damit jedes Gerät eine öffentliche hat, und eine zustandsbehaftete Firewall auf dem Router sorgt gezielt dafür, dass nichts ungefragt hereinkommt.',
  '192.168.1.10 to 203.0.113.99, TTL 64': '192.168.1.10 an 203.0.113.99, TTL 64',
  '80 to 44124, [ACK, SYN]': '80 an 44124, [ACK, SYN]',
  '198.51.100.20 to 203.0.113.99, TTL 63': '198.51.100.20 an 203.0.113.99, TTL 63',
  '8080 to 44124, [ACK, SYN]': '8080 an 44124, [ACK, SYN]',
};
