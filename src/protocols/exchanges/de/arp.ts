import type { Overlay } from '../../overlay';

// German texts of the ARP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Resolving the MAC address of the default gateway before the first packet can leave.':
    'Die MAC-Adresse des Default Gateways auflösen, bevor das erste Paket hinausgehen kann.',
  'A client wants to ping a server on the Internet. Its ARP cache is empty, so it first has to find the MAC address of its default gateway.':
    'Ein Client will einen Server im Internet anpingen. Sein ARP-Cache ist leer, also muss er zuerst die MAC-Adresse seines Default Gateways herausfinden.',
  'IP addresses identify hosts across networks, but on the local link frames are delivered by MAC address. Before the client can send any packet to another network, it needs the MAC address of its default gateway. ARP asks the whole link by broadcast and the owner of the address answers directly. The client keeps the answer in its ARP cache, so the next packets go out without asking again.':
    'IP-Adressen bezeichnen Hosts über Netze hinweg, aber auf dem lokalen Link werden Frames anhand der MAC-Adresse zugestellt. Bevor der Client irgendein Paket in ein anderes Netz senden kann, braucht er die MAC-Adresse seines Default Gateways. ARP fragt per Broadcast den ganzen Link, und der Besitzer der Adresse antwortet direkt. Der Client behält die Antwort in seinem ARP-Cache, so gehen die nächsten Pakete ohne neue Anfrage hinaus.',

  // ---- participants and links
  Client: 'Client',
  Switch: 'Switch',
  'Forwards frames by MAC address; floods broadcasts to all ports': 'Leitet Frames anhand der MAC-Adresse weiter; flutet Broadcasts an alle Ports',
  'Host B': 'Host B',
  'Another host on the same LAN': 'Ein weiterer Host im selben LAN',
  Router: 'Router',
  'Default gateway of the LAN': 'Default Gateway des LANs',
  'Port 1': 'Port 1',
  'Port 2': 'Port 2',
  'Port 3': 'Port 3',

  // ---- categories
  'ARP request (broadcast)': 'ARP-Anfrage (Broadcast)',
  'ARP reply': 'ARP-Antwort',
  'IP traffic': 'IP-Verkehr',

  // ---- 1 request
  'ARP request': 'ARP-Anfrage',
  'The destination 203.0.113.80 is not on the local network, so the routing table says: send it to the default gateway 192.0.2.1. The client has no MAC address for 192.0.2.1 yet, holds the packet back and broadcasts an ARP request: "Who has 192.0.2.1? Tell 192.0.2.50". The switch floods the broadcast to every port, so the router and Host B both receive it.':
    'Das Ziel 203.0.113.80 liegt nicht im lokalen Netz, also sagt die Routingtabelle: an das Default Gateway 192.0.2.1 senden. Der Client hat noch keine MAC-Adresse für 192.0.2.1, hält das Paket zurück und sendet eine ARP-Anfrage als Broadcast: "Who has 192.0.2.1? Tell 192.0.2.50". Der Switch flutet den Broadcast an jeden Port, also empfangen ihn sowohl der Router als auch Host B.',
  'The client cannot address a frame to a MAC address it does not know. The broadcast address reaches every interface on the link, and only the owner of the IP address will answer.':
    'Der Client kann einen Frame nicht an eine MAC-Adresse richten, die er nicht kennt. Die Broadcast-Adresse erreicht jedes Interface auf dem Link, und nur der Besitzer der IP-Adresse antwortet.',
  'The ARP packet is only 28 octets, less than the 46 octets Ethernet requires, so the frame is padded with 18 zero octets to the minimum of 64. Host B is not the target: it drops the request (RFC 826 lets it refresh an existing cache entry for the sender, but not create one). The cache states shown are the names Linux uses; RFC 826 itself defines no states.':
    'Das ARP-Paket hat nur 28 Oktette, weniger als die 46 Oktette, die Ethernet verlangt, also wird der Frame mit 18 Null-Oktetten auf das Minimum von 64 aufgefüllt. Host B ist nicht gemeint: Er verwirft die Anfrage (nach RFC 826 darf er einen vorhandenen Cache-Eintrag für den Sender auffrischen, aber keinen neuen anlegen). Die gezeigten Cache-Zustände sind die Namen, die Linux verwendet; RFC 826 selbst definiert keine Zustände.',
  'If nobody answers (wrong gateway address, router down), Linux repeats the request a few times and then reports "Destination Host Unreachable" for the queued packets. Too many broadcasts on a large flat network waste capacity on every host.':
    'Antwortet niemand (falsche Gateway-Adresse, Router aus), wiederholt Linux die Anfrage einige Male und meldet dann "Destination Host Unreachable" für die wartenden Pakete. Zu viele Broadcasts in einem großen flachen Netz verschwenden Kapazität auf jedem Host.',
  'ARP never crosses a router. To reach a host on the Internet, the client only ever resolves the address of its gateway; the server MAC address is irrelevant and unreachable for it.':
    'ARP geht nie über einen Router hinaus. Um einen Host im Internet zu erreichen, löst der Client immer nur die Adresse seines Gateways auf; die MAC-Adresse des Servers ist für ihn bedeutungslos und unerreichbar.',
  'As sent by the client. The switch forwards it unchanged to ports 2 and 3.': 'So, wie der Client ihn sendet. Der Switch leitet ihn unverändert an die Ports 2 und 3 weiter.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  'Broadcast: every interface on the link takes it.': 'Broadcast: Jedes Interface auf dem Link nimmt ihn an.',
  '00:00:5e:00:53:0a to ff:ff:ff:ff:ff:ff': '00:00:5e:00:53:0a an ff:ff:ff:ff:ff:ff',
  'Unknown, that is the question. Linux sends zeros.': 'Unbekannt, das ist ja die Frage. Linux sendet Nullen.',
  'The address being resolved: the default gateway.': 'Die Adresse, die aufgelöst wird: das Default Gateway.',
  'Who has 192.0.2.1? Tell 192.0.2.50': 'Who has 192.0.2.1? Tell 192.0.2.50',

  // ---- 2 reply
  'The router recognizes its own address in the request. It stores the client mapping (192.0.2.50 is at 00:00:5e:00:53:0a) from the sender fields, because it will most likely need it for the answer traffic. Then it sends a reply directly to the client, not as a broadcast. The client stores 192.0.2.1 is at 00:00:5e:00:53:01 in its cache.':
    'Der Router erkennt seine eigene Adresse in der Anfrage. Er speichert die Zuordnung des Clients (192.0.2.50 is at 00:00:5e:00:53:0a) aus den Sender-Feldern, weil er sie sehr wahrscheinlich für den Antwortverkehr braucht. Dann sendet er eine Antwort direkt an den Client, nicht als Broadcast. Der Client speichert 192.0.2.1 is at 00:00:5e:00:53:01 in seinem Cache.',
  'Only the client asked, so a unicast reply is enough. Learning the sender mapping from the request saves the router its own ARP request later.':
    'Nur der Client hat gefragt, also genügt eine Unicast-Antwort. Weil der Router die Zuordnung des Senders aus der Anfrage lernt, spart er sich später eine eigene ARP-Anfrage.',
  'On a LAN the answer arrives well below a millisecond after the request. Linux keeps a confirmed entry REACHABLE for about 15 to 45 seconds (a randomized 30-second base), then marks it STALE and verifies it again when it is used.':
    'Im LAN kommt die Antwort deutlich unter einer Millisekunde nach der Anfrage an. Linux hält einen bestätigten Eintrag etwa 15 bis 45 Sekunden lang REACHABLE (eine zufällig gestreute Basis von 30 Sekunden), markiert ihn dann als STALE und prüft ihn erneut, wenn er benutzt wird.',
  'ARP has no authentication. Any host can send a reply claiming to own 192.0.2.1 (ARP spoofing) and receive the client traffic. Defenses are switch features like Dynamic ARP Inspection, static entries, or encrypting traffic anyway.':
    'ARP hat keine Authentifizierung. Jeder Host kann eine Antwort senden, die behauptet, 192.0.2.1 zu besitzen (ARP-Spoofing), und so den Verkehr des Clients empfangen. Abhilfe schaffen Switch-Funktionen wie Dynamic ARP Inspection, statische Einträge oder ohnehin verschlüsselter Verkehr.',
  'The reply carries the answer in the ARP packet (Sender Hardware Address) and again in the Ethernet source address. The receiver uses the ARP field.':
    'Die Antwort trägt das Ergebnis im ARP-Paket (Sender Hardware Address) und noch einmal in der Ethernet-Quelladresse. Der Empfänger verwendet das ARP-Feld.',
  'As delivered to the client.': 'So, wie er beim Client ankommt.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  'The answer.': 'Die Antwort.',
  'Copied from the sender fields of the request.': 'Aus den Sender-Feldern der Anfrage übernommen.',
  '192.0.2.1 is at 00:00:5e:00:53:01': '192.0.2.1 is at 00:00:5e:00:53:01',

  // ---- 3 first IP packet
  'First IP packet': 'Erstes IP-Paket',
  'With the gateway MAC address known, the client sends the waiting packet: an ICMP Echo Request to 203.0.113.80. The Ethernet destination is the router MAC address, while the IP destination is the server. The switch has learned from the reply on which port the router sits and forwards the frame only there.':
    'Jetzt, da die MAC-Adresse des Gateways bekannt ist, sendet der Client das wartende Paket: einen ICMP Echo Request an 203.0.113.80. Das Ethernet-Ziel ist die MAC-Adresse des Routers, das IP-Ziel dagegen der Server. Der Switch hat aus der Antwort gelernt, an welchem Port der Router hängt, und leitet den Frame nur dorthin weiter.',
  'This is the whole point of ARP: the frame needs a link-layer destination on this link, and that is the next hop, not the final destination.':
    'Genau darum geht es bei ARP: Der Frame braucht ein Ziel der Sicherungsschicht auf diesem Link, und das ist der nächste Hop, nicht das endgültige Ziel.',
  'Further packets to any destination behind the router reuse the same cache entry; there is no ARP per destination.':
    'Weitere Pakete an beliebige Ziele hinter dem Router verwenden denselben Cache-Eintrag; es gibt kein ARP pro Ziel.',
  'Compare the two destination addresses: Ethernet says "the router", IP says "the server". Every router on the way repeats this with its own next hop.':
    'Vergleiche die beiden Zieladressen: Ethernet sagt "der Router", IP sagt "der Server". Jeder Router unterwegs wiederholt das mit seinem eigenen nächsten Hop.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  'The router MAC address, learned with ARP.': 'Die MAC-Adresse des Routers, gelernt über ARP.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  'The final destination, not on this link.': 'Das endgültige Ziel, nicht auf diesem Link.',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  'Echo request, id 0x2c4f, seq 1': 'Echo Request, ID 0x2c4f, Seq 1',
};
