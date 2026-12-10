import type { Overlay } from '../../overlay';

// German texts of the UDP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Syslog datagrams: one delivered, one lost without anybody noticing, one to a closed port.':
    'Syslog-Datagramme: eines kommt an, eines geht unbemerkt verloren, eines geht an einen geschlossenen Port.',
  'A web server (web01) sends log messages over UDP to a syslog server on the same LAN. One message is dropped by the switch, and one goes to a backup log server where no syslog daemon is running.':
    'Ein Webserver (web01) sendet Log-Meldungen über UDP an einen Syslog-Server im selben LAN. Eine Meldung verwirft der Switch, eine geht an einen Backup-Logserver, auf dem kein Syslog-Daemon läuft.',
  'UDP is the minimal transport: a datagram with source port, destination port, length and checksum, sent with no handshake and no acknowledgment. That makes it fast and simple, and it suits protocols where a lost message is acceptable or handled by the application itself: DNS, NTP, streaming, games, and here syslog. The price is that the sender never learns whether a datagram arrived. The only feedback UDP can get is an ICMP error from somewhere on the way.':
    'UDP ist der minimale Transport: ein Datagramm mit Quellport, Zielport, Länge und Prüfsumme, gesendet ohne Handshake und ohne Bestätigung. Das macht es schnell und einfach, und es passt zu Protokollen, bei denen eine verlorene Nachricht hinnehmbar ist oder die Anwendung selbst damit umgeht: DNS, NTP, Streaming, Spiele und hier Syslog. Der Preis: Der Sender erfährt nie, ob ein Datagramm angekommen ist. Die einzige Rückmeldung, die UDP bekommen kann, ist ein ICMP-Fehler von irgendwo unterwegs.',

  // ---- participants and links
  web01: 'web01',
  'Web server that sends its logs': 'Webserver, der seine Logs sendet',
  Switch: 'Switch',
  'Log server': 'Logserver',
  'syslog daemon listening on UDP port 514': 'Syslog-Daemon wartet auf UDP-Port 514',
  'Backup log': 'Backup-Log',
  'No syslog daemon running': 'Kein Syslog-Daemon aktiv',
  'Port 1': 'Port 1',
  'Port 2': 'Port 2',
  'Port 3': 'Port 3',

  // ---- categories
  'Syslog datagram': 'Syslog-Datagramm',
  'Lost datagram': 'Verlorenes Datagramm',
  'ICMP error': 'ICMP-Fehler',

  // ---- frames: summaries
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:14 to 00:00:5e:00:53:1e': '00:00:5e:00:53:14 an 00:00:5e:00:53:1e',
  '00:00:5e:00:53:14 to 00:00:5e:00:53:1f': '00:00:5e:00:53:14 an 00:00:5e:00:53:1f',
  '00:00:5e:00:53:1f to 00:00:5e:00:53:14': '00:00:5e:00:53:1f an 00:00:5e:00:53:14',
  '192.0.2.20 to 192.0.2.30, TTL 64': '192.0.2.20 an 192.0.2.30, TTL 64',
  '192.0.2.20 to 192.0.2.31, TTL 64': '192.0.2.20 an 192.0.2.31, TTL 64',
  '192.0.2.31 to 192.0.2.20, TTL 64': '192.0.2.31 an 192.0.2.20, TTL 64',
  '41644 to 514, length 120': '41644 an 514, Länge 120',
  '41644 to 514, length 108': '41644 an 514, Länge 108',
  '41644 to 514, length 101': '41644 an 514, Länge 101',
  '112 octets': '112 Oktette',
  '100 octets': '100 Oktette',
  '93 octets': '93 Oktette',
  'Destination Unreachable, port unreachable': 'Destination Unreachable, Port nicht erreichbar',

  // ---- 1 log message
  'Log message': 'Log-Meldung',
  'nginx on web01 logs a warning. The local syslog client wraps it in an RFC 5424 message and sends it as one UDP datagram to port 514 of the log server. The log server passes it to its syslog daemon, which writes it to disk. Nothing is sent back.':
    'nginx auf web01 protokolliert eine Warnung. Der lokale Syslog-Client verpackt sie in eine Meldung nach RFC 5424 und sendet sie als ein UDP-Datagramm an Port 514 des Logservers. Der Logserver gibt sie an seinen Syslog-Daemon weiter, der sie auf die Platte schreibt. Zurück kommt nichts.',
  'There is no connection to set up: the first and only packet already carries the data. For logging this keeps the sender simple and fast, even if the log server is slow or down.':
    'Es gibt keine Verbindung aufzubauen: Das erste und einzige Paket trägt schon die Daten. Für das Logging hält das den Sender einfach und schnell, auch wenn der Logserver langsam oder ausgefallen ist.',
  'The UDP header is always 8 octets, compared with at least 20 for TCP. Length = 8 + 112 octets of message.':
    'Der UDP-Header hat immer 8 Oktette, bei TCP sind es mindestens 20. Length = 8 + 112 Oktette Meldung.',
  'Compare with TCP: one packet here, at least seven packets for the same message over a fresh TCP connection (handshake, data, ACK, close).':
    'Zum Vergleich mit TCP: hier ein Paket, für dieselbe Meldung über eine neue TCP-Verbindung mindestens sieben Pakete (Handshake, Daten, ACK, Abbau).',
  'As sent by web01. The switch forwards it unchanged to port 2.': 'So, wie web01 es sendet. Der Switch leitet es unverändert an Port 2 weiter.',

  // ---- 2 lost
  'Log message (lost)': 'Log-Meldung (verloren)',
  'The next message leaves web01 like the first one, but the switch drops it: its output queue towards the log server is full during a short burst of traffic. The log server never sees the message, and web01 never finds out.':
    'Die nächste Meldung verlässt web01 wie die erste, aber der Switch verwirft sie: Seine Ausgangswarteschlange zum Logserver ist während einer kurzen Verkehrsspitze voll. Der Logserver sieht die Meldung nie, und web01 erfährt es nie.',
  'Ethernet, IP and UDP are all best effort. Dropping is how switches and routers handle overload, and nothing below the application retransmits a UDP datagram.':
    'Ethernet, IP und UDP arbeiten alle nach Best Effort. Verwerfen ist die Art, wie Switches und Router mit Überlast umgehen, und unterhalb der Anwendung wiederholt niemand ein UDP-Datagramm.',
  'Syslog over UDP loses messages under load. RFC 5426 accepts that; where every message counts, syslog over TCP (RFC 6587) or TLS (RFC 5425) is used instead.':
    'Syslog über UDP verliert unter Last Meldungen. RFC 5426 nimmt das in Kauf; wo jede Meldung zählt, wird stattdessen Syslog über TCP (RFC 6587) oder TLS (RFC 5425) verwendet.',
  'The same silence happens when the log server is down, the address is wrong, or a firewall drops the datagram. From the sender side all of these look identical.':
    'Dieselbe Stille entsteht, wenn der Logserver aus ist, die Adresse falsch ist oder eine Firewall das Datagramm verwirft. Von der Senderseite aus sehen alle diese Fälle gleich aus.',
  'UDP does not mean "unreliable" in the sense of "often broken"; most datagrams arrive. It means nobody checks, so the application has to decide whether that matters.':
    'UDP heißt nicht "unzuverlässig" im Sinne von "oft kaputt"; die meisten Datagramme kommen an. Es heißt, dass niemand prüft, also muss die Anwendung entscheiden, ob das wichtig ist.',
  'As sent by web01. This frame never leaves the switch.': 'So, wie web01 ihn sendet. Dieser Rahmen verlässt den Switch nie.',

  // ---- 3 closed port
  'Log message to backup': 'Log-Meldung ans Backup',
  'web01 also sends a copy of its messages to a backup log server. The datagram arrives, but no process on the backup server has a socket bound to UDP port 514.':
    'web01 sendet eine Kopie seiner Meldungen auch an einen Backup-Logserver. Das Datagramm kommt an, aber kein Prozess auf dem Backup-Server hat einen Socket an UDP-Port 514 gebunden.',
  'IP delivered the packet to the right host; UDP on that host uses the destination port to find the receiving application, and there is none.':
    'IP hat das Paket beim richtigen Host abgeliefert; UDP auf diesem Host sucht über den Zielport die empfangende Anwendung, und es gibt keine.',
  'For the network everything worked. The failure is purely at the transport layer on the receiving host.':
    'Für das Netz hat alles geklappt. Der Fehler liegt allein in der Transportschicht des empfangenden Hosts.',
  'As sent by web01. The switch forwards it unchanged to port 3.': 'So, wie web01 es sendet. Der Switch leitet es unverändert an Port 3 weiter.',

  // ---- 4 port unreachable
  'Port unreachable': 'Port nicht erreichbar',
  'The backup server answers with ICMP Destination Unreachable, code 3 (port unreachable), and quotes the IP header, the UDP header and the start of the data. From the quoted ports web01 can tell which of its sockets the error is about.':
    'Der Backup-Server antwortet mit ICMP Destination Unreachable, Code 3 (Port nicht erreichbar), und zitiert den IP-Header, den UDP-Header und den Anfang der Daten. An den zitierten Ports erkennt web01, welchen seiner Sockets der Fehler betrifft.',
  'RFC 1122 says a host should report datagrams for ports nobody listens on. It is the closest thing to a "connection refused" that UDP has.':
    'Laut RFC 1122 soll ein Host Datagramme an Ports melden, auf denen niemand wartet. Näher kommt UDP an ein "Connection refused" nicht heran.',
  'On Linux the error reaches the application only if its UDP socket is connected (then the next send or receive fails with ECONNREFUSED) or if it asked for errors with IP_RECVERR. A typical syslog client never notices. Linux also rate-limits these messages.':
    'Unter Linux erreicht der Fehler die Anwendung nur, wenn ihr UDP-Socket verbunden ist (dann schlägt das nächste Senden oder Empfangen mit ECONNREFUSED fehl) oder wenn sie mit IP_RECVERR nach Fehlern gefragt hat. Ein typischer Syslog-Client merkt nichts. Linux begrenzt außerdem die Rate dieser Meldungen.',
  'Firewalls often drop these ICMP messages or filter the datagram silently, so a missing error does not prove the port is open. Port scanners rely on exactly this difference.':
    'Firewalls verwerfen diese ICMP-Meldungen oft oder filtern das Datagramm stillschweigend, ein fehlender Fehler beweist also nicht, dass der Port offen ist. Portscanner nutzen genau diesen Unterschied.',
  'TCP answers a closed port with RST inside its own protocol. UDP has no way to do that, so the answer comes from ICMP, one layer below.':
    'TCP antwortet auf einen geschlossenen Port mit RST in seinem eigenen Protokoll. UDP hat dafür keinen Weg, deshalb kommt die Antwort von ICMP, eine Schicht darunter.',
  'As delivered to web01.': 'So, wie es bei web01 ankommt.',
};
