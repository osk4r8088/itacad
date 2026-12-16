import type { Overlay } from '../../overlay';

// German texts of the HTTP/3 exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'QUIC over UDP sets up transport and TLS 1.3 in one round trip; HTTP/3 then runs on QUIC streams.':
    'QUIC über UDP baut Transport und TLS 1.3 in einem Umlauf auf; HTTP/3 läuft dann auf QUIC-Streams.',
  'A browser loads https://www.example.com/ over HTTP/3. There is no TCP connection: everything runs in UDP datagrams to port 443.':
    'Ein Browser lädt https://www.example.com/ über HTTP/3. Es gibt keine TCP-Verbindung: Alles läuft in UDP-Datagrammen an Port 443.',
  'QUIC is a transport protocol built on UDP. It does what TCP does (reliable, ordered streams, congestion control) and integrates TLS 1.3, so connection setup and encryption happen in the same round trip. It carries many independent streams in one connection, and identifies connections by connection IDs instead of addresses and ports. HTTP/3 is HTTP mapped onto QUIC streams. From the outside almost nothing is visible: long headers during the handshake show version and connection IDs, short headers afterwards only the connection ID. Encrypted contents are described in the steps; their octets are stand-ins. Real implementations coalesce several packets into one datagram; here each packet has its own. Times are illustrative, with a round trip of 30 ms.':
    'QUIC ist ein Transportprotokoll auf Basis von UDP. Es leistet, was TCP leistet (zuverlässige, geordnete Streams, Überlastkontrolle), und integriert TLS 1.3, sodass Verbindungsaufbau und Verschlüsselung im selben Umlauf geschehen. Es trägt viele unabhängige Streams in einer Verbindung und erkennt Verbindungen an Connection IDs statt an Adressen und Ports. HTTP/3 ist HTTP, abgebildet auf QUIC-Streams. Von außen ist fast nichts zu sehen: Lange Header zeigen während des Handshakes Version und Connection IDs, kurze Header danach nur noch die Connection ID. Verschlüsselte Inhalte sind in den Schritten beschrieben; ihre Oktette sind Platzhalter. Echte Implementierungen fassen mehrere Pakete in einem Datagramm zusammen; hier hat jedes Paket sein eigenes. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  Browser: 'Browser',
  Router: 'Router',
  Internet: 'Internet',
  'Web server': 'Webserver',
  'www.example.com, UDP port 443': 'www.example.com, UDP-Port 443',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  Initial: 'Initial',
  Handshake: 'Handshake',

  // ---- step client-initial
  'Initial (ClientHello)': 'Initial (ClientHello)',
  'The browser starts QUIC with an Initial packet to UDP port 443. Inside is the TLS 1.3 ClientHello, the same message as in the TLS exchange, carried in a QUIC CRYPTO frame instead of a TLS record. ALPN offers "h3". The datagram is padded to 1200 octets.':
    'Der Browser startet QUIC mit einem Initial-Paket an UDP-Port 443. Darin steckt das ClientHello von TLS 1.3, dieselbe Nachricht wie im TLS-Ablauf, getragen in einem QUIC-CRYPTO-Frame statt in einem TLS-Record. ALPN bietet "h3" an. Das Datagramm ist auf 1200 Oktette aufgefüllt.',
  'There is no TCP handshake before: QUIC sets up transport and encryption in the same round trip. The padding has two purposes: it proves that the path carries datagrams of at least 1200 octets, and it limits amplification, because the server may only send three times what it has received before it has validated the client address.':
    'Vorher gibt es keinen TCP-Handshake: QUIC baut Transport und Verschlüsselung im selben Umlauf auf. Das Auffüllen hat zwei Zwecke: Es beweist, dass der Pfad Datagramme von mindestens 1200 Oktetten trägt, und es begrenzt Amplification, denn der Server darf nur das Dreifache dessen senden, was er empfangen hat, bevor er die Adresse des Clients bestätigt hat.',
  'How does the browser know the server speaks HTTP/3? Usually from an earlier HTTP/2 response with an Alt-Svc header, or from an HTTPS record in DNS (RFC 9460).':
    'Woher weiß der Browser, dass der Server HTTP/3 spricht? Meist aus einer früheren HTTP/2-Antwort mit Alt-Svc-Header oder aus einem HTTPS-Record im DNS (RFC 9460).',
  'Even the Initial packet is encrypted, with keys anyone can derive from the Destination Connection ID and a constant salt in RFC 9001. This is not about secrecy; it stops middleboxes from reading and ossifying the protocol, which happened to TCP.':
    'Selbst das Initial-Paket ist verschlüsselt, mit Schlüsseln, die jeder aus der Destination Connection ID und einem festen Salt aus RFC 9001 ableiten kann. Es geht nicht um Geheimhaltung; es hindert Middleboxes daran, das Protokoll zu lesen und festzuschreiben, wie es TCP passiert ist.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  '61744 to 443, length 1208': '61744 an 443, Länge 1208',
  'Random, chosen by the client. The Initial keys are derived from it.':
    'Zufällig, vom Client gewählt. Daraus werden die Initial-Schlüssel abgeleitet.',
  'The ID the client wants to be addressed with.': 'Die ID, unter der der Client angesprochen werden will.',
  'Initial, 1200 octets': 'Initial, 1200 Oktette',

  // ---- step server-initial
  'Initial (ServerHello)': 'Initial (ServerHello)',
  'The server answers with its own Initial: an ACK for the client Initial and the ServerHello with its key share. It chooses its own connection ID in the Source Connection ID field.':
    'Der Server antwortet mit seinem eigenen Initial: einem ACK für das Initial des Clients und dem ServerHello mit seinem Key Share. Im Feld Source Connection ID wählt er seine eigene Connection ID.',
  'From the ServerHello on, both sides can compute the handshake keys, exactly as in TLS over TCP.':
    'Ab dem ServerHello können beide Seiten die Handshake-Schlüssel berechnen, genau wie bei TLS über TCP.',
  'A datagram with an ack-eliciting Initial packet must also be 1200 octets. Real servers fill the room by putting the Handshake packet of the next step into the same UDP datagram (coalescing); they are shown as separate datagrams here.':
    'Auch ein Datagramm mit einem Initial-Paket, das eine Bestätigung verlangt, muss 1200 Oktette haben. Echte Server füllen den Platz, indem sie das Handshake-Paket des nächsten Schritts in dasselbe UDP-Datagramm legen (Coalescing); hier sind es getrennte Datagramme.',
  'As delivered to the client.': 'So, wie er beim Client ankommt.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.80 to 192.0.2.50, TTL 55': '203.0.113.80 an 192.0.2.50, TTL 55',
  '443 to 61744, length 1208': '443 an 61744, Länge 1208',
  'The Source Connection ID of the client.': 'Die Source Connection ID des Clients.',
  'The server picks its own ID; the client uses it from now on.': 'Der Server wählt seine eigene ID; der Client verwendet sie ab jetzt.',

  // ---- step server-handshake
  'Handshake (Cert, Fin)': 'Handshake (Cert, Fin)',
  'The rest of the server handshake, encrypted with the handshake keys: EncryptedExtensions (with ALPN "h3" and the QUIC transport parameters), the certificate, CertificateVerify and Finished.':
    'Der Rest des Server-Handshakes, verschlüsselt mit den Handshake-Schlüsseln: EncryptedExtensions (mit ALPN "h3" und den QUIC-Transportparametern), das Zertifikat, CertificateVerify und Finished.',
  'QUIC uses the TLS 1.3 handshake unchanged, but takes over the record layer: TLS hands its messages to QUIC, and QUIC encrypts and transports them in its own packets.':
    'QUIC verwendet den Handshake von TLS 1.3 unverändert, übernimmt aber die Record-Schicht: TLS übergibt seine Nachrichten an QUIC, und QUIC verschlüsselt und transportiert sie in seinen eigenen Paketen.',
  'Transport parameters are QUIC settings negotiated inside TLS, for example how many streams the peer may open and how much data it may send before waiting for credit.':
    'Transportparameter sind QUIC-Einstellungen, die innerhalb von TLS ausgehandelt werden, zum Beispiel wie viele Streams die Gegenseite öffnen und wie viele Daten sie senden darf, bevor sie auf neuen Kredit wartet.',
  '443 to 61744, length 1410': '443 an 61744, Länge 1410',
  'The sizes of the encrypted contents are examples; they depend on certificates, settings and requests.':
    'Die Größen der verschlüsselten Inhalte sind Beispiele; sie hängen von Zertifikaten, Einstellungen und Anfragen ab.',
  'Handshake, 1402 octets': 'Handshake, 1402 Oktette',

  // ---- step server-control
  'Right after its Finished the server already sends a 1-RTT packet with a short header: it opens its HTTP/3 control stream and sends its SETTINGS.':
    'Direkt nach seinem Finished sendet der Server schon ein 1-RTT-Paket mit kurzem Header: Er öffnet seinen HTTP/3-Control-Stream und sendet seine SETTINGS.',
  'The server has its application keys as soon as it has sent its Finished, so it can send data half a round trip before the handshake is confirmed (0.5-RTT data).':
    'Der Server hat seine Anwendungsschlüssel, sobald er sein Finished gesendet hat, also kann er einen halben Umlauf vor der Bestätigung des Handshakes Daten senden (0,5-RTT-Daten).',
  'HTTP/3 uses a unidirectional control stream per side for settings, and QPACK uses two more streams for its encoder and decoder instructions.':
    'HTTP/3 verwendet pro Seite einen unidirektionalen Control-Stream für Einstellungen, und QPACK nutzt zwei weitere Streams für die Anweisungen von Encoder und Decoder.',
  '443 to 61744, length 54': '443 an 61744, Länge 54',
  '1-RTT, 46 octets': '1-RTT, 46 Oktette',

  // ---- step client-handshake
  'Handshake (Fin)': 'Handshake (Fin)',
  'The client has checked the certificate and the server Finished. It sends its own Finished in a Handshake packet, addressed to the connection ID the server chose.':
    'Der Client hat das Zertifikat und das Finished des Servers geprüft. Er sendet sein eigenes Finished in einem Handshake-Paket, adressiert an die Connection ID, die der Server gewählt hat.',
  'From now on the client uses the server connection ID. Initial keys are discarded once Handshake keys are in use, so a late attacker cannot inject Initial packets.':
    'Ab jetzt verwendet der Client die Connection ID des Servers. Initial-Schlüssel werden verworfen, sobald Handshake-Schlüssel in Gebrauch sind, also kann ein später Angreifer keine Initial-Pakete einschleusen.',
  'The client also sends an ACK for the server Initial in its own Initial packet, usually in the same datagram; it is left out here.':
    'Der Client sendet außerdem in seinem eigenen Initial-Paket ein ACK für das Initial des Servers, meist im selben Datagramm; es ist hier weggelassen.',
  '61744 to 443, length 94': '61744 an 443, Länge 94',
  'Now the connection ID the server chose.': 'Jetzt die Connection ID, die der Server gewählt hat.',
  'Handshake, 86 octets': 'Handshake, 86 Oktette',

  // ---- step client-request
  'In the same flight the client sends its HTTP/3 request: control stream with SETTINGS, and on bidirectional stream 0 a HEADERS frame with GET / (header fields compressed with QPACK).':
    'Im selben Flight sendet der Client seine HTTP/3-Anfrage: Control-Stream mit SETTINGS und auf dem bidirektionalen Stream 0 ein HEADERS-Frame mit GET / (Header-Felder mit QPACK komprimiert).',
  'Like TLS 1.3 over TCP, the first request leaves after one round trip. But TCP needed its own round trip first; QUIC saves it, and with 0-RTT on a later connection even the request could go in the very first flight.':
    'Wie bei TLS 1.3 über TCP geht die erste Anfrage nach einem Umlauf hinaus. Aber TCP brauchte vorher seinen eigenen Umlauf; QUIC spart ihn, und mit 0-RTT könnte bei einer späteren Verbindung sogar die Anfrage im allerersten Flight mitgehen.',
  'Each HTTP/3 request has its own QUIC stream. A lost packet only holds up the streams whose data was in it; the others continue. This removes the head-of-line blocking that HTTP/2 still had in TCP.':
    'Jede HTTP/3-Anfrage hat ihren eigenen QUIC-Stream. Ein verlorenes Paket hält nur die Streams auf, deren Daten darin waren; die anderen laufen weiter. Das beseitigt das Head-of-Line-Blocking, das HTTP/2 in TCP noch hatte.',
  '61744 to 443, length 104': '61744 an 443, Länge 104',
  '1-RTT, 96 octets': '1-RTT, 96 Oktette',

  // ---- step server-response
  'The server confirms the handshake with HANDSHAKE_DONE, acknowledges the client packets, and answers on stream 0: HEADERS with status 200 and a DATA frame with the page. The FIN bit of the STREAM frame closes the stream.':
    'Der Server bestätigt den Handshake mit HANDSHAKE_DONE, bestätigt die Pakete des Clients und antwortet auf Stream 0: HEADERS mit Status 200 und ein DATA-Frame mit der Seite. Das FIN-Bit des STREAM-Frames schließt den Stream.',
  'HTTP/3 frames (HEADERS, DATA) are much like HTTP/2 frames, but stream management, flow control and ordering moved down into QUIC.':
    'HTTP/3-Frames (HEADERS, DATA) ähneln stark denen von HTTP/2, aber Stream-Verwaltung, Flow Control und Reihenfolge sind nach unten in QUIC gewandert.',
  'Watch the outside: only the short header with the connection ID is readable. Port 443, UDP, and a few hundred octets, nothing more.':
    'Achte auf die Außenansicht: Lesbar ist nur der kurze Header mit der Connection ID. Port 443, UDP und ein paar hundert Oktette, mehr nicht.',
  'QUIC runs in user space in the browser and the server, not in the operating system kernel like TCP. That is why it could be deployed and improved quickly, and why it is encrypted down to almost every header bit: what middleboxes cannot see, they cannot freeze.':
    'QUIC läuft in Browser und Server im User Space, nicht wie TCP im Kernel des Betriebssystems. Deshalb ließ es sich schnell einführen und verbessern, und deshalb ist es bis auf fast jedes Header-Bit verschlüsselt: Was Middleboxes nicht sehen, können sie nicht festschreiben.',
  '443 to 61744, length 224': '443 an 61744, Länge 224',
  '1-RTT, 216 octets': '1-RTT, 216 Oktette',
};
