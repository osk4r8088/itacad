import type { Overlay } from '../../overlay';

// German texts of the SMTP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'One mail server hands a message to another: greeting, EHLO, envelope, data, quit.':
    'Ein Mailserver übergibt eine Nachricht an einen anderen: Begrüßung, EHLO, Umschlag, Daten, Abschied.',
  'Alice (alice@example.org) wrote to Bob (bob@example.com). Her mail server mail.example.org looked up the MX record of example.com in DNS, got mx.example.com, and has opened a TCP connection to its port 25 (see the TCP exchange).':
    'Alice (alice@example.org) hat an Bob (bob@example.com) geschrieben. Ihr Mailserver mail.example.org hat im DNS den MX-Record von example.com nachgeschlagen, mx.example.com erhalten und eine TCP-Verbindung zu dessen Port 25 geöffnet (siehe TCP-Ablauf).',
  'SMTP moves mail from server to server. It is one of the oldest Internet protocols still in use, and you can still read it like a conversation: the server greets, the client introduces itself, names sender and recipient (the envelope), sends the message, and says goodbye. Every command gets a reply with a three-digit code. Real servers encrypt this conversation with STARTTLS; this example stays in plain text so every line is visible. Times are illustrative, with a round trip of 30 ms.':
    'SMTP befördert Mail von Server zu Server. Es ist eines der ältesten Internetprotokolle, die noch in Gebrauch sind, und man kann es noch immer wie ein Gespräch lesen: Der Server grüßt, der Client stellt sich vor, nennt Absender und Empfänger (den Umschlag), sendet die Nachricht und verabschiedet sich. Jeder Befehl bekommt eine Antwort mit einem dreistelligen Code. Echte Server verschlüsseln dieses Gespräch mit STARTTLS; dieses Beispiel bleibt im Klartext, damit jede Zeile sichtbar ist. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  'mail.example.org': 'mail.example.org',
  'Alice\'s mail server, the SMTP client here': 'Alices Mailserver, hier der SMTP-Client',
  Router: 'Router',
  Internet: 'Internet',
  'mx.example.com': 'mx.example.com',
  'Mail exchanger of example.com, port 25': 'Mail Exchanger von example.com, Port 25',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  Command: 'Befehl',
  Reply: 'Antwort',
  'Message content': 'Nachrichteninhalt',

  // ---- step greeting
  '220 greeting': '220 Begrüßung',
  'As soon as the TCP connection is open, the receiving server greets with reply 220 and its own name.':
    'Sobald die TCP-Verbindung offen ist, grüßt der empfangende Server mit der Antwort 220 und seinem eigenen Namen.',
  'The greeting tells the client it may start. A busy server can instead answer 554 and refuse the session before the client has sent anything.':
    'Die Begrüßung sagt dem Client, dass er anfangen darf. Ein überlasteter Server kann stattdessen 554 antworten und die Sitzung ablehnen, bevor der Client irgendetwas gesendet hat.',
  'Port 25 is used between mail servers. Mail programs of users submit mail on port 587 (with login) or 465 (implicit TLS) instead (RFC 6409, RFC 8314).':
    'Port 25 wird zwischen Mailservern verwendet. Mailprogramme der Benutzer reichen Mail stattdessen über Port 587 (mit Anmeldung) oder 465 (implizites TLS) ein (RFC 6409, RFC 8314).',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.25 to 192.0.2.25, TTL 55': '203.0.113.25 an 192.0.2.25, TTL 55',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '25 to 39412, [ACK, PSH]': '25 an 39412, [ACK, PSH]',

  // ---- step ehlo
  'The sending server introduces itself with EHLO and its host name.': 'Der sendende Server stellt sich mit EHLO und seinem Hostnamen vor.',
  'EHLO starts the session and asks for the list of extensions (Extended SMTP). Without it, only the basic commands of 1982 would be available.':
    'EHLO beginnt die Sitzung und fragt nach der Liste der Erweiterungen (Extended SMTP). Ohne EHLO stünden nur die Grundbefehle von 1982 zur Verfügung.',
  'Receiving servers often check that the EHLO name resolves and matches the client address, as one of many spam signals.':
    'Empfangende Server prüfen oft, ob sich der EHLO-Name auflösen lässt und zur Adresse des Clients passt, als eines von vielen Spam-Signalen.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.25 to 203.0.113.25, TTL 64': '192.0.2.25 an 203.0.113.25, TTL 64',
  'Relative 41: the next octet expected from the peer.': 'Relativ 41: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '39412 to 25, [ACK, PSH]': '39412 an 25, [ACK, PSH]',

  // ---- step ehlo-reply
  '250 extensions': '250 Erweiterungen',
  'The server answers with a multi-line 250 reply that lists its extensions: PIPELINING (send several commands without waiting), SIZE (largest accepted message, here 50 MiB), STARTTLS (switch to TLS) and 8BITMIME (8-bit message content).':
    'Der Server antwortet mit einer mehrzeiligen 250-Antwort, die seine Erweiterungen auflistet: PIPELINING (mehrere Befehle senden, ohne zu warten), SIZE (größte angenommene Nachricht, hier 50 MiB), STARTTLS (zu TLS wechseln) und 8BITMIME (8-Bit-Nachrichteninhalt).',
  'Extensions are negotiated, not assumed: the client only uses what the server announced here.':
    'Erweiterungen werden ausgehandelt, nicht vorausgesetzt: Der Client nutzt nur, was der Server hier angekündigt hat.',
  'This example continues without encryption so you can read the commands. A real sender would now send STARTTLS (RFC 3207), start a TLS handshake and send EHLO again inside the encrypted channel.':
    'Dieses Beispiel geht ohne Verschlüsselung weiter, damit du die Befehle lesen kannst. Ein echter Sender würde jetzt STARTTLS senden (RFC 3207), einen TLS-Handshake beginnen und EHLO im verschlüsselten Kanal erneut senden.',
  'Without TLS, everything below crosses the network readable and changeable. An attacker on the path can also strip STARTTLS from this list, which is why policies like MTA-STS (RFC 8461) exist.':
    'Ohne TLS geht alles Folgende lesbar und veränderbar durchs Netz. Ein Angreifer auf dem Pfad kann außerdem STARTTLS aus dieser Liste entfernen; deshalb gibt es Richtlinien wie MTA-STS (RFC 8461).',
  'Relative 41: 40 octets sent before this segment.': 'Relativ 41: vor diesem Segment 40 Oktette gesendet.',
  'Relative 24: the next octet expected from the peer.': 'Relativ 24: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step mail-from
  'The client starts a mail transaction. MAIL FROM gives the envelope sender: the address that receives error reports if the mail cannot be delivered.':
    'Der Client beginnt eine Mail-Transaktion. MAIL FROM nennt den Absender im Umschlag: die Adresse, die Fehlermeldungen erhält, wenn die Mail nicht zugestellt werden kann.',
  'SMTP keeps the envelope (who sends, who receives, for this one hop) separate from the message. Servers route by the envelope and never need to parse the message.':
    'SMTP hält den Umschlag (wer sendet, wer empfängt, für diesen einen Hop) von der Nachricht getrennt. Server leiten anhand des Umschlags weiter und müssen die Nachricht nie auswerten.',
  'For mailing lists and newsletters the envelope sender differs from the From header, so bounces go to the list software and not to the author.':
    'Bei Mailinglisten und Newslettern unterscheidet sich der Absender im Umschlag vom From-Header, damit Bounces an die Listensoftware gehen und nicht an den Autor.',
  'Relative 24: 23 octets sent before this segment.': 'Relativ 24: vor diesem Segment 23 Oktette gesendet.',
  'Relative 147: the next octet expected from the peer.': 'Relativ 147: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step mail-ok
  'The server accepts the sender.': 'Der Server akzeptiert den Absender.',
  'Every command gets its own reply, so the client always knows which step failed.':
    'Jeder Befehl bekommt seine eigene Antwort, also weiß der Client immer, welcher Schritt gescheitert ist.',
  'A server checking SPF (RFC 7208) may reject here with a 5xx code if the sending address is not allowed to send for example.org.':
    'Ein Server, der SPF prüft (RFC 7208), kann hier mit einem 5xx-Code ablehnen, wenn die sendende Adresse nicht für example.org senden darf.',
  'Relative 147: 146 octets sent before this segment.': 'Relativ 147: vor diesem Segment 146 Oktette gesendet.',
  'Relative 55: the next octet expected from the peer.': 'Relativ 55: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step rcpt-to
  'The client names the recipient. For several recipients at this server it sends several RCPT TO commands.':
    'Der Client nennt den Empfänger. Für mehrere Empfänger bei diesem Server sendet er mehrere RCPT-TO-Befehle.',
  'Recipients in Bcc appear only here, in the envelope, and never in the message headers. That is how blind copies work.':
    'Empfänger in Bcc erscheinen nur hier, im Umschlag, und nie in den Headern der Nachricht. So funktionieren Blindkopien.',
  'Relative 55: 54 octets sent before this segment.': 'Relativ 55: vor diesem Segment 54 Oktette gesendet.',
  'Relative 155: the next octet expected from the peer.': 'Relativ 155: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step rcpt-ok
  'The server knows the mailbox bob@example.com and accepts it.': 'Der Server kennt das Postfach bob@example.com und akzeptiert es.',
  'Checking the recipient before the data saves transferring a message that cannot be delivered.':
    'Den Empfänger vor den Daten zu prüfen, erspart die Übertragung einer Nachricht, die nicht zugestellt werden kann.',
  'For an unknown mailbox the server answers 550, and only that recipient is dropped; others in the same transaction can still succeed.':
    'Bei einem unbekannten Postfach antwortet der Server 550, und nur dieser Empfänger fällt weg; andere in derselben Transaktion können trotzdem erfolgreich sein.',
  'Relative 155: 154 octets sent before this segment.': 'Relativ 155: vor diesem Segment 154 Oktette gesendet.',
  'Relative 82: the next octet expected from the peer.': 'Relativ 82: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step data
  'The client is ready to send the message itself.': 'Der Client ist bereit, die Nachricht selbst zu senden.',
  'A separate command lets the server refuse before any content is transferred, for example when no recipient was accepted.':
    'Ein eigener Befehl lässt den Server ablehnen, bevor Inhalt übertragen wird, zum Beispiel wenn kein Empfänger akzeptiert wurde.',
  'Relative 82: 81 octets sent before this segment.': 'Relativ 82: vor diesem Segment 81 Oktette gesendet.',
  'Relative 163: the next octet expected from the peer.': 'Relativ 163: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step go-ahead
  '354 go ahead': '354 los',
  'Reply 354, an intermediate reply: "go ahead, end with a line containing only a dot".':
    'Antwort 354, eine Zwischenantwort: "Leg los, beende mit einer Zeile, die nur einen Punkt enthält".',
  'Codes starting with 3 mean "more input needed": the command is not finished yet.':
    'Codes, die mit 3 beginnen, bedeuten "weitere Eingabe nötig": Der Befehl ist noch nicht fertig.',
  'Relative 163: 162 octets sent before this segment.': 'Relativ 163: vor diesem Segment 162 Oktette gesendet.',
  'Relative 88: the next octet expected from the peer.': 'Relativ 88: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step content
  Message: 'Nachricht',
  'The client sends the message: header fields, an empty line, the body, and the final line with a single dot.':
    'Der Client sendet die Nachricht: Header-Felder, eine Leerzeile, den Body und die Schlusszeile mit einem einzelnen Punkt.',
  'The message format (RFC 5322) is separate from the transport (RFC 5321). The same message could be delivered by any other means.':
    'Das Nachrichtenformat (RFC 5322) ist vom Transport (RFC 5321) getrennt. Dieselbe Nachricht könnte auf jedem anderen Weg zugestellt werden.',
  'The receiving server adds a Received header at the top when it stores or relays the message, so every hop leaves a trace. Signatures such as DKIM (RFC 6376) would also be header fields here.':
    'Der empfangende Server fügt oben einen Received-Header hinzu, wenn er die Nachricht speichert oder weiterleitet, also hinterlässt jeder Hop eine Spur. Signaturen wie DKIM (RFC 6376) wären hier ebenfalls Header-Felder.',
  'From and To in the header are just text written by the sender. The server delivers by the envelope (MAIL FROM, RCPT TO). That gap is why a forged From is so easy, and why SPF, DKIM and DMARC were added on top.':
    'From und To im Header sind nur Text, den der Absender geschrieben hat. Der Server stellt anhand des Umschlags zu (MAIL FROM, RCPT TO). Diese Lücke ist der Grund, warum ein gefälschtes From so leicht ist und warum SPF, DKIM und DMARC obendrauf kamen.',
  'Relative 88: 87 octets sent before this segment.': 'Relativ 88: vor diesem Segment 87 Oktette gesendet.',
  'Relative 209: the next octet expected from the peer.': 'Relativ 209: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'Message: Subject "Lunch tomorrow?"': 'Nachricht: Subject "Lunch tomorrow?"',

  // ---- step queued
  '250 queued': '250 eingereiht',
  'The server confirms that it has stored the message. The text after the code is free; this server reports its queue ID.':
    'Der Server bestätigt, dass er die Nachricht gespeichert hat. Der Text nach dem Code ist frei; dieser Server meldet seine Queue-ID.',
  'With this reply responsibility passes to the receiving server. The sender may delete its copy; if delivery fails later, the receiver must send a bounce to the envelope sender.':
    'Mit dieser Antwort geht die Verantwortung an den empfangenden Server über. Der Absender darf seine Kopie löschen; scheitert die Zustellung später, muss der Empfänger einen Bounce an den Absender im Umschlag senden.',
  'If the connection breaks before this reply, the sender must assume the message was not accepted and try again later. That can occasionally lead to duplicates.':
    'Bricht die Verbindung vor dieser Antwort ab, muss der Absender annehmen, dass die Nachricht nicht angenommen wurde, und es später erneut versuchen. Das kann gelegentlich zu Duplikaten führen.',
  'Relative 209: 208 octets sent before this segment.': 'Relativ 209: vor diesem Segment 208 Oktette gesendet.',
  'Relative 384: the next octet expected from the peer.': 'Relativ 384: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step quit
  'The client has nothing more to send and ends the session.': 'Der Client hat nichts mehr zu senden und beendet die Sitzung.',
  'One session could carry many messages; QUIT closes it in an orderly way.':
    'Eine Sitzung könnte viele Nachrichten tragen; QUIT schließt sie geordnet.',
  'Relative 384: 383 octets sent before this segment.': 'Relativ 384: vor diesem Segment 383 Oktette gesendet.',
  'Relative 237: the next octet expected from the peer.': 'Relativ 237: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step bye
  '221 bye': '221 tschüss',
  'The server confirms and closes the TCP connection.': 'Der Server bestätigt und schließt die TCP-Verbindung.',
  'The reply comes before the close, so the client knows the session ended as intended.':
    'Die Antwort kommt vor dem Schließen, also weiß der Client, dass die Sitzung wie gewollt endete.',
  'Bob does not have the mail on his laptop yet. It lies in his mailbox on the server, where his mail program fetches it with IMAP, see the IMAP exchange.':
    'Bob hat die Mail noch nicht auf seinem Laptop. Sie liegt in seinem Postfach auf dem Server, von wo sein Mailprogramm sie mit IMAP abholt, siehe IMAP-Ablauf.',
  'Relative 237: 236 octets sent before this segment.': 'Relativ 237: vor diesem Segment 236 Oktette gesendet.',
  'Relative 390: the next octet expected from the peer.': 'Relativ 390: das nächste Oktett, das von der Gegenseite erwartet wird.',
};
