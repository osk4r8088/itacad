import type { Topic } from '../../schema';

export const apisRest: Topic = {
  id: 'apis-rest',
  category: 'software',
  title: 'APIs and REST',
  level: 2,
  definition: 'An API (application programming interface) is the agreed way for one program to use another: which requests exist, what they take and what they return. Most web APIs follow the REST style: data is exposed as resources with URLs, and the HTTP methods and status codes say what to do with them and how it went.',
  why: 'Apps, websites, cloud consoles and automation scripts all talk to servers through APIs. Reading an API documentation, testing a call with curl, or finding out why a request fails takes the vocabulary here: resources, methods, idempotency and status codes.',
  sections: [
    {
      heading: 'An interface between programs',
      blocks: [
        {
          kind: 'text',
          text: 'An API hides how something is done and promises what will be done. A library offers functions to call, an operating system offers system calls, a web service offers HTTP requests. As long as the interface stays the same, both sides can change their inside independently. Changing the interface breaks every client that relies on it, which is why public APIs carry version numbers and announce removals long in advance.',
        },
        {
          kind: 'text',
          text: 'Web APIs come in a few styles. REST uses plain HTTP with resources and methods and is the most common. GraphQL sends one query language over a single URL and lets the client choose the fields. RPC styles such as gRPC call named functions on the server. Webhooks turn the direction around: the service calls a URL of yours when something happens.',
        },
      ],
    },
    {
      heading: 'Resources and methods',
      blocks: [
        {
          kind: 'text',
          text: 'REST, described by Roy Fielding in 2000, names things, not actions. Each thing is a resource with its own URL, such as /orders for the collection and /orders/1041 for one order. What to do is said by the HTTP method. Requests are stateless: each carries everything the server needs, including the credentials, so any server behind a load balancer can answer it.',
        },
        {
          kind: 'table',
          caption: 'HTTP methods as REST APIs use them',
          columns: ['Method', 'Typical meaning', 'Safe', 'Idempotent'],
          rows: [
            ['GET /orders/1041', 'Read the order', 'Yes', 'Yes'],
            ['POST /orders', 'Create a new order; the server picks the ID', 'No', 'No'],
            ['PUT /orders/1041', 'Replace the order with the representation sent', 'No', 'Yes'],
            ['PATCH /orders/1041', 'Change some fields', 'No', 'Not guaranteed'],
            ['DELETE /orders/1041', 'Remove the order', 'No', 'Yes'],
          ],
        },
        {
          kind: 'text',
          text: 'Safe means the request is not meant to change anything, so crawlers and caches may send it freely. Idempotent means sending the same request twice has the same effect on the server as sending it once. That matters whenever a response is lost: a client may simply repeat a PUT or DELETE, but repeating a POST can create a second order. APIs that take payments therefore accept an idempotency key, a unique value the client sends with the POST so that the server can recognize a repeat.',
        },
      ],
    },
    {
      heading: 'Status codes',
      blocks: [
        {
          kind: 'table',
          caption: 'Status codes an API client meets most',
          columns: ['Code', 'Meaning', 'What the client should do'],
          rows: [
            ['200 OK', 'Success, the body holds the result', 'Use it'],
            ['201 Created', 'A new resource exists; Location names its URL', 'Remember the URL'],
            ['204 No Content', 'Success without a body, common after DELETE', 'Nothing'],
            ['400 Bad Request', 'The request is malformed', 'Fix the request; retrying is pointless'],
            ['401 Unauthorized', 'Not authenticated', 'Send or renew credentials'],
            ['403 Forbidden', 'Authenticated, but not permitted', 'Ask for rights; retrying is pointless'],
            ['404 Not Found', 'No such resource, or it is hidden from you', 'Check the URL and ID'],
            ['409 Conflict', 'Conflicts with the current state of the resource', 'Read the current state, then decide'],
            ['412 Precondition Failed', 'The resource changed since you read it (If-Match)', 'Read again and reapply the change'],
            ['422 Unprocessable Content', 'Well-formed, but the content is invalid', 'Fix the values'],
            ['429 Too Many Requests', 'Rate limit reached', 'Wait, as long as Retry-After says'],
            ['500, 502, 503, 504', 'Server-side or gateway failure', 'Retry later with growing pauses, if the request is idempotent'],
          ],
        },
        {
          kind: 'text',
          text: 'The first digit tells the class: 2xx success, 3xx redirection, 4xx a fault of the client, 5xx a fault of the server. The difference matters for retries. A 4xx answer will not change by sending the same request again; a 5xx or a timeout may. Many APIs describe errors in the body as a JSON problem object with a type, a title and details.',
        },
        {
          kind: 'note',
          text: 'To avoid lost updates between clients, an API can send an ETag, a version tag, with each resource. The client sends it back in If-Match when writing; if someone else changed the resource in between, the server answers 412 instead of overwriting the other change.',
        },
      ],
    },
    {
      heading: 'Around the requests',
      blocks: [
        {
          kind: 'list',
          items: [
            'Authentication: usually an access token or API key in the Authorization header, never in the URL, where it ends up in logs.',
            'Pagination: long lists come in pages, with a link or a cursor to the next one.',
            'Rate limits: a number of requests per time window per client, signalled with 429.',
            'Versioning: a version in the path, such as /v2/, or in a header, so old clients keep working.',
            'Description: an OpenAPI document lists every path, parameter and response in a machine-readable form, from which documentation and client code are generated.',
          ],
        },
      ],
    },
  ],
  misconceptions: [
    { myth: 'Any API over HTTP with JSON is a REST API.', truth: 'Many such APIs are really remote procedure calls, such as POST /createOrder or POST /api with an action field. REST means resources with URLs and the HTTP methods acting on them.' },
    { myth: 'Repeating a failed request is always harmless.', truth: 'Only idempotent requests can be repeated safely. A repeated POST may create a second order or a second payment unless the API supports idempotency keys.' },
    { myth: '404 proves the resource does not exist.', truth: 'Many APIs answer 404 instead of 403 for resources the caller may not see, so as not to reveal that they exist.' },
  ],
  practice: {
    commands: [
      { os: 'Linux', command: 'curl -i https://api.github.com/repos/git/git', shows: 'A GET on a resource: the status line, headers such as Content-Type and ETag, and the JSON representation of the repository.' },
      { os: 'Linux', command: 'curl -s -o /dev/null -w "%{http_code}\\n" https://api.github.com/repos/git/no-such-repo', shows: 'The status code for a resource that does not exist: 404.' },
      { os: 'Linux', command: 'curl -sI https://api.github.com/users/git | grep -i ratelimit', shows: 'The rate limit headers: how many requests this client may make per hour and how many are left.' },
      { os: 'Windows', command: 'Invoke-RestMethod https://api.github.com/repos/git/git | Select-Object full_name, default_branch, open_issues_count', shows: 'PowerShell parses the JSON answer into an object whose fields can be selected directly.' },
      { os: 'macOS', command: 'curl -s https://api.github.com/repos/git/git | python3 -m json.tool | head -20', shows: 'The JSON body, indented for reading.' },
    ],
    numbers: [
      { label: 'Unauthenticated GitHub API requests', value: '60 per hour per IP address', note: 'as the rate limit headers report it; varies by API' },
    ],
    examples: [
      'A mobile app sends POST /payments, the network drops the answer, and the app retries. Without an idempotency key the customer pays twice; with one, the server recognizes the key and returns the result of the first request.',
      'Two admins edit the same user. Both GET it with ETag "v7". The first PUT succeeds and the version becomes "v8"; the second PUT with If-Match: "v7" gets 412 instead of silently undoing the first change.',
    ],
  },
  terms: [
    { term: 'API', definition: 'Application programming interface: the agreed set of requests or functions through which one program uses another.' },
    { term: 'REST', definition: 'An architectural style for web APIs: resources with URLs, acted on with the uniform HTTP methods, in stateless requests.' },
    { term: 'Idempotent', definition: 'Having the same effect on the server whether a request is sent once or several times.' },
    { term: 'Safe method', definition: 'An HTTP method that is not meant to change anything on the server, such as GET or HEAD.' },
    { term: 'Idempotency key', definition: 'A unique value a client sends with a non-idempotent request so that the server can detect and ignore repeats.' },
    { term: 'Rate limit', definition: 'The number of requests a client may make in a time window before the server answers 429.' },
    { term: 'Webhook', definition: 'An HTTP request a service sends to a URL of yours when an event happens.' },
    { term: 'OpenAPI', definition: 'A machine-readable format for describing an HTTP API: its paths, parameters, request bodies and responses.' },
  ],
  related: [{ protocol: 'http1' }, { protocol: 'http2' }, { topic: 'serialization' }, { topic: 'authn-authz' }, { topic: 'testing' }],
  sources: [
    { rfc: 9110, section: '9.2', note: 'safe and idempotent methods' },
    { rfc: 9110, section: '15', note: 'status codes, including 409, 412 and 422' },
    { rfc: 9110, section: '13.1.1', note: 'If-Match and ETags for conditional updates' },
    { rfc: 5789, note: 'PATCH, which is neither safe nor idempotent' },
    { rfc: 6585, section: '4', note: '429 Too Many Requests and Retry-After' },
    { rfc: 9457, note: 'problem details for HTTP APIs' },
    { rfc: 8288, note: 'the Link header, used for pagination' },
    { spec: 'Fielding: Architectural Styles and the Design of Network-based Software Architectures, chapter 5, 2000', url: 'https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm', note: 'the REST constraints' },
    { spec: 'OpenAPI Specification', url: 'https://spec.openapis.org/oas/latest.html' },
    { spec: 'IETF draft: The Idempotency-Key HTTP Header Field', url: 'https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/', note: 'a draft, not yet an RFC; many payment APIs use the idea already' },
  ],
  quiz: [
    {
      id: 'retry',
      prompt: 'A client gets no answer to a request and wants to retry. For which request is that safe without further measures?',
      options: ['POST /orders', 'PUT /orders/1041', 'POST /payments', 'PATCH /orders/1041 with "add one item"'],
      answer: 1,
      explanation: 'PUT replaces the resource with the same representation every time, so a repeat has no further effect. The POSTs and the relative PATCH would apply twice.',
    },
    {
      id: 'class',
      prompt: 'An API answers 400 Bad Request. What should the client do?',
      options: ['Retry immediately', 'Retry with growing pauses', 'Fix the request; the same request will fail again', 'Log in again'],
      answer: 2,
      explanation: '4xx means the request itself is at fault. Retrying helps for 5xx, timeouts and 429, not for 400.',
    },
    {
      id: 'rest',
      prompt: 'Which request is designed in REST style?',
      options: ['POST /deleteUser?id=7', 'DELETE /users/7', 'GET /users/7/delete', 'POST /api with {"action": "delete", "id": 7}'],
      answer: 1,
      explanation: 'The URL names the resource and the method says what to do with it.',
    },
    {
      id: 'etag',
      prompt: 'Why does a client send If-Match with an ETag when it updates a resource?',
      options: ['To compress the request', 'To make the server reject the update if someone else changed the resource in the meantime', 'To authenticate', 'To choose the response format'],
      answer: 1,
      explanation: 'The ETag identifies the version the client read. If it no longer matches, the server answers 412 instead of overwriting another change.',
    },
  ],
};
