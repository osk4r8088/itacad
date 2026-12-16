import type { Overlay } from '../../overlay';

// German texts of the HTTP/2 exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Two requests in parallel on one connection: binary frames, streams, HPACK header compression, answers out of order.':
    'Zwei Anfragen parallel auf einer Verbindung: binäre Frames, Streams, HPACK-Header-Kompression, Antworten außer der Reihe.',
  'A chat app on Alice\'s laptop fetches her profile and her messages from www.example.com at the same time. The TCP connection is open (see the TCP exchange) and the app knows the server speaks HTTP/2.':
    'Eine Chat-App auf Alices Laptop holt ihr Profil und ihre Nachrichten gleichzeitig von www.example.com. Die TCP-Verbindung ist offen (siehe TCP-Ablauf), und die App weiß, dass der Server HTTP/2 spricht.',
  'HTTP/2 keeps the meaning of HTTP (methods, status codes, header fields) but changes how messages travel. Everything is cut into binary frames that belong to numbered streams, one stream per request and response. Frames of different streams can be interleaved on one TCP connection, so many requests run in parallel and a slow response does not hold up the others. Header fields are compressed with HPACK, which remembers fields already sent. This example runs without TLS (prior knowledge) so the frames stay readable, and without Huffman coding so header values are visible; browsers always use TLS. Times are illustrative, with a round trip of 30 ms.':
    'HTTP/2 behält die Bedeutung von HTTP (Methoden, Statuscodes, Header-Felder), ändert aber, wie Nachrichten übertragen werden. Alles wird in binäre Frames zerlegt, die zu nummerierten Streams gehören, ein Stream pro Anfrage und Antwort. Frames verschiedener Streams können auf einer TCP-Verbindung verschachtelt werden, also laufen viele Anfragen parallel, und eine langsame Antwort hält die anderen nicht auf. Header-Felder werden mit HPACK komprimiert, das sich bereits gesendete Felder merkt. Dieses Beispiel läuft ohne TLS (Prior Knowledge), damit die Frames lesbar bleiben, und ohne Huffman-Kodierung, damit Header-Werte sichtbar sind; Browser verwenden immer TLS. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  App: 'App',
  Router: 'Router',
  Internet: 'Internet',
  'Web server': 'Webserver',
  'www.example.com, port 80, HTTP/2 with prior knowledge': 'www.example.com, Port 80, HTTP/2 mit Prior Knowledge',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  'Connection setup': 'Verbindungsaufbau',
  Request: 'Anfrage',
  Response: 'Antwort',

  // ---- step preface
  Preface: 'Preface',
  'The client starts the HTTP/2 connection with the fixed 24-octet preface "PRI * HTTP/2.0".':
    'Der Client beginnt die HTTP/2-Verbindung mit dem festen Preface von 24 Oktetten, "PRI * HTTP/2.0".',
  'If the server only speaks HTTP/1.1, it reads this as a request with an unknown method and answers with an error, instead of trying to interpret binary frames as text.':
    'Spricht der Server nur HTTP/1.1, liest er das als Anfrage mit unbekannter Methode und antwortet mit einem Fehler, statt zu versuchen, binäre Frames als Text zu deuten.',
  'Browsers use HTTP/2 only over TLS, where both sides agree on "h2" with ALPN during the handshake (see the TLS exchange). Without TLS, a client must know in advance that the server speaks HTTP/2 ("prior knowledge"), as here. The frames are the same in both cases; without TLS you can read them.':
    'Browser verwenden HTTP/2 nur über TLS, wo sich beide Seiten im Handshake per ALPN auf "h2" einigen (siehe TLS-Ablauf). Ohne TLS muss ein Client vorher wissen, dass der Server HTTP/2 spricht ("Prior Knowledge"), wie hier. Die Frames sind in beiden Fällen gleich; ohne TLS kann man sie lesen.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '53120 to 80, [ACK, PSH]': '53120 an 80, [ACK, PSH]',
  'Client connection preface': 'Connection Preface des Clients',

  // ---- step client-settings
  'The client sends its SETTINGS on stream 0, the connection itself: no server push, up to 100 parallel streams, and a large flow control window.':
    'Der Client sendet seine SETTINGS auf Stream 0, der Verbindung selbst: kein Server Push, bis zu 100 parallele Streams und ein großes Flow-Control-Fenster.',
  'Each side announces its limits once at the start. The peer must respect them and acknowledges them with SETTINGS ACK.':
    'Jede Seite kündigt ihre Grenzen einmal zu Beginn an. Die Gegenseite muss sie einhalten und bestätigt sie mit SETTINGS ACK.',
  'The preface and this SETTINGS frame usually leave in the same TCP segment; they are shown as separate steps here.':
    'Das Preface und dieser SETTINGS-Frame gehen meist im selben TCP-Segment hinaus; hier sind sie als getrennte Schritte gezeigt.',
  'Relative 25: 24 octets sent before this segment.': 'Relativ 25: vor diesem Segment 24 Oktette gesendet.',
  'Example values; every implementation chooses its own.': 'Beispielwerte; jede Implementierung wählt ihre eigenen.',
  'SETTINGS, 3 parameters': 'SETTINGS, 3 Parameter',

  // ---- step request-1
  'HEADERS s1': 'HEADERS s1',
  'The first request opens stream 1: GET /api/profile. The request line of HTTP/1.1 has become pseudo-header fields (:method, :scheme, :authority, :path), and the whole header block is HPACK-compressed. END_STREAM says the request has no body.':
    'Die erste Anfrage öffnet Stream 1: GET /api/profile. Aus der Request Line von HTTP/1.1 sind Pseudo-Header-Felder geworden (:method, :scheme, :authority, :path), und der ganze Header-Block ist mit HPACK komprimiert. END_STREAM sagt, dass die Anfrage keinen Body hat.',
  'The client does not wait for the server SETTINGS; it may send requests right after its preface.':
    'Der Client wartet nicht auf die SETTINGS des Servers; er darf direkt nach seinem Preface Anfragen senden.',
  ':method GET, :scheme http and :path / are in the HPACK static table and cost one octet each. :authority, user-agent and accept are sent as literals once and added to the dynamic table. Real clients also Huffman-code the strings; this one does not, so you can read them.':
    ':method GET, :scheme http und :path / stehen in der statischen HPACK-Tabelle und kosten je ein Oktett. :authority, user-agent und accept werden einmal als Literale gesendet und in die dynamische Tabelle aufgenommen. Echte Clients kodieren die Strings zusätzlich mit Huffman; dieser nicht, damit man sie lesen kann.',
  'Header names in HTTP/2 must be lowercase. HTTP/1.1 treats them case-insensitively; HTTP/2 makes the canonical form part of the protocol.':
    'Header-Namen müssen in HTTP/2 kleingeschrieben sein. HTTP/1.1 behandelt sie ohne Rücksicht auf Groß- und Kleinschreibung; HTTP/2 macht die kanonische Form zum Teil des Protokolls.',
  'Relative 52: 51 octets sent before this segment.': 'Relativ 52: vor diesem Segment 51 Oktette gesendet.',
  ':method: GET (index 2)': ':method: GET (Index 2)',
  ':scheme: http (index 6)': ':scheme: http (Index 6)',
  'Added to the dynamic table as entry 62.': 'Als Eintrag 62 in die dynamische Tabelle aufgenommen.',
  ':authority: www.example.com (literal, now dynamic 62)': ':authority: www.example.com (Literal, jetzt dynamisch 62)',
  ':path: /api/profile (literal, now dynamic 62)': ':path: /api/profile (Literal, jetzt dynamisch 62)',
  'user-agent: example-app/2.1 (literal, now dynamic 62)': 'user-agent: example-app/2.1 (Literal, jetzt dynamisch 62)',
  'accept: application/json (literal, now dynamic 62)': 'accept: application/json (Literal, jetzt dynamisch 62)',
  'HEADERS, stream 1': 'HEADERS, Stream 1',

  // ---- step request-3
  'HEADERS s3': 'HEADERS s3',
  'At the same time the app requests /api/messages on stream 3. Both requests are now open on the one connection.':
    'Gleichzeitig fordert die App auf Stream 3 /api/messages an. Beide Anfragen sind jetzt auf der einen Verbindung offen.',
  'This is multiplexing: no second TCP connection, and no waiting for the first response.':
    'Das ist Multiplexing: keine zweite TCP-Verbindung und kein Warten auf die erste Antwort.',
  'Compare the sizes: the first header block is 68 octets, this one 20. The repeated :authority, user-agent and accept now cost one octet each, as references into the dynamic table; only the new :path is sent in full.':
    'Vergleiche die Größen: Der erste Header-Block hat 68 Oktette, dieser 20. Die wiederholten :authority, user-agent und accept kosten jetzt je ein Oktett, als Verweise in die dynamische Tabelle; nur der neue :path wird vollständig gesendet.',
  'HPACK keeps a table per direction that both ends update in the same order. That is also why header blocks must arrive in order and cannot be split across streams.':
    'HPACK führt pro Richtung eine Tabelle, die beide Enden in derselben Reihenfolge aktualisieren. Deshalb müssen Header-Blöcke auch in der richtigen Reihenfolge ankommen und können nicht auf Streams verteilt werden.',
  'Relative 129: 128 octets sent before this segment.': 'Relativ 129: vor diesem Segment 128 Oktette gesendet.',
  ':authority: www.example.com (index 65)': ':authority: www.example.com (Index 65)',
  ':path: /api/messages (literal, now dynamic 62)': ':path: /api/messages (Literal, jetzt dynamisch 62)',
  'user-agent: example-app/2.1 (index 64)': 'user-agent: example-app/2.1 (Index 64)',
  'accept: application/json (index 63)': 'accept: application/json (Index 63)',
  'HEADERS, stream 3': 'HEADERS, Stream 3',

  // ---- step server-settings
  'The server sends its own SETTINGS: up to 128 parallel streams, a window of 64 KiB per stream, and frames up to 16 MiB.':
    'Der Server sendet seine eigenen SETTINGS: bis zu 128 parallele Streams, ein Fenster von 64 KiB pro Stream und Frames bis 16 MiB.',
  'The server preface consists of exactly this SETTINGS frame, the first frame it must send.':
    'Das Preface des Servers besteht genau aus diesem SETTINGS-Frame, dem ersten Frame, den er senden muss.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.80 to 192.0.2.50, TTL 55': '203.0.113.80 an 192.0.2.50, TTL 55',
  'Relative 158: the next octet expected from the peer.': 'Relativ 158: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '80 to 53120, [ACK, PSH]': '80 an 53120, [ACK, PSH]',

  // ---- step server-ack
  'The server acknowledges the client SETTINGS: an empty SETTINGS frame with the ACK flag.':
    'Der Server bestätigt die SETTINGS des Clients: ein leerer SETTINGS-Frame mit dem ACK-Flag.',
  'Only after the ACK does the client know that the server applies its settings.':
    'Erst nach dem ACK weiß der Client, dass der Server seine Einstellungen anwendet.',
  'Relative 28: 27 octets sent before this segment.': 'Relativ 28: vor diesem Segment 27 Oktette gesendet.',

  // ---- step response-3
  'The messages are ready first, so the server answers stream 3 before stream 1: :status 200 and the content type.':
    'Die Nachrichten sind zuerst fertig, also antwortet der Server auf Stream 3 vor Stream 1: :status 200 und der Content Type.',
  'Responses do not have to come in request order. Each stream is independent, so a slow request does not block a fast one, unlike pipelining in HTTP/1.1.':
    'Antworten müssen nicht in der Reihenfolge der Anfragen kommen. Jeder Stream ist unabhängig, also blockiert eine langsame Anfrage keine schnelle, anders als beim Pipelining in HTTP/1.1.',
  ':status 200 is entry 8 in the static table: a whole status line in one octet.':
    ':status 200 ist Eintrag 8 der statischen Tabelle: eine ganze Statuszeile in einem Oktett.',
  'Relative 37: 36 octets sent before this segment.': 'Relativ 37: vor diesem Segment 36 Oktette gesendet.',
  ':status: 200 (index 8)': ':status: 200 (Index 8)',
  'content-type: application/json (literal, now dynamic 62)': 'content-type: application/json (Literal, jetzt dynamisch 62)',
  'content-length: 86 (literal, now dynamic 62)': 'content-length: 86 (Literal, jetzt dynamisch 62)',

  // ---- step data-3
  'DATA s3': 'DATA s3',
  'The JSON body of stream 3 in a DATA frame with END_STREAM: the response is complete and stream 3 is closed.':
    'Der JSON-Body von Stream 3 in einem DATA-Frame mit END_STREAM: Die Antwort ist vollständig, und Stream 3 ist geschlossen.',
  'The frame length replaces Content-Length and chunked encoding for finding the end of the body; END_STREAM marks the end of the message.':
    'Die Frame-Länge ersetzt Content-Length und Chunked Encoding, um das Ende des Bodys zu finden; END_STREAM markiert das Ende der Nachricht.',
  'DATA frames count against flow control windows, per stream and for the whole connection. The receiver opens them again with WINDOW_UPDATE frames, not shown here.':
    'DATA-Frames zählen gegen die Flow-Control-Fenster, pro Stream und für die ganze Verbindung. Der Empfänger öffnet sie mit WINDOW_UPDATE-Frames wieder, die hier nicht gezeigt sind.',
  'Relative 69: 68 octets sent before this segment.': 'Relativ 69: vor diesem Segment 68 Oktette gesendet.',
  'DATA, stream 3': 'DATA, Stream 3',

  // ---- step client-ack
  'The client acknowledges the server SETTINGS.': 'Der Client bestätigt die SETTINGS des Servers.',
  'Both sides have now confirmed each other\'s settings.': 'Beide Seiten haben jetzt die Einstellungen der anderen bestätigt.',
  'Relative 158: 157 octets sent before this segment.': 'Relativ 158: vor diesem Segment 157 Oktette gesendet.',
  'Relative 164: the next octet expected from the peer.': 'Relativ 164: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step response-1
  'The profile took longer (a slower database query). Now the server answers stream 1.':
    'Das Profil hat länger gedauert (eine langsamere Datenbankabfrage). Jetzt antwortet der Server auf Stream 1.',
  'In HTTP/1.1 on one connection, the messages would have had to wait behind this slow response.':
    'Bei HTTP/1.1 auf einer Verbindung hätten die Nachrichten hinter dieser langsamen Antwort warten müssen.',
  'content-type application/json is now a reference into the server dynamic table, one octet. Only content-length is new.':
    'content-type application/json ist jetzt ein Verweis in die dynamische Tabelle des Servers, ein Oktett. Nur content-length ist neu.',
  'Relative 164: 163 octets sent before this segment.': 'Relativ 164: vor diesem Segment 163 Oktette gesendet.',
  'Relative 167: the next octet expected from the peer.': 'Relativ 167: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'content-type: application/json (index 63)': 'content-type: application/json (Index 63)',
  'content-length: 44 (literal, now dynamic 62)': 'content-length: 44 (Literal, jetzt dynamisch 62)',

  // ---- step data-1
  'DATA s1': 'DATA s1',
  'The body of stream 1 with END_STREAM. Both requests are done; the connection stays open for more.':
    'Der Body von Stream 1 mit END_STREAM. Beide Anfragen sind erledigt; die Verbindung bleibt für weitere offen.',
  'One connection per site is enough for HTTP/2, with one TCP handshake, one TLS handshake and one congestion window.':
    'Eine Verbindung pro Website genügt bei HTTP/2, mit einem TCP-Handshake, einem TLS-Handshake und einem Congestion Window.',
  'HTTP/2 removed head-of-line blocking between requests, but not in TCP below it: if one TCP segment is lost, all streams wait for its retransmission. HTTP/3 moves the streams into QUIC to fix that.':
    'HTTP/2 hat das Head-of-Line-Blocking zwischen Anfragen beseitigt, aber nicht im TCP darunter: Geht ein TCP-Segment verloren, warten alle Streams auf seine Wiederholung. HTTP/3 verlegt die Streams in QUIC, um das zu beheben.',
  'Relative 179: 178 octets sent before this segment.': 'Relativ 179: vor diesem Segment 178 Oktette gesendet.',
  'DATA, stream 1': 'DATA, Stream 1',
};
