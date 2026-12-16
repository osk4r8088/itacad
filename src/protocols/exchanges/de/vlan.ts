import type { Overlay } from '../../overlay';

// German texts of the VLAN exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Two VLANs on two switches: access ports, a tagged trunk, the native VLAN, and a router on a stick between the VLANs.':
    'Zwei VLANs auf zwei Switches: Access-Ports, ein getaggter Trunk, das Native VLAN und ein Router on a Stick zwischen den VLANs.',
  'Two switches connected by a trunk serve VLAN 10 (PC A, PC C) and VLAN 20 (PC B, PC D). A router with one link to switch 2 routes between the VLANs. VLAN 20 is the native VLAN of the trunks.':
    'Zwei Switches, verbunden über einen Trunk, versorgen VLAN 10 (PC A, PC C) und VLAN 20 (PC B, PC D). Ein Router mit einer Leitung zu Switch 2 routet zwischen den VLANs. VLAN 20 ist das Native VLAN der Trunks.',
  'A VLAN splits one physical switch network into separate broadcast domains. Access ports belong to one VLAN and carry untagged frames; trunk ports carry several VLANs and mark each frame with a 4-octet IEEE 802.1Q tag that names its VLAN. Frames never cross between VLANs at layer 2; for that, a router is needed.\n\nMost steps have two captures, on an access port and on a trunk: compare them to see the tag being added and removed.':
    'Ein VLAN teilt ein physisches Switch-Netz in getrennte Broadcast-Domänen. Access-Ports gehören zu einem VLAN und tragen ungetaggte Frames; Trunk-Ports tragen mehrere VLANs und versehen jeden Frame mit einem 4 Oktette langen IEEE-802.1Q-Tag, der sein VLAN nennt. Frames wechseln auf Schicht 2 nie zwischen VLANs; dafür braucht es einen Router.\n\nDie meisten Schritte haben zwei Mitschnitte, an einem Access-Port und auf einem Trunk: Vergleiche sie, um zu sehen, wie der Tag eingefügt und entfernt wird.',
  'Switch 1': 'Switch 1',
  'Switch 2': 'Switch 2',
  Router: 'Router',
  'Router on a stick: one link, a subinterface per VLAN': 'Router on a Stick: eine Leitung, ein Subinterface pro VLAN',
  'Access 10': 'Access 10',
  'Access 20': 'Access 20',
  Trunk: 'Trunk',
  'Router trunk': 'Router-Trunk',
  'VLAN 20 (native)': 'VLAN 20 (native)',
  'Routed between VLANs': 'Zwischen VLANs geroutet',

  // ---- step arp-request
  'ARP request (VLAN 10)': 'ARP-Anfrage (VLAN 10)',
  'PC A in VLAN 10 broadcasts an ARP request for PC C. Switch 1 floods the broadcast, but only to ports in VLAN 10: the trunk, not the access port of PC B in VLAN 20. On the trunk it inserts a tag with VLAN ID 10, so switch 2 knows which VLAN the frame belongs to. Switch 2 removes the tag and floods the frame to its own VLAN 10 ports: PC C and the router, whose trunk carries VLAN 10.':
    'PC A in VLAN 10 sendet eine ARP-Anfrage für PC C als Broadcast. Switch 1 flutet den Broadcast, aber nur an Ports in VLAN 10: an den Trunk, nicht an den Access-Port von PC B in VLAN 20. Auf dem Trunk fügt er einen Tag mit VLAN-ID 10 ein, damit Switch 2 weiß, zu welchem VLAN der Frame gehört. Switch 2 entfernt den Tag und flutet den Frame an seine eigenen Ports in VLAN 10: PC C und den Router, dessen Trunk VLAN 10 trägt.',
  'A VLAN is a separate broadcast domain on shared switches. Each access port belongs to one VLAN; frames never cross into another VLAN at layer 2, so PC B and PC D never see this broadcast.':
    'Ein VLAN ist eine eigene Broadcast-Domäne auf gemeinsam genutzten Switches. Jeder Access-Port gehört zu einem VLAN; Frames wechseln auf Schicht 2 nie in ein anderes VLAN, also sehen PC B und PC D diesen Broadcast nie.',
  'Compare the two captures. On the trunk the EtherType field says 0x8100 (a tag follows), the tag carries VLAN 10, and the original EtherType 0x0806 follows the tag. The frame is 4 octets longer, and the FCS is different, because the switch recomputed it over the new content.':
    'Vergleiche die beiden Mitschnitte. Auf dem Trunk steht im EtherType-Feld 0x8100 (ein Tag folgt), der Tag trägt VLAN 10, und der ursprüngliche EtherType 0x0806 folgt nach dem Tag. Der Frame ist 4 Oktette länger, und die FCS ist eine andere, weil der Switch sie über den neuen Inhalt neu berechnet hat.',
  'IEEE 802.1Q lets a switch keep the padding of a minimum-size frame when it adds a tag (the frame grows to 68 octets) or shorten the padding to stay at 64. This capture keeps it.':
    'IEEE 802.1Q erlaubt einem Switch, das Padding eines Frames minimaler Größe beim Einfügen eines Tags zu behalten (der Frame wächst auf 68 Oktette) oder das Padding zu kürzen, um bei 64 zu bleiben. Dieser Mitschnitt behält es.',
  'Hosts on access ports never see a tag: switches add it on the way into a trunk and remove it on the way out. To PC A, the network looks like an ordinary LAN with only VLAN 10 in it.':
    'Hosts an Access-Ports sehen nie einen Tag: Switches fügen ihn auf dem Weg in einen Trunk ein und entfernen ihn auf dem Weg hinaus. Für PC A sieht das Netz aus wie ein gewöhnliches LAN, in dem nur VLAN 10 existiert.',
  'On the access port of PC A: untagged, as PC A sent it.': 'Am Access-Port von PC A: ungetaggt, so, wie PC A ihn gesendet hat.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to ff:ff:ff:ff:ff:ff': '00:00:5e:00:53:0a an ff:ff:ff:ff:ff:ff',
  'Who has 192.0.2.11? Tell 192.0.2.10': 'Who has 192.0.2.11? Tell 192.0.2.10',
  'On the trunk between the switches: tagged with VLAN 10.': 'Auf dem Trunk zwischen den Switches: mit VLAN 10 getaggt.',
  'SW1 MAC table': 'MAC-Tabelle SW1',
  'SW2 MAC table': 'MAC-Tabelle SW2',

  // ---- step arp-reply
  'ARP reply (VLAN 10)': 'ARP-Antwort (VLAN 10)',
  'PC C answers by unicast. Switch 2 learned from the request that PC A is reachable over the trunk in VLAN 10, so it sends the reply there, tagged; switch 1 removes the tag and delivers it to port A.':
    'PC C antwortet per Unicast. Switch 2 hat aus der Anfrage gelernt, dass PC A in VLAN 10 über den Trunk erreichbar ist, also sendet er die Antwort getaggt dorthin; Switch 1 entfernt den Tag und stellt sie an Port A zu.',
  'Switches learn MAC addresses per VLAN. The same MAC address could even appear in two VLANs without conflict, because each VLAN has its own forwarding table.':
    'Switches lernen MAC-Adressen pro VLAN. Dieselbe MAC-Adresse könnte sogar in zwei VLANs ohne Konflikt auftauchen, weil jedes VLAN seine eigene Weiterleitungstabelle hat.',
  'On the trunk: tagged with VLAN 10 by switch 2.': 'Auf dem Trunk: von Switch 2 mit VLAN 10 getaggt.',
  '00:00:5e:00:53:0c to 00:00:5e:00:53:0a': '00:00:5e:00:53:0c an 00:00:5e:00:53:0a',
  '192.0.2.11 is at 00:00:5e:00:53:0c': '192.0.2.11 is at 00:00:5e:00:53:0c',
  'On the access port of PC A: untagged again.': 'Am Access-Port von PC A: wieder ungetaggt.',

  // ---- step ping-a-c
  'Ping A to C': 'Ping A an C',
  'PC A pings PC C. Both are in VLAN 10 and in the same subnet, so the frame goes straight to PC C\'s MAC address, across the trunk.':
    'PC A pingt PC C an. Beide sind in VLAN 10 und im selben Subnetz, also geht der Frame direkt an die MAC-Adresse von PC C, über den Trunk.',
  'Within one VLAN, switches simply forward. The IP header is untouched: TTL stays 64, because no router is involved.':
    'Innerhalb eines VLANs leiten Switches einfach weiter. Der IP-Header bleibt unberührt: Die TTL bleibt 64, weil kein Router beteiligt ist.',
  'The packet is 84 octets of IP (56 octets of ping data, 8 of ICMP, 20 of IPv4). Ethernet adds 18 octets of header and FCS on the access port, and 4 more for the tag on the trunk. Tagged frames may be up to 1522 octets, so a full 1500-octet packet still fits.':
    'Das Paket ist 84 Oktette IP (56 Oktette Ping-Daten, 8 ICMP, 20 IPv4). Ethernet fügt am Access-Port 18 Oktette Header und FCS hinzu und auf dem Trunk 4 weitere für den Tag. Getaggte Frames dürfen bis zu 1522 Oktette groß sein, also passt ein volles Paket von 1500 Oktetten noch hinein.',
  'On the trunk: the frame with the tag inserted and a new FCS.': 'Auf dem Trunk: der Frame mit eingefügtem Tag und neuer FCS.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:0c': '00:00:5e:00:53:0a an 00:00:5e:00:53:0c',
  '192.0.2.10 to 192.0.2.11, TTL 64': '192.0.2.10 an 192.0.2.11, TTL 64',
  'Echo request, id 0x3a11, seq 1': 'Echo Request, ID 0x3a11, Seq 1',

  // ---- step ping-b-d
  'Ping B to D (native VLAN)': 'Ping B an D (Native VLAN)',
  'PC B pings PC D in VLAN 20. On this trunk VLAN 20 is configured as the native VLAN: its frames cross the trunk without a tag. The two captures are identical.':
    'PC B pingt PC D in VLAN 20 an. Auf diesem Trunk ist VLAN 20 als Native VLAN eingestellt: Seine Frames gehen ohne Tag über den Trunk. Die beiden Mitschnitte sind identisch.',
  'A trunk port can send one VLAN untagged, and puts untagged frames it receives into that VLAN. This lets devices that do not understand tags still work on a trunk.':
    'Ein Trunk-Port kann ein VLAN ungetaggt senden und ordnet ungetaggt empfangene Frames diesem VLAN zu. So funktionieren auch Geräte, die keine Tags verstehen, an einem Trunk.',
  'Both ends of a trunk must agree on the native VLAN, or frames silently leak from one VLAN into another. Untagged native traffic also enables VLAN hopping with double-tagged frames: an attacker in the native VLAN sends a frame with two tags, the first switch removes the outer one, and the next switch forwards the frame into the VLAN of the inner tag. Common practice: make an unused VLAN the native VLAN, or tag it too.':
    'Beide Enden eines Trunks müssen sich auf das Native VLAN einigen, sonst sickern Frames unbemerkt von einem VLAN in ein anderes. Ungetaggter nativer Verkehr ermöglicht außerdem VLAN Hopping mit doppelt getaggten Frames: Ein Angreifer im Native VLAN sendet einen Frame mit zwei Tags, der erste Switch entfernt den äußeren, und der nächste Switch leitet den Frame in das VLAN des inneren Tags. Übliche Praxis: ein ungenutztes VLAN zum Native VLAN machen oder es ebenfalls taggen.',
  'The tag is the only thing that tells VLANs apart on a trunk. Without it, the receiving switch assumes the native VLAN.':
    'Auf einem Trunk unterscheidet nur der Tag die VLANs. Ohne ihn nimmt der empfangende Switch das Native VLAN an.',
  'On the access port of PC B: untagged.': 'Am Access-Port von PC B: ungetaggt.',
  '00:00:5e:00:53:0b to 00:00:5e:00:53:0d': '00:00:5e:00:53:0b an 00:00:5e:00:53:0d',
  '192.0.2.74 to 192.0.2.75, TTL 64': '192.0.2.74 an 192.0.2.75, TTL 64',
  'On the trunk: still untagged, because VLAN 20 is the native VLAN of this trunk.':
    'Auf dem Trunk: immer noch ungetaggt, weil VLAN 20 das Native VLAN dieses Trunks ist.',

  // ---- step route-in
  'Ping A to D, to the router': 'Ping A an D, zum Router',
  'PC A pings PC D in VLAN 20. PC D is in another subnet, so PC A sends the packet to its default gateway, 192.0.2.1: a router with one physical link to switch 2, configured as a trunk. The frame reaches the router tagged with VLAN 10, so the router knows it came in on its VLAN 10 subinterface.':
    'PC A pingt PC D in VLAN 20 an. PC D liegt in einem anderen Subnetz, also sendet PC A das Paket an sein Default Gateway, 192.0.2.1: einen Router mit einer physischen Leitung zu Switch 2, als Trunk konfiguriert. Der Frame erreicht den Router mit VLAN 10 getaggt, also weiß der Router, dass er auf seinem Subinterface für VLAN 10 hereinkam.',
  'No frame can cross from one VLAN to another at layer 2. Traffic between VLANs must be routed, just like traffic between separate LANs.':
    'Kein Frame kann auf Schicht 2 von einem VLAN in ein anderes wechseln. Verkehr zwischen VLANs muss geroutet werden, genau wie Verkehr zwischen getrennten LANs.',
  'One physical port with a subinterface per VLAN is called a router on a stick. In larger networks a layer 3 switch routes between its VLANs internally instead.':
    'Ein physischer Port mit einem Subinterface pro VLAN heißt Router on a Stick. In größeren Netzen routet stattdessen ein Layer-3-Switch intern zwischen seinen VLANs.',
  'On the trunk to the router: tagged with VLAN 10.': 'Auf dem Trunk zum Router: mit VLAN 10 getaggt.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.10 to 192.0.2.75, TTL 64': '192.0.2.10 an 192.0.2.75, TTL 64',
  'Echo request, id 0x3a11, seq 2': 'Echo Request, ID 0x3a11, Seq 2',
  'On the access port of PC A: untagged, to the gateway\'s MAC address.': 'Am Access-Port von PC A: ungetaggt, an die MAC-Adresse des Gateways.',
  'Router subinterfaces': 'Subinterfaces des Routers',

  // ---- step route-out
  'Routed into VLAN 20': 'In VLAN 20 geroutet',
  'The router routes the packet out of its VLAN 20 subinterface: same physical port, new Ethernet header with its own MAC as source and PC D as destination, TTL decremented to 63. Because VLAN 20 is the native VLAN, the frame leaves untagged.':
    'Der Router routet das Paket über sein Subinterface für VLAN 20 hinaus: derselbe physische Port, ein neuer Ethernet-Header mit seiner eigenen MAC als Quelle und PC D als Ziel, TTL auf 63 verringert. Weil VLAN 20 das Native VLAN ist, geht der Frame ungetaggt hinaus.',
  'From the router\'s point of view the two subinterfaces are two separate interfaces in two subnets. That the frames share one cable is only visible in the tag.':
    'Aus Sicht des Routers sind die beiden Subinterfaces zwei getrennte Interfaces in zwei Subnetzen. Dass sich die Frames ein Kabel teilen, sieht man nur am Tag.',
  'The router needed PC D\'s MAC address first; that ARP exchange in VLAN 20 is left out here. The reply takes the same way back: into the router untagged on VLAN 20, out tagged on VLAN 10.':
    'Der Router brauchte zuerst die MAC-Adresse von PC D; dieser ARP-Austausch in VLAN 20 ist hier weggelassen. Die Antwort nimmt denselben Weg zurück: ungetaggt auf VLAN 20 in den Router, getaggt auf VLAN 10 hinaus.',
  'Every routed packet crosses the router\'s link twice, once in each VLAN. That single link can become a bottleneck, which is why larger networks route between VLANs in the switches.':
    'Jedes geroutete Paket läuft zweimal über die Leitung des Routers, einmal in jedem VLAN. Diese eine Leitung kann zum Engpass werden; deshalb routen größere Netze zwischen VLANs in den Switches.',
  'On the trunk from the router: VLAN 20 is native, so the frame is untagged.':
    'Auf dem Trunk vom Router: VLAN 20 ist native, also ist der Frame ungetaggt.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0d': '00:00:5e:00:53:01 an 00:00:5e:00:53:0d',
  '192.0.2.10 to 192.0.2.75, TTL 63': '192.0.2.10 an 192.0.2.75, TTL 63',
  'On the access port of PC D.': 'Am Access-Port von PC D.',
};
