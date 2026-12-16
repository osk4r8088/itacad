import type { Overlay } from '../../overlay';

// German texts of the IMAP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Bob reads the mail Alice sent: login, select the inbox, fetch the message, log out.':
    'Bob liest die Mail, die Alice gesendet hat: anmelden, Posteingang auswählen, Nachricht abholen, abmelden.',
  'Bob opens his mail program. It connects to mail.example.com, port 143 (TCP handshake not shown), and reads the message that arrived in the SMTP exchange.':
    'Bob öffnet sein Mailprogramm. Es verbindet sich mit mail.example.com, Port 143 (TCP-Handshake nicht gezeigt), und liest die Nachricht, die im SMTP-Ablauf angekommen ist.',
  'SMTP delivers mail to the server of the recipient; IMAP lets the recipient read it there. The mailbox stays on the server and the mail program works on it remotely: it lists folders, fetches headers or whole messages, sets flags such as \\Seen, and moves or deletes messages. Every command carries a tag, and the server ends each command with a tagged response, while untagged responses (starting with "*") report data and changes. Real clients use TLS (port 993); this example shows the session in plain text. Times are illustrative, with a round trip of 30 ms.':
    'SMTP stellt Mail beim Server des Empfängers zu; mit IMAP liest der Empfänger sie dort. Das Postfach bleibt auf dem Server, und das Mailprogramm arbeitet aus der Ferne darauf: Es listet Ordner auf, holt Header oder ganze Nachrichten, setzt Flags wie \\Seen und verschiebt oder löscht Nachrichten. Jeder Befehl trägt ein Tag, und der Server beendet jeden Befehl mit einer getaggten Antwort, während ungetaggte Antworten (beginnend mit "*") Daten und Änderungen melden. Echte Clients verwenden TLS (Port 993); dieses Beispiel zeigt die Sitzung im Klartext. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  'Mail client': 'Mailprogramm',
  'Bob\'s laptop': 'Bobs Laptop',
  Router: 'Router',
  Internet: 'Internet',
  'IMAP server': 'IMAP-Server',
  'mail.example.com, port 143': 'mail.example.com, Port 143',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  Command: 'Befehl',
  Response: 'Antwort',

  // ---- step greeting
  '* OK greeting': '* OK Begrüßung',
  'The connection to port 143 is open and the server greets with an untagged OK and its capabilities.':
    'Die Verbindung zu Port 143 ist offen, und der Server grüßt mit einem ungetaggten OK und seinen Capabilities.',
  'Listing the capabilities in the greeting saves the client a separate CAPABILITY command.':
    'Weil die Capabilities in der Begrüßung stehen, spart sich der Client einen eigenen CAPABILITY-Befehl.',
  'IMAP4rev2 (RFC 9051, 2021) is the current version; most servers also still offer IMAP4rev1. Mail programs today usually connect to port 993, where TLS starts right away (RFC 8314). This example uses port 143 without TLS so the commands stay readable.':
    'IMAP4rev2 (RFC 9051, 2021) ist die aktuelle Version; die meisten Server bieten zusätzlich noch IMAP4rev1 an. Mailprogramme verbinden sich heute meist mit Port 993, wo TLS sofort beginnt (RFC 8314). Dieses Beispiel verwendet Port 143 ohne TLS, damit die Befehle lesbar bleiben.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.25 to 192.0.2.50, TTL 55': '203.0.113.25 an 192.0.2.50, TTL 55',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '143 to 52011, [ACK, PSH]': '143 an 52011, [ACK, PSH]',

  // ---- step login
  'a1 LOGIN': 'a1 LOGIN',
  'Bob\'s mail program logs in with user name and password. It uses tag a1 for this command.':
    'Bobs Mailprogramm meldet sich mit Benutzername und Passwort an. Es verwendet für diesen Befehl das Tag a1.',
  'The session starts in the "not authenticated" state, where only a few commands are allowed.':
    'Die Sitzung beginnt im Zustand "nicht authentifiziert", in dem nur wenige Befehle erlaubt sind.',
  'The password crosses the network in plain text. RFC 9051 says servers should not allow this without TLS; a real server would answer with LOGINDISABLED in its capabilities and expect STARTTLS or port 993.':
    'Das Passwort geht im Klartext durchs Netz. RFC 9051 sagt, Server sollten das ohne TLS nicht erlauben; ein echter Server würde in seinen Capabilities LOGINDISABLED melden und STARTTLS oder Port 993 erwarten.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.25, TTL 64': '192.0.2.50 an 203.0.113.25, TTL 64',
  'Relative 73: the next octet expected from the peer.': 'Relativ 73: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '52011 to 143, [ACK, PSH]': '52011 an 143, [ACK, PSH]',

  // ---- step login-ok
  'a1 OK': 'a1 OK',
  'The tagged response a1 OK ends the LOGIN command: Bob is logged in.': 'Die getaggte Antwort a1 OK beendet den LOGIN-Befehl: Bob ist angemeldet.',
  'The tag shows which command finished. Here there is only one outstanding, but a client may send several.':
    'Das Tag zeigt, welcher Befehl fertig ist. Hier ist nur einer offen, aber ein Client darf mehrere senden.',
  'Relative 73: 72 octets sent before this segment.': 'Relativ 73: vor diesem Segment 72 Oktette gesendet.',
  'Relative 22: the next octet expected from the peer.': 'Relativ 22: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step select
  'a2 SELECT': 'a2 SELECT',
  'The client opens the mailbox INBOX.': 'Der Client öffnet das Postfach INBOX.',
  'IMAP works on mailboxes that stay on the server. Commands such as FETCH refer to messages of the selected mailbox.':
    'IMAP arbeitet auf Postfächern, die auf dem Server bleiben. Befehle wie FETCH beziehen sich auf Nachrichten des ausgewählten Postfachs.',
  'Relative 22: 21 octets sent before this segment.': 'Relativ 22: vor diesem Segment 21 Oktette gesendet.',
  'Relative 96: the next octet expected from the peer.': 'Relativ 96: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step selected
  '* 3 EXISTS ... a2 OK': '* 3 EXISTS ... a2 OK',
  'The server describes the mailbox in untagged responses: 3 messages (EXISTS), the UID validity and the next UID, the known flags. The tagged a2 OK ends the command. The newest message, number 3, is the mail from Alice.':
    'Der Server beschreibt das Postfach in ungetaggten Antworten: 3 Nachrichten (EXISTS), die UID-Gültigkeit und die nächste UID, die bekannten Flags. Das getaggte a2 OK beendet den Befehl. Die neueste Nachricht, Nummer 3, ist die Mail von Alice.',
  'The client learns everything it needs to synchronise its local view of the mailbox with one command.':
    'Mit einem Befehl erfährt der Client alles, was er braucht, um seine lokale Sicht auf das Postfach abzugleichen.',
  'Messages have two numbers: a sequence number (1 to 3 here), which shifts when messages are deleted, and a UID, which stays the same as long as UIDVALIDITY does not change. Mail programs store UIDs to know which messages they have already seen.':
    'Nachrichten haben zwei Nummern: eine Sequenznummer (hier 1 bis 3), die sich verschiebt, wenn Nachrichten gelöscht werden, und eine UID, die gleich bleibt, solange sich UIDVALIDITY nicht ändert. Mailprogramme speichern UIDs, um zu wissen, welche Nachrichten sie schon gesehen haben.',
  'Relative 96: 95 octets sent before this segment.': 'Relativ 96: vor diesem Segment 95 Oktette gesendet.',
  'Relative 39: the next octet expected from the peer.': 'Relativ 39: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step fetch
  'a3 FETCH 3 BODY[]': 'a3 FETCH 3 BODY[]',
  'The client fetches the full text of message 3.': 'Der Client holt den vollständigen Text von Nachricht 3.',
  'IMAP can fetch exactly the parts a client needs: only headers for the message list, only one attachment, or, as here, everything.':
    'IMAP kann genau die Teile holen, die ein Client braucht: nur Header für die Nachrichtenliste, nur einen Anhang oder, wie hier, alles.',
  'BODY[] marks the message as read (\\Seen). A client that only wants to look without changing that uses BODY.PEEK[].':
    'BODY[] markiert die Nachricht als gelesen (\\Seen). Ein Client, der nur hineinschauen will, ohne das zu ändern, verwendet BODY.PEEK[].',
  'Relative 39: 38 octets sent before this segment.': 'Relativ 39: vor diesem Segment 38 Oktette gesendet.',
  'Relative 350: the next octet expected from the peer.': 'Relativ 350: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step fetched
  '* 3 FETCH ... a3 OK': '* 3 FETCH ... a3 OK',
  'The server sends the message as a literal: {470} followed by exactly 470 octets, then the closing parenthesis and the tagged a3 OK. FLAGS (\\Seen) reports that the message is now marked as read.':
    'Der Server sendet die Nachricht als Literal: {470}, gefolgt von genau 470 Oktetten, dann die schließende Klammer und das getaggte a3 OK. FLAGS (\\Seen) meldet, dass die Nachricht jetzt als gelesen markiert ist.',
  'A literal announces its length up front, so the message can contain any characters, including lines that look like IMAP responses, without confusing the parser.':
    'Ein Literal kündigt seine Länge vorab an, also kann die Nachricht beliebige Zeichen enthalten, auch Zeilen, die wie IMAP-Antworten aussehen, ohne den Parser zu verwirren.',
  'Look at the top of the message: Return-Path holds the envelope sender from MAIL FROM, and the Received header was written by mx.example.com when it accepted the mail.':
    'Sieh dir den Anfang der Nachricht an: Return-Path enthält den Absender aus dem Umschlag von MAIL FROM, und den Received-Header hat mx.example.com geschrieben, als es die Mail annahm.',
  'SMTP and IMAP meet at the mailbox: SMTP delivers into it, IMAP reads from it. The message stays on the server, so Bob sees the same mailbox, with the same read flags, on his laptop and his phone.':
    'SMTP und IMAP treffen sich am Postfach: SMTP stellt hinein zu, IMAP liest daraus. Die Nachricht bleibt auf dem Server, also sieht Bob auf Laptop und Telefon dasselbe Postfach mit denselben Gelesen-Markierungen.',
  'Relative 350: 349 octets sent before this segment.': 'Relativ 350: vor diesem Segment 349 Oktette gesendet.',
  'Relative 58: the next octet expected from the peer.': 'Relativ 58: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step logout
  'a4 LOGOUT': 'a4 LOGOUT',
  'The client ends the session.': 'Der Client beendet die Sitzung.',
  'Many mail programs instead keep the connection open and send IDLE (RFC 2177, part of IMAP4rev2), so the server can push new mail the moment it arrives.':
    'Viele Mailprogramme halten die Verbindung stattdessen offen und senden IDLE (RFC 2177, Teil von IMAP4rev2), damit der Server neue Mail in dem Moment melden kann, in dem sie ankommt.',
  'Relative 58: 57 octets sent before this segment.': 'Relativ 58: vor diesem Segment 57 Oktette gesendet.',
  'Relative 885: the next octet expected from the peer.': 'Relativ 885: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step bye
  '* BYE ... a4 OK': '* BYE ... a4 OK',
  'The server says BYE, confirms LOGOUT with the tag a4 and closes the connection.':
    'Der Server sagt BYE, bestätigt LOGOUT mit dem Tag a4 und schließt die Verbindung.',
  'The untagged BYE tells the client the close is intended and not an error.':
    'Das ungetaggte BYE sagt dem Client, dass das Schließen gewollt ist und kein Fehler.',
  'Relative 885: 884 octets sent before this segment.': 'Relativ 885: vor diesem Segment 884 Oktette gesendet.',
  'Relative 69: the next octet expected from the peer.': 'Relativ 69: das nächste Oktett, das von der Gegenseite erwartet wird.',
};
