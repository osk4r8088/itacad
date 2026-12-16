import type { Overlay } from '../../overlay';

// German texts of the TLS exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'The full handshake in one round trip: hellos with key shares, the encrypted server flight, Finished, and the first encrypted data.':
    'Der vollständige Handshake in einem Umlauf: Hellos mit Key Shares, der verschlüsselte Flight des Servers, Finished und die ersten verschlüsselten Daten.',
  'A browser connects to https://www.example.com. The TCP connection to port 443 is open (see the TCP exchange). Browser and server negotiate TLS 1.3 and then speak HTTP/2 inside the encrypted channel.':
    'Ein Browser verbindet sich mit https://www.example.com. Die TCP-Verbindung zu Port 443 ist offen (siehe TCP-Ablauf). Browser und Server handeln TLS 1.3 aus und sprechen dann HTTP/2 im verschlüsselten Kanal.',
  'TLS gives an application a channel that is encrypted, protected against changes, and authenticated: the client knows it talks to the owner of the certificate for www.example.com. TLS 1.3 needs one round trip. The client sends its key share with the first message, the server answers with its own, and from then on both compute the same keys. Everything after the ServerHello is encrypted, including the certificate. Each record is shown in its own TCP segment here; real servers usually pack several records into one. Random values, keys and ciphertext are stand-ins with the correct sizes. Times are illustrative, with a round trip of 30 ms.':
    'TLS gibt einer Anwendung einen Kanal, der verschlüsselt, gegen Veränderung geschützt und authentifiziert ist: Der Client weiß, dass er mit dem Inhaber des Zertifikats für www.example.com spricht. TLS 1.3 braucht einen Umlauf. Der Client sendet seinen Key Share mit der ersten Nachricht, der Server antwortet mit seinem eigenen, und ab dann berechnen beide dieselben Schlüssel. Alles nach dem ServerHello ist verschlüsselt, auch das Zertifikat. Jeder Record ist hier in einem eigenen TCP-Segment gezeigt; echte Server packen meist mehrere Records in eines. Zufallswerte, Schlüssel und Chiffretext sind Platzhalter in der richtigen Größe. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  Browser: 'Browser',
  Router: 'Router',
  Internet: 'Internet',
  'Web server': 'Webserver',
  'www.example.com, port 443': 'www.example.com, Port 443',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  'Handshake in clear': 'Handshake im Klartext',
  'Compatibility record': 'Kompatibilitäts-Record',
  'Encrypted handshake': 'Verschlüsselter Handshake',
  'Application data': 'Anwendungsdaten',
  'Session ticket': 'Session Ticket',

  // ---- step client-hello
  ClientHello: 'ClientHello',
  'The browser opens the handshake. The ClientHello offers three cipher suites and the TLS versions it supports, names the site (server_name), lists the application protocols it can speak (ALPN: h2, http/1.1), and already includes an x25519 public key in key_share.':
    'Der Browser eröffnet den Handshake. Das ClientHello bietet drei Cipher Suites und die unterstützten TLS-Versionen an, nennt die Website (server_name), listet die Anwendungsprotokolle auf, die er sprechen kann (ALPN: h2, http/1.1), und enthält in key_share schon einen öffentlichen x25519-Schlüssel.',
  'By sending its key share right away, guessing that the server will accept x25519, the client saves a round trip compared with TLS 1.2: the server can derive keys from its first answer on.':
    'Weil der Client seinen Key Share sofort sendet, in der Annahme, dass der Server x25519 akzeptiert, spart er gegenüber TLS 1.2 einen Umlauf: Der Server kann ab seiner ersten Antwort Schlüssel ableiten.',
  'Version numbers look like TLS 1.0 and 1.2 in the headers; TLS 1.3 is only visible in supported_versions. Since 2024 browsers usually also send a hybrid post-quantum key share (X25519MLKEM768, over 1 KB), which makes the ClientHello span two TCP segments.':
    'Die Versionsnummern in den Headern sehen aus wie TLS 1.0 und 1.2; TLS 1.3 ist nur in supported_versions zu sehen. Seit 2024 senden Browser meist zusätzlich einen hybriden Post-Quanten-Key-Share (X25519MLKEM768, über 1 KB), wodurch das ClientHello zwei TCP-Segmente belegt.',
  'If the server supports none of the offered groups, it answers with a HelloRetryRequest naming one it accepts, and the client sends a second ClientHello, costing one extra round trip.':
    'Unterstützt der Server keine der angebotenen Gruppen, antwortet er mit einem HelloRetryRequest, das eine akzeptierte nennt, und der Client sendet ein zweites ClientHello, was einen zusätzlichen Umlauf kostet.',
  'The ClientHello is not encrypted. Anyone on the path can read the server name in it. Encrypted Client Hello (ECH) is a newer extension that hides it.':
    'Das ClientHello ist nicht verschlüsselt. Jeder auf dem Pfad kann den Servernamen darin lesen. Encrypted Client Hello (ECH) ist eine neuere Erweiterung, die ihn verbirgt.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.80, TTL 64': '192.0.2.50 an 203.0.113.80, TTL 64',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '51802 to 443, [ACK, PSH]': '51802 an 443, [ACK, PSH]',
  'handshake, 204 octets': 'handshake, 204 Oktette',
  'A real browser sends more extensions (and today often a post-quantum key share); this list is reduced to the ones TLS 1.3 needs.':
    'Ein echter Browser sendet mehr Erweiterungen (und heute oft einen Post-Quanten-Key-Share); diese Liste ist auf die beschränkt, die TLS 1.3 braucht.',
  'server_name www.example.com': 'server_name www.example.com',
  'supported_groups x25519, secp256r1': 'supported_groups x25519, secp256r1',
  signature_algorithms: 'signature_algorithms',
  'ALPN h2, http/1.1': 'ALPN h2, http/1.1',
  'supported_versions 1.3, 1.2': 'supported_versions 1.3, 1.2',
  'psk_key_exchange_modes psk_dhe_ke': 'psk_key_exchange_modes psk_dhe_ke',
  'key_share x25519': 'key_share x25519',
  'ClientHello, 3 cipher suites, 7 extensions': 'ClientHello, 3 Cipher Suites, 7 Erweiterungen',

  // ---- step server-hello
  ServerHello: 'ServerHello',
  'The server picks TLS_AES_128_GCM_SHA256 and x25519, and sends its own x25519 public key. It confirms TLS 1.3 in supported_versions.':
    'Der Server wählt TLS_AES_128_GCM_SHA256 und x25519 und sendet seinen eigenen öffentlichen x25519-Schlüssel. In supported_versions bestätigt er TLS 1.3.',
  'With its own private key and the public key of the other side, each side computes the same shared secret (Elliptic Curve Diffie-Hellman). Nobody on the path can compute it from the two public keys. From the shared secret and a hash of the messages so far, both derive the handshake traffic keys.':
    'Mit dem eigenen privaten Schlüssel und dem öffentlichen Schlüssel der anderen Seite berechnet jede Seite dasselbe gemeinsame Geheimnis (Elliptic Curve Diffie-Hellman). Niemand auf dem Pfad kann es aus den beiden öffentlichen Schlüsseln berechnen. Aus dem gemeinsamen Geheimnis und einem Hash der bisherigen Nachrichten leiten beide die Handshake Traffic Keys ab.',
  'The key pairs are fresh for every connection (ephemeral). Even if the server certificate key is stolen later, recorded traffic cannot be decrypted: forward secrecy.':
    'Die Schlüsselpaare sind für jede Verbindung frisch (ephemer). Selbst wenn der Schlüssel des Serverzertifikats später gestohlen wird, lässt sich aufgezeichneter Verkehr nicht entschlüsseln: Forward Secrecy.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.80 to 192.0.2.50, TTL 55': '203.0.113.80 an 192.0.2.50, TTL 55',
  'Relative 210: the next octet expected from the peer.': 'Relativ 210: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '443 to 51802, [ACK, PSH]': '443 an 51802, [ACK, PSH]',
  'handshake, 122 octets': 'handshake, 122 Oktette',
  'Same 32 octets as in the ClientHello.': 'Dieselben 32 Oktette wie im ClientHello.',
  'supported_versions TLS 1.3': 'supported_versions TLS 1.3',
  'ServerHello, TLS_AES_128_GCM_SHA256': 'ServerHello, TLS_AES_128_GCM_SHA256',

  // ---- step server-ccs
  ChangeCipherSpec: 'ChangeCipherSpec',
  'A one-octet ChangeCipherSpec record that means nothing in TLS 1.3.':
    'Ein ChangeCipherSpec-Record von einem Oktett, der in TLS 1.3 nichts bedeutet.',
  'The client sent a non-empty legacy_session_id, which asks for middlebox compatibility mode. Some firewalls and proxies only knew TLS 1.2 and broke connections whose handshake looked different; with these dummy records TLS 1.3 looks like a resumed TLS 1.2 session.':
    'Der Client hat eine nicht leere legacy_session_id gesendet, was den Middlebox-Kompatibilitätsmodus anfordert. Manche Firewalls und Proxys kannten nur TLS 1.2 und brachen Verbindungen ab, deren Handshake anders aussah; mit diesen Dummy-Records sieht TLS 1.3 aus wie eine fortgesetzte TLS-1.2-Sitzung.',
  'TLS 1.3 carries several such disguises (legacy version fields, session ID, this record). They were added after early deployments failed on real networks.':
    'TLS 1.3 trägt mehrere solcher Tarnungen (alte Versionsfelder, Session-ID, dieser Record). Sie kamen hinzu, nachdem frühe Einführungen in echten Netzen gescheitert waren.',
  'Relative 128: 127 octets sent before this segment.': 'Relativ 128: vor diesem Segment 127 Oktette gesendet.',
  'change_cipher_spec, 1 octets': 'change_cipher_spec, 1 Oktett',
  'dummy ChangeCipherSpec': 'Dummy-ChangeCipherSpec',

  // ---- step encrypted-extensions
  EncryptedExtensions: 'EncryptedExtensions',
  'The first encrypted message: EncryptedExtensions. It carries the server answers that do not need to be in the clear, here the chosen application protocol (ALPN: h2) and an empty server_name confirming SNI was used.':
    'Die erste verschlüsselte Nachricht: EncryptedExtensions. Sie trägt die Antworten des Servers, die nicht im Klartext stehen müssen, hier das gewählte Anwendungsprotokoll (ALPN: h2) und ein leeres server_name, das bestätigt, dass SNI verwendet wurde.',
  'TLS 1.3 encrypts everything it can as early as it can. Only what is needed to agree on keys (ServerHello) stays visible.':
    'TLS 1.3 verschlüsselt alles, was es kann, so früh es kann. Sichtbar bleibt nur, was zum Einigen auf Schlüssel nötig ist (ServerHello).',
  'Inside: 19 octets of handshake message. Outside: 36 octets, the content plus 1 octet of real content type and a 16-octet tag.':
    'Innen: 19 Oktette Handshake-Nachricht. Außen: 36 Oktette, der Inhalt plus 1 Oktett echter Content Type und ein Tag von 16 Oktetten.',
  'Relative 134: 133 octets sent before this segment.': 'Relativ 134: vor diesem Segment 133 Oktette gesendet.',
  'Shows application_data although the content is a handshake message or data: the real type is encrypted.':
    'Zeigt application_data, obwohl der Inhalt eine Handshake-Nachricht oder Daten ist: Der echte Typ ist verschlüsselt.',
  'application_data, 36 octets': 'application_data, 36 Oktette',
  'EncryptedExtensions (encrypted)': 'EncryptedExtensions (verschlüsselt)',

  // ---- step certificate
  Certificate: 'Certificate',
  'The server sends its certificate chain: its own certificate for www.example.com and the intermediate certificate of the authority that signed it. Encrypted, so an observer does not learn which certificate is used.':
    'Der Server sendet seine Zertifikatskette: sein eigenes Zertifikat für www.example.com und das Zwischenzertifikat der Stelle, die es signiert hat. Verschlüsselt, also erfährt ein Beobachter nicht, welches Zertifikat verwendet wird.',
  'The certificate binds the name www.example.com to a public key. The browser checks the chain up to a root it trusts, the validity dates, and that the name matches the one it asked for.':
    'Das Zertifikat bindet den Namen www.example.com an einen öffentlichen Schlüssel. Der Browser prüft die Kette bis zu einer Root, der er vertraut, die Gültigkeitsdaten und dass der Name zu dem passt, nach dem er gefragt hat.',
  'Expired certificates, names that do not match, or chains that do not end at a trusted root make the browser abort with an error page; the connection ends with an alert.':
    'Abgelaufene Zertifikate, nicht passende Namen oder Ketten, die nicht bei einer vertrauenswürdigen Root enden, lassen den Browser mit einer Fehlerseite abbrechen; die Verbindung endet mit einem Alert.',
  'Relative 175: 174 octets sent before this segment.': 'Relativ 175: vor diesem Segment 174 Oktette gesendet.',
  'application_data, 1227 octets': 'application_data, 1227 Oktette',
  'The size depends on the certificate chain; about 1.2 KB is assumed for two ECDSA certificates.':
    'Die Größe hängt von der Zertifikatskette ab; angenommen sind etwa 1,2 KB für zwei ECDSA-Zertifikate.',
  'Certificate (encrypted)': 'Certificate (verschlüsselt)',

  // ---- step certificate-verify
  CertificateVerify: 'CertificateVerify',
  'The server signs a hash of the whole handshake so far with the private key of its certificate (here ECDSA with P-256 and SHA-256).':
    'Der Server signiert einen Hash des gesamten bisherigen Handshakes mit dem privaten Schlüssel seines Zertifikats (hier ECDSA mit P-256 und SHA-256).',
  'A certificate alone proves nothing: it is public. Only the signature shows that the server owns the matching private key, and because it covers this handshake, it cannot be replayed from another connection.':
    'Ein Zertifikat allein beweist nichts: Es ist öffentlich. Erst die Signatur zeigt, dass der Server den passenden privaten Schlüssel besitzt, und weil sie diesen Handshake abdeckt, lässt sie sich nicht aus einer anderen Verbindung wiederverwenden.',
  'Authentication (CertificateVerify) and key exchange (key_share) are separate in TLS 1.3. The certificate key only signs; it never encrypts the session keys, which is what gives forward secrecy.':
    'Authentifizierung (CertificateVerify) und Schlüsselaustausch (key_share) sind in TLS 1.3 getrennt. Der Zertifikatsschlüssel signiert nur; er verschlüsselt nie die Sitzungsschlüssel, und genau das ergibt Forward Secrecy.',
  'Relative 1407: 1406 octets sent before this segment.': 'Relativ 1407: vor diesem Segment 1406 Oktette gesendet.',
  'application_data, 97 octets': 'application_data, 97 Oktette',
  'CertificateVerify (encrypted)': 'CertificateVerify (verschlüsselt)',

  // ---- step server-finished
  Finished: 'Finished',
  'The server Finished: a MAC over the whole handshake, keyed with a secret derived from the handshake keys (32 octets with SHA-256).':
    'Das Finished des Servers: ein MAC über den gesamten Handshake, mit einem Geheimnis verschlüsselt, das aus den Handshake-Schlüsseln abgeleitet ist (32 Oktette bei SHA-256).',
  'It proves that both sides saw exactly the same handshake messages. A man in the middle who changed anything, for example removed a strong cipher suite from the ClientHello, would be detected here.':
    'Es beweist, dass beide Seiten genau dieselben Handshake-Nachrichten gesehen haben. Ein Man in the Middle, der irgendetwas verändert hat, zum Beispiel eine starke Cipher Suite aus dem ClientHello entfernt, würde hier entdeckt.',
  'After its Finished the server could already send application data (0.5-RTT data), before the client has authenticated the handshake.':
    'Nach seinem Finished könnte der Server schon Anwendungsdaten senden (0,5-RTT-Daten), bevor der Client den Handshake authentifiziert hat.',
  'Relative 1509: 1508 octets sent before this segment.': 'Relativ 1509: vor diesem Segment 1508 Oktette gesendet.',
  'application_data, 53 octets': 'application_data, 53 Oktette',
  'Finished (encrypted)': 'Finished (verschlüsselt)',

  // ---- step client-ccs
  'The client sends its own dummy ChangeCipherSpec before its encrypted messages, again only for middlebox compatibility.':
    'Der Client sendet vor seinen verschlüsselten Nachrichten sein eigenes Dummy-ChangeCipherSpec, wieder nur für die Kompatibilität mit Middleboxes.',
  'Old middleboxes expect one from each side.': 'Alte Middleboxes erwarten eines von jeder Seite.',
  'Relative 210: 209 octets sent before this segment.': 'Relativ 210: vor diesem Segment 209 Oktette gesendet.',
  'Relative 1567: the next octet expected from the peer.': 'Relativ 1567: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step client-finished
  'The client has checked the certificate, the signature and the server Finished. It sends its own Finished. The handshake is complete after one round trip.':
    'Der Client hat das Zertifikat, die Signatur und das Finished des Servers geprüft. Er sendet sein eigenes Finished. Der Handshake ist nach einem Umlauf abgeschlossen.',
  'The client Finished confirms the handshake from its side. Both now switch to the application traffic keys.':
    'Das Finished des Clients bestätigt den Handshake von seiner Seite. Beide wechseln jetzt zu den Application Traffic Keys.',
  'Compare with TLS 1.2: two round trips before the first request. With TCP that is three round trips in total for TLS 1.2 and two for TLS 1.3 before any HTTP data flows.':
    'Zum Vergleich TLS 1.2: zwei Umläufe vor der ersten Anfrage. Mit TCP sind das insgesamt drei Umläufe bei TLS 1.2 und zwei bei TLS 1.3, bevor HTTP-Daten fließen.',
  'Relative 216: 215 octets sent before this segment.': 'Relativ 216: vor diesem Segment 215 Oktette gesendet.',

  // ---- step client-data
  'Right behind its Finished the client sends the first application data: as agreed with ALPN, HTTP/2 (connection preface, settings and the first request).':
    'Direkt hinter seinem Finished sendet der Client die ersten Anwendungsdaten: wie per ALPN vereinbart HTTP/2 (Connection Preface, Settings und die erste Anfrage).',
  'The client does not have to wait for anything more from the server; it can send data in the same flight as its Finished.':
    'Der Client muss auf nichts weiter vom Server warten; er kann Daten im selben Flight wie sein Finished senden.',
  'Outside it looks exactly like the encrypted handshake messages before: type 23, version 0x0303. Only the length leaks.':
    'Von außen sieht es genauso aus wie die verschlüsselten Handshake-Nachrichten davor: Typ 23, Version 0x0303. Nur die Länge verrät etwas.',
  'Relative 274: 273 octets sent before this segment.': 'Relativ 274: vor diesem Segment 273 Oktette gesendet.',
  'application_data, 130 octets': 'application_data, 130 Oktette',
  'The size of the HTTP/2 data is an example.': 'Die Größe der HTTP/2-Daten ist ein Beispiel.',
  'HTTP/2 request (encrypted)': 'HTTP/2-Anfrage (verschlüsselt)',

  // ---- step session-ticket
  NewSessionTicket: 'NewSessionTicket',
  'After the client Finished, the server sends a NewSessionTicket. The client can use it for a later connection to skip the certificate check (resumption with a pre-shared key).':
    'Nach dem Finished des Clients sendet der Server ein NewSessionTicket. Damit kann der Client bei einer späteren Verbindung die Zertifikatsprüfung überspringen (Wiederaufnahme mit einem Pre-Shared Key).',
  'Resumption saves the expensive signature check and, with 0-RTT, even allows sending data in the very first flight of the next connection.':
    'Die Wiederaufnahme spart die teure Signaturprüfung und erlaubt mit 0-RTT sogar, Daten schon im allerersten Flight der nächsten Verbindung zu senden.',
  '0-RTT data can be replayed by an attacker, so servers must only accept it for requests that are safe to repeat.':
    '0-RTT-Daten kann ein Angreifer wiederholt einspielen, also dürfen Server sie nur für Anfragen annehmen, die gefahrlos wiederholt werden können.',
  'Relative 1567: 1566 octets sent before this segment.': 'Relativ 1567: vor diesem Segment 1566 Oktette gesendet.',
  'Relative 409: the next octet expected from the peer.': 'Relativ 409: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'application_data, 234 octets': 'application_data, 234 Oktette',
  'The ticket size depends on the server; 192 octets of ticket are assumed.':
    'Die Größe des Tickets hängt vom Server ab; angenommen sind 192 Oktette Ticket.',
  'NewSessionTicket (encrypted)': 'NewSessionTicket (verschlüsselt)',

  // ---- step server-data
  'The server answers the request with HTTP/2 data, encrypted with the server application traffic key.':
    'Der Server beantwortet die Anfrage mit HTTP/2-Daten, verschlüsselt mit dem Server Application Traffic Key.',
  'Each direction has its own keys, derived from the handshake. Sequence numbers, implicit in TLS 1.3, go into the nonce, so a reordered, dropped or replayed record fails the tag check.':
    'Jede Richtung hat ihre eigenen Schlüssel, aus dem Handshake abgeleitet. Sequenznummern, in TLS 1.3 implizit, fließen in die Nonce ein, also scheitert ein umsortierter, verlorener oder wiederholter Record an der Prüfung des Tags.',
  'From here on, every record looks the same from the outside. Without the keys, an observer learns the server address, the name in the ClientHello, the timing and the sizes, but nothing of the content.':
    'Ab hier sieht jeder Record von außen gleich aus. Ohne die Schlüssel erfährt ein Beobachter die Serveradresse, den Namen im ClientHello, die Zeitpunkte und die Größen, aber nichts vom Inhalt.',
  'Relative 1806: 1805 octets sent before this segment.': 'Relativ 1806: vor diesem Segment 1805 Oktette gesendet.',
  'application_data, 281 octets': 'application_data, 281 Oktette',
  'HTTP/2 response (encrypted)': 'HTTP/2-Antwort (verschlüsselt)',
};
