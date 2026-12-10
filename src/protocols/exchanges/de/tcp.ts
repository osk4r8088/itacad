import type { Overlay } from '../../overlay';

// German texts of the TCP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Three-way handshake, one request and response, four-way close.': 'Drei-Wege-Handshake, eine Anfrage mit Antwort, Abbau in vier Schritten.',
  'A client opens a TCP connection to a web server, sends a small HTTP request, receives the response and closes the connection.':
    'Ein Client öffnet eine TCP-Verbindung zu einem Webserver, sendet eine kleine HTTP-Anfrage, empfängt die Antwort und schließt die Verbindung.',
  'TCP gives two applications a reliable, ordered byte stream over an unreliable network. Before data can flow, both sides agree on initial sequence numbers in the three-way handshake. Each byte sent is then acknowledged, and at the end each side closes its direction of the stream separately. Follow the sequence and acknowledgment numbers from step to step: they are the core of the protocol.':
    'TCP gibt zwei Anwendungen einen zuverlässigen, geordneten Bytestrom über ein unzuverlässiges Netz. Bevor Daten fließen, einigen sich beide Seiten im Drei-Wege-Handshake auf ihre Anfangs-Sequenznummern. Danach wird jedes gesendete Byte bestätigt, und am Ende schließt jede Seite ihre Richtung des Stroms getrennt. Verfolge die Sequence und Acknowledgment Numbers von Schritt zu Schritt: Sie sind der Kern des Protokolls.',

  // ---- participants and links
  Client: 'Client',
  'Ephemeral port 49812': 'Ephemerer Port 49812',
  'Router A': 'Router A',
  'Default gateway of the client': 'Default Gateway des Clients',
  Internet: 'Internet',
  'Six more routers in this example': 'In diesem Beispiel sechs weitere Router',
  'Router B': 'Router B',
  'Default gateway of the server': 'Default Gateway des Servers',
  Server: 'Server',
  'Listening on port 80': 'Wartet auf Port 80',
  'Client LAN': 'Client-LAN',
  'Uplink A': 'Uplink A',
  'Uplink B': 'Uplink B',
  'Server LAN': 'Server-LAN',

  // ---- categories
  'Handshake and ACKs': 'Handshake und ACKs',
  'Data from client': 'Daten vom Client',
  'Data from server': 'Daten vom Server',
  'Closing (FIN)': 'Abbau (FIN)',

  // ---- step labels
  'HTTP request': 'HTTP-Anfrage',
  'HTTP response': 'HTTP-Antwort',
  'ACK of response': 'ACK der Antwort',
  'FIN from client': 'FIN vom Client',
  'ACK of FIN': 'ACK des FIN',
  'FIN from server': 'FIN vom Server',

  // ---- frames: notes and summaries shared by several steps
  'As sent by the client, before the first router.': 'So, wie der Client ihn sendet, vor dem ersten Router.',
  'As delivered to the server, after 8 routers.': 'So, wie er beim Server ankommt, nach 8 Routern.',
  'As sent by the server, before the first router.': 'So, wie der Server ihn sendet, vor dem ersten Router.',
  'As delivered to the client, after 8 routers.': 'So, wie er beim Client ankommt, nach 8 Routern.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '00:00:5e:00:53:21 to 00:00:5e:00:53:50': '00:00:5e:00:53:21 an 00:00:5e:00:53:50',
  '00:00:5e:00:53:50 to 00:00:5e:00:53:21': '00:00:5e:00:53:50 an 00:00:5e:00:53:21',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  '192.0.2.50 to 203.0.113.80, TTL 56': '192.0.2.50 an 203.0.113.80, TTL 56',
  '203.0.113.80 to 192.0.2.50, TTL 64': '203.0.113.80 an 192.0.2.50, TTL 64',
  '203.0.113.80 to 192.0.2.50, TTL 56': '203.0.113.80 an 192.0.2.50, TTL 56',
  '49812 to 80, [SYN]': '49812 an 80, [SYN]',
  '80 to 49812, [ACK, SYN]': '80 an 49812, [ACK, SYN]',
  '49812 to 80, [ACK]': '49812 an 80, [ACK]',
  '49812 to 80, [ACK, PSH]': '49812 an 80, [ACK, PSH]',
  '80 to 49812, [ACK, PSH]': '80 an 49812, [ACK, PSH]',
  '49812 to 80, [ACK, FIN]': '49812 an 80, [ACK, FIN]',
  '80 to 49812, [ACK]': '80 an 49812, [ACK]',
  '80 to 49812, [ACK, FIN]': '80 an 49812, [ACK, FIN]',
  'Initial value of the sender.': 'Anfangswert des Senders.',
  '64 minus 8 routers.': '64 minus 8 Router.',
  'SACK-Permitted': 'SACK-Permitted',
  '37 octets of HTTP': '37 Oktette HTTP',
  '70 octets of HTTP': '70 Oktette HTTP',

  // ---- 1 SYN
  'The client asks to open a connection. It picks a random Initial Sequence Number (ISN) and sends a segment with only the SYN flag set. It also announces its capabilities as options: maximum segment size, Selective Acknowledgment, timestamps and window scaling. The client is now in SYN-SENT; the server has been in LISTEN, waiting on port 80.':
    'Der Client bittet darum, eine Verbindung zu öffnen. Er wählt eine zufällige Initial Sequence Number (ISN) und sendet ein Segment, in dem nur das SYN-Flag gesetzt ist. Als Optionen kündigt er außerdem an, was er kann: maximale Segmentgröße, Selective Acknowledgment, Zeitstempel und Window Scaling. Der Client ist jetzt in SYN-SENT; der Server war schon in LISTEN und wartet auf Port 80.',
  'Both sides need a starting point for numbering the bytes they will send. The ISN is chosen unpredictably so that segments from an old connection with the same ports are unlikely to fit the new one, and so that an off-path attacker cannot guess valid sequence numbers.':
    'Beide Seiten brauchen einen Startpunkt, um die Bytes zu nummerieren, die sie senden werden. Die ISN wird unvorhersagbar gewählt, damit Segmente einer alten Verbindung mit denselben Ports kaum in die neue passen und damit ein Angreifer, der den Verkehr nicht mitlesen kann, keine gültigen Sequenznummern erraten kann.',
  'Options as sent by Linux: MSS 1460, SACK-Permitted, Timestamps, NOP, Window Scale 7. Window 64240 (44 times 1460), not scaled because this is a SYN. The SYN carries no data.':
    'Optionen, wie Linux sie sendet: MSS 1460, SACK-Permitted, Timestamps, NOP, Window Scale 7. Window 64240 (44 mal 1460), nicht skaliert, weil es ein SYN ist. Der SYN trägt keine Daten.',
  'No answer (server down, packet dropped by a firewall): the client retransmits the SYN after an initial timeout of 1 second and doubles the timeout each time (RFC 6298); Linux gives up after 6 retries, about two minutes. If nothing listens on the port, the server answers with RST and the connection is refused. A SYN flood fills the server with half-open connections; SYN cookies (RFC 4987) defend against it.':
    'Keine Antwort (Server aus, Paket von einer Firewall verworfen): Der Client wiederholt den SYN nach einem anfänglichen Timeout von 1 Sekunde und verdoppelt den Timeout jedes Mal (RFC 6298); Linux gibt nach 6 Wiederholungen auf, nach etwa zwei Minuten. Wenn auf dem Port nichts wartet, antwortet der Server mit RST, und die Verbindung wird abgelehnt. Eine SYN-Flut füllt den Server mit halboffenen Verbindungen; SYN-Cookies (RFC 4987) wehren sie ab.',
  'SYN carries no data but still consumes one sequence number. That is how a SYN can be acknowledged: the answer acknowledges ISN + 1.':
    'Der SYN trägt keine Daten, verbraucht aber trotzdem eine Sequenznummer. Nur so kann ein SYN bestätigt werden: Die Antwort bestätigt ISN + 1.',
  'Client ISN, chosen at random.': 'ISN des Clients, zufällig gewählt.',
  'Ignored, because the ACK flag is not set.': 'Wird ignoriert, weil das ACK-Flag nicht gesetzt ist.',
  'Not scaled: windows in SYN segments never are.': 'Nicht skaliert: Fenster in SYN-Segmenten werden nie skaliert.',

  // ---- 2 SYN-ACK
  'The server accepts. In one segment it does two things: it acknowledges the client SYN (ACK flag, Acknowledgment Number = client ISN + 1) and sends its own SYN with its own random ISN. It answers the options it supports. The server moves to SYN-RECEIVED. When this segment arrives, the client has both its SYN acknowledged and the server ISN, so it moves to ESTABLISHED.':
    'Der Server nimmt an. In einem Segment tut er zwei Dinge: Er bestätigt den SYN des Clients (ACK-Flag, Acknowledgment Number = ISN des Clients + 1) und sendet seinen eigenen SYN mit einer eigenen zufälligen ISN. Auf die Optionen, die er unterstützt, antwortet er. Der Server wechselt nach SYN-RECEIVED. Wenn dieses Segment ankommt, ist der SYN des Clients bestätigt und er kennt die ISN des Servers, also wechselt er nach ESTABLISHED.',
  'TCP is full duplex: each direction has its own sequence numbers and must be synchronized separately. Combining the server SYN with the ACK of the client SYN saves one segment.':
    'TCP ist vollduplex: Jede Richtung hat eigene Sequenznummern und muss getrennt synchronisiert werden. Den SYN des Servers mit dem ACK für den SYN des Clients zu verbinden, spart ein Segment.',
  'Each option is only used if both sides sent it. Here both sent SACK-Permitted, Timestamps and Window Scale, so all three are active. TSecr echoes the client TSval from the SYN.':
    'Eine Option wird nur genutzt, wenn beide Seiten sie gesendet haben. Hier haben beide SACK-Permitted, Timestamps und Window Scale gesendet, also sind alle drei aktiv. TSecr gibt den TSval des Clients aus dem SYN zurück.',
  'If this segment is lost, the client retransmits its SYN and the server retransmits its SYN, ACK after its own timeout. If the client never sent this SYN (an old duplicate arrived at the server), the client answers with RST and the server returns to LISTEN.':
    'Geht dieses Segment verloren, wiederholt der Client seinen SYN und der Server nach seinem eigenen Timeout seinen SYN, ACK. Hat der Client diesen SYN nie gesendet (beim Server kam ein altes Duplikat an), antwortet der Client mit RST, und der Server kehrt nach LISTEN zurück.',
  'The Acknowledgment Number is ISN + 1, not ISN: it names the next sequence number the server expects, and the SYN used up one.':
    'Die Acknowledgment Number ist ISN + 1, nicht ISN: Sie nennt die nächste Sequenznummer, die der Server erwartet, und der SYN hat eine verbraucht.',
  'Server ISN, chosen at random, independent of the client ISN.': 'ISN des Servers, zufällig gewählt, unabhängig von der ISN des Clients.',
  'Client ISN + 1.': 'ISN des Clients + 1.',
  'Not scaled: windows in SYN segments never are. 65160 is 45 times 1448 (1460 minus 12 octets of timestamp option), a typical Linux value.':
    'Nicht skaliert: Fenster in SYN-Segmenten werden nie skaliert. 65160 ist 45 mal 1448 (1460 minus 12 Oktette Timestamp-Option), ein typischer Wert unter Linux.',

  // ---- 3 ACK
  'The client acknowledges the server SYN: Acknowledgment Number = server ISN + 1. When it arrives, the server moves to ESTABLISHED. The handshake is complete and both sides know both ISNs.':
    'Der Client bestätigt den SYN des Servers: Acknowledgment Number = ISN des Servers + 1. Wenn das Segment ankommt, wechselt der Server nach ESTABLISHED. Der Handshake ist fertig, und beide Seiten kennen beide ISNs.',
  'Without this third segment the server could not be sure that the client really received its ISN, or that the SYN it answered was not an old duplicate from a previous connection.':
    'Ohne dieses dritte Segment könnte der Server nicht sicher sein, dass der Client seine ISN wirklich erhalten hat und dass der SYN, auf den er geantwortet hat, kein altes Duplikat einer früheren Verbindung war.',
  'From now on the Window field is scaled: 502 times 2^7 = 64256 octets. Timestamps are now in every segment (NOP, NOP, Timestamps = 12 octets, padded to 32 bits). Clients often send their first data right after this ACK, or even in the same segment.':
    'Ab jetzt wird das Window-Feld skaliert: 502 mal 2^7 = 64256 Oktette. Zeitstempel stehen jetzt in jedem Segment (NOP, NOP, Timestamps = 12 Oktette, auf 32 Bit aufgefüllt). Clients senden ihre ersten Daten oft direkt nach diesem ACK oder sogar im selben Segment.',
  'If this ACK is lost, the server retransmits its SYN, ACK. The connection still works if the client sends data, because every data segment carries the same acknowledgment.':
    'Geht dieses ACK verloren, wiederholt der Server seinen SYN, ACK. Die Verbindung funktioniert trotzdem, sobald der Client Daten sendet, denn jedes Datensegment trägt dieselbe Bestätigung.',
  'Why three steps and not two? Each side must send its ISN and get it acknowledged: that is four messages, and the middle two can be combined into one. With only two steps the server would have no proof that its own ISN arrived, and an old duplicate SYN could open a connection the client does not know about (RFC 9293, section 3.5).':
    'Warum drei Schritte und nicht zwei? Jede Seite muss ihre ISN senden und bestätigt bekommen: Das sind vier Nachrichten, und die mittleren beiden lassen sich zu einer zusammenfassen. Mit nur zwei Schritten hätte der Server keinen Beweis, dass seine eigene ISN angekommen ist, und ein alter doppelter SYN könnte eine Verbindung öffnen, von der der Client nichts weiß (RFC 9293, Abschnitt 3.5).',
  'Relative 1 (ISN + 1).': 'Relativ 1 (ISN + 1).',
  'Server ISN + 1.': 'ISN des Servers + 1.',
  'Scaled by 2^7: 502 x 128 = 64256 octets.': 'Skaliert mit 2^7: 502 x 128 = 64256 Oktette.',

  // ---- 4 HTTP request
  'The client sends its HTTP request: 37 octets of data. The Sequence Number is the number of the first data octet (client ISN + 1). PSH asks the receiver to hand the data to the application right away.':
    'Der Client sendet seine HTTP-Anfrage: 37 Oktette Daten. Die Sequence Number ist die Nummer des ersten Datenoktetts (ISN des Clients + 1). PSH bittet den Empfänger, die Daten sofort an die Anwendung weiterzugeben.',
  'TCP numbers bytes, not segments. The receiver uses the sequence number to put data in the right order, discard duplicates and find gaps.':
    'TCP nummeriert Bytes, nicht Segmente. Mit der Sequenznummer bringt der Empfänger die Daten in die richtige Reihenfolge, verwirft Duplikate und findet Lücken.',
  'The Acknowledgment Number repeats server ISN + 1, because the server has sent nothing new. Every segment after the SYN carries ACK.':
    'Die Acknowledgment Number wiederholt ISN des Servers + 1, weil der Server nichts Neues gesendet hat. Jedes Segment nach dem SYN trägt ACK.',
  'If the segment is lost, no acknowledgment comes back and the client retransmits after the retransmission timeout (RTO), which is computed from measured round-trip times (RFC 6298). If later segments arrive, duplicate ACKs or SACK blocks trigger a faster retransmission.':
    'Geht das Segment verloren, kommt keine Bestätigung zurück, und der Client wiederholt es nach dem Retransmission Timeout (RTO), der aus gemessenen Round-Trip-Zeiten berechnet wird (RFC 6298). Kommen spätere Segmente an, lösen doppelte ACKs oder SACK-Blöcke eine schnellere Wiederholung aus.',
  'The next byte the client sends will have sequence number ISN + 1 + 37. The receiver will acknowledge exactly that number.':
    'Das nächste Byte, das der Client sendet, hat die Sequenznummer ISN + 1 + 37. Genau diese Nummer wird der Empfänger bestätigen.',
  'Relative 1 (ISN + 1). Number of the first data octet.': 'Relativ 1 (ISN + 1). Nummer des ersten Datenoktetts.',

  // ---- 5 HTTP response
  'The server sends the HTTP response, 70 octets. The same segment acknowledges the request: Acknowledgment Number = client ISN + 1 + 37.':
    'Der Server sendet die HTTP-Antwort, 70 Oktette. Dasselbe Segment bestätigt die Anfrage: Acknowledgment Number = ISN des Clients + 1 + 37.',
  'Acknowledgments ride along with data whenever possible ("piggybacking"). The server did not send a separate ACK for the request because the response was ready quickly.':
    'Bestätigungen reisen wann immer möglich mit Daten mit ("Piggybacking"). Der Server hat für die Anfrage kein eigenes ACK gesendet, weil die Antwort schnell fertig war.',
  'Receivers delay pure ACKs a little (RFC 1122 allows up to 500 ms; Linux uses about 40 ms) in the hope of sending them together with data, exactly as here.':
    'Empfänger verzögern reine ACKs ein wenig (RFC 1122 erlaubt bis zu 500 ms; Linux nutzt etwa 40 ms), in der Hoffnung, sie zusammen mit Daten zu senden, genau wie hier.',
  'If the response is larger than the MSS, TCP splits it into several segments; at the start of a connection the sender may only send a few (initial congestion window, typically 10 segments, RFC 6928) before waiting for ACKs.':
    'Ist die Antwort größer als die MSS, teilt TCP sie auf mehrere Segmente auf; am Anfang einer Verbindung darf der Sender nur wenige davon senden (Initial Congestion Window, meist 10 Segmente, RFC 6928), bevor er auf ACKs wartet.',
  'Acknowledgments are cumulative: one number confirms every byte before it, no matter how many segments carried them.':
    'Bestätigungen sind kumulativ: Eine Nummer bestätigt jedes Byte davor, egal wie viele Segmente sie getragen haben.',
  'Relative 1 (ISN + 1). First data octet of the server.': 'Relativ 1 (ISN + 1). Erstes Datenoktett des Servers.',
  'Client ISN + 1 + 37: the request has arrived completely.': 'ISN des Clients + 1 + 37: Die Anfrage ist vollständig angekommen.',
  'Scaled by 2^7: 509 x 128 = 65152 octets.': 'Skaliert mit 2^7: 509 x 128 = 65152 Oktette.',

  // ---- 6 ACK of response
  'The client acknowledges the response: Acknowledgment Number = server ISN + 1 + 70. The segment carries no data.':
    'Der Client bestätigt die Antwort: Acknowledgment Number = ISN des Servers + 1 + 70. Das Segment trägt keine Daten.',
  'Until this acknowledgment arrives, the server must keep the response in its send buffer in case it has to retransmit it.':
    'Bis diese Bestätigung ankommt, muss der Server die Antwort in seinem Sendepuffer behalten, falls er sie wiederholen muss.',
  'A pure ACK is 66 octets on Ethernet: 14 Ethernet + 20 IPv4 + 32 TCP (with timestamps). Shown here with preamble and FCS as well.':
    'Ein reines ACK hat auf Ethernet 66 Oktette: 14 Ethernet + 20 IPv4 + 32 TCP (mit Zeitstempeln). Hier zusätzlich mit Präambel und FCS dargestellt.',
  'A lost pure ACK is usually harmless: the next ACK covers the same bytes. Only if no later ACK arrives does the server retransmit.':
    'Ein verlorenes reines ACK ist meist harmlos: Das nächste ACK deckt dieselben Bytes ab. Nur wenn kein späteres ACK kommt, wiederholt der Server.',
  'Relative 38 (ISN + 38).': 'Relativ 38 (ISN + 38).',
  'Server ISN + 1 + 70.': 'ISN des Servers + 1 + 70.',
  'The client has consumed buffer space for the response; the window shrank by one unit of 128 octets.':
    'Der Client hat Pufferplatz für die Antwort verbraucht; das Fenster ist um eine Einheit von 128 Oktetten geschrumpft.',
  'Plausible illustration of a shrinking window; real values depend on buffer management of the stack.':
    'Plausible Veranschaulichung eines schrumpfenden Fensters; echte Werte hängen von der Pufferverwaltung des Stacks ab.',

  // ---- 7 FIN from client
  'The client has nothing more to send and closes its direction of the connection with FIN. It moves to FIN-WAIT-1. The server receives the FIN, moves to CLOSE-WAIT and tells its application that the client will send no more data (a read returns end of file).':
    'Der Client hat nichts mehr zu senden und schließt seine Richtung der Verbindung mit FIN. Er wechselt nach FIN-WAIT-1. Der Server empfängt den FIN, wechselt nach CLOSE-WAIT und teilt seiner Anwendung mit, dass der Client keine Daten mehr senden wird (ein Lesevorgang liefert Dateiende).',
  'Each direction is closed separately. The client stops sending but can still receive; the server may still have data to send. This is called a half-close.':
    'Jede Richtung wird getrennt geschlossen. Der Client hört auf zu senden, kann aber noch empfangen; der Server hat vielleicht noch Daten zu senden. Das heißt Half-Close.',
  'Here the client closes first (active close). With HTTP/1.1 the connection is persistent by default, so often the server closes it after an idle timeout instead.':
    'Hier schließt der Client zuerst (Active Close). Bei HTTP/1.1 bleibt die Verbindung standardmäßig bestehen, deshalb schließt sie oft stattdessen der Server nach einem Idle-Timeout.',
  'If the FIN is lost, it is retransmitted like data. If one side crashes instead of closing, the other side only notices when it sends something and gets an RST back, or through keepalive probes.':
    'Geht der FIN verloren, wird er wie Daten wiederholt. Stürzt eine Seite ab, statt zu schließen, merkt die andere das erst, wenn sie etwas sendet und ein RST zurückbekommt, oder durch Keepalive-Proben.',
  'FIN, like SYN, consumes one sequence number. That makes it possible to acknowledge it reliably.':
    'FIN verbraucht wie SYN eine Sequenznummer. Dadurch lässt er sich zuverlässig bestätigen.',
  'Relative 38 (ISN + 38). The FIN occupies this number.': 'Relativ 38 (ISN + 38). Der FIN belegt diese Nummer.',

  // ---- 8 ACK of FIN
  'The server acknowledges the FIN: Acknowledgment Number = previous value + 1. On receipt the client moves to FIN-WAIT-2 and waits for the FIN of the server.':
    'Der Server bestätigt den FIN: Acknowledgment Number = bisheriger Wert + 1. Beim Empfang wechselt der Client nach FIN-WAIT-2 und wartet auf den FIN des Servers.',
  'The FIN must be acknowledged like any data, otherwise the client would retransmit it.':
    'Der FIN muss wie alle Daten bestätigt werden, sonst würde der Client ihn wiederholen.',
  'Often the server application closes immediately, and the server sends FIN and ACK in one segment. Then the close takes three segments instead of four, and the client goes straight from FIN-WAIT-1 to TIME-WAIT. This example shows them separately.':
    'Oft schließt die Serveranwendung sofort, und der Server sendet FIN und ACK in einem Segment. Dann braucht der Abbau drei Segmente statt vier, und der Client geht direkt von FIN-WAIT-1 nach TIME-WAIT. Dieses Beispiel zeigt sie getrennt.',
  'If the server application never closes its side, the server stays in CLOSE-WAIT. Many sockets in CLOSE-WAIT usually point to an application bug: it forgot to close.':
    'Schließt die Serveranwendung ihre Seite nie, bleibt der Server in CLOSE-WAIT. Viele Sockets in CLOSE-WAIT deuten meist auf einen Fehler in der Anwendung hin: Sie hat das Schließen vergessen.',
  'Client ISN + 1 + 37 + 1: the extra 1 acknowledges the FIN.': 'ISN des Clients + 1 + 37 + 1: Die zusätzliche 1 bestätigt den FIN.',

  // ---- 9 FIN from server
  'The server application closes its side too. The server sends its FIN and moves to LAST-ACK. The client receives it, and since its own FIN is already acknowledged, it moves to TIME-WAIT.':
    'Auch die Serveranwendung schließt ihre Seite. Der Server sendet seinen FIN und wechselt nach LAST-ACK. Der Client empfängt ihn, und weil sein eigener FIN schon bestätigt ist, wechselt er nach TIME-WAIT.',
  'The server direction of the byte stream is closed now. Both sides have said they will send no more.':
    'Jetzt ist auch die Richtung des Servers im Bytestrom geschlossen. Beide Seiten haben erklärt, dass sie nichts mehr senden.',
  'Sequence and acknowledgment numbers are the same as in the previous segment; only FIN is new.':
    'Sequence und Acknowledgment Number sind dieselben wie im vorigen Segment; nur FIN ist neu.',
  'If this FIN is lost, the server retransmits it after a timeout while in LAST-ACK.':
    'Geht dieser FIN verloren, wiederholt der Server ihn in LAST-ACK nach einem Timeout.',
  'Relative 71 (ISN + 71). The FIN occupies this number.': 'Relativ 71 (ISN + 71). Der FIN belegt diese Nummer.',

  // ---- 10 last ACK
  'The client acknowledges the server FIN. When it arrives, the server deletes the connection and is CLOSED (the listening socket stays in LISTEN for new connections). The client stays in TIME-WAIT for 2 x MSL before it is CLOSED as well.':
    'Der Client bestätigt den FIN des Servers. Wenn das ACK ankommt, löscht der Server die Verbindung und ist CLOSED (der wartende Socket bleibt für neue Verbindungen in LISTEN). Der Client bleibt 2 x MSL lang in TIME-WAIT, bevor auch er CLOSED ist.',
  'TIME-WAIT has two purposes. If this last ACK is lost, the server retransmits its FIN, and the client must still be there to acknowledge it again. And delayed segments of this connection must die out in the network before the same address and port pair can be used again.':
    'TIME-WAIT hat zwei Zwecke. Geht dieses letzte ACK verloren, wiederholt der Server seinen FIN, und der Client muss noch da sein, um ihn erneut zu bestätigen. Außerdem müssen verspätete Segmente dieser Verbindung im Netz verschwunden sein, bevor dasselbe Paar aus Adressen und Ports wieder benutzt werden kann.',
  'MSL (Maximum Segment Lifetime) is 2 minutes in RFC 9293, so TIME-WAIT would be 4 minutes. Linux uses a fixed 60 seconds. Only the side that closed first goes through TIME-WAIT.':
    'Die MSL (Maximum Segment Lifetime) beträgt in RFC 9293 2 Minuten, TIME-WAIT wäre also 4 Minuten lang. Linux nutzt feste 60 Sekunden. Nur die Seite, die zuerst geschlossen hat, durchläuft TIME-WAIT.',
  'A busy client that opens and closes many connections to the same server can run out of ephemeral ports because of sockets in TIME-WAIT. Reusing connections (HTTP keep-alive) avoids it.':
    'Ein ausgelasteter Client, der viele Verbindungen zum selben Server öffnet und schließt, kann wegen der Sockets in TIME-WAIT keine ephemeren Ports mehr frei haben. Verbindungen wiederzuverwenden (HTTP Keep-Alive) vermeidet das.',
  'The last ACK itself is never acknowledged. TIME-WAIT is the answer to that problem: the client waits long enough to repeat it if needed.':
    'Das letzte ACK selbst wird nie bestätigt. TIME-WAIT ist die Antwort auf dieses Problem: Der Client wartet lange genug, um es bei Bedarf zu wiederholen.',
  'Relative 39 (ISN + 39). One past the client FIN.': 'Relativ 39 (ISN + 39). Eins nach dem FIN des Clients.',
  'Server ISN + 1 + 70 + 1: the extra 1 acknowledges the server FIN.': 'ISN des Servers + 1 + 70 + 1: Die zusätzliche 1 bestätigt den FIN des Servers.',
};
