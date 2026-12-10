import type { Overlay } from '../../overlay';

// German texts of the DNS exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'A recursive resolver with an empty cache walks from the root to the answer for www.example.com.':
    'Ein rekursiver Resolver mit leerem Cache arbeitet sich von der Root bis zur Antwort für www.example.com vor.',
  'A laptop wants the address of www.example.com. It asks the recursive resolver of its network (192.0.2.53, for example Unbound in a home lab). The resolver has just started and its cache is empty, so it has to walk the DNS tree from the root.':
    'Ein Laptop möchte die Adresse von www.example.com wissen. Er fragt den rekursiven Resolver seines Netzes (192.0.2.53, zum Beispiel Unbound in einem Homelab). Der Resolver wurde gerade gestartet und sein Cache ist leer, also muss er den DNS-Baum von der Root aus durchlaufen.',
  'DNS is a distributed, hierarchical database. No server knows all names; each zone knows only its own records and who is responsible for the zones below it. The client (a stub resolver in the operating system) sends one recursive query and expects a final answer. The recursive resolver does the actual work with iterative queries: it asks a root server, gets a referral to the com servers, asks them, gets a referral to the servers of example.com, and finally gets the answer, which it caches and passes on. The root and com servers are shown with their real names and IPv4 addresses; the example.com part uses documentation addresses, so it differs from the real example.com. Real responses from root and com list many more servers than shown. Times and hop counts are illustrative.':
    'DNS ist eine verteilte, hierarchische Datenbank. Kein Server kennt alle Namen; jede Zone kennt nur ihre eigenen Einträge und weiß, wer für die Zonen darunter zuständig ist. Der Client (ein Stub-Resolver im Betriebssystem) sendet eine rekursive Anfrage und erwartet eine endgültige Antwort. Die eigentliche Arbeit erledigt der rekursive Resolver mit iterativen Anfragen: Er fragt einen Root-Server, bekommt einen Verweis auf die com-Server, fragt diese, bekommt einen Verweis auf die Server von example.com und erhält schließlich die Antwort, die er zwischenspeichert und weitergibt. Root- und com-Server sind mit ihren echten Namen und IPv4-Adressen dargestellt; der Teil zu example.com verwendet Dokumentationsadressen und weicht daher vom echten example.com ab. Echte Antworten von Root und com nennen viel mehr Server als hier gezeigt. Zeiten und Hop-Anzahlen dienen der Veranschaulichung.',

  // ---- participants and links
  Client: 'Client',
  'Stub resolver in the operating system': 'Stub-Resolver im Betriebssystem',
  Resolver: 'Resolver',
  'Recursive resolver with an empty cache': 'Rekursiver Resolver mit leerem Cache',
  Router: 'Router',
  Internet: 'Internet',
  Root: 'Root',
  'a.root-servers.net': 'a.root-servers.net',
  '.com': '.com',
  'a.gtld-servers.net': 'a.gtld-servers.net',
  'example.com': 'example.com',
  'ns1.example.com': 'ns1.example.com',
  Uplink: 'Uplink',

  // ---- categories
  'Client and resolver': 'Client und Resolver',
  'Iterative query': 'Iterative Anfrage',
  Referral: 'Verweis',
  Answer: 'Antwort',

  // ---- frames: summaries and notes
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:35': '00:00:5e:00:53:0a an 00:00:5e:00:53:35',
  '00:00:5e:00:53:35 to 00:00:5e:00:53:01': '00:00:5e:00:53:35 an 00:00:5e:00:53:01',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:35': '00:00:5e:00:53:01 an 00:00:5e:00:53:35',
  '00:00:5e:00:53:35 to 00:00:5e:00:53:0a': '00:00:5e:00:53:35 an 00:00:5e:00:53:0a',
  '192.0.2.50 to 192.0.2.53, TTL 64': '192.0.2.50 an 192.0.2.53, TTL 64',
  '192.0.2.53 to 198.41.0.4, TTL 64': '192.0.2.53 an 198.41.0.4, TTL 64',
  '198.41.0.4 to 192.0.2.53, TTL 58': '198.41.0.4 an 192.0.2.53, TTL 58',
  '192.0.2.53 to 192.5.6.30, TTL 64': '192.0.2.53 an 192.5.6.30, TTL 64',
  '192.5.6.30 to 192.0.2.53, TTL 55': '192.5.6.30 an 192.0.2.53, TTL 55',
  '192.0.2.53 to 203.0.113.53, TTL 64': '192.0.2.53 an 203.0.113.53, TTL 64',
  '203.0.113.53 to 192.0.2.53, TTL 60': '203.0.113.53 an 192.0.2.53, TTL 60',
  '192.0.2.53 to 192.0.2.50, TTL 64': '192.0.2.53 an 192.0.2.50, TTL 64',
  '50312 to 53, length 41': '50312 an 53, Länge 41',
  '33187 to 53, length 41': '33187 an 53, Länge 41',
  '53 to 33187, length 89': '53 an 33187, Länge 89',
  '60419 to 53, length 41': '60419 an 53, Länge 41',
  '53 to 60419, length 75': '53 an 60419, Länge 75',
  '41022 to 53, length 41': '41022 an 53, Länge 41',
  '53 to 41022, length 57': '53 an 41022, Länge 57',
  '53 to 50312, length 57': '53 an 50312, Länge 57',
  'www.example.com A': 'www.example.com A',
  'Query 0x6c1f: www.example.com A': 'Anfrage 0x6c1f: www.example.com A',
  'Query 0x1a2b: www.example.com A': 'Anfrage 0x1a2b: www.example.com A',
  'Query 0xc7e0: www.example.com A': 'Anfrage 0xc7e0: www.example.com A',
  'Query 0x5d94: www.example.com A': 'Anfrage 0x5d94: www.example.com A',
  'com NS a.gtld-servers.net': 'com NS a.gtld-servers.net',
  'a.gtld-servers.net A 192.5.6.30': 'a.gtld-servers.net A 192.5.6.30',
  'example.com NS ns1.example.com': 'example.com NS ns1.example.com',
  'ns1.example.com A 203.0.113.53': 'ns1.example.com A 203.0.113.53',
  'www.example.com A 203.0.113.80': 'www.example.com A 203.0.113.80',
  'Response 0x1a2b: 0 answer, 1 authority, 1 additional': 'Antwort 0x1a2b: 0 Answer, 1 Authority, 1 Additional',
  'Response 0xc7e0: 0 answer, 1 authority, 1 additional': 'Antwort 0xc7e0: 0 Answer, 1 Authority, 1 Additional',
  'Response 0x5d94: 1 answer, 0 authority, 0 additional': 'Antwort 0x5d94: 1 Answer, 0 Authority, 0 Additional',
  'Response 0x6c1f: 1 answer, 0 authority, 0 additional': 'Antwort 0x6c1f: 1 Answer, 0 Authority, 0 Additional',
  'As sent by the client.': 'So, wie der Client sie sendet.',
  'As sent by the resolver, to the router on its way out.': 'So, wie der Resolver sie auf dem Weg nach draußen an den Router sendet.',
  'As delivered to the resolver by the router. The TTL shows how many routers it passed; the hop count is illustrative.':
    'So, wie der Router sie beim Resolver abliefert. Die TTL zeigt, wie viele Router sie passiert hat; die Hop-Anzahl dient der Veranschaulichung.',
  'Simplified: the real response lists all 13 servers in Authority and their IPv4 and IPv6 addresses in Additional. Only the first is shown.':
    'Vereinfacht: Die echte Antwort nennt alle 13 Server in Authority und ihre IPv4- und IPv6-Adressen in Additional. Gezeigt ist nur der erste.',
  'As delivered to the client.': 'So, wie sie beim Client ankommt.',

  // ---- 1 recursive query
  'Recursive query': 'Rekursive Anfrage',
  'An application on the laptop wants to connect to www.example.com. The stub resolver of the operating system sends one query to the resolver it got by DHCP: "A record (IPv4 address) of www.example.com?" with RD (Recursion Desired) set.':
    'Eine Anwendung auf dem Laptop möchte sich mit www.example.com verbinden. Der Stub-Resolver des Betriebssystems sendet eine Anfrage an den Resolver, den er per DHCP bekommen hat: "A-Record (IPv4-Adresse) von www.example.com?", mit gesetztem RD (Recursion Desired).',
  'The stub resolver is deliberately simple. It hands the whole job to the recursive resolver, which has a cache shared by all clients of the network.':
    'Der Stub-Resolver ist absichtlich einfach. Er übergibt die ganze Arbeit dem rekursiven Resolver, dessen Cache sich alle Clients des Netzes teilen.',
  'DNS uses UDP port 53. A browser usually asks for A and AAAA (IPv6) at the same time; only A is shown here. The name is encoded as labels: 3 "www", 7 "example", 3 "com", 0.':
    'DNS nutzt UDP-Port 53. Ein Browser fragt meist gleichzeitig nach A und AAAA (IPv6); hier ist nur A gezeigt. Der Name ist als Labels kodiert: 3 "www", 7 "example", 3 "com", 0.',
  'If no response arrives, the stub resolver retries after a timeout (glibc: 5 s by default) and then tries the next configured resolver.':
    'Kommt keine Antwort, wiederholt der Stub-Resolver die Anfrage nach einem Timeout (glibc: standardmäßig 5 s) und versucht dann den nächsten eingetragenen Resolver.',

  // ---- 2 ask root
  'Ask Root': 'Root fragen',
  'The resolver has an empty cache. It knows only the addresses of the root servers, which are built into it (root hints). It picks one, a.root-servers.net, and asks it the same question: "A record of www.example.com?" This time RD is 0: the resolver does the work itself and does not ask the root to recurse.':
    'Der Resolver hat einen leeren Cache. Er kennt nur die Adressen der Root-Server, die in ihn eingebaut sind (Root Hints). Er wählt einen, a.root-servers.net, und stellt ihm dieselbe Frage: "A-Record von www.example.com?" Diesmal ist RD 0: Der Resolver erledigt die Arbeit selbst und bittet die Root nicht um Rekursion.',
  'Every resolution without cached data starts at the root, because the root is the only part of the tree a resolver can find without asking anybody.':
    'Jede Auflösung ohne zwischengespeicherte Daten beginnt an der Root, denn die Root ist der einzige Teil des Baums, den ein Resolver findet, ohne jemanden zu fragen.',
  'The ID and the source port are new random values for each upstream query. Resolvers that implement QNAME minimisation (RFC 9156) would only ask the root for "com" here and reveal the full name only to the server responsible for it. Before its very first query a freshly started resolver usually also asks a root server for the current list of root servers (priming, RFC 8109); that is left out here.':
    'ID und Quellport sind für jede Anfrage nach oben neue Zufallswerte. Resolver mit QNAME Minimisation (RFC 9156) würden die Root hier nur nach "com" fragen und den vollen Namen nur dem dafür zuständigen Server verraten. Vor seiner allerersten Anfrage fragt ein frisch gestarteter Resolver meist auch einen Root-Server nach der aktuellen Liste der Root-Server (Priming, RFC 8109); das ist hier weggelassen.',
  'Real resolvers add an EDNS(0) OPT record (RFC 6891) to every upstream query to allow responses larger than 512 octets and to signal DNSSEC support. It is left out here to keep the messages small.':
    'Echte Resolver fügen jeder Anfrage nach oben einen EDNS(0)-OPT-Record (RFC 6891) hinzu, um Antworten über 512 Oktette zu erlauben und DNSSEC-Unterstützung anzuzeigen. Hier ist er weggelassen, damit die Nachrichten klein bleiben.',

  // ---- 3 root referral
  'The root server does not know www.example.com, but it knows who is responsible for com. It answers with a referral: no Answer, an NS record for com in Authority, and the address of that name server in Additional.':
    'Der Root-Server kennt www.example.com nicht, aber er weiß, wer für com zuständig ist. Er antwortet mit einem Verweis: keine Answer, ein NS-Record für com in Authority und die Adresse dieses Nameservers in Additional.',
  'The root zone contains only the delegations to the top-level domains. Handing out referrals instead of resolving keeps root servers simple and lets them answer enormous query rates.':
    'Die Root-Zone enthält nur die Delegationen an die Top-Level-Domains. Dass sie Verweise ausgeben statt aufzulösen, hält die Root-Server einfach und lässt sie enorme Anfrageraten beantworten.',
  'Delegation records in the root zone have a TTL of 172800 s (2 days), so a resolver rarely needs the root for com again.':
    'Delegationseinträge in der Root-Zone haben eine TTL von 172800 s (2 Tage), ein Resolver braucht die Root für com also nur selten wieder.',
  'If the response is lost, the resolver waits a few hundred milliseconds and asks another root server. There are 13 root server names, each served by many anycast instances.':
    'Geht die Antwort verloren, wartet der Resolver einige hundert Millisekunden und fragt einen anderen Root-Server. Es gibt 13 Root-Server-Namen, jeder bedient von vielen Anycast-Instanzen.',
  'The A record for a.gtld-servers.net in Additional is "glue". Without it the resolver would have to resolve the name server name first, and for names inside the delegated zone that would be a chicken-and-egg problem.':
    'Der A-Record für a.gtld-servers.net in Additional ist "Glue". Ohne ihn müsste der Resolver erst den Namen des Nameservers auflösen, und für Namen innerhalb der delegierten Zone wäre das ein Henne-Ei-Problem.',

  // ---- 4 ask com
  'Ask .com': '.com fragen',
  'The resolver sends the same question to a.gtld-servers.net, one of the name servers for com it just learned.':
    'Der Resolver stellt dieselbe Frage an a.gtld-servers.net, einen der Nameserver für com, die er gerade kennengelernt hat.',
  'The referral said: for anything under com, ask these servers. The resolver follows it one level down the tree.':
    'Der Verweis lautete: Für alles unter com frag diese Server. Der Resolver folgt ihm eine Ebene tiefer in den Baum.',
  'The question is unchanged on every level. What changes is only whom the resolver asks.':
    'Die Frage bleibt auf jeder Ebene gleich. Es ändert sich nur, wen der Resolver fragt.',

  // ---- 5 com referral
  'The com server answers with the next referral: example.com is served by ns1.example.com, at 203.0.113.53.':
    'Der com-Server antwortet mit dem nächsten Verweis: example.com wird von ns1.example.com bedient, unter 203.0.113.53.',
  'The com zone holds the delegations of all second-level domains under com, but none of their records.':
    'Die com-Zone enthält die Delegationen aller Second-Level-Domains unter com, aber keinen ihrer Einträge.',
  'Look at the compressed names in the Authority and Additional records: each repeats an earlier name and is replaced by a pointer to it, which keeps the message small.':
    'Achte auf die komprimierten Namen in den Authority- und Additional-Records: Jeder wiederholt einen früheren Namen und wird durch einen Zeiger darauf ersetzt, was die Nachricht klein hält.',
  'ns1.example.com lies inside the zone it serves. Without the glue record from the com server, the resolver could never find its address: to resolve ns1.example.com it would have to ask ns1.example.com.':
    'ns1.example.com liegt in der Zone, die er bedient. Ohne den Glue-Record vom com-Server könnte der Resolver seine Adresse nie finden: Um ns1.example.com aufzulösen, müsste er ns1.example.com fragen.',

  // ---- 6 ask example.com
  'Ask example.com': 'example.com fragen',
  'The resolver asks ns1.example.com, the authoritative server for example.com.': 'Der Resolver fragt ns1.example.com, den autoritativen Server für example.com.',
  'Only the server responsible for the zone has the actual records.': 'Nur der für die Zone zuständige Server hat die eigentlichen Einträge.',

  // ---- 7 answer
  'The authoritative server answers: www.example.com has the address 203.0.113.80, cacheable for one hour. AA is set: this answer comes from the source, not from a cache.':
    'Der autoritative Server antwortet: www.example.com hat die Adresse 203.0.113.80, eine Stunde lang cachebar. AA ist gesetzt: Diese Antwort kommt von der Quelle, nicht aus einem Cache.',
  'The answer ends the walk down the tree. The resolver stores the answer and both referrals in its cache.':
    'Die Antwort beendet den Weg durch den Baum. Der Resolver speichert die Antwort und beide Verweise in seinem Cache.',
  'TTLs for host records range from a few minutes (when the operator wants to switch addresses quickly) to a day. Here 3600 s. If the name did not exist, the response would have RCODE 3 (NXDOMAIN) and a SOA record in Authority.':
    'TTLs für Host-Einträge reichen von wenigen Minuten (wenn der Betreiber Adressen schnell wechseln will) bis zu einem Tag. Hier 3600 s. Gäbe es den Namen nicht, hätte die Antwort RCODE 3 (NXDOMAIN) und einen SOA-Record in Authority.',
  'If the zone is signed with DNSSEC, a validating resolver also fetches and checks signatures and keys, which adds queries. A bad signature leads to SERVFAIL for the client.':
    'Ist die Zone mit DNSSEC signiert, holt und prüft ein validierender Resolver zusätzlich Signaturen und Schlüssel, was weitere Anfragen kostet. Eine ungültige Signatur führt beim Client zu SERVFAIL.',

  // ---- 8 final answer
  'Final answer': 'Endgültige Antwort',
  'The resolver sends the answer to the client with the ID of the original query. RA is set (it offers recursion), AA is not (it is not authoritative, it only passes the answer on). The client can now connect to 203.0.113.80.':
    'Der Resolver sendet die Antwort mit der ID der ursprünglichen Anfrage an den Client. RA ist gesetzt (er bietet Rekursion an), AA nicht (er ist nicht autoritativ, er gibt die Antwort nur weiter). Der Client kann sich jetzt mit 203.0.113.80 verbinden.',
  'The client gets one final answer for its one query and never sees the referrals.':
    'Der Client bekommt auf seine eine Anfrage eine endgültige Antwort und sieht die Verweise nie.',
  'The next client asking for www.example.com within the hour gets the answer straight from the cache, in well under a millisecond, with the TTL counted down. A query for another name under com skips the root, because the com referral is cached for two days.':
    'Der nächste Client, der innerhalb der Stunde nach www.example.com fragt, bekommt die Antwort direkt aus dem Cache, in deutlich unter einer Millisekunde, mit heruntergezählter TTL. Eine Anfrage nach einem anderen Namen unter com überspringt die Root, weil der com-Verweis zwei Tage im Cache liegt.',
  'Eight messages and 70 ms for the first lookup, one message pair and almost no time for every following one. Caching is what makes DNS fast and keeps the load on the root servers small.':
    'Acht Nachrichten und 70 ms für die erste Abfrage, ein Nachrichtenpaar und fast keine Zeit für jede folgende. Erst das Caching macht DNS schnell und hält die Last auf den Root-Servern klein.',
};
