import type { Overlay } from '../../overlay';

// German texts of the SSH exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Version strings, algorithm negotiation, curve25519 key exchange with host key signature, and the switch to encryption.':
    'Versionsstrings, Aushandeln der Algorithmen, Schlüsselaustausch mit curve25519 samt Signatur des Host Keys und der Wechsel zur Verschlüsselung.',
  'A user runs ssh to a server at 203.0.113.22. The TCP connection to port 22 is open (see the TCP exchange). Client and server set up the encrypted transport before the user logs in.':
    'Ein Benutzer startet ssh zu einem Server unter 203.0.113.22. Die TCP-Verbindung zu Port 22 ist offen (siehe TCP-Ablauf). Client und Server bauen den verschlüsselten Transport auf, bevor sich der Benutzer anmeldet.',
  'SSH builds a secure channel in three phases: both sides exchange version strings in clear text, negotiate algorithms with KEXINIT, and run a key exchange in which the server proves its identity with its host key. After NEWKEYS everything is encrypted, including the user login that follows. Unlike TLS, SSH does not normally use certificates: the client remembers the host key from the first connection. The algorithm lists are shortened, and keys, signatures and ciphertext are stand-ins with the correct sizes. Times are illustrative, with a round trip of 30 ms.':
    'SSH baut einen sicheren Kanal in drei Phasen auf: Beide Seiten tauschen Versionsstrings im Klartext aus, handeln mit KEXINIT die Algorithmen aus und führen einen Schlüsselaustausch durch, bei dem der Server seine Identität mit seinem Host Key beweist. Nach NEWKEYS ist alles verschlüsselt, auch die anschließende Anmeldung des Benutzers. Anders als TLS verwendet SSH normalerweise keine Zertifikate: Der Client merkt sich den Host Key von der ersten Verbindung. Die Algorithmenlisten sind gekürzt, und Schlüssel, Signaturen und Chiffretext sind Platzhalter in der richtigen Größe. Die Zeiten dienen der Veranschaulichung, mit einer Umlaufzeit von 30 ms.',
  Client: 'Client',
  Router: 'Router',
  Internet: 'Internet',
  'SSH server': 'SSH-Server',
  'Port 22': 'Port 22',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  'Version exchange': 'Versionsaustausch',
  'Key exchange': 'Schlüsselaustausch',
  Encrypted: 'Verschlüsselt',

  // ---- step server-version
  'SSH-2.0 version': 'SSH-2.0-Version',
  'As soon as the TCP connection to port 22 is open, the server sends its identification string: protocol version 2.0 and its software.':
    'Sobald die TCP-Verbindung zu Port 22 offen ist, sendet der Server seinen Identifikationsstring: Protokollversion 2.0 und seine Software.',
  'Both sides need to agree on the protocol version before anything else. SSH-1 is long obsolete; "SSH-2.0" is the only answer you will see today.':
    'Beide Seiten müssen sich vor allem anderen auf die Protokollversion einigen. SSH-1 ist längst veraltet; "SSH-2.0" ist heute die einzige Antwort, die man sieht.',
  'The client sends its own string at the same time without waiting; neither side has to go first.':
    'Der Client sendet seinen eigenen String gleichzeitig, ohne zu warten; keine Seite muss zuerst anfangen.',
  'As delivered to the client, after 9 routers.': 'So, wie er beim Client ankommt, nach 9 Routern.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  '203.0.113.22 to 192.0.2.50, TTL 55': '203.0.113.22 an 192.0.2.50, TTL 55',
  'Relative 1: 0 octets sent before this segment.': 'Relativ 1: vor diesem Segment 0 Oktette gesendet.',
  'Relative 1: the next octet expected from the peer.': 'Relativ 1: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '22 to 49988, [ACK, PSH]': '22 an 49988, [ACK, PSH]',
  'The server sends its string as soon as the connection is open.': 'Der Server sendet seinen String, sobald die Verbindung offen ist.',
  'SSH-2.0-OpenSSH_9.9': 'SSH-2.0-OpenSSH_9.9',

  // ---- step client-version
  'The client sends its identification string.': 'Der Client sendet seinen Identifikationsstring.',
  'From now on only binary packets follow.': 'Ab jetzt folgen nur noch binäre Pakete.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.22, TTL 64': '192.0.2.50 an 203.0.113.22, TTL 64',
  'Relative 22: the next octet expected from the peer.': 'Relativ 22: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '49988 to 22, [ACK, PSH]': '49988 an 22, [ACK, PSH]',

  // ---- step client-kexinit
  'The client lists the algorithms it supports for each purpose: key exchange, host key type, ciphers, MACs and compression, each in its order of preference.':
    'Der Client listet die Algorithmen auf, die er für jeden Zweck unterstützt: Schlüsselaustausch, Host-Key-Typ, Verschlüsselung, MACs und Kompression, jeweils in der Reihenfolge seiner Vorliebe.',
  'SSH negotiates every algorithm separately. For each category the result is the first algorithm in the client list that the server also has, so the client preference wins.':
    'SSH handelt jeden Algorithmus einzeln aus. Für jede Kategorie ist das Ergebnis der erste Algorithmus in der Liste des Clients, den auch der Server hat, also gewinnt die Vorliebe des Clients.',
  'ext-info-c and kex-strict-c-v00@openssh.com are not real algorithms but signals: the client supports extension negotiation (RFC 8308) and the strict key exchange that OpenSSH added in 2023 against the Terrapin attack.':
    'ext-info-c und kex-strict-c-v00@openssh.com sind keine echten Algorithmen, sondern Signale: Der Client unterstützt das Aushandeln von Erweiterungen (RFC 8308) und den strikten Schlüsselaustausch, den OpenSSH 2023 gegen den Terrapin-Angriff eingeführt hat.',
  'Relative 22: 21 octets sent before this segment.': 'Relativ 22: vor diesem Segment 21 Oktette gesendet.',
  '600 octets': '600 Oktette',
  'Shortened: real OpenSSH offers more algorithms here, including post-quantum hybrids such as mlkem768x25519-sha256, which it prefers. This list keeps the ones used in this example and a few alternatives.':
    'Gekürzt: Echtes OpenSSH bietet hier mehr Algorithmen an, darunter Post-Quanten-Hybride wie mlkem768x25519-sha256, die es bevorzugt. Diese Liste behält die in diesem Beispiel verwendeten und einige Alternativen.',

  // ---- step server-kexinit
  'The server sends its own lists. Both sides now compute the same choice: curve25519-sha256 for the key exchange, ssh-ed25519 for the host key, chacha20-poly1305@openssh.com as cipher in both directions, no compression.':
    'Der Server sendet seine eigenen Listen. Beide Seiten berechnen jetzt dieselbe Auswahl: curve25519-sha256 für den Schlüsselaustausch, ssh-ed25519 für den Host Key, chacha20-poly1305@openssh.com als Verschlüsselung in beiden Richtungen, keine Kompression.',
  'The server prefers RSA host keys in its list, but that does not matter: the client list decides, and ssh-ed25519 is first there.':
    'Der Server bevorzugt in seiner Liste RSA-Host-Keys, aber das spielt keine Rolle: Die Liste des Clients entscheidet, und dort steht ssh-ed25519 vorn.',
  'MAC lists are still exchanged, but chacha20-poly1305 brings its own authentication, so no separate MAC is used.':
    'MAC-Listen werden trotzdem ausgetauscht, aber chacha20-poly1305 bringt seine eigene Authentifizierung mit, also wird kein separater MAC verwendet.',
  'Relative 622: the next octet expected from the peer.': 'Relativ 622: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '584 octets': '584 Oktette',

  // ---- step ecdh-init
  'The client generates a fresh curve25519 key pair and sends the public key Q_C.':
    'Der Client erzeugt ein frisches curve25519-Schlüsselpaar und sendet den öffentlichen Schlüssel Q_C.',
  'As in TLS 1.3, both sides combine their private key with the public key of the other side and get the same shared secret, which an observer cannot compute.':
    'Wie bei TLS 1.3 kombinieren beide Seiten ihren privaten Schlüssel mit dem öffentlichen Schlüssel der anderen Seite und erhalten dasselbe gemeinsame Geheimnis, das ein Beobachter nicht berechnen kann.',
  'Relative 622: 621 octets sent before this segment.': 'Relativ 622: vor diesem Segment 621 Oktette gesendet.',
  'Relative 606: the next octet expected from the peer.': 'Relativ 606: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '48 octets': '48 Oktette',

  // ---- step ecdh-reply
  'The server sends its host key K_S, its ephemeral public key Q_S, and a signature with the host key over the exchange hash H. The client computes the shared secret and H, checks the signature, and looks up the host key in ~/.ssh/known_hosts.':
    'Der Server sendet seinen Host Key K_S, seinen ephemeren öffentlichen Schlüssel Q_S und eine Signatur mit dem Host Key über den Exchange Hash H. Der Client berechnet das gemeinsame Geheimnis und H, prüft die Signatur und sucht den Host Key in ~/.ssh/known_hosts.',
  'The signature proves that the server owns the private host key and that it saw the same version strings and KEXINITs as the client. There are no certificates by default: trust comes from the host key the client remembers.':
    'Die Signatur beweist, dass der Server den privaten Host Key besitzt und dieselben Versionsstrings und KEXINITs gesehen hat wie der Client. Standardmäßig gibt es keine Zertifikate: Das Vertrauen kommt vom Host Key, den sich der Client merkt.',
  'On the first connection the client does not know the key and asks the user to confirm its fingerprint (trust on first use). If a known server suddenly presents a different key, OpenSSH refuses with "REMOTE HOST IDENTIFICATION HAS CHANGED": either the server was reinstalled, or someone is in the middle.':
    'Bei der ersten Verbindung kennt der Client den Schlüssel nicht und bittet den Benutzer, seinen Fingerprint zu bestätigen (Trust on First Use). Zeigt ein bekannter Server plötzlich einen anderen Schlüssel, verweigert OpenSSH mit "REMOTE HOST IDENTIFICATION HAS CHANGED": Entweder wurde der Server neu installiert, oder jemand sitzt dazwischen.',
  'H of the first key exchange also becomes the session identifier, which later binds the user login to this very connection.':
    'H des ersten Schlüsselaustauschs wird außerdem zur Session-ID, die später die Anmeldung des Benutzers an genau diese Verbindung bindet.',
  'Relative 606: 605 octets sent before this segment.': 'Relativ 606: vor diesem Segment 605 Oktette gesendet.',
  'Relative 670: the next octet expected from the peer.': 'Relativ 670: das nächste Oktett, das von der Gegenseite erwartet wird.',
  '192 octets': '192 Oktette',

  // ---- step server-newkeys
  'The server announces that its next packets use the new keys.': 'Der Server kündigt an, dass seine nächsten Pakete die neuen Schlüssel verwenden.',
  'Both sides derive six values from the shared secret and H with the hash: an IV, a cipher key and an integrity key for each direction.':
    'Beide Seiten leiten mit dem Hash aus dem gemeinsamen Geheimnis und H sechs Werte ab: einen IV, einen Verschlüsselungsschlüssel und einen Integritätsschlüssel für jede Richtung.',
  'With ext-info-c in the client list, the server also sends SSH_MSG_EXT_INFO (RFC 8308) right after NEWKEYS, encrypted. It is left out here.':
    'Mit ext-info-c in der Liste des Clients sendet der Server direkt nach NEWKEYS außerdem SSH_MSG_EXT_INFO (RFC 8308), verschlüsselt. Es ist hier weggelassen.',
  'Relative 798: 797 octets sent before this segment.': 'Relativ 798: vor diesem Segment 797 Oktette gesendet.',
  '16 octets': '16 Oktette',

  // ---- step client-newkeys
  'The client also switches to the new keys. The key exchange is complete.':
    'Auch der Client wechselt zu den neuen Schlüsseln. Der Schlüsselaustausch ist abgeschlossen.',
  'Each direction switches on its own NEWKEYS, so no packet is ever ambiguous about which keys protect it.':
    'Jede Richtung wechselt mit ihrem eigenen NEWKEYS, also ist bei keinem Paket je unklar, welche Schlüssel es schützen.',
  'Strict key exchange (kex-strict) also resets the packet sequence numbers here, which closes the Terrapin attack on the sequence numbers of the unencrypted phase.':
    'Der strikte Schlüsselaustausch (kex-strict) setzt hier außerdem die Sequenznummern der Pakete zurück, was den Terrapin-Angriff auf die Sequenznummern der unverschlüsselten Phase verhindert.',
  'Relative 670: 669 octets sent before this segment.': 'Relativ 670: vor diesem Segment 669 Oktette gesendet.',
  'Relative 814: the next octet expected from the peer.': 'Relativ 814: das nächste Oktett, das von der Gegenseite erwartet wird.',

  // ---- step service-request
  'The first encrypted packet: the client asks for the service "ssh-userauth", to log in next.':
    'Das erste verschlüsselte Paket: Der Client fragt nach dem Dienst "ssh-userauth", um sich als Nächstes anzumelden.',
  'SSH is layered: the transport layer (this exchange) provides a secure channel, the authentication protocol (RFC 4252) logs the user in on top of it, and the connection protocol (RFC 4254) then opens shells, file transfers and port forwardings as channels.':
    'SSH ist geschichtet: Die Transportschicht (dieser Ablauf) stellt einen sicheren Kanal bereit, das Authentifizierungsprotokoll (RFC 4252) meldet darauf den Benutzer an, und das Verbindungsprotokoll (RFC 4254) öffnet dann Shells, Dateiübertragungen und Portweiterleitungen als Kanäle.',
  'From here on an observer sees only the sizes and timing of packets. Interactive sessions still leak typing rhythm, which is why OpenSSH adds dummy packets while you type (since version 9.5).':
    'Ab hier sieht ein Beobachter nur noch Größe und Zeitpunkt der Pakete. Interaktive Sitzungen verraten trotzdem den Tipprhythmus; deshalb fügt OpenSSH beim Tippen Dummy-Pakete ein (seit Version 9.5).',
  'Relative 686: 685 octets sent before this segment.': 'Relativ 686: vor diesem Segment 685 Oktette gesendet.',
  'The padding rule for chacha20-poly1305@openssh.com (alignment without the length field) is taken from the OpenSSH implementation.':
    'Die Padding-Regel für chacha20-poly1305@openssh.com (Ausrichtung ohne das Längenfeld) ist der Implementierung von OpenSSH entnommen.',
  'SERVICE_REQUEST "ssh-userauth" (encrypted)': 'SERVICE_REQUEST "ssh-userauth" (verschlüsselt)',

  // ---- step service-accept
  'The server accepts. Next the client authenticates the user, typically with a public key from ~/.ssh, and opens a session channel for the shell.':
    'Der Server nimmt an. Als Nächstes authentifiziert der Client den Benutzer, typischerweise mit einem öffentlichen Schlüssel aus ~/.ssh, und öffnet einen Session-Kanal für die Shell.',
  'User authentication happens inside the encrypted channel, so passwords and key signatures are never exposed.':
    'Die Authentifizierung des Benutzers findet im verschlüsselten Kanal statt, also werden Passwörter und Schlüsselsignaturen nie offengelegt.',
  'SFTP and scp run as subsystems over such a channel. That is why SFTP, despite the name, has nothing to do with FTP.':
    'SFTP und scp laufen als Subsysteme über einen solchen Kanal. Deshalb hat SFTP trotz des Namens nichts mit FTP zu tun.',
  'Relative 814: 813 octets sent before this segment.': 'Relativ 814: vor diesem Segment 813 Oktette gesendet.',
  'Relative 730: the next octet expected from the peer.': 'Relativ 730: das nächste Oktett, das von der Gegenseite erwartet wird.',
  'SERVICE_ACCEPT "ssh-userauth" (encrypted)': 'SERVICE_ACCEPT "ssh-userauth" (verschlüsselt)',
};
