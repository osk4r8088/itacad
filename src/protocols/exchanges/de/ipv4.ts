import type { Overlay } from '../../overlay';

// German texts of the IPv4 exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'A packet crosses a router: TTL, MAC rewrite, fragmentation and Path MTU Discovery.':
    'Ein Paket durchquert einen Router: TTL, neue MAC-Adressen, Fragmentierung und Path MTU Discovery.',
  'Host A sends two 1400-octet UDP datagrams to Host B on another network. The router between them forwards onto a link with an MTU of only 1000 octets. The first datagram may be fragmented; the second has Don’t Fragment set.':
    'Host A sendet zwei UDP-Datagramme von 1400 Oktetten an Host B in einem anderen Netz. Der Router dazwischen leitet auf einen Link mit einer MTU von nur 1000 Oktetten weiter. Das erste Datagramm darf fragmentiert werden; beim zweiten ist Don’t Fragment gesetzt.',
  'IP delivers packets across networks, one hop at a time. At every router the packet gets a new Ethernet frame and a TTL one lower, while source and destination address stay the same. When the next link cannot carry a packet in one piece (its MTU is too small), IPv4 can split it into fragments that only the destination puts back together. Today hosts prefer to avoid that: they set Don’t Fragment and let routers report the bottleneck instead (Path MTU Discovery).\n\nIPv6 note: IPv6 routers never fragment. A packet that is too big is always dropped with an ICMPv6 "Packet Too Big" message, only the source may fragment (with a Fragment extension header), and every IPv6 link must carry at least 1280 octets (RFC 8200). The IPv6 header has no checksum and no fragmentation fields at all.\n\nThe MTU of 1000 on LAN B is unusual and chosen to make the effect visible; real bottlenecks are tunnels and VPNs (for example 1420 for WireGuard) or PPPoE (1492).':
    'IP stellt Pakete über Netze hinweg zu, einen Hop nach dem anderen. An jedem Router bekommt das Paket einen neuen Ethernet-Frame und eine um eins kleinere TTL, während Quell- und Zieladresse gleich bleiben. Kann der nächste Link ein Paket nicht am Stück transportieren (seine MTU ist zu klein), kann IPv4 es in Fragmente zerlegen, die erst das Ziel wieder zusammensetzt. Heute vermeiden Hosts das lieber: Sie setzen Don’t Fragment und lassen stattdessen die Router den Engpass melden (Path MTU Discovery).\n\nHinweis zu IPv6: IPv6-Router fragmentieren nie. Ein zu großes Paket wird immer mit einer ICMPv6-Meldung "Packet Too Big" verworfen, nur die Quelle darf fragmentieren (mit einem Fragment Extension Header), und jeder IPv6-Link muss mindestens 1280 Oktette transportieren (RFC 8200). Der IPv6-Header hat überhaupt keine Prüfsumme und keine Fragmentierungsfelder.\n\nDie MTU von 1000 in LAN B ist ungewöhnlich und so gewählt, dass der Effekt sichtbar wird; echte Engpässe sind Tunnel und VPNs (zum Beispiel 1420 bei WireGuard) oder PPPoE (1492).',

  // ---- participants and categories
  'Host A': 'Host A',
  Router: 'Router',
  'LAN A: 192.0.2.1 / 00:00:5e:00:53:01\nLAN B: 198.51.100.1 / 00:00:5e:00:53:02': 'LAN A: 192.0.2.1 / 00:00:5e:00:53:01\nLAN B: 198.51.100.1 / 00:00:5e:00:53:02',
  'Host B': 'Host B',
  'Original packets': 'Originalpakete',
  Fragments: 'Fragmente',
  'ICMP error': 'ICMP-Fehler',

  // ---- 1 datagram
  'Datagram, 1400 B': 'Datagramm, 1400 B',
  'Host A sends a UDP datagram of 1400 octets (20 IPv4 + 8 UDP + 1372 data) to Host B. Host B is on another network, so the frame goes to the router MAC address; the IP destination is Host B. Don’t Fragment is not set.':
    'Host A sendet ein UDP-Datagramm von 1400 Oktetten (20 IPv4 + 8 UDP + 1372 Daten) an Host B. Host B liegt in einem anderen Netz, also geht der Frame an die MAC-Adresse des Routers; das IP-Ziel ist Host B. Don’t Fragment ist nicht gesetzt.',
  'Routing works on the IP destination, delivery on the current link works on the MAC address. LAN A has an MTU of 1500, so the packet fits on this first link.':
    'Das Routing richtet sich nach dem IP-Ziel, die Zustellung auf dem aktuellen Link nach der MAC-Adresse. LAN A hat eine MTU von 1500, also passt das Paket auf diesen ersten Link.',
  'Linux sets DF on almost everything by default. A socket has to opt out explicitly (IP_PMTUDISC_DONT) to send packets like this one, which some UDP applications do to avoid dealing with path MTU at all.':
    'Linux setzt DF standardmäßig auf fast allem. Ein Socket muss sich ausdrücklich abmelden (IP_PMTUDISC_DONT), um Pakete wie dieses zu senden; manche UDP-Anwendungen tun das, um sich gar nicht erst mit der Path MTU befassen zu müssen.',
  'The sender does not know the MTU of links further away. It only knows its own: 1500 here.':
    'Der Sender kennt die MTU weiter entfernter Links nicht. Er kennt nur seine eigene: hier 1500.',
  'As sent by Host A on LAN A (MTU 1500): it fits.': 'So, wie Host A es in LAN A sendet (MTU 1500): Es passt.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  'Not set: this application disabled Path MTU Discovery, so routers may fragment.':
    'Nicht gesetzt: Diese Anwendung hat Path MTU Discovery abgeschaltet, also dürfen Router fragmentieren.',
  '192.0.2.10 to 198.51.100.20, TTL 64': '192.0.2.10 an 198.51.100.20, TTL 64',
  '40001 to 9000, length 1380': '40001 an 9000, Länge 1380',
  '1372 octets': '1372 Oktette',

  // ---- 2 fragment 1
  'Fragment 1 of 2': 'Fragment 1 von 2',
  'The router decrements TTL to 63 and looks up Host B: it is on LAN B, MTU 1000. The packet (1400) is too big and DF is not set, so the router fragments it. Each fragment gets its own copy of the IP header with the same Identification. This first fragment carries the first 976 octets of the original payload (the UDP header and 968 octets of data), has More Fragments set and Fragment Offset 0.':
    'Der Router verringert die TTL auf 63 und sucht Host B: Er liegt in LAN B, MTU 1000. Das Paket (1400) ist zu groß und DF ist nicht gesetzt, also fragmentiert der Router es. Jedes Fragment bekommt seine eigene Kopie des IP-Headers mit derselben Identification. Dieses erste Fragment trägt die ersten 976 Oktette der ursprünglichen Nutzdaten (den UDP-Header und 968 Oktette Daten), hat More Fragments gesetzt und Fragment Offset 0.',
  'A fragment may carry at most 1000 - 20 = 980 octets of data, and fragment offsets count in units of 8 octets, so every fragment except the last must carry a multiple of 8: 976.':
    'Ein Fragment darf höchstens 1000 - 20 = 980 Oktette Daten tragen, und Fragment-Offsets zählen in Einheiten von 8 Oktetten, also muss jedes Fragment außer dem letzten ein Vielfaches von 8 tragen: 976.',
  'The router also rewrites the Ethernet header (its LAN B MAC address as source, Host B as destination) and recomputes the header checksum, because TTL, length and flags changed. Source and destination IP address stay the same.':
    'Der Router schreibt außerdem den Ethernet-Header neu (seine MAC-Adresse in LAN B als Quelle, Host B als Ziel) und berechnet die Header-Prüfsumme neu, weil sich TTL, Länge und Flags geändert haben. Quell- und Ziel-IP-Adresse bleiben gleich.',
  'Fragmentation costs routers effort, and if any fragment is lost the whole datagram is lost: there is no retransmission of single fragments. Firewalls and NAT devices often drop fragments because only the first one has port numbers. RFC 8900 calls IP fragmentation fragile for these reasons.':
    'Fragmentierung kostet die Router Aufwand, und geht ein Fragment verloren, ist das ganze Datagramm verloren: Einzelne Fragmente werden nicht wiederholt. Firewalls und NAT-Geräte verwerfen Fragmente oft, weil nur das erste Portnummern hat. RFC 8900 nennt IP-Fragmentierung aus diesen Gründen fragil.',
  'The UDP header is only in the first fragment. Its Length and Checksum still describe the whole datagram, so UDP can only check them after reassembly.':
    'Der UDP-Header steckt nur im ersten Fragment. Seine Length und Checksum beschreiben weiterhin das ganze Datagramm, also kann UDP sie erst nach dem Zusammensetzen prüfen.',
  'First fragment, as sent by the router on LAN B (MTU 1000).': 'Erstes Fragment, so wie der Router es in LAN B sendet (MTU 1000).',
  '00:00:5e:00:53:02 to 00:00:5e:00:53:64': '00:00:5e:00:53:02 an 00:00:5e:00:53:64',
  'Same as the original: this is how the receiver knows which fragments belong together.':
    'Wie im Original: Daran erkennt der Empfänger, welche Fragmente zusammengehören.',
  'More fragments follow.': 'Weitere Fragmente folgen.',
  '64 minus 1 for the router.': '64 minus 1 für den Router.',
  '192.0.2.10 to 198.51.100.20, TTL 63, fragment at 0, MF': '192.0.2.10 an 198.51.100.20, TTL 63, Fragment bei 0, MF',
  '968 octets': '968 Oktette',

  // ---- 3 fragment 2
  'Fragment 2 of 2': 'Fragment 2 von 2',
  'The second fragment carries the remaining 404 octets with Fragment Offset 122 (that is 976 octets) and More Fragments cleared. Host B collects fragments by source, destination, protocol and Identification, places each at its offset and, once the last one with MF = 0 has arrived and no gaps remain, hands the complete 1380-octet UDP datagram to UDP.':
    'Das zweite Fragment trägt die restlichen 404 Oktette mit Fragment Offset 122 (das sind 976 Oktette) und gelöschtem More Fragments. Host B sammelt Fragmente nach Quelle, Ziel, Protokoll und Identification, setzt jedes an seinen Offset und übergibt, sobald das letzte mit MF = 0 angekommen ist und keine Lücken bleiben, das vollständige UDP-Datagramm von 1380 Oktetten an UDP.',
  'Only the destination reassembles. Fragments may take different paths and arrive in any order; routers in between never put them back together.':
    'Nur das Ziel setzt zusammen. Fragmente können verschiedene Wege nehmen und in beliebiger Reihenfolge ankommen; Router dazwischen setzen sie nie wieder zusammen.',
  'Check the arithmetic: 976 + 404 = 1380 = 8 (UDP header) + 1372 (data). The fragment total lengths are 996 and 424.':
    'Zum Nachrechnen: 976 + 404 = 1380 = 8 (UDP-Header) + 1372 (Daten). Die Gesamtlängen der Fragmente sind 996 und 424.',
  'If a fragment never arrives, Host B discards the incomplete datagram after a timeout (Linux: 30 seconds) and may send ICMP Time Exceeded with code 1 (fragment reassembly time exceeded).':
    'Kommt ein Fragment nie an, verwirft Host B das unvollständige Datagramm nach einem Timeout (Linux: 30 Sekunden) und kann ICMP Time Exceeded mit Code 1 senden (fragment reassembly time exceeded).',
  'Fragment Offset has only 13 bits, so it counts in 8-octet units to cover the full 65535-octet range of an IP packet.':
    'Fragment Offset hat nur 13 Bit, deshalb zählt es in Einheiten von 8 Oktetten, um den vollen Bereich von 65535 Oktetten eines IP-Pakets abzudecken.',
  'Second and last fragment, as sent by the router on LAN B.': 'Zweites und letztes Fragment, so wie der Router es in LAN B sendet.',
  'Last fragment.': 'Letztes Fragment.',
  '976 octets of the original payload came before this fragment.': '976 Oktette der ursprünglichen Nutzdaten kamen vor diesem Fragment.',
  '192.0.2.10 to 198.51.100.20, TTL 63, fragment at 976': '192.0.2.10 an 198.51.100.20, TTL 63, Fragment bei 976',
  '404 octets': '404 Oktette',

  // ---- 4 datagram with DF
  'Datagram with DF set': 'Datagramm mit DF',
  'A second application on Host A sends a datagram of the same size, this time with Don’t Fragment set, as Linux does by default. It reaches the router like the first one.':
    'Eine zweite Anwendung auf Host A sendet ein gleich großes Datagramm, diesmal mit gesetztem Don’t Fragment, wie es Linux standardmäßig tut. Es erreicht den Router wie das erste.',
  'With DF set the sender asks: "do not fragment, tell me instead". This is the basis of Path MTU Discovery (RFC 1191).':
    'Mit gesetztem DF bittet der Sender: "nicht fragmentieren, sag mir stattdessen Bescheid". Darauf beruht Path MTU Discovery (RFC 1191).',
  'TCP on modern systems sets DF on every segment and discovers the path MTU this way; the MSS option only covers the links at both ends.':
    'TCP setzt auf modernen Systemen DF auf jedem Segment und ermittelt die Path MTU auf diese Weise; die MSS-Option deckt nur die Links an beiden Enden ab.',
  'The router has to drop this packet. What matters is that it tells the sender why.':
    'Der Router muss dieses Paket verwerfen. Entscheidend ist, dass er dem Sender sagt, warum.',
  'As sent by Host A on LAN A.': 'So, wie Host A es in LAN A sendet.',
  'Set: routers must not fragment this packet.': 'Gesetzt: Router dürfen dieses Paket nicht fragmentieren.',
  '40002 to 9000, length 1380': '40002 an 9000, Länge 1380',

  // ---- 5 fragmentation needed
  'Fragmentation needed': 'Fragmentierung nötig',
  'The router drops the datagram and sends ICMP Destination Unreachable, code 4 "fragmentation needed and DF set", back to Host A. The message names the MTU of the bottleneck link (1000) and quotes the start of the dropped packet, so Host A can tell which socket it concerns.':
    'Der Router verwirft das Datagramm und sendet ICMP Destination Unreachable, Code 4 "fragmentation needed and DF set", zurück an Host A. Die Meldung nennt die MTU des Engpass-Links (1000) und zitiert den Anfang des verworfenen Pakets, sodass Host A erkennt, welchen Socket sie betrifft.',
  'Host A now knows that packets to Host B must not exceed 1000 octets. It caches this path MTU for the destination (Linux: for 10 minutes).':
    'Host A weiß jetzt, dass Pakete an Host B höchstens 1000 Oktette groß sein dürfen. Er merkt sich diese Path MTU für das Ziel (Linux: 10 Minuten lang).',
  'What happens next depends on the sender. TCP simply sends smaller segments. For UDP the data is lost; with the Linux default (IP_PMTUDISC_WANT) the kernel fragments later oversized datagrams itself at the source, and a socket with IP_PMTUDISC_DO gets the error EMSGSIZE and must send smaller datagrams.':
    'Was dann passiert, hängt vom Sender ab. TCP sendet einfach kleinere Segmente. Bei UDP sind die Daten verloren; mit der Linux-Voreinstellung (IP_PMTUDISC_WANT) fragmentiert der Kernel spätere zu große Datagramme selbst an der Quelle, und ein Socket mit IP_PMTUDISC_DO bekommt den Fehler EMSGSIZE und muss kleinere Datagramme senden.',
  'Firewalls that block all ICMP also block these messages. The sender then never learns the path MTU, and large packets simply vanish while small ones work: a "PMTU black hole", typical symptom: a connection opens fine but hangs as soon as large data flows. RFC 4821 (Packetization Layer PMTUD) avoids depending on ICMP.':
    'Firewalls, die jedes ICMP blockieren, blockieren auch diese Meldungen. Der Sender erfährt die Path MTU dann nie, und große Pakete verschwinden einfach, während kleine funktionieren: ein "PMTU Black Hole", typisches Symptom: Eine Verbindung baut sich problemlos auf, hängt aber, sobald große Datenmengen fließen. RFC 4821 (Packetization Layer PMTUD) kommt ohne ICMP aus.',
  'The quoted original still shows TTL 64. A Linux router checks the size before it decrements TTL, so it quotes the packet exactly as it arrived; other implementations may quote it after the decrement.':
    'Das zitierte Original zeigt noch TTL 64. Ein Linux-Router prüft die Größe, bevor er die TTL verringert, und zitiert das Paket deshalb genau so, wie es ankam; andere Implementierungen zitieren es womöglich nach dem Verringern.',
  'As sent by the router on LAN A. 576 octets: the maximum RFC 1812 suggests for ICMP errors.':
    'So, wie der Router es in LAN A sendet. 576 Oktette: das Maximum, das RFC 1812 für ICMP-Fehler vorschlägt.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  'The router interface the error is sent from (RFC 1812, 4.3.2.4).': 'Das Router-Interface, von dem der Fehler gesendet wird (RFC 1812, 4.3.2.4).',
  '192.0.2.1 to 192.0.2.10, TTL 64': '192.0.2.1 an 192.0.2.10, TTL 64',
  'The MTU of LAN B.': 'Die MTU von LAN B.',
  'Fragmentation needed, next-hop MTU 1000': 'Fragmentierung nötig, Next-Hop-MTU 1000',
};
