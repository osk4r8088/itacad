import type { Topic } from '../../schema';
import { MAN, OSTEP, POSIX } from './sources';

export const processes: Topic = {
  id: 'processes',
  category: 'os',
  title: 'Processes and threads',
  level: 1,
  definition: 'A process is a program in execution: its code and data in memory, its open files and its current state. A thread is one sequence of execution inside a process; a process has at least one and can have many.',
  why: 'A hanging application, a server that uses all cores, a service that will not stop: all of this is about processes. Knowing how they are created, scheduled and ended is the base for reading tools like ps and top and for understanding why programs with several threads are both faster and harder to get right.',
  sections: [
    {
      heading: 'Program and process',
      blocks: [
        {
          kind: 'text',
          text: 'A program is a file on disk. When it is started, the kernel creates a process: it sets up memory for it, loads the code, opens the standard input and output, and begins executing. The same program can run as many processes at once, each with its own memory and state; three open terminal windows are three processes of the same shell.',
        },
        {
          kind: 'text',
          text: 'The kernel gives every process a number, the process ID (PID), and keeps a record for it: its memory layout, its open files, the user it belongs to, its parent process, and the contents of the processor registers whenever it is not running.',
        },
      ],
    },
    {
      heading: 'Sharing the processor',
      blocks: [
        {
          kind: 'text',
          text: 'A computer runs hundreds of processes on a handful of cores. Most of the time most of them wait: for a key press, a network packet, a timer. A process is in one of three basic states.',
        },
        {
          kind: 'table',
          caption: 'States of a process',
          columns: ['State', 'Meaning', 'Leaves the state when'],
          rows: [
            ['Running', 'Its instructions are executing on a core', 'Its time is up, or it has to wait for something'],
            ['Ready', 'It could run, but no core is free', 'The scheduler picks it'],
            ['Blocked (waiting)', 'It waits for an event such as input or a finished disk read', 'The event happens; it becomes ready'],
          ],
        },
        {
          kind: 'text',
          text: 'The scheduler is the part of the kernel that decides which ready process runs next on which core. It lets each one run for a short time and then, driven by the timer interrupt, takes the core away again and gives it to the next. Replacing one process on a core by another is a context switch: the kernel saves the registers of the first and loads those of the second. Because this happens many times per second, everything seems to run at once.',
        },
        {
          kind: 'figure',
          figure: 'scheduler-timeline',
          caption: 'Four processes share the processor in round robin. Each runs for at most one time slice, gives the core up early when it has to wait, and joins the queue again when its wait is over. Step through the ticks, or change the slice and the number of cores.',
        },
      ],
    },
    {
      heading: 'Birth and end',
      blocks: [
        {
          kind: 'text',
          text: 'Every process is started by another one, its parent. On Unix systems this takes two steps. The system call fork creates a copy of the calling process, the child. The child then usually calls exec, which replaces its program with a new one. A shell starts every command this way. Windows does both in one call, CreateProcess.',
        },
        {
          kind: 'text',
          text: 'Processes thus form a tree. Its root is the first process the kernel starts, with PID 1 (on most Linux systems systemd), which starts all services.',
        },
        {
          kind: 'text',
          text: 'A process ends by itself with an exit status, a small number where 0 means success, or it is ended by a signal. Signals are short notices the kernel delivers to a process. SIGTERM asks it to stop; the process can catch the signal, save its work and exit. SIGKILL cannot be caught: the kernel removes the process at once. That is why the polite signal comes first.',
        },
        {
          kind: 'text',
          text: 'After a process has ended, the kernel keeps its exit status until the parent has read it. A process in this state is a zombie: it uses no memory or CPU, only an entry in the process table. Zombies that stay point to a parent that does not collect its children.',
        },
      ],
    },
    {
      heading: 'Threads',
      blocks: [
        {
          kind: 'text',
          text: 'Processes are isolated from each other: one cannot see the memory of another. Threads are several executions inside the same process. They share its memory and open files; each has only its own stack and its own set of registers. The scheduler treats every thread separately, so a process with eight threads can use eight cores at once.',
        },
        {
          kind: 'table',
          caption: 'Process and thread compared',
          columns: ['', 'Separate processes', 'Threads of one process'],
          rows: [
            ['Memory', 'Each its own', 'Shared'],
            ['A crash', 'Ends one process', 'Ends the whole process with all its threads'],
            ['Exchanging data', 'Through the kernel: pipes, sockets, files', 'Directly, through shared variables'],
            ['Creating and switching', 'More expensive', 'Cheaper'],
          ],
        },
        {
          kind: 'text',
          text: 'Shared memory is fast and dangerous. If two threads change the same data at the same moment, the result depends on which one is a little quicker; this is a race condition. Threads therefore protect shared data with locks, and forgetting one, or taking two in the wrong order, causes faults that show up only now and then.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A program and a process are the same thing.', truth: 'A program is a file; a process is one running instance of it with its own memory and state. One program can run as many processes at once.' },
    { myth: 'More threads always make a program faster.', truth: 'Only if the work can be split and there are free cores. Threads that wait for the same lock or the same disk gain nothing, and coordinating them costs time.' },
    { myth: 'kill -9 is the normal way to stop a process.', truth: 'SIGKILL gives the process no chance to save data or remove temporary files. The normal way is SIGTERM, which a plain kill sends; SIGKILL is for processes that do not react.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'ps -eo pid,ppid,stat,nlwp,comm | head -20', shows: 'Processes with their PID, the PID of the parent, state (R running, S sleeping, Z zombie), number of threads and name.' },
      { os: 'Linux', command: 'pstree -p | head -30', shows: 'The process tree from PID 1 downwards (psmisc package).' },
      { os: 'Linux', command: 'top', shows: 'The processes that use the most CPU, updated live; the load of every core appears after pressing 1.' },
      { os: 'Linux', command: 'kill -TERM 1234', shows: 'Sends SIGTERM to the process with PID 1234, asking it to stop.' },
      { os: 'Windows', command: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Id, ProcessName, CPU, @{n="Threads";e={$_.Threads.Count}}', shows: 'The ten processes with the most CPU time, with their ID and number of threads (PowerShell).' },
      { os: 'macOS', command: 'ps -axo pid,ppid,state,comm | head -20', shows: 'Processes with PID, parent PID, state and name.' },
    ],
    numbers: [
      { label: 'PID of the first process', value: '1', note: 'on Linux usually systemd; on macOS launchd' },
      { label: 'Exit status for success', value: '0', note: 'any other value signals an error' },
      { label: 'Signal numbers of SIGKILL and SIGTERM', value: '9 and 15' },
    ],
    examples: [
      'A web browser runs every tab as its own process: a crashing page takes down one tab, not the browser.',
      'A script that checks $? after a command reads the exit status of the process that just ended.',
    ],
  },
  terms: [
    { term: 'Process', definition: 'A program in execution, with its own memory, open files and state.' },
    { term: 'Thread', definition: 'One sequence of execution inside a process. Threads of a process share its memory.' },
    { term: 'Process ID (PID)', definition: 'The number by which the kernel identifies a process.' },
    { term: 'Scheduler', definition: 'The part of the kernel that decides which process or thread runs on which core, and for how long.' },
    { term: 'Context switch', definition: 'Replacing the process or thread running on a core by another: saving the registers of one and loading those of the other.' },
    { term: 'Signal', definition: 'A notice the kernel delivers to a process, for example the request to terminate.' },
    { term: 'Zombie process', definition: 'A process that has ended but whose exit status the parent has not collected yet.' },
    { term: 'Race condition', definition: 'A fault where the result depends on the timing of threads or processes that use the same data.' },
  ],
  related: [{ topic: 'concurrency' }, { topic: 'kernel' }, { topic: 'cpu' }, { topic: 'virtual-memory' }],
  sources: [
    OSTEP('4 (the process)', 'cpu-intro.pdf'),
    OSTEP('5 (process API: fork, exec, wait)', 'cpu-api.pdf'),
    OSTEP('7 (scheduling)', 'cpu-sched.pdf'),
    { spec: 'The Linux kernel documentation: EEVDF Scheduler', url: 'https://docs.kernel.org/scheduler/sched-eevdf.html', note: 'Linux began moving from CFS to EEVDF in version 6.6' },
    OSTEP('26 (concurrency and threads)', 'threads-intro.pdf'),
    POSIX('fork, exec, wait, kill; signals SIGTERM and SIGKILL'),
    MAN('signal', 7, 'signal numbers and which signals cannot be caught'),
    { spec: 'Apple: launchd(8) manual page', url: 'https://opensource.apple.com/source/launchd/launchd-442.21/man/launchd.8.auto.html', note: 'launchd runs as the first process on macOS' },
    { spec: 'Microsoft Learn: Processes and Threads', url: 'https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads', note: 'CreateProcess' },
  ],
  quiz: [
    {
      id: 'states',
      prompt: 'A process has called read on a network connection and no data has arrived yet. In which state is it?',
      options: ['Running', 'Ready', 'Blocked', 'Zombie'],
      answer: 2,
      explanation: 'It waits for an event and needs no processor until then. When data arrives, the kernel makes it ready again.',
    },
    {
      id: 'threads',
      prompt: 'What do two threads of the same process share?',
      options: ['Nothing', 'The stack', 'The memory and open files of the process', 'The processor registers'],
      answer: 2,
      explanation: 'Threads live in the same address space and use the same open files. Each has its own stack and its own registers.',
    },
    {
      id: 'kill',
      prompt: 'Why should SIGTERM be tried before SIGKILL?',
      options: ['SIGTERM is faster', 'SIGTERM lets the process clean up and save; SIGKILL removes it immediately', 'SIGKILL only works for root', 'SIGKILL restarts the process'],
      answer: 1,
      explanation: 'A process can catch SIGTERM and shut down in order. SIGKILL cannot be caught, so open work is lost.',
    },
    {
      id: 'fork',
      prompt: 'How does a Unix shell start a command such as ls?',
      options: ['It loads ls into its own process', 'It calls fork to create a child, and the child calls exec to become ls', 'It asks PID 1 to start it', 'It creates a thread that runs ls'],
      answer: 1,
      explanation: 'fork copies the shell process; exec replaces the program in the copy. The shell itself keeps running and waits for the exit status.',
    },
  ],
};
