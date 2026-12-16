import type { Overlay } from '../../overlay';

// German texts of the FTP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Login, passive mode and a file download over a second connection.':
    'Anmeldung, passiver Modus und ein Datei-Download über eine zweite Verbindung.',
  'A user downloads readme.txt from ftp.example.com with an FTP client. The control connection to port 21 is already open (see the TCP exchange for the handshake).':
    'Ein Benutzer lädt mit einem FTP-Client readme.txt von ftp.example.com herunter. Die Steuerverbindung zu Port 21 ist schon offen (der Handshake steht beim TCP-Ablauf).',
  'FTP separates control from data. Commands and replies travel as text lines on a control connection to port 21; each file transfer gets its own data connection. In passive mode, shown here, the server tells the client which port to connect to for the data. FTP has no encryption: user name, password and files cross the network readable. It is mostly replaced by SFTP (over SSH) and HTTPS today, but its design still explains many NAT and firewall rules. Times are illustrative, with a round trip of 30 ms.':
    'FTP trennt Steuerung und Daten. Befehle und Antworten laufen als Textzeilen über eine Steuerverbindung zu Port 21; jede Dateiübertragung bekommt eine eigene Datenverbindung. Im passiven Modus, der hier gezeigt wird, sagt der Server dem Client, zu welchem Port er sich für die Daten verbinden soll. FTP hat keine Verschlüsselung: Benutzername, Passwort und Dateien gehen lesbar durchs Netz. Heute ist es weitgehend durch SFTP (über SSH) und HTTPS ersetzt, aber sein Aufbau erklärt noch viele NAT- und Firewall-Regeln. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  Client: 'Client',
  Router: 'Router',
  Internet: 'Internet',
  'FTP server': 'FTP-Server',
  'ftp.example.com, port 21': 'ftp.example.com, Port 21',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  'Command (control)': 'Befehl (Steuerung)',
  'Reply (control)': 'Antwort (Steuerung)',
  'Data connection': 'Datenverbindung',

  // ---- step greeting
  '220 ready': '220 bereit',
  'The control connection to port 21 is open. The server speaks first and announces that it is ready.':
    'Die Steuerverbindung zu Port 21 ist offen. Der Server spricht zuerst und meldet, dass er bereit ist.',
  'Like SMTP, FTP is a dialogue of text lines, and the server starts it.': 'Wie SMTP ist FTP ein Dialog aus Textzeilen, und der Server beginnt ihn.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.21 to 192.0.2.50, TTL 55': '203.0.113.21 an 192.0.2.50, TTL 55',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '21 to 50122, [ACK, PSH]': '21 an 50122, [ACK, PSH]',

  // ---- step user
  'The client sends the user name.': 'Der Client sendet den Benutzernamen.',
  'Login is a two-step dialogue: user name first, then the server decides whether it needs a password.':
    'Die Anmeldung ist ein Dialog in zwei Schritten: erst der Benutzername, dann entscheidet der Server, ob er ein Passwort braucht.',
  'Public archives used the user name "anonymous" with an e-mail address as password.':
    'Öffentliche Archive nutzten den Benutzernamen "anonymous" mit einer E-Mail-Adresse als Passwort.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.21, TTL 64': '192.0.2.50 an 203.0.113.21, TTL 64',
  'Relative 40: the next octet expected from the peer.': 'Relativ 40: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '50122 to 21, [ACK, PSH]': '50122 an 21, [ACK, PSH]',

  // ---- step need-pass
  '331 need password': '331 Passwort nötig',
  'The server accepts the name and asks for the password.': 'Der Server akzeptiert den Namen und fragt nach dem Passwort.',
  'Replies starting with 3 mean "send more": the login is not finished.':
    'Antworten, die mit 3 beginnen, bedeuten "sende mehr": Die Anmeldung ist noch nicht fertig.',
  'Relative 40: 39 octets sent before this segment.': 'Relativ 40: vor diesem Segment 39 Oktette gesendet.',
  'Relative 13: the next octet expected from the peer.': 'Relativ 13: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step pass
  'The client sends the password. Look at the packet: it is right there in plain text.':
    'Der Client sendet das Passwort. Sieh dir das Paket an: Es steht dort im Klartext.',
  'FTP was designed in the 1970s and 1980s for trusted networks. It has no encryption of its own.':
    'FTP wurde in den 1970er- und 1980er-Jahren für vertrauenswürdige Netze entworfen. Es hat keine eigene Verschlüsselung.',
  'Anybody who can see the traffic, on the same Wi-Fi or anywhere on the path, can read user name and password. Use FTPS (FTP over TLS, RFC 4217) or, more commonly, SFTP, which is a different protocol on top of SSH.':
    'Wer den Verkehr sehen kann, im selben WLAN oder irgendwo auf dem Pfad, kann Benutzername und Passwort lesen. Verwende FTPS (FTP über TLS, RFC 4217) oder, häufiger, SFTP, ein anderes Protokoll auf Basis von SSH.',
  'Relative 13: 12 octets sent before this segment.': 'Relativ 13: vor diesem Segment 12 Oktette gesendet.',
  'Relative 74: the next octet expected from the peer.': 'Relativ 74: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step logged-in
  '230 logged in': '230 angemeldet',
  'The login succeeded.': 'Die Anmeldung ist gelungen.',
  'From now on the session acts with the rights of user alice on the server.':
    'Ab jetzt handelt die Sitzung auf dem Server mit den Rechten des Benutzers alice.',
  'Relative 74: 73 octets sent before this segment.': 'Relativ 74: vor diesem Segment 73 Oktette gesendet.',
  'Relative 26: the next octet expected from the peer.': 'Relativ 26: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step pasv
  'Before transferring a file, the client asks for passive mode: the server should open a port for the data connection, and the client will connect to it.':
    'Vor der Übertragung einer Datei bittet der Client um den passiven Modus: Der Server soll einen Port für die Datenverbindung öffnen, und der Client verbindet sich damit.',
  'FTP sends file data over a second TCP connection. In the original active mode (PORT command) the server connects back to the client, which fails behind NAT and firewalls. In passive mode both connections go from client to server.':
    'FTP sendet Dateidaten über eine zweite TCP-Verbindung. Im ursprünglichen aktiven Modus (Befehl PORT) verbindet sich der Server zurück zum Client, was hinter NAT und Firewalls scheitert. Im passiven Modus gehen beide Verbindungen vom Client zum Server.',
  'Modern clients prefer EPSV (RFC 2428), which also works with IPv6 and returns only a port number.':
    'Moderne Clients bevorzugen EPSV (RFC 2428), das auch mit IPv6 funktioniert und nur eine Portnummer zurückgibt.',
  'Relative 26: 25 octets sent before this segment.': 'Relativ 26: vor diesem Segment 25 Oktette gesendet.',
  'Relative 97: the next octet expected from the peer.': 'Relativ 97: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step passive
  '227 passive': '227 passiv',
  'The server listens on a new port and tells the client where: (203,0,113,21,195,149) means address 203.0.113.21 and port 195 x 256 + 149 = 50069.':
    'Der Server lauscht auf einem neuen Port und sagt dem Client, wo: (203,0,113,21,195,149) bedeutet Adresse 203.0.113.21 und Port 195 x 256 + 149 = 50069.',
  'The address and port travel inside the application data. That is unusual: most protocols leave addresses to the IP and TCP headers.':
    'Adresse und Port stehen in den Anwendungsdaten. Das ist ungewöhnlich: Die meisten Protokolle überlassen Adressen den IP- und TCP-Headern.',
  'Because the address is inside the text, a NAT router that rewrites addresses in IP headers breaks FTP unless it also rewrites this line (an FTP helper or ALG). A server behind NAT that reports its private address sends clients to a place they cannot reach.':
    'Weil die Adresse im Text steht, macht ein NAT-Router, der Adressen in IP-Headern umschreibt, FTP kaputt, wenn er nicht auch diese Zeile umschreibt (ein FTP-Helper oder ALG). Ein Server hinter NAT, der seine private Adresse meldet, schickt Clients an einen Ort, den sie nicht erreichen können.',
  'Relative 97: 96 octets sent before this segment.': 'Relativ 97: vor diesem Segment 96 Oktette gesendet.',
  'Relative 32: the next octet expected from the peer.': 'Relativ 32: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step data-syn
  'SYN to data port': 'SYN an Datenport',
  'The client opens the data connection: a new TCP connection from a new local port (50124) to port 50069. The SYN-ACK and ACK that complete the handshake are not shown.':
    'Der Client öffnet die Datenverbindung: eine neue TCP-Verbindung von einem neuen lokalen Port (50124) zu Port 50069. SYN-ACK und ACK, die den Handshake abschließen, sind nicht gezeigt.',
  'Control and data are separate connections, so commands can still be sent while a long transfer runs (for example ABOR to cancel it).':
    'Steuerung und Daten sind getrennte Verbindungen, also lassen sich weiter Befehle senden, während eine lange Übertragung läuft (zum Beispiel ABOR, um sie abzubrechen).',
  'A real SYN carries options such as MSS and Window Scale; they are left out here.':
    'Ein echtes SYN trägt Optionen wie MSS und Window Scale; sie sind hier weggelassen.',
  'As sent by the client: the first segment of the data connection.': 'So, wie der Client es sendet: das erste Segment der Datenverbindung.',
  'Initial sequence number.': 'Initiale Sequenznummer.',
  '50124 to 50069, [SYN]': '50124 an 50069, [SYN]',

  // ---- step retr
  'With the data connection open, the client asks for the file readme.txt on the control connection.':
    'Mit offener Datenverbindung fordert der Client auf der Steuerverbindung die Datei readme.txt an.',
  'The command travels on the control connection; only the file itself goes over the data connection.':
    'Der Befehl läuft über die Steuerverbindung; nur die Datei selbst geht über die Datenverbindung.',
  'The transfer type is ASCII, the FTP default. For binary files a client sends TYPE I first, otherwise line endings would be converted and the file damaged.':
    'Der Übertragungstyp ist ASCII, die Voreinstellung von FTP. Für Binärdateien sendet ein Client vorher TYPE I, sonst würden Zeilenenden umgewandelt und die Datei beschädigt.',
  'Relative 32: 31 octets sent before this segment.': 'Relativ 32: vor diesem Segment 31 Oktette gesendet.',
  'Relative 148: the next octet expected from the peer.': 'Relativ 148: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step opening
  '150 opening': '150 wird geöffnet',
  'The server confirms that the transfer begins.': 'Der Server bestätigt, dass die Übertragung beginnt.',
  'Codes starting with 1 are preliminary: the command is accepted but not finished, so the client waits for a second reply.':
    'Codes, die mit 1 beginnen, sind vorläufig: Der Befehl ist angenommen, aber nicht fertig, also wartet der Client auf eine zweite Antwort.',
  'Relative 148: 147 octets sent before this segment.': 'Relativ 148: vor diesem Segment 147 Oktette gesendet.',
  'Relative 49: the next octet expected from the peer.': 'Relativ 49: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step file
  'File data + FIN': 'Dateidaten + FIN',
  'The server sends the file content on the data connection and closes it right away: this segment carries the data and the FIN flag.':
    'Der Server sendet den Dateiinhalt über die Datenverbindung und schließt sie sofort: Dieses Segment trägt die Daten und das FIN-Flag.',
  'In stream mode, the default, the end of the file is marked by closing the data connection. There is no length field.':
    'Im Stream-Modus, der Voreinstellung, wird das Dateiende durch das Schließen der Datenverbindung markiert. Es gibt kein Längenfeld.',
  'The client acknowledges and closes its side too; those segments are not shown. A new transfer needs a new data connection.':
    'Der Client bestätigt und schließt seine Seite ebenfalls; diese Segmente sind nicht gezeigt. Eine neue Übertragung braucht eine neue Datenverbindung.',
  'A small file fits in one segment. A large one would be many segments on the data connection, while the control connection stays silent until the end.':
    'Eine kleine Datei passt in ein Segment. Eine große wären viele Segmente auf der Datenverbindung, während die Steuerverbindung bis zum Ende still bleibt.',
  'As delivered to the client, on the data connection.': 'So, wie es beim Client ankommt, auf der Datenverbindung.',
  '50069 to 50124, [ACK, PSH, FIN]': '50069 an 50124, [ACK, PSH, FIN]',
  'readme.txt, 82 octets': 'readme.txt, 82 Oktette',

  // ---- step complete
  '226 complete': '226 fertig',
  'On the control connection the server reports that the transfer is complete.':
    'Auf der Steuerverbindung meldet der Server, dass die Übertragung abgeschlossen ist.',
  'The closed data connection alone could also mean a failure; this reply confirms success.':
    'Die geschlossene Datenverbindung allein könnte auch einen Fehler bedeuten; diese Antwort bestätigt den Erfolg.',
  'Two connections, addresses inside the payload, passwords in plain text: FTP shows many of the problems later protocols were designed to avoid. HTTP downloads use one connection and a Content-Length instead.':
    'Zwei Verbindungen, Adressen in den Nutzdaten, Passwörter im Klartext: FTP zeigt viele der Probleme, die spätere Protokolle vermeiden sollten. HTTP-Downloads nutzen stattdessen eine Verbindung und einen Content-Length-Header.',
  'Relative 215: 214 octets sent before this segment.': 'Relativ 215: vor diesem Segment 214 Oktette gesendet.',
};
