import type { Overlay } from '../../overlay';

// German texts of the IPv6 exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'A host joins an IPv6 network: link-local address, duplicate check, router advertisement, its own global address, and Neighbor Discovery instead of ARP.':
    'Ein Host kommt in ein IPv6-Netz: Link-Local-Adresse, Duplikatprüfung, Router Advertisement, eigene globale Adresse und Neighbor Discovery statt ARP.',
  'A laptop is plugged into an IPv6 network without DHCPv6. It configures itself from scratch, gets its prefix and default router from a Router Advertisement, and pings a server on the Internet.':
    'Ein Laptop wird an ein IPv6-Netz ohne DHCPv6 angeschlossen. Er konfiguriert sich von Grund auf selbst, bekommt Präfix und Default-Router aus einem Router Advertisement und pingt einen Server im Internet an.',
  'IPv6 does without DHCP and ARP in the common case. Every interface first gives itself a link-local address and checks that nobody else has it. A router advertises the prefix of the link, and the host forms its global address from it (stateless address autoconfiguration, SLAAC). Address resolution and router discovery are ICMPv6 messages: Neighbor Discovery.\n\nThe sequence view shows the state of the host\'s addresses: LL is the link-local address, GUA the global unicast address; tentative means it is still being checked for duplicates. The "known so far" panel shows the host\'s addresses and its neighbor cache entry for the router.':
    'IPv6 kommt im Normalfall ohne DHCP und ARP aus. Jedes Interface gibt sich zuerst selbst eine Link-Local-Adresse und prüft, dass niemand sonst sie hat. Ein Router kündigt das Präfix des Links an, und der Host bildet daraus seine globale Adresse (zustandslose Autokonfiguration, SLAAC). Adressauflösung und Router-Erkennung sind ICMPv6-Nachrichten: Neighbor Discovery.\n\nDie Sequenzansicht zeigt den Zustand der Adressen des Hosts: LL ist die Link-Local-Adresse, GUA die globale Unicast-Adresse; tentative heißt, dass sie noch auf Duplikate geprüft wird. Das Feld "Bisher bekannt" zeigt die Adressen des Hosts und seinen Neighbor-Cache-Eintrag für den Router.',
  Laptop: 'Laptop',
  'No address yet. Later link-local fe80::200:5eff:fe00:530a, global 2001:db8:1:0:200:5eff:fe00:530a':
    'Noch keine Adresse. Später Link-Local fe80::200:5eff:fe00:530a, global 2001:db8:1:0:200:5eff:fe00:530a',
  Switch: 'Switch',
  'Other host': 'Anderer Host',
  'Receives multicast it has joined': 'Empfängt Multicast der Gruppen, denen er beigetreten ist',
  Router: 'Router',
  'Advertises 2001:db8:1::/64': 'Kündigt 2001:db8:1::/64 an',
  Internet: 'Internet',
  Server: 'Server',
  'Port 1': 'Port 1',
  'Port 2': 'Port 2',
  'Port 3': 'Port 3',
  Uplink: 'Uplink',
  'Duplicate Address Detection': 'Duplicate Address Detection',
  'Router discovery': 'Router-Erkennung',
  'First packets': 'Erste Pakete',
  'Neighbor Unreachability Detection': 'Neighbor Unreachability Detection',

  // ---- step dad-link-local
  'NS (DAD) link-local': 'NS (DAD) Link-Local',
  'The interface comes up. Before it has any other address, the host forms a link-local address from the prefix fe80::/64 and an interface identifier, here made from its MAC address: fe80::200:5eff:fe00:530a. Before using it, it asks whether anybody else already has it: a Neighbor Solicitation for that address, sent from the unspecified address :: to the address\'s solicited-node multicast group ff02::1:ff00:530a.':
    'Das Interface geht hoch. Bevor es irgendeine andere Adresse hat, bildet der Host eine Link-Local-Adresse aus dem Präfix fe80::/64 und einer Interface-ID, hier aus seiner MAC-Adresse gebildet: fe80::200:5eff:fe00:530a. Bevor er sie benutzt, fragt er, ob jemand anderes sie schon hat: eine Neighbor Solicitation für diese Adresse, gesendet von der unspezifizierten Adresse :: an die Solicited-Node-Multicast-Gruppe der Adresse, ff02::1:ff00:530a.',
  'IPv6 has no broadcast. The solicited-node group contains only hosts whose addresses end in the same 24 bits, so in practice only a host that really owns the address hears the question. The Ethernet destination 33:33:ff:00:53:0a is derived from the group address.':
    'IPv6 hat keinen Broadcast. Die Solicited-Node-Gruppe enthält nur Hosts, deren Adressen auf dieselben 24 Bit enden, also hört die Frage in der Praxis nur ein Host, dem die Adresse wirklich gehört. Das Ethernet-Ziel 33:33:ff:00:53:0a wird aus der Gruppenadresse abgeleitet.',
  'Building the interface identifier from the MAC address (modified EUI-64: ff:fe in the middle, one bit flipped) is the classic method shown here. Current systems usually prefer stable random-looking identifiers (RFC 7217, RFC 8064) or temporary addresses (RFC 8981), so that the address does not reveal the device across networks.':
    'Die Interface-ID aus der MAC-Adresse zu bilden (modifiziertes EUI-64: ff:fe in der Mitte, ein Bit umgedreht) ist die klassische Methode, die hier gezeigt wird. Aktuelle Systeme bevorzugen meist stabile, zufällig aussehende IDs (RFC 7217, RFC 8064) oder temporäre Adressen (RFC 8981), damit die Adresse das Gerät nicht über Netze hinweg verrät.',
  'Before this probe the host also joins the multicast groups with MLDv2 reports and waits a short random time; those messages are left out here. If another host answers with a Neighbor Advertisement, the address is a duplicate and the host must not use it.':
    'Vor dieser Probe tritt der Host außerdem mit MLDv2-Reports den Multicast-Gruppen bei und wartet eine kurze zufällige Zeit; diese Nachrichten sind hier weggelassen. Antwortet ein anderer Host mit einem Neighbor Advertisement, ist die Adresse ein Duplikat, und der Host darf sie nicht verwenden.',
  'Every IPv6 interface has a link-local address, even with no router on the link. Neighbor Discovery itself runs on these addresses.':
    'Jedes IPv6-Interface hat eine Link-Local-Adresse, auch ohne Router auf dem Link. Neighbor Discovery selbst läuft über diese Adressen.',
  'As sent by the host.': 'So, wie der Host es sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 33:33:ff:00:53:0a': '00:00:5e:00:53:0a an 33:33:ff:00:53:0a',
  'The unspecified address: the host may not use its new address before the check is done.':
    'Die unspezifizierte Adresse: Der Host darf seine neue Adresse vor dem Ende der Prüfung nicht verwenden.',
  'The solicited-node multicast group of the address being checked: only hosts whose addresses end in the same 24 bits listen.':
    'Die Solicited-Node-Multicast-Gruppe der geprüften Adresse: Nur Hosts, deren Adressen auf dieselben 24 Bit enden, hören zu.',
  ':: to ff02::1:ff00:530a, hop limit 255': ':: an ff02::1:ff00:530a, Hop Limit 255',
  'Empty: a Duplicate Address Detection probe comes from the unspecified address and must not carry a Source Link-Layer Address.':
    'Leer: Eine Probe der Duplicate Address Detection kommt von der unspezifizierten Adresse und darf keine Source Link-Layer Address tragen.',
  'Neighbor Solicitation for fe80::200:5eff:fe00:530a': 'Neighbor Solicitation für fe80::200:5eff:fe00:530a',
  'Link-local address': 'Link-Local-Adresse',

  // ---- step rs
  'Router Solicitation': 'Router Solicitation',
  'After one second without an answer the link-local address is the host\'s. Now it asks all routers on the link (ff02::2) to announce themselves, with its own MAC address in the Source Link-Layer Address option.':
    'Nach einer Sekunde ohne Antwort gehört die Link-Local-Adresse dem Host. Jetzt bittet er alle Router auf dem Link (ff02::2), sich zu melden, mit seiner eigenen MAC-Adresse in der Option Source Link-Layer Address.',
  'Routers send Router Advertisements every few minutes anyway, but a host that just came up does not want to wait that long. The solicitation asks for one now.':
    'Router senden ohnehin alle paar Minuten Router Advertisements, aber ein Host, der gerade hochgekommen ist, will nicht so lange warten. Die Solicitation bittet um eines sofort.',
  'One second is the default wait for Duplicate Address Detection: one probe (DupAddrDetectTransmits = 1) and a retransmission timer of 1000 ms.':
    'Eine Sekunde ist die Standardwartezeit der Duplicate Address Detection: eine Probe (DupAddrDetectTransmits = 1) und ein Wiederholungs-Timer von 1000 ms.',
  '00:00:5e:00:53:0a to 33:33:00:00:00:02': '00:00:5e:00:53:0a an 33:33:00:00:00:02',
  'fe80::200:5eff:fe00:530a to ff02::2, hop limit 255': 'fe80::200:5eff:fe00:530a an ff02::2, Hop Limit 255',
  'Source link-layer address 00:00:5e:00:53:0a': 'Source Link-Layer Address 00:00:5e:00:53:0a',

  // ---- step ra
  'Router Advertisement': 'Router Advertisement',
  'The router answers all nodes on the link (ff02::1): use me as default router for 1800 seconds; the link MTU is 1500; the prefix 2001:db8:1::/64 is on this link, and you may form your own addresses from it (A flag). M and O are clear: there is no DHCPv6 to ask.':
    'Der Router antwortet allen Knoten auf dem Link (ff02::1): Nutzt mich 1800 Sekunden lang als Default-Router; die MTU des Links ist 1500; das Präfix 2001:db8:1::/64 liegt auf diesem Link, und ihr dürft daraus eigene Adressen bilden (A-Flag). M und O sind nicht gesetzt: Es gibt kein DHCPv6, das man fragen könnte.',
  'One message carries what DHCP and ARP provide for IPv4: the gateway, the network prefix, and even the router\'s MAC address. The router speaks from its link-local address, so hosts keep their default route even if the global prefix changes.':
    'Eine Nachricht liefert, was DHCP und ARP für IPv4 liefern: das Gateway, das Netzpräfix und sogar die MAC-Adresse des Routers. Der Router spricht von seiner Link-Local-Adresse, so behalten Hosts ihre Default-Route, auch wenn sich das globale Präfix ändert.',
  'The host puts the router\'s MAC address from the option into its neighbor cache, in state STALE: known, but not yet confirmed. An RA can also carry DNS servers (RDNSS option, RFC 8106); this one does not.':
    'Der Host trägt die MAC-Adresse des Routers aus der Option in seinen Neighbor Cache ein, im Zustand STALE: bekannt, aber noch nicht bestätigt. Ein RA kann auch DNS-Server mitbringen (Option RDNSS, RFC 8106); dieses tut es nicht.',
  'Any host on the link can send a Router Advertisement, just as any host can answer ARP. A rogue RA makes hosts use a fake gateway; switches block them from host ports with RA Guard (RFC 6105).':
    'Jeder Host auf dem Link kann ein Router Advertisement senden, so wie jeder Host auf ARP antworten kann. Ein gefälschtes RA lässt Hosts ein falsches Gateway benutzen; Switches blockieren solche RAs an Host-Ports mit RA Guard (RFC 6105).',
  'SLAAC needs no server that remembers which address it gave to whom: the router announces a prefix, and every host builds its own address.':
    'SLAAC braucht keinen Server, der sich merkt, welche Adresse er wem gegeben hat: Der Router kündigt ein Präfix an, und jeder Host baut seine eigene Adresse.',
  'As delivered to the host.': 'So, wie es beim Host ankommt.',
  '00:00:5e:00:53:01 to 33:33:00:00:00:01': '00:00:5e:00:53:01 an 33:33:00:00:00:01',
  'Hosts drop Neighbor Discovery messages that arrive with less than 255: proof that the sender is on this link.':
    'Hosts verwerfen Neighbor-Discovery-Nachrichten, die mit weniger als 255 ankommen: der Beweis, dass der Sender auf diesem Link ist.',
  'fe80::1 to ff02::1, hop limit 255': 'fe80::1 an ff02::1, Hop Limit 255',
  '1800 s is the default: three times the maximum interval between periodic advertisements (600 s).':
    '1800 s ist der Standardwert: das Dreifache des größten Abstands zwischen periodischen Advertisements (600 s).',
  'Source link-layer address 00:00:5e:00:53:01': 'Source Link-Layer Address 00:00:5e:00:53:01',
  'Prefix 2001:db8:1::/64, SLAAC': 'Präfix 2001:db8:1::/64, SLAAC',
  'Default router': 'Default-Router',
  'Prefix on this link': 'Präfix auf diesem Link',
  'Neighbor cache: fe80::1': 'Neighbor Cache: fe80::1',

  // ---- step dad-global
  'NS (DAD) global': 'NS (DAD) global',
  'The host forms its global address from the advertised prefix and the same interface identifier: 2001:db8:1:0:200:5eff:fe00:530a. Like the link-local address, it is checked for duplicates first.':
    'Der Host bildet seine globale Adresse aus dem angekündigten Präfix und derselben Interface-ID: 2001:db8:1:0:200:5eff:fe00:530a. Wie die Link-Local-Adresse wird sie zuerst auf Duplikate geprüft.',
  'An address must be unique on the link before it is used, whichever prefix it has.':
    'Eine Adresse muss auf dem Link eindeutig sein, bevor sie benutzt wird, egal welches Präfix sie hat.',
  'Many hosts also form one or more temporary addresses (RFC 8981) from the same prefix with random interface identifiers, and use them for outgoing connections. Each one goes through the same check; they are left out here.':
    'Viele Hosts bilden aus demselben Präfix außerdem eine oder mehrere temporäre Adressen (RFC 8981) mit zufälligen Interface-IDs und verwenden sie für ausgehende Verbindungen. Jede davon durchläuft dieselbe Prüfung; sie sind hier weggelassen.',
  'The solicited-node group is the same as for the link-local address, because both addresses end in the same interface identifier. One multicast group serves all addresses of the interface.':
    'Die Solicited-Node-Gruppe ist dieselbe wie für die Link-Local-Adresse, weil beide Adressen auf dieselbe Interface-ID enden. Eine Multicast-Gruppe bedient alle Adressen des Interfaces.',
  'Neighbor Solicitation for 2001:db8:1:0:200:5eff:fe00:530a': 'Neighbor Solicitation für 2001:db8:1:0:200:5eff:fe00:530a',
  'Global address': 'Globale Adresse',

  // ---- step ping
  'Echo Request': 'Echo Request',
  'One second later the global address is valid. The host pings the server: the destination is not on-link (it is outside 2001:db8:1::/64), so the packet goes to the default router. Its MAC address is already in the neighbor cache from the Router Advertisement, so the frame leaves at once, with no address resolution first.':
    'Eine Sekunde später ist die globale Adresse gültig. Der Host pingt den Server an: Das Ziel liegt nicht on-link (es ist außerhalb von 2001:db8:1::/64), also geht das Paket an den Default-Router. Dessen MAC-Adresse steht schon aus dem Router Advertisement im Neighbor Cache, also geht der Frame sofort hinaus, ohne vorherige Adressauflösung.',
  'Compare with IPv4: there the host had to send an ARP request before the first packet. Here the RA already delivered the answer.':
    'Zum Vergleich IPv4: Dort musste der Host vor dem ersten Paket eine ARP-Anfrage senden. Hier hat das RA die Antwort schon geliefert.',
  'Sending to a STALE entry moves it to DELAY: the host waits up to 5 seconds for a sign from upper layers (for example TCP acknowledgments) that the router is reachable before it checks for itself.':
    'Senden an einen STALE-Eintrag versetzt ihn in DELAY: Der Host wartet bis zu 5 Sekunden auf ein Zeichen höherer Schichten (zum Beispiel TCP-Bestätigungen), dass der Router erreichbar ist, bevor er selbst nachprüft.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  'The Cur Hop Limit from the Router Advertisement.': 'Das Cur Hop Limit aus dem Router Advertisement.',
  '2001:db8:1:0:200:5eff:fe00:530a to 2001:db8:200::80, hop limit 64': '2001:db8:1:0:200:5eff:fe00:530a an 2001:db8:200::80, Hop Limit 64',
  'Echo Request, id 0x2c50, seq 1': 'Echo Request, ID 0x2c50, Seq 1',

  // ---- step resolve-ns
  'NS (who has the address?)': 'NS (wer hat die Adresse?)',
  'The server\'s reply has reached the router, which now needs the MAC address for 2001:db8:1:0:200:5eff:fe00:530a. It has never sent anything to that address, so it asks: a Neighbor Solicitation to the address\'s solicited-node multicast group, with its own MAC in the Source Link-Layer Address option.':
    'Die Antwort des Servers hat den Router erreicht, der jetzt die MAC-Adresse für 2001:db8:1:0:200:5eff:fe00:530a braucht. Er hat noch nie etwas an diese Adresse gesendet, also fragt er: eine Neighbor Solicitation an die Solicited-Node-Multicast-Gruppe der Adresse, mit seiner eigenen MAC in der Option Source Link-Layer Address.',
  'This is the IPv6 version of an ARP request. Instead of a broadcast to every host, it goes to a multicast group that, in practice, only the owner of the address has joined.':
    'Das ist die IPv6-Version einer ARP-Anfrage. Statt eines Broadcasts an jeden Host geht sie an eine Multicast-Gruppe, der in der Praxis nur der Besitzer der Adresse beigetreten ist.',
  'The router knew the host\'s MAC address for the link-local address from the Router Solicitation, but neighbor cache entries are per IPv6 address, and the global address is a different one.':
    'Der Router kannte die MAC-Adresse des Hosts für die Link-Local-Adresse aus der Router Solicitation, aber Neighbor-Cache-Einträge gelten pro IPv6-Adresse, und die globale Adresse ist eine andere.',
  '00:00:5e:00:53:01 to 33:33:ff:00:53:0a': '00:00:5e:00:53:01 an 33:33:ff:00:53:0a',
  'The solicited-node group of the address the router is looking for.': 'Die Solicited-Node-Gruppe der Adresse, die der Router sucht.',
  'fe80::1 to ff02::1:ff00:530a, hop limit 255': 'fe80::1 an ff02::1:ff00:530a, Hop Limit 255',

  // ---- step resolve-na
  'Neighbor Advertisement': 'Neighbor Advertisement',
  'The host answers the router directly: S (solicited), O (override), R clear because the host is not a router, and its MAC address in the Target Link-Layer Address option.':
    'Der Host antwortet dem Router direkt: S (solicited), O (override), R nicht gesetzt, weil der Host kein Router ist, und seine MAC-Adresse in der Option Target Link-Layer Address.',
  'The answer goes by unicast: the router included its own MAC address in the question, so the host can address it without asking back.':
    'Die Antwort geht per Unicast: Der Router hat seine eigene MAC-Adresse in die Frage geschrieben, also kann der Host ihn ohne Rückfrage adressieren.',
  '2001:db8:1:0:200:5eff:fe00:530a to fe80::1, hop limit 255': '2001:db8:1:0:200:5eff:fe00:530a an fe80::1, Hop Limit 255',
  'Target link-layer address 00:00:5e:00:53:0a': 'Target Link-Layer Address 00:00:5e:00:53:0a',
  'Neighbor Advertisement for 2001:db8:1:0:200:5eff:fe00:530a': 'Neighbor Advertisement für 2001:db8:1:0:200:5eff:fe00:530a',

  // ---- step pong
  'Echo Reply': 'Echo Reply',
  'Now the router can deliver the server\'s reply. It arrives with hop limit 56 after 8 routers.':
    'Jetzt kann der Router die Antwort des Servers zustellen. Sie kommt nach 8 Routern mit Hop Limit 56 an.',
  'Both directions needed Neighbor Discovery: the host found the router through the Router Advertisement, the router found the host with a Neighbor Solicitation.':
    'Beide Richtungen brauchten Neighbor Discovery: Der Host fand den Router über das Router Advertisement, der Router fand den Host mit einer Neighbor Solicitation.',
  'Ping shows the address in its short form, for example "64 bytes from 2001:db8:200::80: icmp_seq=1 ttl=56".':
    'Ping zeigt die Adresse in ihrer Kurzform, zum Beispiel "64 bytes from 2001:db8:200::80: icmp_seq=1 ttl=56".',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '2001:db8:200::80 to 2001:db8:1:0:200:5eff:fe00:530a, hop limit 56': '2001:db8:200::80 an 2001:db8:1:0:200:5eff:fe00:530a, Hop Limit 56',
  'Echo Reply, id 0x2c50, seq 1': 'Echo Reply, ID 0x2c50, Seq 1',

  // ---- step nud-ns
  'NS (is the router there?)': 'NS (ist der Router da?)',
  'Five seconds passed without a confirmation that the router is still reachable at that MAC address. The host checks itself: a Neighbor Solicitation, sent straight to the router\'s MAC and link-local address.':
    'Fünf Sekunden vergingen ohne Bestätigung, dass der Router unter dieser MAC-Adresse noch erreichbar ist. Der Host prüft selbst nach: eine Neighbor Solicitation, direkt an die MAC- und Link-Local-Adresse des Routers.',
  'Neighbor Unreachability Detection: a cache entry is only trusted while there is evidence. An echo reply from a remote server is not such evidence for most implementations, because it says nothing about which first hop delivered it.':
    'Neighbor Unreachability Detection: Einem Cache-Eintrag wird nur vertraut, solange es Belege gibt. Ein Echo Reply von einem entfernten Server ist für die meisten Implementierungen kein solcher Beleg, weil er nichts darüber sagt, welcher erste Hop ihn zugestellt hat.',
  'When the host has no entry at all, address resolution looks like the DAD probe: a Neighbor Solicitation to the solicited-node multicast group of the target, the IPv6 version of an ARP request. Here the entry exists, so the probe is unicast.':
    'Hat der Host gar keinen Eintrag, sieht die Adressauflösung aus wie die DAD-Probe: eine Neighbor Solicitation an die Solicited-Node-Multicast-Gruppe des Ziels, die IPv6-Version einer ARP-Anfrage. Hier existiert der Eintrag, also geht die Probe per Unicast.',
  'Unicast to the router: this is a reachability check, not a question to everybody.':
    'Unicast an den Router: Das ist eine Erreichbarkeitsprüfung, keine Frage an alle.',
  'Neighbor Solicitation for fe80::1': 'Neighbor Solicitation für fe80::1',

  // ---- step nud-na
  'The router answers with a Neighbor Advertisement: R (I am a router), S (this answers your solicitation), O (replace your entry), and its MAC address in the Target Link-Layer Address option. The entry becomes REACHABLE.':
    'Der Router antwortet mit einem Neighbor Advertisement: R (ich bin ein Router), S (das beantwortet deine Solicitation), O (ersetze deinen Eintrag) und seine MAC-Adresse in der Option Target Link-Layer Address. Der Eintrag wird REACHABLE.',
  'The S flag is what turns the answer into a confirmation of reachability. The R flag lets the host notice if a router stops being one.':
    'Erst das S-Flag macht die Antwort zu einer Bestätigung der Erreichbarkeit. Am R-Flag merkt der Host, wenn ein Router aufhört, einer zu sein.',
  'Like ARP, plain Neighbor Discovery has no authentication; spoofed advertisements work the same way as ARP spoofing. SEND (RFC 3971) adds signatures but is rarely deployed; switches use RA Guard and ND inspection instead.':
    'Wie ARP hat einfaches Neighbor Discovery keine Authentifizierung; gefälschte Advertisements funktionieren genau wie ARP-Spoofing. SEND (RFC 3971) fügt Signaturen hinzu, ist aber selten im Einsatz; Switches setzen stattdessen RA Guard und ND Inspection ein.',
  'Neighbor Discovery replaces ARP and adds what ARP never had: unreachability detection, router discovery and duplicate detection, all in ICMPv6 on top of IPv6 instead of a separate protocol below it.':
    'Neighbor Discovery ersetzt ARP und ergänzt, was ARP nie hatte: Erkennung von Unerreichbarkeit, Router-Erkennung und Duplikaterkennung, alles in ICMPv6 auf IPv6 statt in einem eigenen Protokoll darunter.',
  'fe80::1 to 2001:db8:1:0:200:5eff:fe00:530a, hop limit 255': 'fe80::1 an 2001:db8:1:0:200:5eff:fe00:530a, Hop Limit 255',
  'Target link-layer address 00:00:5e:00:53:01': 'Target Link-Layer Address 00:00:5e:00:53:01',
  'Neighbor Advertisement for fe80::1': 'Neighbor Advertisement für fe80::1',
};
