import type { Overlay } from '../../overlay';

// German texts of the STP exchange, keyed by the English text (see overlay.ts).
export const de: Overlay = {
  // ---- exchange
  'Three switches in a triangle: a broadcast storm without STP, the root election, a blocked port, and recovery after a link failure.':
    'Drei Switches im Dreieck: ein Broadcast-Sturm ohne STP, die Wahl der Root, ein blockierter Port und die Erholung nach einem Leitungsausfall.',
  'Three switches are connected in a triangle of 1 Gbit/s links for redundancy. Without Spanning Tree a single broadcast circles forever. With it, the switches elect a root, block one port, and unblock it when a link fails.':
    'Drei Switches sind zur Redundanz in einem Dreieck aus Leitungen mit 1 Gbit/s verbunden. Ohne Spanning Tree kreist ein einziger Broadcast für immer. Mit Spanning Tree wählen die Switches eine Root, blockieren einen Port und geben ihn frei, wenn eine Leitung ausfällt.',
  'Redundant links between switches create loops, and Ethernet has nothing like a TTL to stop a looping frame. The Spanning Tree Protocol lets switches agree on a loop-free tree: they elect a root bridge, every switch keeps its best path to the root, and ports that would close a loop are blocked. When a link fails, a blocked port takes over.\n\nThis exchange uses classic STP to show the timers; the last step explains how Rapid STP shortens recovery.':
    'Redundante Leitungen zwischen Switches erzeugen Schleifen, und Ethernet hat nichts wie eine TTL, das einen kreisenden Frame stoppt. Mit dem Spanning Tree Protocol einigen sich Switches auf einen schleifenfreien Baum: Sie wählen eine Root Bridge, jeder Switch behält seinen besten Weg zur Root, und Ports, die eine Schleife schließen würden, werden blockiert. Fällt eine Leitung aus, übernimmt ein blockierter Port.\n\nDieser Ablauf verwendet klassisches STP, um die Timer zu zeigen; der letzte Schritt erklärt, wie Rapid STP die Erholung verkürzt.',
  'Switch 1': 'Switch 1',
  'Bridge ID 32768/00:00:5e:00:53:11': 'Bridge ID 32768/00:00:5e:00:53:11',
  'Switch 2': 'Switch 2',
  'Bridge ID 32768/00:00:5e:00:53:12; PC B on port 3': 'Bridge ID 32768/00:00:5e:00:53:12; PC B an Port 3',
  'Switch 3': 'Switch 3',
  'Bridge ID 32768/00:00:5e:00:53:13': 'Bridge ID 32768/00:00:5e:00:53:13',
  'Port 3': 'Port 3',
  'Looping frames': 'Kreisende Frames',
  BPDUs: 'BPDUs',
  'Data on the tree': 'Daten auf dem Baum',
  'Dropped at a blocked port': 'An einem blockierten Port verworfen',
  'Without STP': 'Ohne STP',
  'A broadcast circles the triangle and MAC tables flap.': 'Ein Broadcast kreist im Dreieck, und die MAC-Tabellen springen hin und her.',
  Election: 'Wahl',
  'BPDUs elect the root and decide each port\'s role.': 'BPDUs wählen die Root und legen die Rolle jedes Ports fest.',
  'Loop-free': 'Schleifenfrei',
  'One blocked port turns the triangle into a tree.': 'Ein blockierter Port macht aus dem Dreieck einen Baum.',
  'Link failure': 'Leitungsausfall',
  'The blocked port takes over after the STP timers.': 'Der blockierte Port übernimmt nach Ablauf der STP-Timer.',

  // ---- step storm-1
  Broadcast: 'Broadcast',
  'The three switches are connected in a triangle, for redundancy, and Spanning Tree is off. PC A broadcasts an ARP request. Switch 1 floods it to all other ports: to switch 2 and to switch 3.':
    'Die drei Switches sind zur Redundanz im Dreieck verbunden, und Spanning Tree ist aus. PC A sendet eine ARP-Anfrage als Broadcast. Switch 1 flutet sie an alle anderen Ports: an Switch 2 und an Switch 3.',
  'A switch must flood broadcasts to every port except the one they came in on. That is correct, until the ports lead back to each other.':
    'Ein Switch muss Broadcasts an jeden Port fluten außer dem, auf dem sie hereinkamen. Das ist richtig, bis die Ports wieder zueinander führen.',
  'As sent by PC A.': 'So, wie PC A ihn sendet.',
  '8 octets for synchronization': '8 Oktette zur Synchronisation',
  '00:00:5e:00:53:0a to ff:ff:ff:ff:ff:ff': '00:00:5e:00:53:0a an ff:ff:ff:ff:ff:ff',
  'Who has 192.0.2.20? Tell 192.0.2.10': 'Who has 192.0.2.20? Tell 192.0.2.10',
  'SW1: PC A is at': 'SW1: PC A ist an',

  // ---- step storm-2
  'Copy flooded on': 'Kopie weitergeflutet',
  'Switch 3 floods its copy too, to switch 2. Switch 2 now receives PC A\'s broadcast twice, on two different ports, and each time it learns PC A\'s MAC address on the port the frame arrived on. Its MAC table entry for PC A jumps between ports.':
    'Switch 3 flutet seine Kopie ebenfalls weiter, an Switch 2. Switch 2 empfängt den Broadcast von PC A jetzt zweimal, auf zwei verschiedenen Ports, und lernt die MAC-Adresse von PC A jedes Mal auf dem Port, auf dem der Frame ankam. Sein MAC-Tabelleneintrag für PC A springt zwischen den Ports.',
  'MAC learning assumes every address is reachable through exactly one port. In a loop that assumption breaks: unicast frames to PC A may now go the wrong way.':
    'MAC-Lernen setzt voraus, dass jede Adresse über genau einen Port erreichbar ist. In einer Schleife bricht diese Annahme: Unicast-Frames an PC A können jetzt in die falsche Richtung gehen.',
  'On the link between switch 3 and switch 2: the same frame, unchanged.':
    'Auf der Leitung zwischen Switch 3 und Switch 2: derselbe Frame, unverändert.',
  'SW2: PC A is at': 'SW2: PC A ist an',

  // ---- step storm-3
  'Back to the start': 'Zurück zum Anfang',
  'Switch 2 floods the copy it got from switch 3 on to switch 1, which floods it again to switch 3 and to PC A. The frame circles the triangle in both directions, and every switch multiplies it.':
    'Switch 2 flutet die Kopie, die er von Switch 3 bekam, weiter an Switch 1, der sie wieder an Switch 3 und an PC A flutet. Der Frame kreist in beiden Richtungen um das Dreieck, und jeder Switch vervielfacht ihn.',
  'Ethernet has no hop limit: unlike the IP TTL, nothing in the frame changes or runs out on the way. A looped broadcast circles until a link is cut, at full line rate.':
    'Ethernet hat kein Hop-Limit: Anders als bei der IP-TTL ändert sich unterwegs nichts im Frame, und nichts läuft ab. Ein Broadcast in einer Schleife kreist mit voller Leitungsrate, bis eine Leitung getrennt wird.',
  'Even switch 1 now believes PC A is behind switch 2. Frames for PC A go round the loop instead of to its port.':
    'Selbst Switch 1 glaubt jetzt, PC A liege hinter Switch 2. Frames für PC A laufen durch die Schleife statt an seinen Port.',
  'Within seconds the copies fill every link, the switches\' CPUs and every host that has to process the broadcasts: a broadcast storm. Spanning Tree exists to prevent exactly this, by keeping redundant links but switching some of their ports off.':
    'Innerhalb von Sekunden füllen die Kopien jede Leitung, die CPUs der Switches und jeden Host, der die Broadcasts verarbeiten muss: ein Broadcast-Sturm. Genau das soll Spanning Tree verhindern, indem es redundante Leitungen behält, aber einige ihrer Ports abschaltet.',
  'On the link from switch 2 back to switch 1.': 'Auf der Leitung von Switch 2 zurück zu Switch 1.',

  // ---- step bpdu-root
  'BPDU: I am root': 'BPDU: Ich bin Root',
  'Now Spanning Tree is on. Every switch starts by claiming to be the root and sends Configuration BPDUs to the Spanning Tree multicast address 01:80:c2:00:00:00. Switch 1 has the lowest bridge identifier: all three have the default priority 32768, so the MAC address decides, and 00:00:5e:00:53:11 is the lowest.':
    'Jetzt ist Spanning Tree an. Jeder Switch behauptet zuerst, die Root zu sein, und sendet Configuration BPDUs an die Spanning-Tree-Multicast-Adresse 01:80:c2:00:00:00. Switch 1 hat die niedrigste Bridge-ID: Alle drei haben die Standardpriorität 32768, also entscheidet die MAC-Adresse, und 00:00:5e:00:53:11 ist die niedrigste.',
  'The root bridge is the center of the tree: every other switch keeps the best path to it and blocks the rest. The election needs no configuration; everybody compares the same numbers and comes to the same result.':
    'Die Root Bridge ist der Mittelpunkt des Baums: Jeder andere Switch behält den besten Weg zu ihr und blockiert den Rest. Die Wahl braucht keine Konfiguration; alle vergleichen dieselben Zahlen und kommen zum selben Ergebnis.',
  'Administrators set a lower priority on the switch that should be root, usually a core switch, instead of leaving the choice to the lowest MAC address.':
    'Administratoren setzen auf dem Switch, der Root sein soll, meist einem Core-Switch, eine niedrigere Priorität, statt die Wahl der niedrigsten MAC-Adresse zu überlassen.',
  'BPDUs use the old IEEE 802.3 frame format: a length (38) instead of an EtherType, and an LLC header with SAP 0x42. Switches never forward frames to 01:80:c2:00:00:00; they consume them.':
    'BPDUs verwenden das alte Frame-Format von IEEE 802.3: eine Länge (38) statt eines EtherTypes und einen LLC-Header mit SAP 0x42. Switches leiten Frames an 01:80:c2:00:00:00 nie weiter; sie verarbeiten sie selbst.',
  'On the link to switch 2.': 'Auf der Leitung zu Switch 2.',
  'Switches send BPDUs from the MAC address of the sending port; the bridge address is shown here to keep the example readable.':
    'Switches senden BPDUs von der MAC-Adresse des sendenden Ports; hier ist die Bridge-Adresse gezeigt, damit das Beispiel lesbar bleibt.',
  '00:00:5e:00:53:11 to 01:80:c2:00:00:00': '00:00:5e:00:53:11 an 01:80:c2:00:00:00',
  'Spanning Tree, SAP 0x42': 'Spanning Tree, SAP 0x42',
  'Root 32768/0/00:00:5e:00:53:11, cost 0, from 32768/0/00:00:5e:00:53:11': 'Root 32768/0/00:00:5e:00:53:11, Kosten 0, von 32768/0/00:00:5e:00:53:11',
  'On the link to switch 3.': 'Auf der Leitung zu Switch 3.',
  'Root bridge': 'Root Bridge',

  // ---- step bpdu-sw2
  'BPDU from SW2': 'BPDU von SW2',
  'Switch 2 has accepted switch 1 as root. Its port to switch 1 is its root port, the port with the best path to the root, at cost 20,000. On its other links it now passes the root\'s information on, with its own cost and its own bridge identifier.':
    'Switch 2 hat Switch 1 als Root akzeptiert. Sein Port zu Switch 1 ist sein Root Port, der Port mit dem besten Weg zur Root, mit Kosten 20.000. Auf seinen anderen Leitungen gibt er die Informationen der Root jetzt weiter, mit seinen eigenen Kosten und seiner eigenen Bridge-ID.',
  'Root Path Cost tells the neighbor how far the sender is from the root. A switch adds the cost of the port it received the BPDU on to get its own distance.':
    'Root Path Cost sagt dem Nachbarn, wie weit der Sender von der Root entfernt ist. Ein Switch addiert die Kosten des Ports, auf dem er die BPDU empfangen hat, und erhält so seine eigene Entfernung.',
  'Message Age is 1 second: one switch has relayed the information. If it grows beyond Max Age (20 s), the information is dropped.':
    'Message Age ist 1 Sekunde: Ein Switch hat die Information weitergegeben. Wächst sie über Max Age (20 s), wird die Information verworfen.',
  'On the link between switch 2 and switch 3.': 'Auf der Leitung zwischen Switch 2 und Switch 3.',
  '00:00:5e:00:53:12 to 01:80:c2:00:00:00': '00:00:5e:00:53:12 an 01:80:c2:00:00:00',
  'Root 32768/0/00:00:5e:00:53:11, cost 20000, from 32768/0/00:00:5e:00:53:12':
    'Root 32768/0/00:00:5e:00:53:11, Kosten 20000, von 32768/0/00:00:5e:00:53:12',
  'SW2 ports': 'Ports von SW2',

  // ---- step bpdu-sw3
  'BPDU from SW3': 'BPDU von SW3',
  'Switch 3 sends the same kind of BPDU to switch 2: root switch 1, cost 20,000. Both sides of the link between switch 2 and switch 3 are equally far from the root, so the next field decides: the bridge identifier. Switch 2 is lower, so its port is the designated port for this link. Switch 3\'s port is neither its root port nor designated: it blocks.':
    'Switch 3 sendet dieselbe Art BPDU an Switch 2: Root Switch 1, Kosten 20.000. Beide Seiten der Leitung zwischen Switch 2 und Switch 3 sind gleich weit von der Root entfernt, also entscheidet das nächste Feld: die Bridge-ID. Switch 2 hat die niedrigere, also ist sein Port der Designated Port für diese Leitung. Der Port von Switch 3 ist weder Root Port noch Designated Port: Er blockiert.',
  'Every link gets exactly one designated port, the one closest to the root, which forwards traffic onto it. Ports that are neither root nor designated stop forwarding. Here that cuts the triangle into a tree: the loop is gone.':
    'Jede Leitung bekommt genau einen Designated Port, den der Root am nächsten gelegenen, der Verkehr auf die Leitung weiterleitet. Ports, die weder Root noch Designated sind, leiten nicht mehr weiter. Hier zerschneidet das das Dreieck zu einem Baum: Die Schleife ist weg.',
  'The blocked port still receives BPDUs, so it notices when it is needed. It sends none, and it neither learns addresses nor forwards frames.':
    'Der blockierte Port empfängt weiterhin BPDUs, so merkt er, wenn er gebraucht wird. Er sendet keine, lernt keine Adressen und leitet keine Frames weiter.',
  'The comparison order is fixed: root identifier, root path cost, sender bridge identifier, sender port identifier. The first difference decides.':
    'Die Reihenfolge des Vergleichs ist fest: Root-ID, Root Path Cost, Bridge-ID des Senders, Port-ID des Senders. Der erste Unterschied entscheidet.',
  'On the link between switch 3 and switch 2.': 'Auf der Leitung zwischen Switch 3 und Switch 2.',
  '00:00:5e:00:53:13 to 01:80:c2:00:00:00': '00:00:5e:00:53:13 an 01:80:c2:00:00:00',
  'Root 32768/0/00:00:5e:00:53:11, cost 20000, from 32768/0/00:00:5e:00:53:13':
    'Root 32768/0/00:00:5e:00:53:11, Kosten 20000, von 32768/0/00:00:5e:00:53:13',
  'SW3 ports': 'Ports von SW3',

  // ---- step tree-broadcast
  'PC A broadcasts again. Switch 1 floods it to switch 2 and switch 3, as before.':
    'PC A sendet wieder einen Broadcast. Switch 1 flutet ihn wie zuvor an Switch 2 und Switch 3.',
  'Spanning Tree changes nothing for the hosts and nothing about flooding: it only decides which switch ports take part.':
    'Spanning Tree ändert nichts für die Hosts und nichts am Fluten: Es entscheidet nur, welche Switch-Ports mitmachen.',

  // ---- step tree-blocked
  'Dropped at blocked port': 'Am blockierten Port verworfen',
  'Switch 2 floods its copy towards switch 3, but switch 3\'s port on this link is blocking and drops it. Switch 3 already has its copy, directly from switch 1. Every host gets the broadcast exactly once.':
    'Switch 2 flutet seine Kopie in Richtung Switch 3, aber der Port von Switch 3 auf dieser Leitung blockiert und verwirft sie. Switch 3 hat seine Kopie schon, direkt von Switch 1. Jeder Host bekommt den Broadcast genau einmal.',
  'The link is not shut down; only one of its ports discards data frames. It stays ready to take over.':
    'Die Leitung ist nicht abgeschaltet; nur einer ihrer Ports verwirft Datenframes. Sie bleibt bereit, einzuspringen.',
  'On the link from switch 2 to switch 3, before switch 3\'s blocked port.':
    'Auf der Leitung von Switch 2 zu Switch 3, vor dem blockierten Port von Switch 3.',

  // ---- step failure-bpdu
  'BPDU, link SW1-SW3 down': 'BPDU, Leitung SW1-SW3 aus',
  'The link between switch 1 and switch 3 fails. Switch 3 loses its root port. Its blocked port still hears switch 2\'s BPDUs: the root is reachable through switch 2 at cost 20,000 + 20,000. That port becomes the new root port.':
    'Die Leitung zwischen Switch 1 und Switch 3 fällt aus. Switch 3 verliert seinen Root Port. Sein blockierter Port hört weiterhin die BPDUs von Switch 2: Die Root ist über Switch 2 mit Kosten 20.000 + 20.000 erreichbar. Dieser Port wird der neue Root Port.',
  'The redundant link was kept for exactly this case. But classic STP does not trust the new topology at once: a port first spends Forward Delay (15 s) listening, then 15 s learning addresses, before it forwards.':
    'Genau für diesen Fall wurde die redundante Leitung behalten. Aber klassisches STP traut der neuen Topologie nicht sofort: Ein Port verbringt zuerst Forward Delay (15 s) mit Zuhören, dann 15 s mit dem Lernen von Adressen, bevor er weiterleitet.',
  'Here switch 3 noticed the failure immediately, because its own link went down: 30 seconds until forwarding. If a failure is only noticed by missing BPDUs, Max Age (20 s) passes first: up to 50 seconds without connectivity.':
    'Hier hat Switch 3 den Ausfall sofort bemerkt, weil seine eigene Leitung ausgefallen ist: 30 Sekunden bis zum Weiterleiten. Wird ein Ausfall nur an fehlenden BPDUs bemerkt, vergeht zuerst Max Age (20 s): bis zu 50 Sekunden ohne Verbindung.',
  'Switch 3 also reports the change towards the root with a Topology Change Notification BPDU; the root then sets the Topology Change flag, and all switches age out their MAC tables quickly, because addresses may now be behind different ports. Those messages are left out here.':
    'Switch 3 meldet die Änderung außerdem mit einer Topology Change Notification BPDU in Richtung Root; die Root setzt daraufhin das Topology-Change-Flag, und alle Switches lassen ihre MAC-Tabellen schnell altern, weil Adressen jetzt hinter anderen Ports liegen können. Diese Nachrichten sind hier weggelassen.',

  // ---- step failure-forward
  'Broadcast reaches SW3 again': 'Broadcast erreicht SW3 wieder',
  'Thirty seconds after the failure, switch 3\'s new root port forwards. PC A\'s broadcast reaches switch 3 the long way round, through switch 2.':
    'Dreißig Sekunden nach dem Ausfall leitet der neue Root Port von Switch 3 weiter. Der Broadcast von PC A erreicht Switch 3 auf dem langen Weg, über Switch 2.',
  'The tree has been rebuilt without the failed link, and it is still loop-free.':
    'Der Baum wurde ohne die ausgefallene Leitung neu aufgebaut und ist weiterhin schleifenfrei.',
  'Rapid Spanning Tree (802.1w, today part of 802.1D-2004 and 802.1Q) removes most of this waiting. Switch 3 already knows its blocked port as an alternate port, a ready-made replacement for the root port, and switches to it at once; designated ports agree with their neighbor through a proposal and agreement handshake instead of timers. Recovery takes well under a second. RSTP sends BPDUs with version 2 and uses the flag bits for port roles; it is the default on modern switches.':
    'Rapid Spanning Tree (802.1w, heute Teil von 802.1D-2004 und 802.1Q) beseitigt den Großteil dieses Wartens. Switch 3 kennt seinen blockierten Port bereits als Alternate Port, einen fertigen Ersatz für den Root Port, und wechselt sofort zu ihm; Designated Ports einigen sich mit ihrem Nachbarn über einen Proposal-Agreement-Handshake statt über Timer. Die Erholung dauert deutlich unter einer Sekunde. RSTP sendet BPDUs mit Version 2 und nutzt die Flag-Bits für die Port-Rollen; auf modernen Switches ist es die Voreinstellung.',
  'On the link from switch 2 to switch 3, now forwarding.': 'Auf der Leitung von Switch 2 zu Switch 3, jetzt weiterleitend.',
};
