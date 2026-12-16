import type { Topic } from '../../schema';

export const concurrency: Topic = {
  id: 'concurrency',
  category: 'software',
  title: 'Concurrency and race conditions',
  level: 2,
  definition: 'Concurrency means several tasks are in progress at the same time and their steps interleave. When they share data, the result can depend on the order of those steps: a race condition. Locks, atomic operations and not sharing at all make the order irrelevant; locks taken in the wrong order cause deadlocks.',
  why: 'Concurrency bugs pass every test and then appear once a week in production, under load, on a different machine. Web servers, databases, the kernel and every app with a background task run code concurrently, so knowing the few patterns behind these bugs saves days of searching.',
  sections: [
    {
      heading: 'Concurrent and parallel',
      blocks: [
        {
          kind: 'text',
          text: 'Concurrency is about structure: several tasks have started and not finished. Parallelism is about execution: steps really run at the same instant on several cores. One core switching between threads every few milliseconds is concurrent but not parallel. A single-threaded program that waits for two network requests at once, as an event loop in JavaScript or Python does, is concurrent too. Races need only concurrency; parallelism makes them more frequent.',
        },
      ],
    },
    {
      heading: 'A race in one line of code',
      blocks: [
        {
          kind: 'text',
          text: 'The statement counter = counter + 1 looks like one step but is three for the processor: read the value into a register, add one, write it back. If two threads run it at the same time, their steps can interleave like this:',
        },
        {
          kind: 'table',
          caption: 'Two threads increment a counter that holds 5',
          columns: ['Step', 'Thread A', 'Thread B', 'counter in memory'],
          rows: [
            ['1', 'reads 5', '', '5'],
            ['2', '', 'reads 5', '5'],
            ['3', 'computes 6, writes 6', '', '6'],
            ['4', '', 'computes 6, writes 6', '6'],
          ],
        },
        {
          kind: 'text',
          text: 'Two increments, one effect: an update is lost. Two threads that each increment a million times end up with any total between about one and two million, different on every run. Databases know the same bug as the lost update. The general patterns are read-modify-write, as here, and check-then-act: a program checks that a file does not exist and then creates it, or checks a balance and then withdraws, and something else changes the state between the check and the act. The security name for the latter is TOCTOU, time of check to time of use.',
        },
        {
          kind: 'note',
          text: 'A data race is the narrower, technical case: two threads access the same memory without synchronization and at least one writes. Languages such as C, C++ and Go give such a program no defined meaning at all, because compilers and processors may reorder or cache memory accesses on the assumption that there is no race.',
        },
      ],
    },
    {
      heading: 'Making the order irrelevant',
      blocks: [
        {
          kind: 'table',
          caption: 'Ways to avoid races',
          columns: ['Technique', 'Idea', 'Example'],
          rows: [
            ['Lock (mutex)', 'Only one thread at a time may run the critical section; the others wait', 'lock(m); counter = counter + 1; unlock(m)'],
            ['Atomic operation', 'The processor performs read, change and write as one indivisible step', 'An atomic add, or compare-and-swap: write only if the value is still the one read'],
            ['Let the owner do it', 'Send the change to the one place that owns the data', 'UPDATE stock SET n = n - 1 in the database; a message to a single worker'],
            ['Do not share', 'Each thread works on its own copy or on data that never changes', 'Immutable values; per-thread counters added up at the end'],
          ],
        },
        {
          kind: 'text',
          text: 'A lock only helps if every access to the data takes the same lock. Locks also cost time: the more code runs inside them, the more threads wait, and a program with one big lock runs no faster on eight cores than on one.',
        },
      ],
    },
    {
      heading: 'Deadlocks',
      blocks: [
        {
          kind: 'text',
          text: 'Thread A holds lock 1 and waits for lock 2. Thread B holds lock 2 and waits for lock 1. Neither can continue, and nothing in the program will change that. A deadlock needs four conditions at once: locks are exclusive, a thread holds one lock while waiting for another, nobody can take a lock away from its holder, and the waiting forms a circle. Breaking any one of them prevents it.',
        },
        {
          kind: 'list',
          items: [
            'Fixed order: all code takes locks in the same global order, for example by account number. Then no circle can form. This is the usual cure.',
            'Timeouts: try to take the second lock for a limited time, and on failure release the first and start over.',
            'Detection: databases look for circles in their wait graph and abort one transaction, which the application must retry.',
          ],
        },
        {
          kind: 'text',
          text: 'Two relatives: in a livelock the threads keep reacting to each other and do work, but none makes progress, like two people stepping aside in the same direction in a corridor. In starvation one thread never gets the lock because others always get it first.',
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'A single-threaded program has no race conditions.', truth: 'An event loop interleaves tasks at every await. Code that reads a value, awaits a network call and then writes the value back can lose updates exactly like two threads.' },
    { myth: 'If the tests pass a thousand times, there is no race.', truth: 'Races depend on timing, which changes with load, core count and the machine. Tools such as ThreadSanitizer or Go\'s -race flag find data races by watching the accesses, not by hoping for a bad interleaving.' },
    { myth: 'counter++ is a single operation, so it is safe.', truth: 'It compiles to a read, an add and a write. Unless it is declared or written as an atomic operation, another thread can run between them.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'echo 0 > c; for i in $(seq 100); do (n=$(cat c); echo $((n+1)) > c) & done; wait; cat c', shows: 'A hundred background shells increment a number in a file at the same time. The result is almost always well below 100: lost updates.' },
      { os: 'Linux', command: 'echo 0 > c; for i in $(seq 100); do flock c.lock -c \'n=$(cat c); echo $((n+1)) > c\' & done; wait; cat c', shows: 'The same with a file lock around the read and write (util-linux). Now the result is always 100.' },
      { os: 'Linux', command: 'cat /proc/locks', shows: 'The file locks currently held on the system, with the PID of each holder.' },
      { os: 'Linux', command: 'nproc', shows: 'The number of processing units available, which is how many threads can truly run in parallel.' },
      { os: 'Windows', command: 'Get-CimInstance Win32_Processor | Select-Object NumberOfCores, NumberOfLogicalProcessors', shows: 'Physical cores and logical processors, the upper limit for parallel threads (PowerShell).' },
      { os: 'macOS', command: 'sysctl -n hw.ncpu', shows: 'The number of logical processors.' },
    ],
    examples: [
      'Two requests buy the last concert ticket at the same millisecond. Both check "one left", both succeed: a check-then-act race. A conditional update in the database (only where tickets > 0) lets exactly one win.',
      'A transfer locks the sender\'s account, then the receiver\'s. Alice pays Bob while Bob pays Alice, and both transfers wait forever. Locking the account with the lower number first, whatever the direction, removes the circle.',
    ],
  },
  terms: [
    { term: 'Concurrency', definition: 'Several tasks in progress at the same time, whose steps interleave, whether or not they run at the same instant.' },
    { term: 'Parallelism', definition: 'Steps of several tasks executing at the same instant, on separate cores or processors.' },
    { term: 'Data race', definition: 'Two threads accessing the same memory without synchronization, at least one of them writing.' },
    { term: 'Critical section', definition: 'A piece of code that accesses shared data and must not be run by more than one thread at a time.' },
    { term: 'Mutex', definition: 'A lock that at most one thread can hold; others that try to take it wait until it is released.' },
    { term: 'Atomic operation', definition: 'An operation that other threads see either completely done or not started, never half done.' },
    { term: 'Compare-and-swap', definition: 'An atomic instruction that writes a new value only if the memory still holds an expected value, and reports whether it did.' },
    { term: 'TOCTOU', definition: 'Time of check to time of use: a race where the state changes between checking a condition and acting on it.' },
    { term: 'Livelock', definition: 'Threads that keep reacting to each other without any of them making progress.' },
  ],
  related: [{ topic: 'processes' }, { topic: 'transactions' }, { topic: 'cpu' }, { topic: 'testing' }, { topic: 'debugger' }],
  sources: [
    { spec: 'Coffman, Elphick, Shoshani: System Deadlocks. ACM Computing Surveys 3(2), 1971', note: 'the four conditions for a deadlock and the ways to prevent, avoid or detect it' },
    { spec: 'Dijkstra: Cooperating Sequential Processes (EWD 123), 1965', url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html', note: 'mutual exclusion, critical sections and semaphores' },
    { spec: 'POSIX.1-2024: pthread_mutex_lock', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/functions/pthread_mutex_lock.html', note: 'the mutex interface of Unix-like systems' },
    { spec: 'The Go Memory Model', url: 'https://go.dev/ref/mem', note: 'definition of a data race and why racy programs have no reliable meaning' },
    { spec: 'CWE-362: Concurrent Execution using Shared Resource with Improper Synchronization (Race Condition)', url: 'https://cwe.mitre.org/data/definitions/362.html' },
    { spec: 'CWE-367: Time-of-check Time-of-use (TOCTOU) Race Condition', url: 'https://cwe.mitre.org/data/definitions/367.html' },
    { spec: 'PostgreSQL documentation: Explicit Locking, Deadlocks', url: 'https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS', note: 'deadlock detection and aborting one transaction' },
  ],
  quiz: [
    {
      id: 'counter',
      prompt: 'Two threads each run counter = counter + 1 one thousand times, without a lock, starting from 0. What is the result?',
      options: ['Always 2000', 'Always 1000', 'Anything up to 2000, different from run to run', 'The program stops with an error'],
      answer: 2,
      explanation: 'Each increment is a read, an add and a write. Whenever two of them interleave, one increment is lost, and how often that happens depends on timing.',
    },
    {
      id: 'parallel',
      prompt: 'A computer with one core runs two threads. Which statement is true?',
      options: ['They run concurrently but not in parallel', 'They run in parallel but not concurrently', 'They cannot race, because only one runs at a time', 'They run one after the other to the end'],
      answer: 0,
      explanation: 'The scheduler switches between them, so their steps interleave. That is enough for a race; it only takes longer to show up.',
    },
    {
      id: 'deadlock',
      prompt: 'Which rule reliably prevents deadlocks between code that needs two locks?',
      options: ['Hold locks as long as possible', 'Always take the locks in the same global order', 'Use more threads', 'Take the locks in the order the data is used'],
      answer: 1,
      explanation: 'With one global order, no thread can wait for a lock held by a thread that waits for one of its own, so no circle can form.',
    },
    {
      id: 'toctou',
      prompt: 'A program checks that a temporary file does not exist and then creates it. Why is this a problem?',
      options: ['Checking files is slow', 'Another process can create the file, or a link with that name, between the check and the creation', 'Temporary files cannot be checked', 'It is not a problem'],
      answer: 1,
      explanation: 'This is check-then-act, called TOCTOU. The fix is one atomic step, such as opening with "create only if new" (O_CREAT | O_EXCL).',
    },
  ],
};
