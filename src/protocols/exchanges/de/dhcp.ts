import type { Overlay } from '../../overlay';

// German texts of the DHCP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'A new client gets an IPv4 address, gateway and DNS resolver: Discover, Offer, Request, Ack.':
    'Ein neuer Client bekommt eine IPv4-Adresse, ein Gateway und einen DNS-Resolver: Discover, Offer, Request, Ack.',
  'A laptop joins a LAN. It has a MAC address but no IP address, no gateway and no DNS resolver. The router of the LAN also runs the DHCP server.':
    'Ein Laptop kommt in ein LAN. Er hat eine MAC-Adresse, aber keine IP-Adresse, kein Gateway und keinen DNS-Resolver. Der Router des LANs ist zugleich der DHCP-Server.',
  'Before a host can take part in IP at all, it needs an address. DHCP hands out addresses for a limited time (a lease) together with the rest of the configuration: subnet mask, default gateway, DNS resolvers. The exchange is called DORA after its four messages. The client starts without any address, so it broadcasts; the server answers with an offer; the client requests that offer, again by broadcast so every server on the link hears which one it chose; the server acknowledges. After the Ack the client configures its interface and is ready for ARP, DNS and everything else. The times in this example are illustrative.':
    'Bevor ein Host überhaupt an IP teilnehmen kann, braucht er eine Adresse. DHCP vergibt Adressen für eine begrenzte Zeit (eine Lease) zusammen mit dem Rest der Konfiguration: Subnetzmaske, Default Gateway, DNS-Resolver. Der Ablauf heißt nach seinen vier Nachrichten DORA. Der Client startet ganz ohne Adresse, also sendet er per Broadcast; der Server antwortet mit einem Angebot; der Client fordert dieses Angebot an, wieder per Broadcast, damit jeder Server auf dem Link hört, welchen er gewählt hat; der Server bestätigt. Nach dem Ack konfiguriert der Client sein Interface und ist bereit für ARP, DNS und alles Weitere. Die Zeiten in diesem Beispiel sind nur zur Veranschaulichung.',
  Client: 'Client',
  'No IP address yet': 'Noch keine IP-Adresse',
  Switch: 'Switch',
  Router: 'Router',
  'Default gateway and DHCP server': 'Default Gateway und DHCP-Server',
  'Port 1': 'Port 1',
  'Port 2': 'Port 2',
  'From the client (broadcast)': 'Vom Client (Broadcast)',
  'From the server': 'Vom Server',

  // ---- step discover
  'The client broadcasts a Discover: "I am 00:00:5e:00:53:0a and need an address". It sends from 0.0.0.0, port 68, to 255.255.255.255, port 67, in an Ethernet broadcast frame. It also lists the options it would like to get.':
    'Der Client sendet ein Discover als Broadcast: "Ich bin 00:00:5e:00:53:0a und brauche eine Adresse". Er sendet von 0.0.0.0, Port 68, an 255.255.255.255, Port 67, in einem Ethernet-Broadcast-Frame. Außerdem listet er die Optionen auf, die er gern bekommen würde.',
  'The client knows nothing about the network yet: no address of its own, no server address. A broadcast on the link is the only way to reach a server it does not know.':
    'Der Client weiß noch nichts über das Netz: keine eigene Adresse, keine Serveradresse. Ein Broadcast auf dem Link ist der einzige Weg, einen Server zu erreichen, den er nicht kennt.',
  'Option 53 = 1 marks the Discover. The fixed BOOTP part is 236 octets, so even a short DHCP message is around 250 octets. Some clients pad their messages to 300 octets, the size of a BOOTP message (RFC 951), for old relay agents.':
    'Option 53 = 1 kennzeichnet das Discover. Der feste BOOTP-Teil hat 236 Oktette, also ist selbst eine kurze DHCP-Nachricht rund 250 Oktette groß. Manche Clients füllen ihre Nachrichten für alte Relay Agents auf 300 Oktette auf, die Größe einer BOOTP-Nachricht (RFC 951).',
  'If no server answers, the client retransmits with increasing delays (RFC 2131 suggests about 4, 8, 16 seconds with random jitter). Many clients finally give themselves a link-local address from 169.254.0.0/16 (RFC 3927), which only works for talking to neighbours.':
    'Antwortet kein Server, wiederholt der Client die Nachricht mit wachsenden Abständen (RFC 2131 schlägt etwa 4, 8, 16 Sekunden mit zufälliger Streuung vor). Viele Clients geben sich schließlich selbst eine Link-Local-Adresse aus 169.254.0.0/16 (RFC 3927), mit der sie nur mit Nachbarn sprechen können.',
  'DHCP runs over UDP and IP even though the client has no IP address. That works because 0.0.0.0 as source and 255.255.255.255 as destination need no configuration at all.':
    'DHCP läuft über UDP und IP, obwohl der Client keine IP-Adresse hat. Das klappt, weil 0.0.0.0 als Quelle und 255.255.255.255 als Ziel gar keine Konfiguration brauchen.',
  'As sent by the client. The switch floods the broadcast to all its ports.':
    'So, wie der Client ihn sendet. Der Switch flutet den Broadcast an alle seine Ports.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  'Broadcast: the client does not know the server yet.': 'Broadcast: Der Client kennt den Server noch nicht.',
  '00:00:5e:00:53:0a to ff:ff:ff:ff:ff:ff': '00:00:5e:00:53:0a an ff:ff:ff:ff:ff:ff',
  'The TTL a client uses for its DHCP messages depends on the implementation.':
    'Welche TTL ein Client für seine DHCP-Nachrichten verwendet, hängt von der Implementierung ab.',
  '0.0.0.0: the client has no address yet.': '0.0.0.0: Der Client hat noch keine Adresse.',
  'Limited broadcast: every host on this link, never forwarded by routers.':
    'Limited Broadcast: jeder Host auf diesem Link, von Routern nie weitergeleitet.',
  '0.0.0.0 to 255.255.255.255, TTL 64': '0.0.0.0 an 255.255.255.255, TTL 64',
  '68 to 67, length 258': '68 an 67, Länge 258',
  'Chosen at random by the client.': 'Vom Client zufällig gewählt.',
  'Which options a client puts in its Parameter Request List depends on the implementation; this list is an example.':
    'Welche Optionen ein Client in seine Parameter Request List schreibt, hängt von der Implementierung ab; diese Liste ist ein Beispiel.',
  'Type DHCPDISCOVER': 'Typ DHCPDISCOVER',
  'Requests 1, 3, 6, 15': 'Fordert 1, 3, 6, 15 an',
  End: 'Ende',
  'DHCPDISCOVER, xid 0x5f2c9a41': 'DHCPDISCOVER, xid 0x5f2c9a41',

  // ---- step offer
  'The server picks a free address from its pool, 192.0.2.50, and offers it in yiaddr together with the lease time and the network configuration. Because the client did not set the broadcast flag, the server sends the Offer to the client MAC address and the offered IP address.':
    'Der Server wählt eine freie Adresse aus seinem Pool, 192.0.2.50, und bietet sie in yiaddr zusammen mit der Lease-Dauer und der Netzkonfiguration an. Weil der Client das Broadcast-Flag nicht gesetzt hat, sendet der Server das Offer an die MAC-Adresse des Clients und die angebotene IP-Adresse.',
  'An offer is only a proposal. Several servers may answer one Discover, and the client chooses one of them. The server reserves the address for a short time but does not commit to it before the Request.':
    'Ein Angebot ist nur ein Vorschlag. Mehrere Server können auf ein Discover antworten, und der Client wählt einen davon. Der Server reserviert die Adresse kurz, legt sich aber vor dem Request nicht fest.',
  'Option 54 (Server Identifier) carries the address of the server. Lease times range from an hour on busy guest networks to days at home; this server offers 24 hours. Some servers first ping the address and wait for a reply before they offer it, which delays the Offer by around a second.':
    'Option 54 (Server Identifier) trägt die Adresse des Servers. Lease-Dauern reichen von einer Stunde in vollen Gastnetzen bis zu Tagen zu Hause; dieser Server bietet 24 Stunden an. Manche Server pingen die Adresse vorher an und warten auf eine Antwort, bevor sie sie anbieten, was das Offer um etwa eine Sekunde verzögert.',
  'If two DHCP servers run on the same LAN by mistake (for example a second home router), clients take whichever offer comes first and may end up with a wrong gateway. Switches can block this with DHCP snooping, which only lets offers through from trusted ports.':
    'Laufen versehentlich zwei DHCP-Server im selben LAN (zum Beispiel ein zweiter Heimrouter), nehmen Clients das Angebot, das zuerst kommt, und bekommen womöglich ein falsches Gateway. Switches können das mit DHCP Snooping verhindern, das Angebote nur von vertrauenswürdigen Ports durchlässt.',
  'The client cannot answer ARP requests for 192.0.2.50 yet, so a server that wants to unicast must write the client MAC address directly into the Ethernet frame instead of resolving it with ARP.':
    'Der Client kann ARP-Anfragen für 192.0.2.50 noch nicht beantworten. Ein Server, der per Unicast senden will, muss die MAC-Adresse des Clients deshalb direkt in den Ethernet-Frame schreiben, statt sie per ARP aufzulösen.',
  'As delivered to the client.': 'So, wie er beim Client ankommt.',
  'Unicast to the client hardware address, taken from chaddr.': 'Unicast an die Hardwareadresse des Clients, aus chaddr übernommen.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  'The offered address, which the client does not use yet.': 'Die angebotene Adresse, die der Client noch nicht verwendet.',
  '192.0.2.1 to 192.0.2.50, TTL 64': '192.0.2.1 an 192.0.2.50, TTL 64',
  '67 to 68, length 295': '67 an 68, Länge 295',
  'Copied from the Discover.': 'Aus dem Discover übernommen.',
  'The offered address.': 'Die angebotene Adresse.',
  'Type DHCPOFFER': 'Typ DHCPOFFER',
  'Server Identifier 192.0.2.1': 'Server Identifier 192.0.2.1',
  'Lease 24 h': 'Lease 24 h',
  'Subnet Mask 255.255.255.0': 'Subnet Mask 255.255.255.0',
  'Router 192.0.2.1': 'Router 192.0.2.1',
  'Domain Name Server 192.0.2.53': 'Domain Name Server 192.0.2.53',
  'Domain example.com': 'Domain example.com',
  'DHCPOFFER, xid 0x5f2c9a41': 'DHCPOFFER, xid 0x5f2c9a41',

  // ---- step request
  'The client accepts the offer. It broadcasts a Request with the offered address in option 50 (Requested IP Address) and the server it chose in option 54 (Server Identifier). ciaddr stays zero, the client still has no address.':
    'Der Client nimmt das Angebot an. Er sendet per Broadcast ein Request mit der angebotenen Adresse in Option 50 (Requested IP Address) und dem gewählten Server in Option 54 (Server Identifier). ciaddr bleibt null, der Client hat noch immer keine Adresse.',
  'The Request is broadcast although the client now knows the server: every server that made an offer has to learn which one was chosen. A server that finds a foreign Server Identifier in the Request withdraws its offer and frees the address.':
    'Das Request geht per Broadcast hinaus, obwohl der Client den Server jetzt kennt: Jeder Server, der ein Angebot gemacht hat, muss erfahren, welcher gewählt wurde. Ein Server, der im Request einen fremden Server Identifier findet, zieht sein Angebot zurück und gibt die Adresse wieder frei.',
  'Option 53 = 3 marks the Request. The transaction ID is the same as in the Discover, so the whole DORA exchange belongs together.':
    'Option 53 = 3 kennzeichnet das Request. Die Transaction ID ist dieselbe wie im Discover, so gehört der ganze DORA-Ablauf zusammen.',
  'If the server can no longer give out the address (for example it was taken in the meantime), it answers with a Nak and the client starts over with a Discover.':
    'Kann der Server die Adresse nicht mehr vergeben (sie wurde zum Beispiel inzwischen belegt), antwortet er mit einem Nak, und der Client beginnt mit einem Discover von vorn.',
  '68 to 67, length 270': '68 an 67, Länge 270',
  'Still zero: the client does not own an address yet.': 'Immer noch null: Der Client besitzt noch keine Adresse.',
  'Type DHCPREQUEST': 'Typ DHCPREQUEST',
  'Requested IP Address 192.0.2.50': 'Requested IP Address 192.0.2.50',
  'DHCPREQUEST, xid 0x5f2c9a41': 'DHCPREQUEST, xid 0x5f2c9a41',

  // ---- step ack
  'The server commits the lease and confirms it with an Ack. The client configures 192.0.2.50/24 on its interface, sets 192.0.2.1 as its default gateway and 192.0.2.53 as its DNS resolver.':
    'Der Server legt die Lease fest und bestätigt sie mit einem Ack. Der Client konfiguriert 192.0.2.50/24 auf seinem Interface, setzt 192.0.2.1 als Default Gateway und 192.0.2.53 als DNS-Resolver.',
  'Only the Ack makes the lease binding for both sides. The server records it, so it will not give the address to anybody else until the lease expires.':
    'Erst das Ack macht die Lease für beide Seiten verbindlich. Der Server vermerkt sie und gibt die Adresse bis zum Ablauf der Lease an niemanden sonst.',
  'The client renews the lease at half the lease time (T1, here after 12 hours) by unicast to the server, and if that fails, by broadcast at 87.5 % (T2). RFC 2131 also says the client should check that nobody else uses the address, for example with an ARP probe (RFC 5227), before it uses it.':
    'Der Client erneuert die Lease nach der halben Lease-Dauer (T1, hier nach 12 Stunden) per Unicast beim Server und, wenn das scheitert, bei 87,5 % (T2) per Broadcast. RFC 2131 sagt außerdem, der Client sollte prüfen, dass niemand sonst die Adresse verwendet, zum Beispiel mit einer ARP-Probe (RFC 5227), bevor er sie benutzt.',
  'If the client finds the address in use, it sends a Decline and starts over. If the lease runs out without renewal, the client must stop using the address immediately.':
    'Stellt der Client fest, dass die Adresse belegt ist, sendet er ein Decline und beginnt von vorn. Läuft die Lease ohne Erneuerung ab, muss der Client die Adresse sofort aufgeben.',
  'DORA has four messages where two would carry the information. The extra round makes the choice explicit when several servers answer, and lets servers hand out offers without committing to them.':
    'DORA hat vier Nachrichten, wo zwei die Information tragen würden. Die zusätzliche Runde macht die Wahl eindeutig, wenn mehrere Server antworten, und lässt Server Angebote machen, ohne sich festzulegen.',
  'Now assigned to the client for the lease time.': 'Jetzt für die Lease-Dauer dem Client zugewiesen.',
  'Type DHCPACK': 'Typ DHCPACK',
  'DHCPACK, xid 0x5f2c9a41': 'DHCPACK, xid 0x5f2c9a41',
};
