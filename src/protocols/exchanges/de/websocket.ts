import type { Overlay } from '../../overlay';

// German texts of the WebSocket exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'An HTTP upgrade turns the connection into a two-way message channel: masked client frames, server push, ping and close.':
    'Ein HTTP-Upgrade macht aus der Verbindung einen Nachrichtenkanal in beide Richtungen: maskierte Client-Frames, Server Push, Ping und Close.',
  'A chat page on www.example.com opens a WebSocket to ws://www.example.com/chat. The TCP connection to port 80 is open (see the TCP exchange). Alice sends a message, the server pushes Bob\'s answer, the connection idles, and Alice leaves.':
    'Eine Chat-Seite auf www.example.com öffnet einen WebSocket zu ws://www.example.com/chat. Die TCP-Verbindung zu Port 80 ist offen (siehe TCP-Ablauf). Alice sendet eine Nachricht, der Server schickt Bobs Antwort, die Verbindung ruht, und Alice geht.',
  'HTTP only lets the client ask; WebSocket gives both sides a channel to send messages at any time. It starts as an HTTP/1.1 request with Upgrade: websocket. Once the server answers 101 Switching Protocols, the same TCP connection carries WebSocket frames: small headers with an opcode and a length, and masking for everything the client sends. Real sites use wss:// over TLS; this example uses ws:// so the frames are readable. Times are illustrative, with a round trip of 30 ms.':
    'Bei HTTP kann nur der Client fragen; WebSocket gibt beiden Seiten einen Kanal, um jederzeit Nachrichten zu senden. Es beginnt als HTTP/1.1-Anfrage mit Upgrade: websocket. Sobald der Server 101 Switching Protocols antwortet, trägt dieselbe TCP-Verbindung WebSocket-Frames: kleine Header mit Opcode und Länge sowie Maskierung für alles, was der Client sendet. Echte Websites verwenden wss:// über TLS; dieses Beispiel verwendet ws://, damit die Frames lesbar sind. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  Browser: 'Browser',
  Router: 'Router',
  Internet: 'Internet',
  'Web server': 'Webserver',
  'www.example.com, port 80': 'www.example.com, Port 80',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  'HTTP upgrade': 'HTTP-Upgrade',
  'Data frame': 'Daten-Frame',
  'Ping and pong': 'Ping und Pong',
  Close: 'Close',

  // ---- step upgrade
  'GET Upgrade': 'GET Upgrade',
  'The JavaScript of a chat page calls new WebSocket("ws://www.example.com/chat"). The browser sends an HTTP GET with Upgrade: websocket, Connection: Upgrade, a random Sec-WebSocket-Key and version 13.':
    'Das JavaScript einer Chat-Seite ruft new WebSocket("ws://www.example.com/chat") auf. Der Browser sendet ein HTTP-GET mit Upgrade: websocket, Connection: Upgrade, einem zufälligen Sec-WebSocket-Key und Version 13.',
  'Starting as HTTP lets WebSocket use port 80 or 443, pass through proxies and reuse the web server, its authentication and its cookies.':
    'Weil WebSocket als HTTP beginnt, kann es Port 80 oder 443 nutzen, durch Proxys gehen und den Webserver samt Authentifizierung und Cookies wiederverwenden.',
  'Sec-WebSocket-Key is 16 random octets in Base64. The value here is the example from RFC 6455. Origin tells the server which web page wants the connection, so it can refuse foreign sites.':
    'Sec-WebSocket-Key sind 16 zufällige Oktette in Base64. Der Wert hier ist das Beispiel aus RFC 6455. Origin sagt dem Server, welche Webseite die Verbindung will, damit er fremde Websites abweisen kann.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '52240 to 80, [ACK, PSH]': '52240 an 80, [ACK, PSH]',
  'GET /chat HTTP/1.1': 'GET /chat HTTP/1.1',

  // ---- step switching
  '101 Switching': '101 Switching',
  'The server accepts with 101 Switching Protocols. Sec-WebSocket-Accept is the Base64 SHA-1 hash of the client key followed by the fixed GUID 258EAFA5-E914-47DA-95CA-C5AB0DC85B11: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=.':
    'Der Server nimmt mit 101 Switching Protocols an. Sec-WebSocket-Accept ist der SHA-1-Hash in Base64 aus dem Schlüssel des Clients, gefolgt von der festen GUID 258EAFA5-E914-47DA-95CA-C5AB0DC85B11: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=.',
  'The accept value is not about security. It proves that the server understood the WebSocket handshake and is not a plain HTTP server or cache that happens to return a response.':
    'Beim Accept-Wert geht es nicht um Sicherheit. Er beweist, dass der Server den WebSocket-Handshake verstanden hat und kein gewöhnlicher HTTP-Server oder Cache ist, der zufällig eine Antwort liefert.',
  'From the next octet on, the same TCP connection speaks a different protocol. HTTP is only the doorway.':
    'Ab dem nächsten Oktett spricht dieselbe TCP-Verbindung ein anderes Protokoll. HTTP ist nur die Eingangstür.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.80 to 192.0.2.50, TTL 55': '203.0.113.80 an 192.0.2.50, TTL 55',
  'Relative 191: the next octet expected from the peer.': 'Relativ 191: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '80 to 52240, [ACK, PSH]': '80 an 52240, [ACK, PSH]',
  'HTTP/1.1 101 Switching Protocols': 'HTTP/1.1 101 Switching Protocols',

  // ---- step hello
  'Text "Hello"': 'Text "Hello"',
  'The client sends a text message "Hello" in one frame: FIN set, opcode 1 (text), MASK set, length 5, the masking key 37 fa 21 3d, and the masked payload. This is the exact example frame from RFC 6455.':
    'Der Client sendet eine Textnachricht "Hello" in einem Frame: FIN gesetzt, Opcode 1 (Text), MASK gesetzt, Länge 5, der Masking Key 37 fa 21 3d und die maskierten Nutzdaten. Das ist genau der Beispiel-Frame aus RFC 6455.',
  'The masking key is random for every frame, so a client script cannot choose which octets appear on the wire. That prevents attacks on broken proxies that might mistake crafted WebSocket data for HTTP requests and poison their cache.':
    'Der Masking Key ist für jeden Frame zufällig, also kann ein Skript im Client nicht bestimmen, welche Oktette auf der Leitung erscheinen. Das verhindert Angriffe auf fehlerhafte Proxys, die präparierte WebSocket-Daten für HTTP-Anfragen halten und ihren Cache vergiften lassen könnten.',
  'Masking is not encryption: the key travels in the same frame. For confidentiality use wss:// (WebSocket over TLS, port 443).':
    'Maskierung ist keine Verschlüsselung: Der Schlüssel steht im selben Frame. Für Vertraulichkeit wss:// verwenden (WebSocket über TLS, Port 443).',
  'Relative 191: 190 octets sent before this segment.': 'Relativ 191: vor diesem Segment 190 Oktette gesendet.',
  'Relative 130: the next octet expected from the peer.': 'Relativ 130: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'text, masked, 5 octets': 'Text, maskiert, 5 Oktette',

  // ---- step push
  'Text (server push)': 'Text (Server Push)',
  'Two seconds later Bob writes in the chat, and the server pushes the message to Alice without any request: an unmasked text frame with a small JSON document.':
    'Zwei Sekunden später schreibt Bob im Chat, und der Server schickt die Nachricht ohne Anfrage an Alice: ein unmaskierter Text-Frame mit einem kleinen JSON-Dokument.',
  'This is what WebSocket is for. With plain HTTP the browser would have to ask again and again (polling); here the server sends whenever it has something.':
    'Genau dafür ist WebSocket da. Mit reinem HTTP müsste der Browser immer wieder fragen (Polling); hier sendet der Server, sobald er etwas hat.',
  'WebSocket does not define what is inside the messages. Applications agree on their own format, often JSON; Sec-WebSocket-Protocol can name it during the handshake.':
    'WebSocket legt nicht fest, was in den Nachrichten steht. Anwendungen einigen sich auf ihr eigenes Format, oft JSON; Sec-WebSocket-Protocol kann es im Handshake benennen.',
  'Relative 130: 129 octets sent before this segment.': 'Relativ 130: vor diesem Segment 129 Oktette gesendet.',
  'Relative 202: the next octet expected from the peer.': 'Relativ 202: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'text, 32 octets': 'Text, 32 Oktette',

  // ---- step ping
  Ping: 'Ping',
  'After a quiet half minute the server sends a Ping control frame.': 'Nach einer ruhigen halben Minute sendet der Server einen Ping-Control-Frame.',
  'Pings check that the other side is still there and keep NAT routers and proxies from dropping the idle connection.':
    'Pings prüfen, ob die andere Seite noch da ist, und hindern NAT-Router und Proxys daran, die ruhende Verbindung zu verwerfen.',
  'The interval is up to the implementation; 20 to 60 seconds is common. Control frames carry at most 125 octets and are never fragmented.':
    'Das Intervall bestimmt die Implementierung; 20 bis 60 Sekunden sind üblich. Control-Frames tragen höchstens 125 Oktette und werden nie fragmentiert.',
  'Relative 164: 163 octets sent before this segment.': 'Relativ 164: vor diesem Segment 163 Oktette gesendet.',
  'ping, 0 octets': 'Ping, 0 Oktette',

  // ---- step pong
  Pong: 'Pong',
  'The browser answers automatically with a Pong carrying the same (here empty) payload, masked like every client frame.':
    'Der Browser antwortet automatisch mit einem Pong, das dieselben (hier leeren) Nutzdaten trägt, maskiert wie jeder Client-Frame.',
  'A Pong must answer a Ping as soon as practical; scripts in the page never see Ping or Pong.':
    'Ein Pong muss einen Ping beantworten, sobald es praktikabel ist; Skripte in der Seite sehen Ping und Pong nie.',
  'Relative 202: 201 octets sent before this segment.': 'Relativ 202: vor diesem Segment 201 Oktette gesendet.',
  'Relative 166: the next octet expected from the peer.': 'Relativ 166: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'pong, masked, 0 octets': 'Pong, maskiert, 0 Oktette',

  // ---- step close
  'Close 1000': 'Close 1000',
  'Alice leaves the page. The browser sends a Close frame with status code 1000 (normal closure) and the reason "bye".':
    'Alice verlässt die Seite. Der Browser sendet einen Close-Frame mit Statuscode 1000 (normales Schließen) und dem Grund "bye".',
  'The closing handshake lets both sides know that all messages were delivered before the TCP connection goes away.':
    'Der Closing Handshake lässt beide Seiten wissen, dass alle Nachrichten zugestellt wurden, bevor die TCP-Verbindung verschwindet.',
  'Other status codes: 1001 going away (page closed), 1002 protocol error, 1008 policy violation, 1011 server error.':
    'Andere Statuscodes: 1001 Going Away (Seite geschlossen), 1002 Protokollfehler, 1008 Richtlinienverstoß, 1011 Serverfehler.',
  'Relative 208: 207 octets sent before this segment.': 'Relativ 208: vor diesem Segment 207 Oktette gesendet.',
  'close, masked, 5 octets': 'Close, maskiert, 5 Oktette',

  // ---- step close-echo
  'The server answers with its own Close frame and status 1000, then closes the TCP connection.':
    'Der Server antwortet mit seinem eigenen Close-Frame und Status 1000 und schließt dann die TCP-Verbindung.',
  'RFC 6455 asks the server to close the TCP connection first, so the server holds the TIME-WAIT state and not the client, which could otherwise not reopen the same connection for twice the maximum segment lifetime.':
    'RFC 6455 verlangt, dass der Server die TCP-Verbindung zuerst schließt, damit der Server den Zustand TIME-WAIT hält und nicht der Client, der sonst dieselbe Verbindung für die doppelte maximale Segmentlebensdauer nicht wieder öffnen könnte.',
  'Compare the client frames with the server frames: same format, but only the client masks. Look at the header lengths: 2 octets for the server, 6 for the client (the masking key).':
    'Vergleiche die Frames des Clients mit denen des Servers: dasselbe Format, aber nur der Client maskiert. Achte auf die Header-Längen: 2 Oktette beim Server, 6 beim Client (der Masking Key).',
  'Relative 166: 165 octets sent before this segment.': 'Relativ 166: vor diesem Segment 165 Oktette gesendet.',
  'Relative 219: the next octet expected from the peer.': 'Relativ 219: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'close, 2 octets': 'Close, 2 Oktette',
};
