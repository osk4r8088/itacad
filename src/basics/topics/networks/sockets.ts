import type { Topic } from '../../schema';
import { MAN, POSIX } from '../os/sources';

export const sockets: Topic = {
  id: 'sockets',
  category: 'networks',
  title: 'Ports, sockets and client/server',
  level: 2,
  definition: 'A socket is the endpoint of network communication that a program gets from the operating system: bound to an IP address and a port, it is what the program reads from and writes to. A server opens a socket and waits for connections; a client opens one and connects to the server.',
  why: 'Every networked program, from a browser to a database, talks to the network through sockets. Knowing how servers listen, how clients get their ports and how the operating system tells thousands of connections apart explains errors like "address already in use" and "connection refused", and what tools like ss and netstat show.',
  sections: [
    {
      heading: 'Client and server',
      blocks: [
        {
          kind: 'text',
          text: 'Most network applications follow the client-server model. The server offers a service and waits at a known address and port; the client knows that address, starts the conversation and asks for something. A web browser is a client, the web server answers; the same machine can be a client in one conversation and a server in another.',
        },
        {
          kind: 'text',
          text: 'In a peer-to-peer system, every participant is client and server at once, and peers exchange data directly with each other. File sharing, some video calls and blockchains work this way; even then, a server often helps peers find each other.',
        },
      ],
    },
    {
      heading: 'A socket\'s life',
      blocks: [
        {
          kind: 'text',
          text: 'The operating system offers sockets through a small set of system calls, the same on Linux, macOS and Windows (where it is called Winsock).',
        },
        {
          kind: 'table',
          caption: 'The calls of a TCP server and client',
          columns: ['Call', 'Who', 'What it does'],
          rows: [
            ['socket()', 'Both', 'Creates a socket for a protocol, such as TCP over IPv4'],
            ['bind()', 'Server', 'Ties the socket to a local address and port, for example port 443 on all addresses'],
            ['listen()', 'Server', 'Marks the socket as listening; the kernel now completes TCP handshakes for it and queues the connections'],
            ['accept()', 'Server', 'Takes the next connection from the queue and returns a new socket for it'],
            ['connect()', 'Client', 'Picks a free local port, runs the TCP handshake with the server and connects the socket'],
            ['send(), recv()', 'Both', 'Write and read data; TCP turns it into segments and back'],
            ['close()', 'Both', 'Ends the connection; TCP sends FIN'],
          ],
        },
        {
          kind: 'text',
          text: 'The listening socket itself never carries data. Every accepted connection gets a socket of its own, so a web server has one listening socket on port 443 and one connected socket per client. UDP has no connections: a UDP server binds a socket and receives datagrams from anyone, with the sender\'s address attached to each.',
        },
      ],
    },
    {
      heading: 'Telling connections apart',
      blocks: [
        {
          kind: 'text',
          text: 'Thousands of clients can be connected to port 443 of one server at the same time. The operating system tells their connections apart by five values together: protocol, source address, source port, destination address and destination port. Two connections may share four of them, but never all five.',
        },
        {
          kind: 'table',
          caption: 'Three connections to one web server at 192.0.2.10',
          columns: ['Client', 'Client port', 'Server', 'Server port'],
          rows: [
            ['198.51.100.7', '50122', '192.0.2.10', '443'],
            ['198.51.100.7', '50123', '192.0.2.10', '443'],
            ['203.0.113.44', '50122', '192.0.2.10', '443'],
          ],
        },
        {
          kind: 'text',
          text: 'The client port is an ephemeral port: the operating system picks a free one from a dynamic range for each new connection and releases it afterwards. IANA defines 49152 to 65535 as the dynamic range; Windows uses it, Linux uses 32768 to 60999 by default.',
        },
      ],
    },
    {
      heading: 'Port ranges and errors',
      blocks: [
        {
          kind: 'table',
          caption: 'Port ranges (RFC 6335)',
          columns: ['Range', 'Name', 'Used for'],
          rows: [
            ['0 to 1023', 'System (well-known) ports', 'Standard services: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS; binding to them needs administrator rights on Unix-like systems'],
            ['1024 to 49151', 'User (registered) ports', 'Services registered with IANA, such as 3306 for MySQL or 5432 for PostgreSQL'],
            ['49152 to 65535', 'Dynamic (private) ports', 'Ephemeral client ports; never assigned to services'],
          ],
        },
        {
          kind: 'list',
          items: [
            'Connection refused: the host is reachable, but no socket listens on that port, so the kernel answers the SYN with a RST.',
            'Connection timed out: no answer at all, usually because a firewall drops the packets or the host is down.',
            'Address already in use: another socket is already bound to that address and port, often the same server still running, or an old connection in TIME-WAIT.',
          ],
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A server needs a separate port for each client.', truth: 'All clients connect to the same server port. Each connection differs in the client address and client port, and the server gets a separate socket per connection from accept().' },
    { myth: 'Closing a port in the firewall stops the program from listening.', truth: 'The program still listens; the firewall only drops packets before they reach it. Locally, ss or netstat still shows the socket in LISTEN.' },
    { myth: 'A port is open because a program runs on the machine.', truth: 'A port is only open while a socket is bound to it and listening. A program that has not called listen(), or listens only on 127.0.0.1, cannot be reached from the network.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ss -tlnp', shows: 'Listening TCP sockets with address, port and the program that owns them (-p needs root for other users\' programs).' },
      { os: 'Linux', command: 'ss -tn', shows: 'Established TCP connections: local and peer address and port of each.' },
      { os: 'Linux', command: 'cat /proc/sys/net/ipv4/ip_local_port_range', shows: 'The range from which ephemeral ports are picked.' },
      { os: 'Windows', command: 'netstat -ano', shows: 'All connections and listening ports with the process ID of the owner.' },
      { os: 'Windows', command: 'Get-NetTCPConnection -State Listen', shows: 'Listening TCP sockets (PowerShell).' },
      { os: 'macOS', command: 'lsof -nP -iTCP -sTCP:LISTEN', shows: 'Listening TCP sockets with the program that owns them.' },
    ],
    numbers: [
      { label: 'Linux ephemeral port range', value: '32768 to 60999', note: 'the default; adjustable' },
      { label: 'IANA dynamic range', value: '49152 to 65535', note: 'used by Windows' },
    ],
    examples: [
      'A development server started twice fails the second time with "address already in use", because the first one still holds the port.',
      'A database that listens only on 127.0.0.1 is reachable by programs on the same machine but not from the network, which is often exactly what is wanted.',
    ],
  },
  terms: [
    { term: 'Socket', definition: 'The endpoint of network communication that the operating system gives a program, bound to an address and a port.' },
    { term: 'Client-server model', definition: 'A way of building network applications in which a server waits for requests and clients start the conversation.' },
    { term: 'Peer-to-peer', definition: 'A design in which every participant acts as client and server and exchanges data directly with the others.' },
    { term: 'Ephemeral port', definition: 'A temporary port the operating system picks from a dynamic range for the client side of a connection.' },
    { term: 'Five-tuple', definition: 'Protocol, source address, source port, destination address and destination port: the values that identify one connection.' },
    { term: 'Listening socket', definition: 'A server socket that waits for incoming connections and creates a new socket for each one it accepts.' },
  ],
  related: [{ topic: 'addresses' }, { topic: 'processes' }, { topic: 'kernel' }, { protocol: 'tcp' }, { protocol: 'udp' }, { entry: 'ports' }, { entry: 'tcp-states' }],
  sources: [
    POSIX('socket(), bind(), listen(), accept(), connect()'),
    MAN('socket', 7, 'Linux socket interface'),
    MAN('tcp', 7, 'ip_local_port_range and TCP sockets on Linux'),
    { rfc: 6335, section: '6', note: 'system, user and dynamic port ranges' },
    { rfc: 9293, section: '3.3.2', note: 'connection states, LISTEN and TIME-WAIT' },
    { rfc: 9293, section: '3.10.7.1', note: 'a SYN to a closed port is answered with RST' },
    { spec: 'Microsoft Learn: The default dynamic port range for TCP/IP has changed', url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/default-dynamic-port-range-tcpip-chang', note: '49152 to 65535 since Windows Vista and Windows Server 2008' },
  ],
  quiz: [
    {
      id: 'many-clients',
      prompt: 'A web server has 500 clients connected to port 443. How many listening sockets does it have on that port?',
      options: ['500', 'One, plus one connected socket per client', 'None, listening ends when a client connects', '443'],
      answer: 1,
      explanation: 'One socket listens on port 443. Every connection that accept() takes from the queue gets a socket of its own.',
    },
    {
      id: 'tuple',
      prompt: 'Two connections come from the same client address to the same server address and port. What tells them apart?',
      options: ['The MAC address', 'The client port', 'The TTL', 'Nothing, this is not possible'],
      answer: 1,
      explanation: 'Each connection gets its own ephemeral client port, so the five-tuple differs in the source port.',
    },
    {
      id: 'refused',
      prompt: 'A client gets "connection refused" when it connects to a server. What does that tell you?',
      options: ['The server is switched off', 'A firewall dropped the packets', 'The host answered, but nothing listens on that port', 'DNS failed'],
      answer: 2,
      explanation: 'Refused means the host sent a RST in reply to the SYN: it is reachable, but no socket listens on that port. A dropped packet or a host that is down gives a timeout instead.',
    },
    {
      id: 'range',
      prompt: 'Which port range does IANA reserve for ephemeral client ports?',
      options: ['0 to 1023', '1024 to 49151', '49152 to 65535', '32768 to 60999'],
      answer: 2,
      explanation: 'RFC 6335 defines 49152 to 65535 as the dynamic range. 32768 to 60999 is the default on Linux, which does not follow it.',
    },
  ],
};
