import type { Overlay } from '../../overlay';

// German texts of the HTTP/1.1 exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'A page, a missing favicon and a reload with a conditional request, all on one persistent connection.':
    'Eine Seite, ein fehlendes Favicon und ein Neuladen mit bedingter Anfrage, alles über eine dauerhafte Verbindung.',
  'A browser loads http://www.example.com/. The TCP connection to port 80 is already open (see the TCP exchange). The browser fetches the page, asks for the site icon, and 30 seconds later the user reloads the page.':
    'Ein Browser lädt http://www.example.com/. Die TCP-Verbindung zu Port 80 ist schon offen (siehe den TCP-Ablauf). Der Browser holt die Seite, fragt nach dem Symbol der Website, und 30 Sekunden später lädt der Nutzer die Seite neu.',
  'HTTP/1.1 is a request and response protocol in plain text over TCP. The client sends a request, the server sends exactly one response, and then the connection can carry the next request: connections are persistent by default. Because the messages are text, you can read every step below directly in the packet. Two things make the protocol efficient despite its simplicity: persistent connections save a TCP handshake per request, and conditional requests let a cache check whether its copy is still current without downloading it again. Today most sites use HTTPS, which carries exactly these messages inside TLS. The User-Agent string is shortened.':
    'HTTP/1.1 ist ein Anfrage-Antwort-Protokoll in Klartext über TCP. Der Client sendet eine Anfrage, der Server sendet genau eine Antwort, und danach kann die Verbindung die nächste Anfrage tragen: Verbindungen bleiben standardmäßig bestehen. Weil die Nachrichten Text sind, kannst du jeden Schritt unten direkt im Paket lesen. Zwei Dinge machen das Protokoll trotz seiner Einfachheit effizient: Dauerhafte Verbindungen sparen pro Anfrage einen TCP-Handshake, und bedingte Anfragen lassen einen Cache prüfen, ob seine Kopie noch aktuell ist, ohne sie neu herunterzuladen. Heute nutzen die meisten Websites HTTPS, das genau diese Nachrichten in TLS transportiert. Der User-Agent ist gekürzt.',

  // ---- participants and links
  Browser: 'Browser',
  Router: 'Router',
  Internet: 'Internet',
  'Web server': 'Webserver',
  'www.example.com, port 80': 'www.example.com, Port 80',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',

  // ---- categories
  Request: 'Anfrage',
  'Success or cache hit': 'Erfolg oder Cache-Treffer',
  'Client error': 'Client-Fehler',

  // ---- frames: notes and summaries
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  '203.0.113.80 to 192.0.2.50, TTL 55': '203.0.113.80 an 192.0.2.50, TTL 55',
  '51744 to 80, [ACK, PSH]': '51744 an 80, [ACK, PSH]',
  '80 to 51744, [ACK, PSH]': '80 an 51744, [ACK, PSH]',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'Relative 120: the next octet expected from the peer.': 'Relativ 120: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'Relative 120: 119 octets sent before this segment.': 'Relativ 120: vor diesem Segment 119 Oktette gesendet.',
  'Relative 275: the next octet expected from the peer.': 'Relativ 275: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'Relative 275: 274 octets sent before this segment.': 'Relativ 275: vor diesem Segment 274 Oktette gesendet.',
  'Relative 248: the next octet expected from the peer.': 'Relativ 248: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'Relative 248: 247 octets sent before this segment.': 'Relativ 248: vor diesem Segment 247 Oktette gesendet.',
  'Relative 462: the next octet expected from the peer.': 'Relativ 462: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'Relative 462: 461 octets sent before this segment.': 'Relativ 462: vor diesem Segment 461 Oktette gesendet.',
  'Relative 394: the next octet expected from the peer.': 'Relativ 394: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '200 OK, text/html': '200 OK, text/html',

  // ---- 1 GET /
  'The browser sends its first request: method GET, target "/", version HTTP/1.1. The Host header names the site, because one server address can host many sites. The request has no body; the empty line ends it.':
    'Der Browser sendet seine erste Anfrage: Methode GET, Ziel "/", Version HTTP/1.1. Der Host-Header nennt die Website, weil unter einer Serveradresse viele Websites liegen können. Die Anfrage hat keinen Body; die Leerzeile beendet sie.',
  'The request line says what the client wants, the headers add context: which site, which software, which formats it accepts.':
    'Die Request-Zeile sagt, was der Client will, die Header liefern den Kontext: welche Website, welche Software, welche Formate er akzeptiert.',
  'Host is the only header HTTP/1.1 requires in every request; a server must reject a request without it with 400 (Bad Request). Real browsers send ten or more headers, including Accept-Language, Accept-Encoding and cookies.':
    'Host ist der einzige Header, den HTTP/1.1 in jeder Anfrage verlangt; eine Anfrage ohne ihn muss ein Server mit 400 (Bad Request) ablehnen. Echte Browser senden zehn oder mehr Header, darunter Accept-Language, Accept-Encoding und Cookies.',
  'TCP sees only a stream of octets. Where one HTTP message ends and the next begins is decided by HTTP itself: here, the empty line after the headers.':
    'TCP sieht nur einen Strom von Oktetten. Wo eine HTTP-Nachricht endet und die nächste beginnt, entscheidet HTTP selbst: hier die Leerzeile nach den Headern.',

  // ---- 2 200 OK
  'The server answers with status 200 (OK) and the page. Content-Length says how many octets of body follow, so the browser knows when the response is complete and the connection is free for the next request.':
    'Der Server antwortet mit Status 200 (OK) und der Seite. Content-Length sagt, wie viele Oktette Body folgen, damit der Browser weiß, wann die Antwort vollständig und die Verbindung für die nächste Anfrage frei ist.',
  'With a persistent connection, closing the connection can no longer mark the end of the body. The length has to be stated in advance.':
    'Bei einer dauerhaften Verbindung kann das Schließen der Verbindung nicht mehr das Ende des Bodys markieren. Die Länge muss vorab angegeben werden.',
  'ETag is a version tag for this representation of the page. Cache-Control: no-cache does not mean "do not cache": the browser may store the page, but must check with the server before it uses the copy again.':
    'ETag ist eine Versionskennung für diese Darstellung der Seite. Cache-Control: no-cache heißt nicht "nicht cachen": Der Browser darf die Seite speichern, muss aber beim Server nachfragen, bevor er die Kopie wieder verwendet.',
  'If Content-Length does not match the real body length, the client either waits forever for missing octets or reads the start of the next response as part of this one.':
    'Passt Content-Length nicht zur echten Länge des Bodys, wartet der Client entweder ewig auf fehlende Oktette oder liest den Anfang der nächsten Antwort als Teil dieser.',

  // ---- 3 GET /favicon.ico
  'GET /favicon.ico': 'GET /favicon.ico',
  'The page does not reference an icon, so the browser tries the traditional location /favicon.ico. It reuses the open connection.':
    'Die Seite verweist auf kein Symbol, also versucht der Browser den traditionellen Ort /favicon.ico. Er verwendet die offene Verbindung weiter.',
  'Reusing the connection saves a new TCP handshake (one round trip) and lets TCP keep its learned congestion window.':
    'Die Verbindung weiterzuverwenden spart einen neuen TCP-Handshake (einen Round Trip) und lässt TCP sein gelerntes Congestion Window behalten.',
  'Same source port, same connection: the sequence number simply continues after the first request.':
    'Gleicher Quellport, gleiche Verbindung: Die Sequenznummer läuft nach der ersten Anfrage einfach weiter.',
  'HTTP/1.1 can only carry one response at a time per connection. A slow response blocks everything behind it (head-of-line blocking), so browsers open up to six connections per site. HTTP/2 solves this with streams on one connection.':
    'HTTP/1.1 kann pro Verbindung nur eine Antwort zur Zeit tragen. Eine langsame Antwort blockiert alles dahinter (Head-of-Line-Blocking), deshalb öffnen Browser bis zu sechs Verbindungen pro Website. HTTP/2 löst das mit Streams auf einer Verbindung.',

  // ---- 4 404
  '404 Not Found': '404 Not Found',
  'There is no favicon on this server. It answers 404 (Not Found) with a small error page. The connection stays open: an error response is still a complete response.':
    'Auf diesem Server gibt es kein Favicon. Er antwortet 404 (Not Found) mit einer kleinen Fehlerseite. Die Verbindung bleibt offen: Auch eine Fehlerantwort ist eine vollständige Antwort.',
  'Status codes are grouped by their first digit: 2xx success, 3xx redirection, 4xx client error, 5xx server error. A client that does not know a code treats it like x00 of its class.':
    'Statuscodes sind nach ihrer ersten Ziffer gruppiert: 2xx Erfolg, 3xx Umleitung, 4xx Client-Fehler, 5xx Server-Fehler. Ein Client, der einen Code nicht kennt, behandelt ihn wie x00 seiner Klasse.',
  'Browsers remember a missing favicon for a while and do not ask again on every page.':
    'Browser merken sich ein fehlendes Favicon eine Weile und fragen nicht auf jeder Seite erneut.',

  // ---- 5 conditional request
  'GET / If-None-Match': 'GET / If-None-Match',
  'GET / (conditional)': 'GET / (bedingt)',
  '30 seconds later the user reloads. The browser has the page in its cache, but Cache-Control: no-cache requires a check first. It sends a conditional request: If-None-Match: "5f2c-1a7", "send the page only if your current version is a different one".':
    '30 Sekunden später lädt der Nutzer neu. Der Browser hat die Seite im Cache, aber Cache-Control: no-cache verlangt zuerst eine Prüfung. Er sendet eine bedingte Anfrage: If-None-Match: "5f2c-1a7", also "sende die Seite nur, wenn deine aktuelle Version eine andere ist".',
  'The check costs one round trip but saves downloading the whole page again when it has not changed, which for real pages with images and scripts is most of the traffic.':
    'Die Prüfung kostet einen Round Trip, spart aber das erneute Herunterladen der ganzen Seite, wenn sie sich nicht geändert hat, und das ist bei echten Seiten mit Bildern und Skripten der größte Teil des Verkehrs.',
  'The connection is still open after 30 seconds of silence. Servers close idle persistent connections after a timeout of their own, often around a minute; then the browser opens a new one.':
    'Die Verbindung ist nach 30 Sekunden Stille noch offen. Server schließen untätige dauerhafte Verbindungen nach einem eigenen Timeout, oft etwa einer Minute; dann öffnet der Browser eine neue.',

  // ---- 6 304
  '304 Not Modified': '304 Not Modified',
  'The ETag still matches, so the server answers 304 (Not Modified) without a body. The browser shows the page from its cache.':
    'Das ETag passt noch, also antwortet der Server 304 (Not Modified) ohne Body. Der Browser zeigt die Seite aus seinem Cache.',
  'A 304 response never has a body, so it needs no Content-Length: the empty line ends it.':
    'Eine 304-Antwort hat nie einen Body, braucht also kein Content-Length: Die Leerzeile beendet sie.',
  'Compare the sizes: the 200 response carried 114 octets of page, the 304 none. For a real page of a few hundred kilobytes the difference is large.':
    'Vergleiche die Größen: Die 200-Antwort trug 114 Oktette Seite, die 304 keine. Bei einer echten Seite von einigen hundert Kilobyte ist der Unterschied groß.',
  'Caching in HTTP rests on two ideas: freshness (how long a copy may be used without asking) and validation (asking cheaply whether a copy is still current). This exchange shows validation.':
    'Caching in HTTP beruht auf zwei Ideen: Frische (wie lange eine Kopie ohne Nachfrage verwendet werden darf) und Validierung (günstig nachfragen, ob eine Kopie noch aktuell ist). Dieser Ablauf zeigt die Validierung.',
};
