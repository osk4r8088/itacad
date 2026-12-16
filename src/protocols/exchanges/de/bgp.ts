import type { Overlay } from '../../overlay';

// German texts of the BGP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Two routers in different autonomous systems set up a BGP session, announce a route, withdraw it, and see the hold timer expire.':
    'Zwei Router in verschiedenen autonomen Systemen bauen eine BGP-Sitzung auf, kündigen eine Route an, ziehen sie zurück und erleben den Ablauf des Hold Timers.',
  'Router R1 belongs to AS 65536 and is connected to router R2 of AS 64500 by a direct link, 192.0.2.0/30 in this example. AS 65536 runs the network 203.0.113.0/24. Both routers are configured as BGP peers of each other.':
    'Router R1 gehört zu AS 65536 und ist über eine direkte Leitung, in diesem Beispiel 192.0.2.0/30, mit Router R2 aus AS 64500 verbunden. AS 65536 betreibt das Netz 203.0.113.0/24. Beide Router sind gegenseitig als BGP-Peers konfiguriert.',
  'The Internet is made of tens of thousands of autonomous systems (ASes), networks under one administration each. Inside an AS, a protocol like OSPF finds the routes; between ASes, BGP does. BGP routers announce which prefixes they can reach and the path of ASes a route has taken, and each AS picks routes by its own policy.\n\nBGP runs over a TCP connection to port 179. After OPEN and KEEPALIVE messages set up the session, UPDATE messages announce and withdraw routes, KEEPALIVE messages show that the peer is still there, and a NOTIFICATION ends the session on an error. This example shows external BGP (eBGP) between two directly connected routers; the state shown for each router is its BGP state for the other.':
    'Das Internet besteht aus Zehntausenden autonomen Systemen (AS), Netzen unter jeweils einer Verwaltung. Innerhalb eines AS findet ein Protokoll wie OSPF die Routen; zwischen den AS übernimmt das BGP. BGP-Router kündigen an, welche Präfixe sie erreichen und über welche AS eine Route gelaufen ist, und jedes AS wählt Routen nach seiner eigenen Policy.\n\nBGP läuft über eine TCP-Verbindung zu Port 179. Nachdem OPEN- und KEEPALIVE-Nachrichten die Sitzung aufgebaut haben, kündigen UPDATE-Nachrichten Routen an und ziehen sie zurück, KEEPALIVE-Nachrichten zeigen, dass der Peer noch da ist, und eine NOTIFICATION beendet die Sitzung bei einem Fehler. Dieses Beispiel zeigt externes BGP (eBGP) zwischen zwei direkt verbundenen Routern; der gezeigte Zustand jedes Routers ist sein BGP-Zustand für den anderen.',
  'AS 65536, BGP Identifier 198.51.100.1; announces 203.0.113.0/24': 'AS 65536, BGP Identifier 198.51.100.1; kündigt 203.0.113.0/24 an',
  'AS 64500, BGP Identifier 198.51.100.2': 'AS 64500, BGP Identifier 198.51.100.2',
  'eBGP link': 'eBGP-Verbindung',
  'TCP connection': 'TCP-Verbindung',

  // ---- step syn
  'SYN to port 179': 'SYN an Port 179',
  'Both routers are configured as BGP peers of each other: R1 in AS 65536, R2 in AS 64500. R2 opens a TCP connection to R1, port 179. R1 waits for it in state Active. The SYN-ACK and ACK that complete the handshake are not shown.':
    'Beide Router sind gegenseitig als BGP-Peers konfiguriert: R1 in AS 65536, R2 in AS 64500. R2 öffnet eine TCP-Verbindung zu R1, Port 179. R1 wartet im Zustand Active darauf. SYN-ACK und ACK, die den Handshake abschließen, sind nicht gezeigt.',
  'BGP leaves reliable, ordered delivery to TCP. It has no retransmissions or acknowledgments of its own, unlike OSPF.':
    'BGP überlässt die zuverlässige, geordnete Zustellung TCP. Anders als OSPF hat es keine eigenen Wiederholungen oder Bestätigungen.',
  'Both peers may try to connect at the same time. Then two connections come up, and the one opened by the router with the higher BGP Identifier survives (connection collision, RFC 4271 section 6.8). A real SYN also carries TCP options such as MSS; they are left out here.':
    'Beide Peers können gleichzeitig versuchen, sich zu verbinden. Dann kommen zwei Verbindungen zustande, und die vom Router mit dem höheren BGP Identifier geöffnete bleibt bestehen (Connection Collision, RFC 4271, Abschnitt 6.8). Ein echtes SYN trägt außerdem TCP-Optionen wie MSS; sie sind hier weggelassen.',
  'Peers are configured by hand, on both sides. BGP has no discovery like the OSPF Hello: a router only talks to the neighbors it was told about.':
    'Peers werden von Hand konfiguriert, auf beiden Seiten. BGP hat keine Erkennung wie das Hello von OSPF: Ein Router spricht nur mit den Nachbarn, die man ihm genannt hat.',
  'As sent by R2.': 'So, wie R2 es sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:02 to 00:00:5e:00:53:01': '00:00:5e:00:53:02 an 00:00:5e:00:53:01',
  'Most implementations mark BGP as Class Selector 6 (Internetwork Control); RFC 4271 does not require it.':
    'Die meisten Implementierungen markieren BGP als Class Selector 6 (Internetwork Control); RFC 4271 verlangt das nicht.',
  'Most implementations send eBGP with TTL 1 unless the peer is configured as several hops away; RFC 4271 does not fix the value.':
    'Die meisten Implementierungen senden eBGP mit TTL 1, außer der Peer ist als mehrere Hops entfernt konfiguriert; RFC 4271 legt den Wert nicht fest.',
  '192.0.2.2 to 192.0.2.1, TTL 1': '192.0.2.2 an 192.0.2.1, TTL 1',
  'Initial sequence number.': 'Initiale Sequenznummer.',
  '50123 to 179, [SYN]': '50123 an 179, [SYN]',

  // ---- step open-r2
  'As soon as the TCP connection is up, R2 sends its OPEN: version 4, AS 64500, a proposed hold time of 90 seconds, its BGP Identifier 198.51.100.2, and two capabilities: IPv4 unicast routes (Multiprotocol Extensions) and four-octet AS numbers. R1 sends its own OPEN at the same moment.':
    'Sobald die TCP-Verbindung steht, sendet R2 sein OPEN: Version 4, AS 64500, eine vorgeschlagene Hold Time von 90 Sekunden, seinen BGP Identifier 198.51.100.2 und zwei Capabilities: IPv4-Unicast-Routen (Multiprotocol Extensions) und vier Oktette lange AS-Nummern. R1 sendet im selben Moment sein eigenes OPEN.',
  'The OPEN lets each side check that it talks to the peer it expects. R1 is configured with "neighbor 192.0.2.2 in AS 64500"; if the AS in the OPEN differed, R1 would answer with a NOTIFICATION (OPEN Message Error, Bad Peer AS) and close the connection.':
    'Mit dem OPEN prüft jede Seite, ob sie mit dem erwarteten Peer spricht. R1 ist mit "neighbor 192.0.2.2 in AS 64500" konfiguriert; wiche das AS im OPEN ab, würde R1 mit einer NOTIFICATION (OPEN Message Error, Bad Peer AS) antworten und die Verbindung schließen.',
  'Every BGP message starts with 16 octets of ones and a length, so the receiver can find message boundaries in the TCP byte stream. After sending its OPEN each side is in OpenSent.':
    'Jede BGP-Nachricht beginnt mit 16 Oktetten aus Einsen und einer Länge, damit der Empfänger die Nachrichtengrenzen im TCP-Bytestrom findet. Nach dem Senden ihres OPEN ist jede Seite in OpenSent.',
  'Real routers advertise more capabilities, for example route refresh (RFC 2918) and graceful restart (RFC 4724). This list keeps the two the example needs.':
    'Echte Router kündigen mehr Capabilities an, zum Beispiel Route Refresh (RFC 2918) und Graceful Restart (RFC 4724). Diese Liste behält die beiden, die das Beispiel braucht.',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '50123 to 179, [ACK, PSH]': '50123 an 179, [ACK, PSH]',
  'Multiprotocol: IPv4 unicast': 'Multiprotocol: IPv4 Unicast',
  'Four-octet AS number: 64500': 'Vier Oktette lange AS-Nummer: 64500',
  'OPEN, AS 64500, hold time 90 s, ID 198.51.100.2': 'OPEN, AS 64500, Hold Time 90 s, ID 198.51.100.2',

  // ---- step open-r1
  'R1\'s OPEN proposes a hold time of 180 seconds. Its AS number 65536 needs four octets, so the two-octet My Autonomous System field carries AS_TRANS (23456), and the four-octet AS capability carries 65536. Each router has now sent and received an OPEN and found it acceptable: both move to OpenConfirm.':
    'Das OPEN von R1 schlägt eine Hold Time von 180 Sekunden vor. Seine AS-Nummer 65536 braucht vier Oktette, also trägt das zwei Oktette lange Feld My Autonomous System AS_TRANS (23456), und die Capability für vier Oktette lange AS-Nummern trägt 65536. Jeder Router hat jetzt ein OPEN gesendet und empfangen und für annehmbar befunden: Beide wechseln in OpenConfirm.',
  'Both routers use the smaller hold time, 90 seconds. Both sent the four-octet AS capability, so from now on they encode every AS number in four octets, and each takes the peer\'s AS from the capability instead of the My Autonomous System field.':
    'Beide Router verwenden die kleinere Hold Time, 90 Sekunden. Beide haben die Capability für vier Oktette lange AS-Nummern gesendet, also kodieren sie ab jetzt jede AS-Nummer in vier Oktetten, und jeder entnimmt das AS des Peers der Capability statt dem Feld My Autonomous System.',
  'RFC 4271 suggests a hold time of 90 seconds and keepalives every third of it; many routers use 180 seconds instead. A hold time of 0 means no keepalives at all.':
    'RFC 4271 schlägt eine Hold Time von 90 Sekunden vor und Keepalives nach jeweils einem Drittel davon; viele Router verwenden stattdessen 180 Sekunden. Eine Hold Time von 0 bedeutet überhaupt keine Keepalives.',
  'AS_TRANS lets a router with a four-octet AS number peer with old routers that only know two octets: they see AS 23456 and keep working.':
    'Mit AS_TRANS kann ein Router mit vier Oktette langer AS-Nummer mit alten Routern peeren, die nur zwei Oktette kennen: Sie sehen AS 23456 und funktionieren weiter.',
  'As sent by R1.': 'So, wie R1 es sendet.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:02': '00:00:5e:00:53:01 an 00:00:5e:00:53:02',
  '192.0.2.1 to 192.0.2.2, TTL 1': '192.0.2.1 an 192.0.2.2, TTL 1',
  'Relative 46: the next octet expected from the peer.': 'Relativ 46: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '179 to 50123, [ACK, PSH]': '179 an 50123, [ACK, PSH]',
  '65536 does not fit into two octets, so R1 sends AS_TRANS here; its real AS number is in the capability.':
    '65536 passt nicht in zwei Oktette, also sendet R1 hier AS_TRANS; seine echte AS-Nummer steht in der Capability.',
  'Four-octet AS number: 65536': 'Vier Oktette lange AS-Nummer: 65536',
  'OPEN, AS 65536, hold time 180 s, ID 198.51.100.1': 'OPEN, AS 65536, Hold Time 180 s, ID 198.51.100.1',

  // ---- step keepalive-r1
  'R1 accepts R2\'s OPEN and confirms it with a KEEPALIVE: just the 19-octet header. When R2 receives it, its session with R1 is Established.':
    'R1 nimmt das OPEN von R2 an und bestätigt es mit einem KEEPALIVE: nur der Header von 19 Oktetten. Sobald R2 es empfängt, ist seine Sitzung mit R1 Established.',
  'The KEEPALIVE closes the handshake: each side knows the other accepted its OPEN. Only in Established may routes be exchanged.':
    'Das KEEPALIVE schließt den Handshake ab: Jede Seite weiß, dass die andere ihr OPEN angenommen hat. Erst in Established dürfen Routen ausgetauscht werden.',
  'Relative 46: 45 octets sent before this segment.': 'Relativ 46: vor diesem Segment 45 Oktette gesendet.',

  // ---- step keepalive-r2
  'R2 confirms R1\'s OPEN the same way. Both sides are Established.':
    'R2 bestätigt das OPEN von R1 auf dieselbe Weise. Beide Seiten sind Established.',
  'From here on each router restarts its hold timer whenever a KEEPALIVE or UPDATE arrives from the peer.':
    'Ab hier startet jeder Router seinen Hold Timer neu, sobald ein KEEPALIVE oder UPDATE vom Peer ankommt.',
  'The session is up, but no routes have been exchanged yet. BGP sessions and routes are separate things: a session can stay up for months while routes come and go.':
    'Die Sitzung steht, aber es wurden noch keine Routen ausgetauscht. BGP-Sitzungen und Routen sind getrennte Dinge: Eine Sitzung kann monatelang bestehen, während Routen kommen und gehen.',
  'Relative 65: the next octet expected from the peer.': 'Relativ 65: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step update
  'R1 announces the network of its AS, 203.0.113.0/24, with three mandatory attributes: ORIGIN IGP (the route comes from inside AS 65536), AS_PATH 65536 (R1 adds its own AS when it sends to an external peer), and NEXT_HOP 192.0.2.1 (send traffic for this prefix to R1). R2 checks the route against its import policy, runs its decision process, and installs 203.0.113.0/24 via 192.0.2.1 in its routing table.':
    'R1 kündigt das Netz seines AS an, 203.0.113.0/24, mit drei Pflichtattributen: ORIGIN IGP (die Route stammt aus AS 65536 selbst), AS_PATH 65536 (R1 fügt sein eigenes AS hinzu, wenn er an einen externen Peer sendet) und NEXT_HOP 192.0.2.1 (Verkehr für dieses Präfix an R1 senden). R2 prüft die Route gegen seine Import-Policy, führt seinen Entscheidungsprozess aus und installiert 203.0.113.0/24 über 192.0.2.1 in seiner Routingtabelle.',
  'BGP does not describe links like OSPF; it announces reachability plus the path of ASes. The AS_PATH is what keeps BGP loop-free: a router that finds its own AS in a received AS_PATH ignores the route.':
    'BGP beschreibt keine Leitungen wie OSPF; es kündigt Erreichbarkeit samt dem Pfad der AS an. Der AS_PATH hält BGP schleifenfrei: Ein Router, der sein eigenes AS in einem empfangenen AS_PATH findet, ignoriert die Route.',
  'When R2 passes the route on to another external peer, it prepends its own AS: the AS_PATH becomes 64500 65536, and NEXT_HOP becomes R2\'s own address on that link. To an internal (iBGP) peer in AS 64500, R2 passes the route unchanged; because iBGP peers do not pass routes on to each other, larger networks use a full mesh of iBGP sessions or route reflectors (RFC 4456).':
    'Gibt R2 die Route an einen anderen externen Peer weiter, stellt er sein eigenes AS voran: Der AS_PATH wird zu 64500 65536, und NEXT_HOP wird die eigene Adresse von R2 auf dieser Leitung. An einen internen (iBGP-)Peer in AS 64500 gibt R2 die Route unverändert weiter; weil iBGP-Peers Routen nicht untereinander weitergeben, verwenden größere Netze ein vollständiges Netz aus iBGP-Sitzungen oder Route Reflectors (RFC 4456).',
  'With RFC 8212, eBGP routes are neither accepted nor sent unless an import and an export policy are configured for the peer. A new session that comes up but carries no routes often lacks one of them.':
    'Mit RFC 8212 werden eBGP-Routen weder angenommen noch gesendet, solange für den Peer keine Import- und Export-Policy konfiguriert ist. Einer neuen Sitzung, die zustande kommt, aber keine Routen trägt, fehlt oft eine davon.',
  'Among several routes to the same prefix, the decision process prefers, after local preference, the one with the shortest AS_PATH. That is BGP\'s rough measure of distance: ASes, not links or delay.':
    'Unter mehreren Routen zum selben Präfix bevorzugt der Entscheidungsprozess nach der Local Preference die mit dem kürzesten AS_PATH. Das ist das grobe Entfernungsmaß von BGP: AS, nicht Leitungen oder Verzögerung.',
  'Relative 65: 64 octets sent before this segment.': 'Relativ 65: vor diesem Segment 64 Oktette gesendet.',
  'UPDATE, announce 203.0.113.0/24, AS path 65536': 'UPDATE, kündigt 203.0.113.0/24 an, AS-Pfad 65536',
  'R2 routing table': 'Routingtabelle von R2',

  // ---- step keepalive
  'KEEPALIVE (30 s)': 'KEEPALIVE (30 s)',
  'Nothing has changed for 30 seconds, a third of the hold time. R2 sends a KEEPALIVE, and R1 restarts its hold timer for R2. R1 sends its own keepalives the same way; they are not shown.':
    'Seit 30 Sekunden, einem Drittel der Hold Time, hat sich nichts geändert. R2 sendet ein KEEPALIVE, und R1 startet seinen Hold Timer für R2 neu. R1 sendet seine eigenen Keepalives genauso; sie sind nicht gezeigt.',
  'TCP alone does not notice when the peer\'s BGP process hangs or the path breaks quietly. Without a KEEPALIVE or UPDATE within the hold time, a router declares the peer dead.':
    'TCP allein merkt nicht, wenn der BGP-Prozess des Peers hängt oder der Pfad still abbricht. Kommt innerhalb der Hold Time kein KEEPALIVE oder UPDATE, erklärt ein Router den Peer für tot.',
  'RFC 4271 asks for jitter on the keepalive timer: each interval is the base value times a random factor between 0.75 and 1. KEEPALIVEs must not be sent more often than once per second.':
    'RFC 4271 verlangt Jitter für den Keepalive-Timer: Jedes Intervall ist der Basiswert mal einem Zufallsfaktor zwischen 0,75 und 1. KEEPALIVEs dürfen nicht öfter als einmal pro Sekunde gesendet werden.',
  'A hold time of 90 seconds means a failure can take up to 90 seconds to notice. Networks that need faster reaction add BFD (RFC 5880), which detects a broken link in well under a second.':
    'Eine Hold Time von 90 Sekunden bedeutet, dass es bis zu 90 Sekunden dauern kann, einen Ausfall zu bemerken. Netze, die schneller reagieren müssen, ergänzen BFD (RFC 5880), das eine unterbrochene Leitung in deutlich unter einer Sekunde erkennt.',
  'Relative 112: the next octet expected from the peer.': 'Relativ 112: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step withdraw
  'UPDATE withdraw': 'UPDATE, Rückzug',
  'AS 65536 no longer reaches 203.0.113.0/24. R1 sends an UPDATE with the prefix in Withdrawn Routes and no path attributes. R2 removes the route and, had it passed the route on, would withdraw it from its own peers too.':
    'AS 65536 erreicht 203.0.113.0/24 nicht mehr. R1 sendet ein UPDATE mit dem Präfix unter Withdrawn Routes und ohne Pfadattribute. R2 entfernt die Route und würde sie, hätte er sie weitergegeben, auch bei seinen eigenen Peers zurückziehen.',
  'A withdrawal only needs the prefix: the route is identified by its destination within this session. That is why a withdrawal UPDATE is so short, 27 octets here.':
    'Ein Rückzug braucht nur das Präfix: Die Route ist innerhalb dieser Sitzung durch ihr Ziel bestimmt. Deshalb ist ein UPDATE zum Rückzug so kurz, hier 27 Oktette.',
  'One UPDATE can withdraw some prefixes and announce others at the same time. A new announcement for a prefix that is already known simply replaces the old route; no withdrawal is needed first.':
    'Ein UPDATE kann gleichzeitig einige Präfixe zurückziehen und andere ankündigen. Eine neue Ankündigung für ein bereits bekanntes Präfix ersetzt einfach die alte Route; ein Rückzug vorher ist nicht nötig.',
  'BGP is incremental: after the initial exchange, peers only send changes. A router that takes the full table of the Internet receives it once, when the session comes up, and then only updates.':
    'BGP ist inkrementell: Nach dem ersten Austausch senden Peers nur noch Änderungen. Ein Router, der die volle Tabelle des Internets bezieht, erhält sie einmal beim Aufbau der Sitzung und danach nur noch Updates.',
  'Relative 112: 111 octets sent before this segment.': 'Relativ 112: vor diesem Segment 111 Oktette gesendet.',
  'Relative 84: the next octet expected from the peer.': 'Relativ 84: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'UPDATE, withdraw 203.0.113.0/24': 'UPDATE, zieht 203.0.113.0/24 zurück',

  // ---- step notification
  'NOTIFICATION (hold timer)': 'NOTIFICATION (Hold Timer)',
  'Later R1\'s BGP process stops responding, while the link stays up. Ninety seconds after the last message from R1, R2\'s hold timer expires. R2 sends a NOTIFICATION with error code 4 (Hold Timer Expired), closes the TCP connection and drops every route it learned from R1. Both sides go back to Idle and will try to set up the session again later.':
    'Später reagiert der BGP-Prozess von R1 nicht mehr, während die Leitung aktiv bleibt. Neunzig Sekunden nach der letzten Nachricht von R1 läuft der Hold Timer von R2 ab. R2 sendet eine NOTIFICATION mit Fehlercode 4 (Hold Timer Expired), schließt die TCP-Verbindung und verwirft alle Routen, die er von R1 gelernt hat. Beide Seiten gehen zurück in Idle und versuchen später, die Sitzung neu aufzubauen.',
  'The NOTIFICATION tells the peer why the session ends, if it can still read it. Then the session ends at once; BGP has no way to keep a session after an error.':
    'Die NOTIFICATION sagt dem Peer, warum die Sitzung endet, falls er sie noch lesen kann. Dann endet die Sitzung sofort; BGP kann eine Sitzung nach einem Fehler nicht weiterführen.',
  'Other common NOTIFICATIONs: 2/2 Bad Peer AS for a misconfigured AS number, and 6 Cease when an operator shuts the session down (RFC 4486 adds subcodes for it).':
    'Andere häufige NOTIFICATIONs: 2/2 Bad Peer AS bei falsch konfigurierter AS-Nummer und 6 Cease, wenn ein Betreiber die Sitzung abschaltet (RFC 4486 ergänzt Subcodes dafür).',
  'A session that goes down takes all its routes with it, and every router that learned them sends withdrawals in turn. One failing session can ripple across many networks.':
    'Eine Sitzung, die abbricht, nimmt alle ihre Routen mit, und jeder Router, der sie gelernt hat, sendet seinerseits Rückzüge. Eine ausfallende Sitzung kann sich über viele Netze fortpflanzen.',
  'Relative 84: 83 octets sent before this segment.': 'Relativ 84: vor diesem Segment 83 Oktette gesendet.',
  'Relative 139: the next octet expected from the peer.': 'Relativ 139: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'NOTIFICATION, Hold Timer Expired': 'NOTIFICATION, Hold Timer Expired',
};
