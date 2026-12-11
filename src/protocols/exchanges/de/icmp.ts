import type { Overlay } from '../../overlay';

// German texts of the ICMP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Ping and traceroute: Echo Request and Reply, and Time Exceeded from the routers on the way.':
    'Ping und Traceroute: Echo Request und Reply sowie Time Exceeded von den Routern unterwegs.',
  'A client pings a server on the Internet, then runs traceroute (ICMP variant, as with traceroute -I on Linux or tracert on Windows) to find the routers in between.':
    'Ein Client pingt einen Server im Internet an und startet dann Traceroute (ICMP-Variante, wie traceroute -I unter Linux oder tracert unter Windows), um die Router dazwischen zu finden.',
  'ICMP is how IP reports problems and answers diagnostics. Ping sends an Echo Request and measures how long the Echo Reply takes. Traceroute uses an error message on purpose: it sends probes with TTL 1, 2, 3 and so on. Each router that drops a probe because its TTL ran out answers with Time Exceeded, and its source address reveals the router. When a probe finally reaches the destination, the destination answers with an Echo Reply and traceroute stops.\n\nOnly the first and the last router are shown; the probes for hops 2 to 7 work exactly like the one for hop 8. The router addresses come from documentation ranges: Router A answers from its LAN address 192.0.2.1, Router B from its uplink address 203.0.113.2.':
    'Über ICMP meldet IP Probleme und beantwortet Diagnoseanfragen. Ping sendet einen Echo Request und misst, wie lange der Echo Reply braucht. Traceroute nutzt absichtlich eine Fehlermeldung: Es sendet Proben mit TTL 1, 2, 3 und so weiter. Jeder Router, der eine Probe verwirft, weil ihre TTL abgelaufen ist, antwortet mit Time Exceeded, und dessen Quelladresse verrät den Router. Erreicht eine Probe schließlich das Ziel, antwortet das Ziel mit einem Echo Reply, und Traceroute hört auf.\n\nGezeigt werden nur der erste und der letzte Router; die Proben für die Hops 2 bis 7 funktionieren genau wie die für Hop 8. Die Router-Adressen stammen aus Dokumentationsbereichen: Router A antwortet von seiner LAN-Adresse 192.0.2.1, Router B von seiner Uplink-Adresse 203.0.113.2.',

  // ---- participants and links
  Client: 'Client',
  'Router A': 'Router A',
  'LAN 192.0.2.1, uplink 198.51.100.2': 'LAN 192.0.2.1, Uplink 198.51.100.2',
  Internet: 'Internet',
  'Six more routers in this example': 'In diesem Beispiel sechs weitere Router',
  'Router B': 'Router B',
  'uplink 203.0.113.2, LAN 203.0.113.65': 'Uplink 203.0.113.2, LAN 203.0.113.65',
  Server: 'Server',
  'Client LAN': 'Client-LAN',
  'Uplink A': 'Uplink A',
  'Uplink B': 'Uplink B',
  'Server LAN': 'Server-LAN',

  // ---- categories
  Ping: 'Ping',
  'Traceroute probe': 'Traceroute-Probe',
  'Time Exceeded': 'Time Exceeded',
  'Echo Reply': 'Echo Reply',

  // ---- 1 ping request
  'Ping request': 'Ping-Anfrage',
  'ping sends an ICMP Echo Request (type 8) to the server. The identifier marks this ping process, the sequence number counts the requests. The data starts with the send time, so ping can compute the round-trip time from the reply alone.':
    'ping sendet einen ICMP Echo Request (Typ 8) an den Server. Der Identifier kennzeichnet diesen Ping-Prozess, die Sequence Number zählt die Anfragen. Die Daten beginnen mit der Sendezeit, so kann ping die Round-Trip-Zeit allein aus der Antwort berechnen.',
  'Echo Request and Reply test whether a host is reachable at the IP level and how long a round trip takes, without needing any application or port on the target.':
    'Echo Request und Reply prüfen, ob ein Host auf IP-Ebene erreichbar ist und wie lange ein Hin- und Rückweg dauert, ohne dass auf dem Ziel eine Anwendung oder ein Port nötig ist.',
  'Linux ping sends 56 data octets by default, which makes 64 octets of ICMP and 84 of IP: hence "PING ... 56(84) bytes of data". One request per second.':
    'ping unter Linux sendet standardmäßig 56 Oktette Daten, das ergibt 64 Oktette ICMP und 84 IP: daher "PING ... 56(84) bytes of data". Eine Anfrage pro Sekunde.',
  'No reply does not prove the host is down: many firewalls drop Echo Requests. Conversely, a reply only proves IP reachability, not that a service works.':
    'Keine Antwort beweist nicht, dass der Host aus ist: Viele Firewalls verwerfen Echo Requests. Umgekehrt beweist eine Antwort nur die Erreichbarkeit über IP, nicht, dass ein Dienst funktioniert.',
  'ICMP has no ports. The identifier plays that role, so several ping processes on one host can tell their replies apart.':
    'ICMP hat keine Ports. Der Identifier übernimmt diese Rolle, so können mehrere Ping-Prozesse auf einem Host ihre Antworten auseinanderhalten.',
  'As sent by the client.': 'So, wie der Client es sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  'Echo request, id 0x2c4f, seq 1': 'Echo Request, ID 0x2c4f, Seq 1',
  'As delivered to the server, after 8 routers.': 'So, wie es beim Server ankommt, nach 8 Routern.',
  '00:00:5e:00:53:21 to 00:00:5e:00:53:50': '00:00:5e:00:53:21 an 00:00:5e:00:53:50',
  '192.0.2.50 to 203.0.113.80, TTL 56': '192.0.2.50 an 203.0.113.80, TTL 56',

  // ---- 2 ping reply
  'Ping reply': 'Ping-Antwort',
  'The server answers with an Echo Reply (type 0): same identifier, same sequence number, same data, source and destination address swapped. The client matches it by identifier and sequence number and prints the round-trip time, here 20 ms, and the TTL of the reply.':
    'Der Server antwortet mit einem Echo Reply (Typ 0): gleicher Identifier, gleiche Sequence Number, gleiche Daten, Quell- und Zieladresse vertauscht. Der Client ordnet ihn über Identifier und Sequence Number zu und gibt die Round-Trip-Zeit aus, hier 20 ms, dazu die TTL der Antwort.',
  'Returning the data unchanged lets the sender verify the reply and read its own timestamp back.':
    'Weil die Daten unverändert zurückkommen, kann der Sender die Antwort prüfen und seinen eigenen Zeitstempel zurücklesen.',
  'ping shows "ttl=56": the server started at 64 and 8 routers decremented it. Initial values of 64 (Linux, macOS) or 128 (Windows) let you guess the operating system and the hop count.':
    'ping zeigt "ttl=56": Der Server hat mit 64 begonnen, und 8 Router haben den Wert verringert. Aus den Startwerten 64 (Linux, macOS) oder 128 (Windows) lassen sich das Betriebssystem und die Zahl der Hops erraten.',
  'Duplicate replies (DUP!) point to a network problem such as a loop; replies with a different sequence than expected mean earlier requests were lost or delayed.':
    'Doppelte Antworten (DUP!) deuten auf ein Netzproblem wie eine Schleife hin; Antworten mit einer anderen Sequence Number als erwartet bedeuten, dass frühere Anfragen verloren gingen oder sich verspätet haben.',
  'Only Type changed in the ICMP header (8 to 0), and the checksum went up by exactly 0x0800 to compensate. The one’s complement checksum makes such small changes easy to update incrementally (RFC 1624).':
    'Im ICMP-Header hat sich nur Type geändert (8 zu 0), und die Prüfsumme ist zum Ausgleich um genau 0x0800 gestiegen. Mit der Einerkomplement-Prüfsumme lassen sich solche kleinen Änderungen leicht inkrementell nachführen (RFC 1624).',
  'As sent by the server.': 'So, wie der Server es sendet.',
  '00:00:5e:00:53:50 to 00:00:5e:00:53:21': '00:00:5e:00:53:50 an 00:00:5e:00:53:21',
  '203.0.113.80 to 192.0.2.50, TTL 64': '203.0.113.80 an 192.0.2.50, TTL 64',
  'Copied from the request.': 'Aus der Anfrage übernommen.',
  'Echo reply, id 0x2c4f, seq 1': 'Echo Reply, ID 0x2c4f, Seq 1',
  'As delivered to the client, after 8 routers.': 'So, wie es beim Client ankommt, nach 8 Routern.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.80 to 192.0.2.50, TTL 56': '203.0.113.80 an 192.0.2.50, TTL 56',

  // ---- 3 probe TTL 1
  'Probe, TTL 1': 'Probe, TTL 1',
  'traceroute starts with a probe whose TTL is 1. It is an ordinary Echo Request addressed to the server, but it will not get further than the first router.':
    'traceroute beginnt mit einer Probe, deren TTL 1 ist. Sie ist ein gewöhnlicher Echo Request an den Server, kommt aber nicht weiter als bis zum ersten Router.',
  'A router decrements TTL before forwarding. With TTL 1 the result is 0, so the first router must drop the packet and, as required by RFC 1812, report it to the source.':
    'Ein Router verringert die TTL vor dem Weiterleiten. Bei TTL 1 ergibt das 0, also muss der erste Router das Paket verwerfen und es, wie RFC 1812 verlangt, der Quelle melden.',
  'traceroute sends three probes per TTL by default and prints three times per hop. Only the first probe per hop is shown here.':
    'traceroute sendet standardmäßig drei Proben pro TTL und gibt drei Zeiten pro Hop aus. Hier ist nur die erste Probe pro Hop gezeigt.',
  'traceroute does not ask routers anything. It provokes an error message whose sender address gives the router away.':
    'traceroute fragt die Router gar nichts. Es provoziert eine Fehlermeldung, deren Absenderadresse den Router verrät.',
  'As sent by the client: TTL 1.': 'So, wie der Client es sendet: TTL 1.',
  'Probe for hop 1.': 'Probe für Hop 1.',
  '192.0.2.50 to 203.0.113.80, TTL 1': '192.0.2.50 an 203.0.113.80, TTL 1',
  'Sequence numbering of probes differs between implementations. Shown: three probes per TTL, counted from 1.':
    'Die Nummerierung der Proben unterscheidet sich zwischen Implementierungen. Gezeigt: drei Proben pro TTL, gezählt ab 1.',
  'The content of probe data differs between traceroute implementations; zeros are an assumption.':
    'Der Inhalt der Probendaten unterscheidet sich zwischen Traceroute-Implementierungen; Nullen sind eine Annahme.',
  'Echo request, id 0x5b10, seq 1': 'Echo Request, ID 0x5b10, Seq 1',

  // ---- 4 expired at hop 1
  'Expired at hop 1': 'Abgelaufen bei Hop 1',
  'Router A drops the probe and sends ICMP Time Exceeded (type 11, code 0) to the client. It quotes the dropped packet, including its IP header with TTL 1 and the Echo header with traceroute’s identifier and sequence number, so traceroute can match the error to its probe. traceroute prints hop 1: 192.0.2.1.':
    'Router A verwirft die Probe und sendet ICMP Time Exceeded (Typ 11, Code 0) an den Client. Er zitiert das verworfene Paket, samt IP-Header mit TTL 1 und Echo-Header mit Identifier und Sequence Number von traceroute, sodass traceroute den Fehler seiner Probe zuordnen kann. traceroute gibt Hop 1 aus: 192.0.2.1.',
  'The source address of the error is the router interface it was sent from (RFC 1812, 4.3.2.4). That is the address traceroute shows for the hop.':
    'Die Quelladresse des Fehlers ist das Router-Interface, von dem er gesendet wurde (RFC 1812, 4.3.2.4). Diese Adresse zeigt traceroute für den Hop an.',
  'The quote here contains the whole 60-octet probe, because it fits easily into the 576 octets RFC 1812 allows.':
    'Das Zitat enthält hier die ganze Probe von 60 Oktetten, weil sie leicht in die 576 Oktette passt, die RFC 1812 erlaubt.',
  'Many routers rate-limit ICMP or do not send Time Exceeded at all; traceroute then prints "* * *" for that hop although packets pass through it. Load balancing can send probes for different TTLs along different paths, so a trace may mix routers from several paths.':
    'Viele Router begrenzen die Rate von ICMP oder senden gar kein Time Exceeded; traceroute gibt dann "* * *" für diesen Hop aus, obwohl Pakete durch ihn hindurchgehen. Lastverteilung kann Proben für verschiedene TTLs über verschiedene Wege schicken, sodass ein Trace Router mehrerer Wege mischen kann.',
  'An error message about an Echo Request is allowed. ICMP only forbids errors about ICMP error messages, to avoid endless loops.':
    'Eine Fehlermeldung zu einem Echo Request ist erlaubt. ICMP verbietet nur Fehler zu ICMP-Fehlermeldungen, um endlose Schleifen zu vermeiden.',
  'As sent by Router A to the client.': 'So, wie Router A es an den Client sendet.',
  '192.0.2.1 to 192.0.2.50, TTL 64': '192.0.2.1 an 192.0.2.50, TTL 64',
  'Time Exceeded, TTL exceeded in transit': 'Time Exceeded, TTL unterwegs abgelaufen',

  // ---- 5 probe TTL 8
  'Probe, TTL 8': 'Probe, TTL 8',
  'After the probes for TTL 2 to 7 (not shown), the probe with TTL 8 passes Router A and the six routers in the Internet, each decrementing TTL by one. It reaches Router B with TTL 1.':
    'Nach den Proben für TTL 2 bis 7 (nicht gezeigt) passiert die Probe mit TTL 8 Router A und die sechs Router im Internet, die die TTL jeweils um eins verringern. Sie erreicht Router B mit TTL 1.',
  'Each TTL value finds exactly one router: the one at that distance from the client.':
    'Jeder TTL-Wert findet genau einen Router: den in dieser Entfernung vom Client.',
  'Typical paths across the Internet have 10 to 20 hops; the default maximum of traceroute is 30.':
    'Typische Wege durchs Internet haben 10 bis 20 Hops; das voreingestellte Maximum von traceroute ist 30.',
  'As sent by the client: TTL 8.': 'So, wie der Client es sendet: TTL 8.',
  'Probe for hop 8.': 'Probe für Hop 8.',
  '192.0.2.50 to 203.0.113.80, TTL 8': '192.0.2.50 an 203.0.113.80, TTL 8',
  'Echo request, id 0x5b10, seq 22': 'Echo Request, ID 0x5b10, Seq 22',

  // ---- 6 expired at hop 8
  'Expired at hop 8': 'Abgelaufen bei Hop 8',
  'Router B drops the probe and answers with Time Exceeded. The error leaves Router B through its uplink, so its source address is the uplink address 203.0.113.2. traceroute prints hop 8: 203.0.113.2.':
    'Router B verwirft die Probe und antwortet mit Time Exceeded. Der Fehler verlässt Router B über seinen Uplink, also ist seine Quelladresse die Uplink-Adresse 203.0.113.2. traceroute gibt Hop 8 aus: 203.0.113.2.',
  'Router B uses the address of the interface the error leaves from, not the address on the server side. traceroute therefore shows the addresses facing the client.':
    'Router B verwendet die Adresse des Interfaces, über das der Fehler hinausgeht, nicht die Adresse auf der Serverseite. traceroute zeigt deshalb die Adressen, die dem Client zugewandt sind.',
  'The error itself started with TTL 64 and arrives with 57 after seven routers. Look at the quote: the probe arrived at Router B with TTL 1, not 8.':
    'Der Fehler selbst startet mit TTL 64 und kommt nach sieben Routern mit 57 an. Sieh dir das Zitat an: Die Probe kam bei Router B mit TTL 1 an, nicht mit 8.',
  'Return paths can differ from forward paths, so the time shown for a hop includes a way back that traceroute cannot see.':
    'Rückwege können sich von Hinwegen unterscheiden, also enthält die für einen Hop gezeigte Zeit einen Rückweg, den traceroute nicht sehen kann.',
  'As delivered to the client, after seven routers (Router A and the six in the Internet).':
    'So, wie es beim Client ankommt, nach sieben Routern (Router A und den sechs im Internet).',
  '203.0.113.2 to 192.0.2.50, TTL 57': '203.0.113.2 an 192.0.2.50, TTL 57',

  // ---- 7 probe TTL 9
  'Probe, TTL 9': 'Probe, TTL 9',
  'The probe with TTL 9 passes all eight routers and reaches the server with TTL 1. A host accepts packets with any TTL above zero; only forwarding needs TTL to stay above zero.':
    'Die Probe mit TTL 9 passiert alle acht Router und erreicht den Server mit TTL 1. Ein Host nimmt Pakete mit jeder TTL über null an; nur beim Weiterleiten muss die TTL über null bleiben.',
  'The destination is one hop beyond the last router, so it is reached with the first TTL that is larger than the number of routers.':
    'Das Ziel liegt einen Hop hinter dem letzten Router, also wird es mit der ersten TTL erreicht, die größer ist als die Zahl der Router.',
  'Compare the two captures: TTL 9 on the client LAN, TTL 1 on the server LAN.':
    'Vergleiche die beiden Mitschnitte: TTL 9 im Client-LAN, TTL 1 im Server-LAN.',
  '192.0.2.50 to 203.0.113.80, TTL 9': '192.0.2.50 an 203.0.113.80, TTL 9',
  'Echo request, id 0x5b10, seq 25': 'Echo Request, ID 0x5b10, Seq 25',

  // ---- 8 reply from server
  'Reply from server': 'Antwort vom Server',
  'The server answers the probe with a normal Echo Reply. For traceroute this is the signal that the destination is reached: it prints hop 9 and stops.':
    'Der Server beantwortet die Probe mit einem normalen Echo Reply. Für traceroute ist das das Zeichen, dass das Ziel erreicht ist: Es gibt Hop 9 aus und hört auf.',
  'An Echo Reply instead of Time Exceeded means the probe was delivered, not dropped.':
    'Ein Echo Reply statt Time Exceeded bedeutet, dass die Probe zugestellt und nicht verworfen wurde.',
  'Classic Unix traceroute uses UDP probes to high ports (from 33434) instead; there the end is signaled by ICMP Port Unreachable from the destination. The router side works the same way.':
    'Das klassische Unix-traceroute verwendet stattdessen UDP-Proben an hohe Ports (ab 33434); dort zeigt ein ICMP Port Unreachable vom Ziel das Ende an. Auf der Seite der Router funktioniert es genauso.',
  'If the destination drops Echo Requests, ICMP traceroute never sees the end and runs until its hop limit. Trying UDP or TCP probes (traceroute -T) can get further.':
    'Verwirft das Ziel Echo Requests, sieht ICMP-Traceroute nie das Ende und läuft bis zu seinem Hop-Limit. Mit UDP- oder TCP-Proben (traceroute -T) kommt man womöglich weiter.',
  'Echo reply, id 0x5b10, seq 25': 'Echo Reply, ID 0x5b10, Seq 25',
};
