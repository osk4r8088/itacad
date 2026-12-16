import type { Overlay } from '../../overlay';

// German texts of the NTP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'One request, one response, four timestamps: how a client measures its clock offset and the round-trip delay.':
    'Eine Anfrage, eine Antwort, vier Zeitstempel: wie ein Client die Abweichung seiner Uhr und die Umlaufzeit misst.',
  'A laptop whose clock is 348 ms fast asks an NTP server on the Internet for the time. The way to the server takes 11.2 ms, the way back 13.1 ms.':
    'Ein Laptop, dessen Uhr 348 ms vorgeht, fragt einen NTP-Server im Internet nach der Zeit. Der Weg zum Server dauert 11,2 ms, der Weg zurück 13,1 ms.',
  'Sending the current time is easy; knowing how old it is when it arrives is the hard part. NTP solves this with four timestamps: T1 when the request leaves the client, T2 when it arrives at the server, T3 when the response leaves the server, T4 when it arrives back at the client. T1 and T4 come from the client clock, T2 and T3 from the server clock. From them the client computes the round-trip delay and its clock offset without knowing the one-way delays, under the assumption that both directions take equally long. This example uses the minimal client request of SNTP. A full NTP client such as chrony or ntpd sends more fields filled in and polls several servers continuously, but the timestamps work the same way. Times are measured against a perfect reference clock.':
    'Die aktuelle Zeit zu senden ist leicht; schwer ist zu wissen, wie alt sie beim Ankommen ist. NTP löst das mit vier Zeitstempeln: T1, wenn die Anfrage den Client verlässt, T2, wenn sie beim Server ankommt, T3, wenn die Antwort den Server verlässt, T4, wenn sie wieder beim Client ankommt. T1 und T4 stammen von der Uhr des Clients, T2 und T3 von der Uhr des Servers. Daraus berechnet der Client die Umlaufzeit und die Abweichung seiner Uhr, ohne die Laufzeiten der einzelnen Richtungen zu kennen, unter der Annahme, dass beide Richtungen gleich lange dauern. Dieses Beispiel verwendet die minimale Client-Anfrage von SNTP. Ein vollständiger NTP-Client wie chrony oder ntpd füllt mehr Felder aus und fragt laufend mehrere Server ab, aber die Zeitstempel funktionieren genauso. Die Zeiten sind gegen eine perfekte Referenzuhr gemessen.',
  Client: 'Client',
  'Clock 348 ms fast': 'Uhr geht 348 ms vor',
  Router: 'Router',
  Internet: 'Internet',
  'NTP server': 'NTP-Server',
  'Stratum 2': 'Stratum 2',
  Uplink: 'Uplink',
  'Server LAN': 'Server-LAN',
  'Client request': 'Anfrage des Clients',
  'Server response': 'Antwort des Servers',

  // ---- step request
  'Request (T1)': 'Anfrage (T1)',
  'The client sends a 48-octet request in mode 3 (client). The only thing that matters in it is the Transmit Timestamp: the time by the client clock when the request leaves, T1. As a minimal SNTP request, all other fields are zero.':
    'Der Client sendet eine Anfrage von 48 Oktetten im Mode 3 (Client). Darin zählt nur der Transmit Timestamp: die Zeit nach der Uhr des Clients, zu der die Anfrage hinausgeht, T1. Als minimale SNTP-Anfrage sind alle anderen Felder null.',
  'The client needs to know when its request left, by its own clock, to later measure the round trip. Putting T1 into the packet lets the server echo it back, so the client does not have to remember it and can recognise the matching response.':
    'Der Client muss wissen, wann seine Anfrage nach seiner eigenen Uhr hinausging, um später den Umlauf zu messen. Steht T1 im Paket, gibt der Server es zurück, so muss der Client es sich nicht merken und kann die passende Antwort erkennen.',
  'NTP uses UDP port 123 on the server. Clients should send from a random source port (RFC 9109), which makes it harder for an off-path attacker to inject a fake response. Full clients poll every 64 to 1024 seconds.':
    'NTP verwendet auf dem Server UDP-Port 123. Clients sollten von einem zufälligen Quellport senden (RFC 9109); das erschwert es einem Angreifer außerhalb des Pfads, eine gefälschte Antwort einzuschleusen. Vollständige Clients fragen alle 64 bis 1024 Sekunden ab.',
  'The client clock is 348 ms fast, so T1 already carries that error. It does not matter: the error cancels out in the calculation, as long as the client clock runs at a steady rate during the round trip.':
    'Die Uhr des Clients geht 348 ms vor, also trägt schon T1 diesen Fehler. Das macht nichts: Der Fehler hebt sich in der Rechnung auf, solange die Uhr des Clients während des Umlaufs gleichmäßig läuft.',
  'As sent by the client.': 'So, wie der Client ihn sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to 00:00:5e:00:53:01': '00:00:5e:00:53:0a an 00:00:5e:00:53:01',
  '192.0.2.50 to 203.0.113.123, TTL 64': '192.0.2.50 an 203.0.113.123, TTL 64',
  '46233 to 123, length 56': '46233 an 123, Länge 56',
  'T1, by the client clock, which is 348 ms fast.': 'T1, nach der Uhr des Clients, die 348 ms vorgeht.',
  'NTPv4 client, stratum 0': 'NTPv4-Client, Stratum 0',

  // ---- step response
  'Response (T1 T2 T3)': 'Antwort (T1 T2 T3)',
  'The server notes the arrival time T2, builds the response in mode 4 (server), copies T1 into the Origin Timestamp, and puts the send time T3 into the Transmit Timestamp just before it goes out. When the response arrives, the client notes T4 by its own clock and computes: delay = (T4 - T1) - (T3 - T2) = 24.30 ms, offset = ((T2 - T1) + (T3 - T4)) / 2 = -348.95 ms. It corrects its clock by about 349 ms backwards.':
    'Der Server notiert die Ankunftszeit T2, baut die Antwort im Mode 4 (Server), kopiert T1 in den Origin Timestamp und schreibt die Sendezeit T3 kurz vor dem Absenden in den Transmit Timestamp. Kommt die Antwort an, notiert der Client T4 nach seiner eigenen Uhr und rechnet: delay = (T4 - T1) - (T3 - T2) = 24,30 ms, offset = ((T2 - T1) + (T3 - T4)) / 2 = -348,95 ms. Er stellt seine Uhr um etwa 349 ms zurück.',
  'With T1 to T4 the client can subtract the time the server spent and split the remaining round trip in half. It never needs to know the one-way delays, which no clock pair that is not yet synchronized could measure.':
    'Mit T1 bis T4 kann der Client die Zeit abziehen, die der Server gebraucht hat, und den verbleibenden Umlauf halbieren. Die Laufzeiten der einzelnen Richtungen muss er nie kennen; die könnte auch kein Uhrenpaar messen, das noch nicht synchron ist.',
  'The true offset is -348.00 ms; the computed one is -348.95 ms. The difference of -0.95 ms is half the asymmetry between the two directions (11.2 ms out, 13.1 ms back). The error can never be larger than half the round-trip delay, here 12.15 ms. Stratum 2 means the server follows a stratum 1 server, which has a reference clock.':
    'Die wahre Abweichung ist -348,00 ms, die berechnete -348,95 ms. Der Unterschied von -0,95 ms ist die halbe Asymmetrie zwischen den beiden Richtungen (11,2 ms hin, 13,1 ms zurück). Der Fehler kann nie größer sein als die halbe Umlaufzeit, hier 12,15 ms. Stratum 2 bedeutet, dass der Server einem Stratum-1-Server folgt, der eine Referenzuhr hat.',
  'A response whose Origin Timestamp does not match the T1 of an outstanding request is discarded; that protects against old or forged responses. An overloaded server may answer with a Kiss-o\'-Death packet (stratum 0, a code such as "RATE" in Reference ID), telling the client to poll less often.':
    'Eine Antwort, deren Origin Timestamp nicht zum T1 einer offenen Anfrage passt, wird verworfen; das schützt vor alten oder gefälschten Antworten. Ein überlasteter Server kann mit einem Kiss-o\'-Death-Paket antworten (Stratum 0, ein Code wie "RATE" in der Reference ID), das den Client auffordert, seltener abzufragen.',
  'Small offsets are not applied in one jump: NTP clients slew the clock, running it slightly faster or slower until the offset is gone, so time never goes backwards for running programs. Only offsets above the step threshold (128 ms in RFC 5905) are corrected in one step, as this one of 349 ms would be.':
    'Kleine Abweichungen werden nicht in einem Sprung übernommen: NTP-Clients ziehen die Uhr langsam nach (Slewing), indem sie sie etwas schneller oder langsamer laufen lassen, bis die Abweichung weg ist. So läuft die Zeit für laufende Programme nie rückwärts. Nur Abweichungen über der Sprunggrenze (128 ms in RFC 5905) werden in einem Schritt korrigiert, wie es bei diesen 349 ms der Fall wäre.',
  'As delivered to the client.': 'So, wie er beim Client ankommt.',
  '00:00:5e:00:53:01 to 00:00:5e:00:53:0a': '00:00:5e:00:53:01 an 00:00:5e:00:53:0a',
  'Sent with 64, ten routers on the way. The hop count is illustrative.':
    'Mit 64 gesendet, zehn Router unterwegs. Die Zahl der Hops dient nur der Veranschaulichung.',
  '203.0.113.123 to 192.0.2.50, TTL 54': '203.0.113.123 an 192.0.2.50, TTL 54',
  '123 to 46233, length 56': '123 an 46233, Länge 56',
  'Copied from the request.': 'Aus der Anfrage übernommen.',
  'Example values; they depend on the server and its upstream.': 'Beispielwerte; sie hängen vom Server und seiner Quelle ab.',
  'Address of the stratum 1 server this server follows.': 'Adresse des Stratum-1-Servers, dem dieser Server folgt.',
  'T1, copied from the Transmit Timestamp of the request.': 'T1, aus dem Transmit Timestamp der Anfrage übernommen.',
  'T2, by the server clock.': 'T2, nach der Uhr des Servers.',
  'T3, by the server clock.': 'T3, nach der Uhr des Servers.',
  'NTPv4 server, stratum 2': 'NTPv4-Server, Stratum 2',
};
