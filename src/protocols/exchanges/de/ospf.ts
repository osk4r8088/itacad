import type { Overlay } from '../../overlay';

// German texts of the OSPF exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Two routers on a LAN become OSPF neighbors: Hello, DR election, database exchange, Full, and the first route.':
    'Zwei Router in einem LAN werden OSPF-Nachbarn: Hello, Wahl des DR, Datenbankaustausch, Full und die erste Route.',
  'Router R2 runs OSPF alone on the LAN 192.0.2.0/24 and also connects the network 203.0.113.0/24. Router R1 is connected to the same LAN and starts OSPF. Both are in the backbone area 0.0.0.0, with cost 10 on every link.':
    'Router R2 betreibt OSPF allein im LAN 192.0.2.0/24 und verbindet außerdem das Netz 203.0.113.0/24. Router R1 hängt am selben LAN und startet OSPF. Beide sind in der Backbone-Area 0.0.0.0, mit Kosten 10 auf jeder Leitung.',
  'OSPF is a widely used routing protocol inside organizations. Routers do not exchange routes; each describes its own links in link-state advertisements (LSAs), all routers of an area keep the same database of LSAs, and every router computes its routes from it with Dijkstra\'s shortest-path algorithm.\n\nThis exchange follows the example of RFC 2328 figure 14: a router comes up on a LAN where a Designated Router already exists, and the two bring their databases in line. The state shown for each router is its state for the neighbor. Authentication is off (Null) to keep the packets readable; real networks should use cryptographic authentication.':
    'OSPF ist ein weit verbreitetes Routing-Protokoll innerhalb von Organisationen. Router tauschen keine Routen aus; jeder beschreibt seine eigenen Leitungen in Link-State Advertisements (LSAs), alle Router einer Area halten dieselbe Datenbank aus LSAs, und jeder Router berechnet daraus seine Routen mit Dijkstras Algorithmus für kürzeste Wege.\n\nDieser Ablauf folgt dem Beispiel aus RFC 2328, Abbildung 14: Ein Router kommt in einem LAN hoch, in dem es schon einen Designated Router gibt, und die beiden gleichen ihre Datenbanken ab. Der gezeigte Zustand jedes Routers ist sein Zustand für den Nachbarn. Die Authentifizierung ist aus (Null), damit die Pakete lesbar bleiben; echte Netze sollten kryptografische Authentifizierung verwenden.',
  'Router ID 198.51.100.1': 'Router-ID 198.51.100.1',
  'Router ID 198.51.100.2, DR; also on 203.0.113.0/24': 'Router-ID 198.51.100.2, DR; auch an 203.0.113.0/24',
  Hello: 'Hello',
  'Database description': 'Database Description',
  'Request, update, acknowledgment': 'Request, Update, Acknowledgment',
  'Flooding new LSAs': 'Fluten neuer LSAs',

  // ---- step hello-r1
  'Hello (no neighbors)': 'Hello (keine Nachbarn)',
  'R1\'s interface has just come up. It multicasts a Hello to AllSPFRouters (224.0.0.5) with its network mask, timers and priority. It has not heard anybody yet, so the neighbor list is empty and it names no Designated Router.':
    'Das Interface von R1 ist gerade hochgekommen. Es sendet per Multicast ein Hello an AllSPFRouters (224.0.0.5) mit Netzmaske, Timern und Priorität. Es hat noch niemanden gehört, also ist die Nachbarliste leer, und es nennt keinen Designated Router.',
  'Hellos are how OSPF routers find each other on a LAN. R2 checks that mask, HelloInterval, RouterDeadInterval and the E-bit match its own; then it creates a neighbor entry for R1 in state Init: heard, but not yet sure that R1 hears R2.':
    'Über Hellos finden sich OSPF-Router in einem LAN. R2 prüft, ob Maske, HelloInterval, RouterDeadInterval und E-Bit mit seinen eigenen übereinstimmen; dann legt er einen Nachbareintrag für R1 im Zustand Init an: gehört, aber noch nicht sicher, dass R1 auch R2 hört.',
  'HelloInterval 10 s and RouterDeadInterval 40 s on a LAN: RFC 2328 appendix C gives 10 seconds as the sample HelloInterval and suggests about four times that for RouterDeadInterval. The IP TTL is 1: Hellos never leave the link.':
    'HelloInterval 10 s und RouterDeadInterval 40 s im LAN: RFC 2328, Anhang C, nennt 10 Sekunden als Beispielwert für das HelloInterval und schlägt für das RouterDeadInterval etwa das Vierfache vor. Die IP-TTL ist 1: Hellos verlassen den Link nie.',
  'A mismatch in mask, HelloInterval, RouterDeadInterval, area or E-bit makes the receiver drop the Hello silently, so the routers never become neighbors. It is a frequent reason why an OSPF neighbor does not show up.':
    'Passen Maske, HelloInterval, RouterDeadInterval, Area oder E-Bit nicht zusammen, verwirft der Empfänger das Hello stillschweigend, und die Router werden nie Nachbarn. Das ist ein häufiger Grund, warum ein OSPF-Nachbar nicht auftaucht.',
  'As sent by R1.': 'So, wie R1 es sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:01 to 01:00:5e:00:00:05': '00:00:5e:00:53:01 an 01:00:5e:00:00:05',
  'Class Selector 6 (binary 110000), the old IP precedence Internetwork Control that RFC 2328 section A.1 asks for.':
    'Class Selector 6 (binär 110000), die alte IP Precedence Internetwork Control, die RFC 2328, Abschnitt A.1, verlangt.',
  'Whether DF is set on OSPF packets depends on the implementation.': 'Ob DF bei OSPF-Paketen gesetzt ist, hängt von der Implementierung ab.',
  'RFC 2328 section A.1 requires TTL 1 for packets to the OSPF multicast addresses: they travel one hop only.':
    'RFC 2328, Abschnitt A.1, verlangt TTL 1 für Pakete an die OSPF-Multicast-Adressen: Sie gehen nur einen Hop weit.',
  '192.0.2.1 to 224.0.0.5, TTL 1': '192.0.2.1 an 224.0.0.5, TTL 1',
  'Hello, DR 0.0.0.0, BDR 0.0.0.0, neighbors: none': 'Hello, DR 0.0.0.0, BDR 0.0.0.0, Nachbarn: keine',

  // ---- step hello-r2
  'Hello (DR R2, sees R1)': 'Hello (DR R2, sieht R1)',
  'R2\'s next periodic Hello lists R1\'s Router ID as a neighbor and names R2 itself as Designated Router, with no Backup. R1 finds its own Router ID in the list: communication works both ways (2-Way). Because R2 declares itself DR with no Backup while R1 is still waiting, R1 runs the election at once: R2 stays DR, and R1 becomes Backup Designated Router.':
    'Das nächste periodische Hello von R2 nennt die Router-ID von R1 als Nachbarn und R2 selbst als Designated Router, ohne Backup. R1 findet seine eigene Router-ID in der Liste: Die Kommunikation funktioniert in beide Richtungen (2-Way). Weil R2 sich als DR ohne Backup meldet, während R1 noch wartet, führt R1 die Wahl sofort durch: R2 bleibt DR, und R1 wird Backup Designated Router.',
  'On a LAN, every router forms a full adjacency only with the DR and the BDR, not with every other router. R2 is DR, so R1 starts synchronizing its database with R2 and moves its neighbor R2 to ExStart.':
    'In einem LAN bildet jeder Router eine volle Adjacency nur mit DR und BDR, nicht mit jedem anderen Router. R2 ist DR, also beginnt R1, seine Datenbank mit R2 abzugleichen, und versetzt seinen Nachbarn R2 in ExStart.',
  'With ten routers on one LAN, full adjacencies between all of them would be 45; with a DR and a BDR, every other router has only two. The DR also speaks for the LAN in the database with one Network-LSA.':
    'Bei zehn Routern in einem LAN wären volle Adjacencies zwischen allen 45; mit DR und BDR hat jeder andere Router nur zwei. Der DR spricht außerdem mit einem Network-LSA in der Datenbank für das LAN.',
  'The election prefers the highest priority, then the highest Router ID, but a router that comes up on a network with a DR accepts that DR regardless of its own priority (section 7.3). A router with a higher priority that joins later does not take over. That keeps the network stable, since a new DR means new adjacencies and new LSAs for everyone.':
    'Die Wahl bevorzugt die höchste Priorität, dann die höchste Router-ID, aber ein Router, der in einem Netz mit DR hochkommt, akzeptiert diesen DR unabhängig von seiner eigenen Priorität (Abschnitt 7.3). Ein Router mit höherer Priorität, der später dazukommt, übernimmt nicht. Das hält das Netz stabil, denn ein neuer DR bedeutet neue Adjacencies und neue LSAs für alle.',
  'As sent by R2.': 'So, wie R2 es sendet.',
  '00:00:5e:00:53:02 to 01:00:5e:00:00:05': '00:00:5e:00:53:02 an 01:00:5e:00:00:05',
  '192.0.2.2 to 224.0.0.5, TTL 1': '192.0.2.2 an 224.0.0.5, TTL 1',
  'R2 is DR since it was alone on the network.': 'R2 ist DR, seit es allein im Netz war.',
  'R1 appears here: R2 has heard R1\'s Hello.': 'Hier taucht R1 auf: R2 hat das Hello von R1 gehört.',
  'Hello, DR 192.0.2.2, BDR 0.0.0.0, neighbors: 198.51.100.1': 'Hello, DR 192.0.2.2, BDR 0.0.0.0, Nachbarn: 198.51.100.1',

  // ---- step dd-r1-init
  'DB Description (I, M, MS)': 'DB Description (I, M, MS)',
  'R1 sends an empty Database Description packet to R2\'s own address with the Init, More and Master bits set and a sequence number of its own choice. R2 still had R1 in state Init; a Database Description packet counts as proof of two-way communication, so R2 moves R1 to ExStart as well. Then it ignores the packet: R1\'s Router ID is lower than R2\'s, so R1 cannot be master.':
    'R1 sendet ein leeres Database-Description-Paket an die eigene Adresse von R2, mit gesetzten Bits Init, More und Master und einer selbst gewählten Sequenznummer. R2 hatte R1 noch im Zustand Init; ein Database-Description-Paket gilt als Beweis für Kommunikation in beide Richtungen, also versetzt R2 auch R1 in ExStart. Dann ignoriert er das Paket: Die Router-ID von R1 ist niedriger als die von R2, also kann R1 nicht Master sein.',
  'Both routers start by claiming master. The rule is simple: the higher Router ID wins. R2 will answer with its own claim.':
    'Beide Router beanspruchen zu Beginn, Master zu sein. Die Regel ist einfach: Die höhere Router-ID gewinnt. R2 wird mit seinem eigenen Anspruch antworten.',
  'If the two routers have different MTUs on the link, the one with the smaller MTU rejects the other\'s Database Description packets, because it could not receive its largest datagrams. The adjacency then never gets past the database exchange.':
    'Haben die beiden Router auf dem Link verschiedene MTUs, weist der mit der kleineren MTU die Database-Description-Pakete des anderen zurück, weil er dessen größte Datagramme nicht empfangen könnte. Die Adjacency kommt dann nie über den Datenbankaustausch hinaus.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:02': '00:00:5e:00:53:01 an 00:00:5e:00:53:02',
  'This packet goes to a neighbor on the same link.': 'Dieses Paket geht an einen Nachbarn auf demselben Link.',
  'RFC 2328 fixes TTL 1 only for multicast packets; for unicast ones the value is an assumption.':
    'RFC 2328 legt TTL 1 nur für Multicast-Pakete fest; für Unicast-Pakete ist der Wert eine Annahme.',
  '192.0.2.1 to 192.0.2.2, TTL 1': '192.0.2.1 an 192.0.2.2, TTL 1',
  'DD seq 23100, flags I, M, MS, 0 LSA headers': 'DD Seq 23100, Flags I, M, MS, 0 LSA-Header',

  // ---- step dd-r2-init
  'R2 sends its own empty Database Description packet with I, M and MS set. R1 sees a higher Router ID with all three bits set: it becomes slave, adopts R2\'s DD sequence number and moves to Exchange.':
    'R2 sendet sein eigenes leeres Database-Description-Paket mit gesetzten I, M und MS. R1 sieht eine höhere Router-ID mit allen drei Bits: Es wird Slave, übernimmt die DD-Sequenznummer von R2 und wechselt in Exchange.',
  'From now on only the master starts a new round, and the slave answers each packet with the same sequence number. That makes every packet an implicit acknowledgment and keeps the two lists in step.':
    'Ab jetzt beginnt nur der Master eine neue Runde, und der Slave beantwortet jedes Paket mit derselben Sequenznummer. So ist jedes Paket eine implizite Bestätigung, und die beiden Listen bleiben im Gleichschritt.',
  '00:00:5e:00:53:02 to 00:00:5e:00:53:01': '00:00:5e:00:53:02 an 00:00:5e:00:53:01',
  '192.0.2.2 to 192.0.2.1, TTL 1': '192.0.2.2 an 192.0.2.1, TTL 1',
  'DD seq 32289, flags I, M, MS, 0 LSA headers': 'DD Seq 32289, Flags I, M, MS, 0 LSA-Header',

  // ---- step dd-r1-ack
  'DB Description (slave, 1 header)': 'DB Description (Slave, 1 Header)',
  'R1 answers as slave: MS off, I off, and R2\'s sequence number. It already lists its database, which holds one LSA: its own Router-LSA. More is off, because R1 has nothing else to describe. R2 recognizes the acknowledgment, becomes master and moves to Exchange. R2 does not have R1\'s Router-LSA, so it puts it on its request list.':
    'R1 antwortet als Slave: MS aus, I aus und die Sequenznummer von R2. Es listet schon seine Datenbank auf, die ein LSA enthält: seinen eigenen Router-LSA. More ist aus, weil R1 nichts weiter zu beschreiben hat. R2 erkennt die Bestätigung, wird Master und wechselt in Exchange. R2 hat den Router-LSA von R1 nicht, also setzt er ihn auf seine Request-Liste.',
  'Only LSA headers are exchanged here, 20 octets each, not the LSAs themselves. A header identifies an LSA and its instance, so each router can compare it with its own database cheaply.':
    'Hier werden nur LSA-Header ausgetauscht, je 20 Oktette, nicht die LSAs selbst. Ein Header bezeichnet ein LSA und seine Instanz, so kann jeder Router ihn günstig mit seiner eigenen Datenbank vergleichen.',
  'R2\'s number: the slave adopts the master\'s sequence.': 'Die Nummer von R2: Der Slave übernimmt die Sequenz des Masters.',
  'Router-LSA 198.51.100.1, seq 0x80000001': 'Router-LSA 198.51.100.1, Seq 0x80000001',
  'DD seq 32289, flags none, 1 LSA header': 'DD Seq 32289, Flags keine, 1 LSA-Header',

  // ---- step dd-r2-poll
  'DB Description (master, 1 header)': 'DB Description (Master, 1 Header)',
  'R2, as master, sends the next sequence number with the header of its own Router-LSA. More is off: this is R2\'s whole database. R1 does not have this LSA and puts it on its request list. R1 will answer with More off too, so for R1 the exchange is done, and with a non-empty request list it moves to Loading.':
    'R2 sendet als Master die nächste Sequenznummer mit dem Header seines eigenen Router-LSA. More ist aus: Das ist die ganze Datenbank von R2. R1 hat dieses LSA nicht und setzt es auf seine Request-Liste. R1 wird ebenfalls mit More aus antworten, also ist der Austausch für R1 fertig, und mit einer nicht leeren Request-Liste wechselt es in Loading.',
  'The exchange ends when the master has sent everything and the slave\'s answer has More off. The slave notices this first.':
    'Der Austausch endet, wenn der Master alles gesendet hat und die Antwort des Slaves More aus hat. Der Slave bemerkt das zuerst.',
  'Router-LSA 198.51.100.2, seq 0x80000001': 'Router-LSA 198.51.100.2, Seq 0x80000001',
  'DD seq 32290, flags MS, 1 LSA header': 'DD Seq 32290, Flags MS, 1 LSA-Header',
  'R1 request list': 'Request-Liste von R1',

  // ---- step dd-r1-last
  'DB Description (slave, empty)': 'DB Description (Slave, leer)',
  'R1 acknowledges R2\'s packet by echoing its sequence number; it has no more headers to send. R2 has sent its whole list and this answer has More off: the exchange is done for R2 too. R2 still wants R1\'s Router-LSA, so it moves to Loading as well.':
    'R1 bestätigt das Paket von R2, indem es dessen Sequenznummer zurückgibt; es hat keine Header mehr zu senden. R2 hat seine ganze Liste gesendet, und diese Antwort hat More aus: Der Austausch ist auch für R2 fertig. R2 will noch den Router-LSA von R1, also wechselt es ebenfalls in Loading.',
  'Both routers now know exactly which LSAs they are missing, without having sent a single complete LSA.':
    'Beide Router wissen jetzt genau, welche LSAs ihnen fehlen, ohne ein einziges vollständiges LSA gesendet zu haben.',
  'DD seq 32290, flags none, 0 LSA headers': 'DD Seq 32290, Flags keine, 0 LSA-Header',

  // ---- step lsr
  'LS Request': 'LS Request',
  'R1 requests the LSA on its request list: type 1 (Router-LSA), Link State ID and Advertising Router 198.51.100.2. The request is sent to R2\'s own address.':
    'R1 fordert das LSA auf seiner Request-Liste an: Typ 1 (Router-LSA), Link State ID und Advertising Router 198.51.100.2. Die Anfrage geht an die eigene Adresse von R2.',
  'The request names an LSA but not an instance; R2 sends whatever is current. In the same way R2 requests R1\'s Router-LSA and R1 sends it; that direction is not shown here.':
    'Die Anfrage nennt ein LSA, aber keine Instanz; R2 sendet, was aktuell ist. Genauso fordert R2 den Router-LSA von R1 an, und R1 sendet ihn; diese Richtung ist hier nicht gezeigt.',
  'Router-LSA 198.51.100.2': 'Router-LSA 198.51.100.2',
  'LS Request: Router-LSA 198.51.100.2': 'LS Request: Router-LSA 198.51.100.2',

  // ---- step lsu
  'LS Update': 'LS Update',
  'R2 sends the complete Router-LSA in a Link State Update. It describes R2\'s two links: the shared LAN 192.0.2.0/24 and R2\'s other network 203.0.113.0/24, both as stub networks with cost 10. R1 stores it; its request list is now empty, so its neighbor R2 is Full.':
    'R2 sendet den vollständigen Router-LSA in einem Link State Update. Er beschreibt die zwei Leitungen von R2: das gemeinsame LAN 192.0.2.0/24 und das andere Netz von R2, 203.0.113.0/24, beide als Stub-Netze mit Kosten 10. R1 speichert ihn; seine Request-Liste ist jetzt leer, also ist sein Nachbar R2 Full.',
  'Full means the two routers have the same database. Only Full adjacencies are listed in Router-LSAs and Network-LSAs (section 10.1), so only now can routes go through this neighbor.':
    'Full bedeutet, dass die beiden Router dieselbe Datenbank haben. Nur Full-Adjacencies stehen in Router-LSAs und Network-LSAs (Abschnitt 10.1), also können erst jetzt Routen über diesen Nachbarn führen.',
  'The LS age is one second higher than in the Database Description: a router adds InfTransDelay (sample value for a LAN: 1 second) to every LSA it sends in an update. As DR, R2 sends Link State Updates to the multicast address AllSPFRouters (section 8.1).':
    'Das LS Age ist eine Sekunde höher als in der Database Description: Ein Router addiert InfTransDelay (Beispielwert für ein LAN: 1 Sekunde) zu jedem LSA, das er in einem Update sendet. Als DR sendet R2 Link State Updates an die Multicast-Adresse AllSPFRouters (Abschnitt 8.1).',
  'R2 still describes the LAN as a stub network: when it originated this LSA it was alone. So far R1 knows R2\'s networks but cannot reach them in its calculation; that needs the LSAs of the next steps.':
    'R2 beschreibt das LAN noch als Stub-Netz: Als er dieses LSA erzeugte, war er allein. Bisher kennt R1 die Netze von R2, kann sie in seiner Berechnung aber nicht erreichen; dafür braucht es die LSAs der nächsten Schritte.',
  'Router-LSA 198.51.100.2, seq 0x80000001: stub 192.0.2.0 mask 255.255.255.0, metric 10; stub 203.0.113.0 mask 255.255.255.0, metric 10':
    'Router-LSA 198.51.100.2, Seq 0x80000001: Stub 192.0.2.0 Maske 255.255.255.0, Metrik 10; Stub 203.0.113.0 Maske 255.255.255.0, Metrik 10',
  'LS Update: Router-LSA 198.51.100.2, seq 0x80000001': 'LS Update: Router-LSA 198.51.100.2, Seq 0x80000001',

  // ---- step ack
  'LS Acknowledgment': 'LS Acknowledgment',
  'R1 acknowledges the LSA by repeating its header. Meanwhile R2 has received R1\'s Router-LSA the same way, so R2 is Full too: the adjacency is complete.':
    'R1 bestätigt das LSA, indem es seinen Header wiederholt. Inzwischen hat R2 den Router-LSA von R1 auf dieselbe Weise erhalten, also ist auch R2 Full: Die Adjacency ist vollständig.',
  'Every newly received LSA must be acknowledged. A router keeps each LSA it floods on a retransmission list and resends it every RxmtInterval until it is acknowledged; that makes flooding reliable without TCP. An LSA sent in answer to a request is not kept on that list: if it is lost, the requester repeats its request.':
    'Jedes neu empfangene LSA muss bestätigt werden. Ein Router hält jedes geflutete LSA auf einer Retransmission-Liste und sendet es alle RxmtInterval erneut, bis es bestätigt ist; so wird das Fluten ohne TCP zuverlässig. Ein LSA, das als Antwort auf einen Request gesendet wird, kommt nicht auf diese Liste: Geht es verloren, wiederholt der Anfragende seinen Request.',
  'This is a delayed acknowledgment: routers collect acknowledgments for a short time and send them together. As BDR, R1 sends it to AllSPFRouters; a router that is neither DR nor BDR would send it to AllDRouters, 224.0.0.6.':
    'Das ist eine verzögerte Bestätigung: Router sammeln Bestätigungen kurz und senden sie gemeinsam. Als BDR sendet R1 sie an AllSPFRouters; ein Router, der weder DR noch BDR ist, würde sie an AllDRouters senden, 224.0.0.6.',
  'LS Ack: Router-LSA 198.51.100.2, seq 0x80000001': 'LS Ack: Router-LSA 198.51.100.2, Seq 0x80000001',

  // ---- step flood
  'LS Update (new LSAs)': 'LS Update (neue LSAs)',
  'Now that R2 is DR with a full adjacency, it originates a Network-LSA for the LAN that lists both routers, and a new instance of its Router-LSA (sequence number 0x80000002) that describes the LAN as a transit network. R1 has done the same for its own Router-LSA. R1 acknowledges as before, then runs the shortest-path calculation over its database and installs a route to 203.0.113.0/24 via 192.0.2.2.':
    'Jetzt, da R2 DR mit einer vollen Adjacency ist, erzeugt er ein Network-LSA für das LAN, das beide Router auflistet, und eine neue Instanz seines Router-LSA (Sequenznummer 0x80000002), die das LAN als Transitnetz beschreibt. R1 hat dasselbe für seinen eigenen Router-LSA getan. R1 bestätigt wie zuvor, führt dann die Berechnung der kürzesten Wege über seine Datenbank aus und installiert eine Route zu 203.0.113.0/24 über 192.0.2.2.',
  'The shortest-path tree goes from R1 through its transit link to the LAN, from the LAN (Network-LSA) to R2 at cost 0, and from R2 to its stub network. Cost: 10 for R1\'s link to the LAN plus 10 for R2\'s link to 203.0.113.0/24, so 20. The next hop is R2\'s address on the LAN, taken from R2\'s Router-LSA.':
    'Der Baum der kürzesten Wege geht von R1 über seine Transit-Leitung zum LAN, vom LAN (Network-LSA) zu R2 mit Kosten 0 und von R2 zu seinem Stub-Netz. Kosten: 10 für die Leitung von R1 zum LAN plus 10 für die Leitung von R2 zu 203.0.113.0/24, also 20. Der nächste Hop ist die Adresse von R2 im LAN, aus dem Router-LSA von R2 entnommen.',
  'A Network-LSA exists only for a LAN whose DR is fully adjacent to at least one other router. On a point-to-point link OSPF elects no DR and originates no Network-LSA.':
    'Ein Network-LSA gibt es nur für ein LAN, dessen DR mit mindestens einem anderen Router voll adjazent ist. Auf einer Punkt-zu-Punkt-Leitung wählt OSPF keinen DR und erzeugt kein Network-LSA.',
  'A link-state router never receives routes from its neighbors, only descriptions of links. Every router computes its own routes from the same database. That is why OSPF reacts quickly and has no counting to infinity, unlike distance-vector protocols such as RIP.':
    'Ein Link-State-Router empfängt von seinen Nachbarn nie Routen, nur Beschreibungen von Leitungen. Jeder Router berechnet seine eigenen Routen aus derselben Datenbank. Deshalb reagiert OSPF schnell und kennt kein Counting to Infinity, anders als Distance-Vector-Protokolle wie RIP.',
  'Network-LSA 192.0.2.2, seq 0x80000001: attached 198.51.100.2, 198.51.100.1':
    'Network-LSA 192.0.2.2, Seq 0x80000001: angeschlossen 198.51.100.2, 198.51.100.1',
  'Router-LSA 198.51.100.2, seq 0x80000002: transit DR 192.0.2.2, own address 192.0.2.2, metric 10; stub 203.0.113.0 mask 255.255.255.0, metric 10':
    'Router-LSA 198.51.100.2, Seq 0x80000002: Transit DR 192.0.2.2, eigene Adresse 192.0.2.2, Metrik 10; Stub 203.0.113.0 Maske 255.255.255.0, Metrik 10',
  'LS Update: Network-LSA 192.0.2.2, seq 0x80000001; Router-LSA 198.51.100.2, seq 0x80000002':
    'LS Update: Network-LSA 192.0.2.2, Seq 0x80000001; Router-LSA 198.51.100.2, Seq 0x80000002',
  'R1 routing table': 'Routingtabelle von R1',
};
