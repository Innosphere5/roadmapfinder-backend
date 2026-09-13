/**
 * Seed Script: Pre-bakes all 4 Roadmap Templates into Supabase DB
 * Topics:
 *   1. Full Stack (English & Hindi)
 *   2. Gen AI (Hindi & English)
 *   3. System Design (Hindi & English)
 *   4. DSA (Hindi & English)
 *
 * Each template includes:
 *   - Rich modules / phases
 *   - Verified curated YouTube resources
 *   - Single practical assignment per phase
 *   - Embedded 3-question MCQ quiz for EVERY topic
 *
 * Run: node backend/seedTemplates.js
 */

require('dotenv').config({ path: __dirname + '/.env' });
const { supabase } = require('./supabase');

// ─── QUIZ DATA MAP ─────────────────────────────────────────────────────────────
// High-quality, concept-testing 3-question quizzes for every topic title

const QUIZZES = {
  // Web Foundations (EN & HI)
  "Computer Foundations": [
    {
      id: 1,
      question: "Which protocol is primarily responsible for resolving human-readable domain names into IP addresses?",
      options: ["DNS (Domain Name System)", "HTTP (Hypertext Transfer Protocol)", "FTP (File Transfer Protocol)", "DHCP (Dynamic Host Configuration Protocol)"],
      correctIndex: 0,
      explanation: "DNS translates human-friendly domain names like example.com into machine-readable IP addresses.",
      conceptNote: "Review the section of the video explaining DNS lookup and client-server communication."
    },
    {
      id: 2,
      question: "What is the key difference between TCP and UDP?",
      options: [
        "TCP is connection-oriented and guarantees delivery; UDP is connectionless and prioritized for speed",
        "UDP guarantees packet ordering while TCP drops unordered packets",
        "TCP is only used for local networks; UDP is used across the internet",
        "UDP uses encryption by default while TCP sends plain text"
      ],
      correctIndex: 0,
      explanation: "TCP establishes a handshake and verifies receipt of packets with retransmission, whereas UDP sends datagrams without guarantee of receipt.",
      conceptNote: "Review the networking layer comparison between TCP and UDP protocols in the video."
    },
    {
      id: 3,
      question: "In the client-server architecture, what HTTP status code category represents server-side errors?",
      options: ["5xx (e.g., 500, 502)", "4xx (e.g., 400, 404)", "2xx (e.g., 200, 201)", "3xx (e.g., 301, 302)"],
      correctIndex: 0,
      explanation: "HTTP 5xx status codes indicate that the server encountered an unexpected condition that prevented it from fulfilling the request.",
      conceptNote: "Re-watch the HTTP status codes overview section in the lesson."
    }
  ],
  "Introduction to Computer Networking": [
    {
      id: 1,
      question: "What is the primary function of an IP address in computer networking?",
      options: [
        "Uniquely identifying a device and routing packets on a network",
        "Encrypting application data payloads",
        "Storing website session cookies",
        "Compiling source code into machine instructions"
      ],
      correctIndex: 0,
      explanation: "An IP address provides an addressable location for a network interface to allow packets to be routed across networks.",
      conceptNote: "Re-watch the introductory networking fundamentals section explaining IP addressing."
    },
    {
      id: 2,
      question: "Which OSI model layer is responsible for end-to-end communication and reliability (e.g., TCP)?",
      options: ["Transport Layer (Layer 4)", "Data Link Layer (Layer 2)", "Network Layer (Layer 3)", "Session Layer (Layer 5)"],
      correctIndex: 0,
      explanation: "Layer 4 (Transport Layer) manages flow control, segmentation, and reliability between endpoints using protocols like TCP.",
      conceptNote: "Review the 7-layer OSI model breakdown in the video."
    },
    {
      id: 3,
      question: "What role does a router play in a network?",
      options: [
        "Forwards data packets between different computer networks using IP routing tables",
        "Converts digital signals to analog audio for display monitors",
        "Executes client-side JavaScript code in the browser",
        "Acts as a permanent relational database"
      ],
      correctIndex: 0,
      explanation: "Routers inspect packet destination IPs and forward them along the optimal path across interconnected networks.",
      conceptNote: "Re-watch the network hardware and routing segment."
    }
  ],
  "HTML & CSS": [
    {
      id: 1,
      question: "Why should semantic HTML elements like <header>, <article>, and <nav> be used instead of generic <div> tags?",
      options: [
        "They enhance accessibility (screen readers), SEO, and code maintainability",
        "They automatically apply pre-built CSS styling without stylesheets",
        "They make pages load 10x faster by bypassing browser parsing",
        "They prevent cross-site scripting (XSS) attacks automatically"
      ],
      correctIndex: 0,
      explanation: "Semantic tags describe their meaning to both browser and developer, providing accessibility tree cues and SEO context.",
      conceptNote: "Review the section on HTML5 semantic architecture."
    },
    {
      id: 2,
      question: "In the CSS box model, what is the correct order of layers from inside to outside?",
      options: [
        "Content -> Padding -> Border -> Margin",
        "Content -> Margin -> Border -> Padding",
        "Padding -> Content -> Border -> Margin",
        "Border -> Padding -> Content -> Margin"
      ],
      correctIndex: 0,
      explanation: "The standard CSS box model starts with the content area, surrounded by padding, then border, and finally margin.",
      conceptNote: "Re-watch the CSS Box Model visual breakdown in the video."
    },
    {
      id: 3,
      question: "When using CSS Flexbox, which property aligns items along the main axis?",
      options: ["justify-content", "align-items", "flex-direction", "align-content"],
      correctIndex: 0,
      explanation: "justify-content aligns items along the main axis, while align-items aligns items along the cross axis.",
      conceptNote: "Review the Flexbox axes and alignment section of the lesson."
    }
  ],
  "HTML": [
    {
      id: 1,
      question: "Which HTML5 attribute makes an input field mandatory before form submission?",
      options: ["required", "validate", "mandatory", "checked"],
      correctIndex: 0,
      explanation: "The 'required' boolean attribute specifies that an input field must be filled out before submitting the form.",
      conceptNote: "Re-watch the HTML5 form validation section in the video."
    },
    {
      id: 2,
      question: "What is the purpose of the 'alt' attribute on an <img> tag?",
      options: [
        "Provides alternative text for screen readers and when images fail to load",
        "Defines the image alignment on the page",
        "Specifies the tooltip shown on hover",
        "Compresses the image format on the client"
      ],
      correctIndex: 0,
      explanation: "The 'alt' attribute improves accessibility and provides fallback text if the image cannot be displayed.",
      conceptNote: "Review the accessibility and media tags segment."
    },
    {
      id: 3,
      question: "Which tag is used to specify metadata such as character encoding and viewport settings?",
      options: ["<meta>", "<link>", "<header>", "<script>"],
      correctIndex: 0,
      explanation: "<meta> tags in the <head> define character set (UTF-8), viewport responsiveness, and SEO attributes.",
      conceptNote: "Review the HTML document structure and head tags in the video."
    }
  ],
  "CSS": [
    {
      id: 1,
      question: "Which CSS selector has the highest specificity?",
      options: ["#main-header (ID selector)", ".nav-item (Class selector)", "div (Element selector)", "* (Universal selector)"],
      correctIndex: 0,
      explanation: "ID selectors carry a specificity weight of (0,1,0,0), which overrides class selectors (0,0,1,0) and element selectors (0,0,0,1).",
      conceptNote: "Review the CSS Specificity hierarchy explained in the video."
    },
    {
      id: 2,
      question: "What does 'box-sizing: border-box;' do?",
      options: [
        "Includes padding and border within the element's total specified width and height",
        "Removes all margins from the element",
        "Converts the element into a flex container",
        "Hides overflow content automatically"
      ],
      correctIndex: 0,
      explanation: "'border-box' ensures padding and border don't increase the total calculated size beyond the declared width and height.",
      conceptNote: "Re-watch the section on box-sizing and layout calculations."
    },
    {
      id: 3,
      question: "Which CSS unit is relative to the font-size of the root element (<html>)?",
      options: ["rem", "em", "px", "vh"],
      correctIndex: 0,
      explanation: "'rem' stands for Root EM and calculates dimensions relative to the root html element's font size.",
      conceptNote: "Review responsive CSS units (rem vs em vs px) in the lesson."
    }
  ],
  "JavaScript": [
    {
      id: 1,
      question: "What is a closure in JavaScript?",
      options: [
        "A function bundled together with references to its lexical environment",
        "A method to terminate an asynchronous loop",
        "A JSON formatting parser",
        "A private class constructor only accessible in strict mode"
      ],
      correctIndex: 0,
      explanation: "A closure allows an inner function to retain access to variables in its outer scope even after the outer function has returned.",
      conceptNote: "Re-watch the closures and scope chain explanation in the video."
    },
    {
      id: 2,
      question: "What is the output of `typeof null` in standard JavaScript?",
      options: ["'object'", "'null'", "'undefined'", "'boolean'"],
      correctIndex: 0,
      explanation: "`typeof null === 'object'` is a well-known legacy quirk in JavaScript's type representation from the original JS engine.",
      conceptNote: "Review data types and type coercion in the JavaScript section."
    },
    {
      id: 3,
      question: "How does the JavaScript Event Loop handle asynchronous callbacks (like setTimeout or fetch)?",
      options: [
        "Pushes callbacks to the Task/Microtask Queue and moves them to Call Stack once it is empty",
        "Executes them immediately in parallel threads blocking execution",
        "Converts all callbacks into synchronous while loops",
        "Discards callbacks if execution takes longer than 100ms"
      ],
      correctIndex: 0,
      explanation: "The Event Loop continuously checks if the Call Stack is empty before dequeuing jobs from the Microtask and Task queues.",
      conceptNote: "Re-watch the Event Loop, Call Stack, and Task Queue breakdown."
    }
  ],
  "JavaScript (Part 1)": [
    {
      id: 1,
      question: "What is the key difference between 'let' and 'var' in JavaScript?",
      options: [
        "'let' is block-scoped, while 'var' is function-scoped and hoisted with undefined",
        "'var' can only be declared inside loops",
        "'let' cannot be reassigned once defined",
        "'var' is strictly typed while 'let' is dynamically typed"
      ],
      correctIndex: 0,
      explanation: "'let' adheres to block scoping and prevents temporal dead zone variable access, whereas 'var' is function-scoped.",
      conceptNote: "Re-watch the variable declarations and scoping section in Part 1."
    },
    {
      id: 2,
      question: "Which equality operator checks both value and type without type coercion?",
      options: ["===", "==", "=", "!="],
      correctIndex: 0,
      explanation: "The strict equality operator (===) verifies both value and type without implicit type conversion.",
      conceptNote: "Review operators and type conversion in JavaScript."
    },
    {
      id: 3,
      question: "What does the array `.map()` method return?",
      options: [
        "A brand new array containing the results of calling the callback on every element",
        "The original array modified in-place",
        "A single accumulated value",
        "A boolean indicating if all elements passed the condition"
      ],
      correctIndex: 0,
      explanation: ".map() is non-mutating and returns a new array with transformed elements.",
      conceptNote: "Review array methods (map, filter, reduce) in the video."
    }
  ],
  "JavaScript (Part 2)": [
    {
      id: 1,
      question: "What state is a JavaScript Promise in initially before it resolves or rejects?",
      options: ["pending", "fulfilled", "rejected", "settled"],
      correctIndex: 0,
      explanation: "A Promise starts in the 'pending' state and transitions to either 'fulfilled' or 'rejected'.",
      conceptNote: "Review asynchronous JavaScript and Promise states in Part 2."
    },
    {
      id: 2,
      question: "How do `async/await` keywords simplify asynchronous code?",
      options: [
        "They allow writing asynchronous Promise-based code in a clean, synchronous-looking style",
        "They make JavaScript run in multithreaded background cores",
        "They eliminate the need for error handling with try/catch",
        "They turn API responses into synchronous XML payloads"
      ],
      correctIndex: 0,
      explanation: "async/await is syntactic sugar over Promises that makes asynchronous logic easier to read and maintain.",
      conceptNote: "Re-watch the async/await and try-catch error handling section."
    },
    {
      id: 3,
      question: "What is the difference between microtasks (Promise.then) and macrotasks (setTimeout)?",
      options: [
        "Microtasks have higher priority and run immediately after the current stack before any macrotask",
        "Macrotasks execute first before any Promise resolves",
        "Microtasks only execute when the browser window is closed",
        "There is no difference; both run in FIFO order in the same queue"
      ],
      correctIndex: 0,
      explanation: "The event loop processes all pending microtasks before processing the next macrotask.",
      conceptNote: "Re-watch the microtasks vs macrotasks queue segment in the video."
    }
  ],
  "Git & GitHub": [
    {
      id: 1,
      question: "What is the command to create a new branch named 'feature-auth' and switch to it immediately?",
      options: ["git checkout -b feature-auth", "git branch -new feature-auth", "git switch -create-only feature-auth", "git commit -b feature-auth"],
      correctIndex: 0,
      explanation: "`git checkout -b <branch>` (or `git switch -c <branch>`) creates and checks out the new branch in one command.",
      conceptNote: "Review the Git branching and checkout commands section."
    },
    {
      id: 2,
      question: "What happens when you run `git add .`?",
      options: [
        "Stages all modified and new files in the current working directory for the next commit",
        "Immediately pushes all changes to the remote GitHub repository",
        "Deletes uncommitted files from disk",
        "Reverts changes to match the last commit"
      ],
      correctIndex: 0,
      explanation: "`git add .` stages all changes in the current directory tree into the staging index.",
      conceptNote: "Re-watch the Git staging area vs working directory explanation."
    },
    {
      id: 3,
      question: "What is a Pull Request (PR) on GitHub?",
      options: [
        "A proposed change to a repository submitted by a developer and reviewed by team members before merging",
        "A command that pulls code from a local drive to GitHub",
        "An automated test runner that cancels merges",
        "A request to delete deprecated git tags"
      ],
      correctIndex: 0,
      explanation: "Pull Requests let you notify team members about changes you've pushed so they can review and merge your code.",
      conceptNote: "Review GitHub collaboration workflows and pull requests in the video."
    }
  ],

  // DSA
  "DSA (Part 1)": [
    {
      id: 1,
      question: "What is the average time complexity of accessing an element by index in a contiguous array?",
      options: ["O(1) - Constant time", "O(N) - Linear time", "O(log N) - Logarithmic time", "O(N^2) - Quadratic time"],
      correctIndex: 0,
      explanation: "Arrays store elements in contiguous memory, allowing direct memory address calculation (base + index * size) in O(1).",
      conceptNote: "Review Array memory layout and random access complexity in the video."
    },
    {
      id: 2,
      question: "Which data structure follows the Last-In, First-Out (LIFO) principle?",
      options: ["Stack", "Queue", "Binary Tree", "Linked List"],
      correctIndex: 0,
      explanation: "A Stack operates on LIFO (Last-In, First-Out), where the last pushed element is the first to be popped.",
      conceptNote: "Review Stacks and Queues fundamentals in the lesson."
    },
    {
      id: 3,
      question: "What is the Two-Pointer technique typically used for in sorted arrays?",
      options: [
        "Solving pair-sum, partitioning, or interval problems in O(N) instead of O(N^2)",
        "Sorting unorganized strings into alphabetical order",
        "Allocating heap memory dynamically",
        "Balancing binary search trees"
      ],
      correctIndex: 0,
      explanation: "Two pointers converging from both ends or moving at different speeds reduce nested loop time complexity to linear O(N).",
      conceptNote: "Re-watch the Two-Pointer technique examples in the DSA video."
    }
  ],
  "DSA (Part 2)": [
    {
      id: 1,
      question: "What is the worst-case time complexity of searching in an unbalanced Binary Search Tree (BST)?",
      options: ["O(N)", "O(log N)", "O(1)", "O(N log N)"],
      correctIndex: 0,
      explanation: "If a BST degenerates into a linear chain (like a linked list), searching every node takes O(N) time.",
      conceptNote: "Review BST properties and tree traversal complexities in Part 2."
    },
    {
      id: 2,
      question: "Which graph traversal algorithm uses a Queue to explore neighbors level by level?",
      options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Dijkstra's Algorithm", "Kruskal's Algorithm"],
      correctIndex: 0,
      explanation: "BFS explores nodes level-by-level using a FIFO queue, making it ideal for shortest-path in unweighted graphs.",
      conceptNote: "Re-watch the BFS vs DFS graph traversal explanation."
    },
    {
      id: 3,
      question: "What core characteristic distinguishes Dynamic Programming from standard divide-and-conquer?",
      options: [
        "Overlapping subproblems and optimal substructure solved via memoization or tabulation",
        "Randomized pivoting during recursive partitioning",
        "Executing logic strictly in constant memory O(1)",
        "Eliminating recursive function calls entirely"
      ],
      correctIndex: 0,
      explanation: "Dynamic Programming stores solutions to overlapping subproblems to prevent redundant recalculation.",
      conceptNote: "Review Dynamic Programming concepts (memoization and tabulation) in the video."
    }
  ],

  // Frontend
  "Tailwind CSS": [
    {
      id: 1,
      question: "What is the primary benefit of Tailwind CSS's utility-first approach?",
      options: [
        "Building custom user interfaces directly in markup without writing separate CSS files",
        "Automatically generating backend API routes",
        "Replacing JavaScript animation libraries with WebAssembly",
        "Creating database migrations from class names"
      ],
      correctIndex: 0,
      explanation: "Tailwind provides low-level utility classes that let you build completely custom designs without leaving your HTML/JSX.",
      conceptNote: "Review the utility-first methodology in the Tailwind CSS tutorial."
    },
    {
      id: 2,
      question: "In Tailwind CSS, how do you apply a style only on medium screens and larger (e.g., md breakpoint)?",
      options: ["md:flex", "flex-md", "@media-md:flex", "screen(md):flex"],
      correctIndex: 0,
      explanation: "Tailwind uses responsive variant prefixes like `md:` to apply styles at specific min-width breakpoints.",
      conceptNote: "Re-watch the responsive design breakpoints section of the Tailwind lesson."
    },
    {
      id: 3,
      question: "Which Tailwind utility class is used to apply a 1rem (16px) padding all around an element?",
      options: ["p-4", "pad-16", "p-1", "m-4"],
      correctIndex: 0,
      explanation: "In Tailwind's spacing scale, 1 unit equals 0.25rem (4px). Therefore, `p-4` equals 1rem (16px) of padding.",
      conceptNote: "Review the Tailwind spacing scale (p-*, m-*) in the video."
    }
  ],
  "React JS": [
    {
      id: 1,
      question: "What happens when a React component's state is updated via its setter function?",
      options: [
        "React schedules a re-render of the component and updates the DOM if changes are detected",
        "The entire browser page reloads from the server",
        "The component is permanently removed and re-instantiated from scratch",
        "The DOM is mutated immediately without virtual DOM diffing"
      ],
      correctIndex: 0,
      explanation: "State updates schedule a re-render, after which React diffs the new virtual DOM against the old one and efficiently applies updates.",
      conceptNote: "Review the React component lifecycle and reconciliation process."
    },
    {
      id: 2,
      question: "What is the purpose of the dependency array in the `useEffect` hook?",
      options: [
        "It tells React when to re-run the effect based on changes to specified values",
        "It lists npm packages imported by the component",
        "It sets the execution timeout of the effect function",
        "It defines which child components can receive props"
      ],
      correctIndex: 0,
      explanation: "React compares dependencies between renders; the effect only re-runs if at least one dependency value changes.",
      conceptNote: "Re-watch the useEffect dependency array explanation in the React course."
    },
    {
      id: 3,
      question: "Why must list items in React have unique 'key' props?",
      options: [
        "To help React identify which items have changed, been added, or removed during reconciliation",
        "To style list items with CSS nth-child rules",
        "To automatically sort the array alphabetically",
        "To encrypt sensitive list data in the DOM"
      ],
      correctIndex: 0,
      explanation: "Keys provide stable identities to list elements across renders so React can reorder or update them efficiently.",
      conceptNote: "Review rendering lists and keys in the React tutorial."
    }
  ],
  "React JS (Part 1)": [
    {
      id: 1,
      question: "What is JSX in React?",
      options: [
        "A syntax extension for JavaScript that allows writing HTML-like markup inside JS code",
        "A new database query language for MongoDB",
        "A specialized server runtime for Node.js",
        "A CSS preprocessor similar to SASS"
      ],
      correctIndex: 0,
      explanation: "JSX is a syntax extension that transpiles into `React.createElement()` calls behind the scenes.",
      conceptNote: "Re-watch the introduction to JSX and React elements in Part 1."
    },
    {
      id: 2,
      question: "How are props passed into a child component in React?",
      options: [
        "As attributes on the component's JSX tag: `<Child name='Alex' />`",
        "Via global window variables",
        "By modifying the child's local state directly",
        "Through HTTP request headers"
      ],
      correctIndex: 0,
      explanation: "Props are passed as attributes in JSX and received as an object argument in the child component function.",
      conceptNote: "Review props and one-way data flow in React."
    },
    {
      id: 3,
      question: "What is the primary rule when using the `useState` hook?",
      options: [
        "Only call hooks at the top level of React function components, not inside loops or conditions",
        "Hooks must be called inside async functions only",
        "State values must always be objects, never primitives",
        "State can only be read inside class lifecycle methods"
      ],
      correctIndex: 0,
      explanation: "Calling hooks at the top level ensures hooks are called in the exact same order on every render.",
      conceptNote: "Review the Rules of Hooks in the React course."
    }
  ],
  "React JS (Part 2)": [
    {
      id: 1,
      question: "What is the React Context API used for?",
      options: [
        "Sharing global state across components without passing props manually down every level (prop drilling)",
        "Managing server-side database connections",
        "Parsing URL search params in the browser",
        "Compiling TypeScript code into JavaScript"
      ],
      correctIndex: 0,
      explanation: "Context provides a way to pass data through the component tree without having to pass props down manually at every level.",
      conceptNote: "Re-watch the Context API and prop drilling lesson in Part 2."
    },
    {
      id: 2,
      question: "When should you use the `useCallback` hook in React?",
      options: [
        "To memoize a callback function instance between renders to prevent unnecessary re-renders of optimized child components",
        "To fetch data from a REST API on page load",
        "To trigger a browser alert when an error occurs",
        "To force a component to re-render synchronously"
      ],
      correctIndex: 0,
      explanation: "`useCallback` caches a function definition between renders unless its dependencies change.",
      conceptNote: "Review performance optimization hooks (useMemo, useCallback) in the video."
    },
    {
      id: 3,
      question: "What function can be returned from inside a `useEffect` callback?",
      options: [
        "A cleanup function that executes when the component unmounts or before the effect re-runs",
        "A new JSX component to render",
        "A Promise that cancels all network requests",
        "A Redux store dispatch action"
      ],
      correctIndex: 0,
      explanation: "Returning a function from useEffect acts as a cleanup mechanism (e.g., unsubscribing listeners, clearing timers).",
      conceptNote: "Re-watch the useEffect cleanup mechanism in the lesson."
    }
  ],
  "Next.js": [
    {
      id: 1,
      question: "What is a major advantage of React Server Components (RSCs) in Next.js App Router?",
      options: [
        "They execute on the server, sending zero JavaScript bundle to the client for rendered UI",
        "They eliminate the need for any CSS styling",
        "They execute directly inside the user's GPU",
        "They allow writing PHP scripts inside React"
      ],
      correctIndex: 0,
      explanation: "Server components render on the server, reducing the client JavaScript bundle size and enabling direct database access.",
      conceptNote: "Review Server Components vs Client Components in the Next.js tutorial."
    },
    {
      id: 2,
      question: "In Next.js App Router, what file name is reserved for defining a unique route's UI page?",
      options: ["page.jsx / page.tsx", "index.jsx / index.tsx", "route.jsx / route.tsx", "view.jsx / view.tsx"],
      correctIndex: 0,
      explanation: "The Next.js App Router uses special file conventions; `page.tsx` represents the public view for a route.",
      conceptNote: "Re-watch the App Router file conventions section in the video."
    },
    {
      id: 3,
      question: "What is Incremental Static Regeneration (ISR)?",
      options: [
        "Updating static pages in the background after deployment without rebuilding the entire site",
        "Re-rendering components on every client mouse click",
        "Compiling Docker images during continuous integration",
        "Deleting cached pages when the database restarts"
      ],
      correctIndex: 0,
      explanation: "ISR lets you retain the benefits of static generation while updating content dynamically as traffic comes in.",
      conceptNote: "Review static generation, SSR, and ISR in the Next.js course."
    }
  ],
  "TypeScript": [
    {
      id: 1,
      question: "What is the primary benefit of TypeScript over plain JavaScript?",
      options: [
        "Static type checking at compile-time to catch errors before code runs",
        "Faster runtime execution in browsers",
        "Automatic database query optimization",
        "Elimination of all runtime null pointer exceptions without code"
      ],
      correctIndex: 0,
      explanation: "TypeScript introduces a compile-time static type system that catches syntax, typing, and logic bugs during development.",
      conceptNote: "Re-watch the TypeScript introduction and static typing benefits."
    },
    {
      id: 2,
      question: "What is a Generic in TypeScript (e.g., `function identity<T>(arg: T): T`)?",
      options: [
        "A way to create reusable components/functions that work over a variety of types rather than a single one",
        "A variable that defaults to 'any' type in production",
        "An anonymous arrow function with no parameters",
        "A built-in TypeScript library for HTTP requests"
      ],
      correctIndex: 0,
      explanation: "Generics allow developers to define type parameters so functions, interfaces, and classes can operate on flexible types safely.",
      conceptNote: "Review TypeScript Generics syntax and use cases in the video."
    },
    {
      id: 3,
      question: "What does the `unknown` type represent in TypeScript compared to `any`?",
      options: [
        "A type-safe counterpart of `any` that requires type narrowing before performing operations on it",
        "An alias for undefined and null combined",
        "A variable that cannot be assigned any value",
        "A deprecated keyword in modern TypeScript"
      ],
      correctIndex: 0,
      explanation: "Unlike `any`, `unknown` forces you to perform type checking or assertions before invoking methods or accessing properties.",
      conceptNote: "Review the differences between any, unknown, and never in TypeScript."
    }
  ],

  // Backend
  "Node and Express JS": [
    {
      id: 1,
      question: "How does Node.js achieve high concurrency despite being single-threaded?",
      options: [
        "Through an event-driven, non-blocking I/O model powered by the Libuv event loop",
        "By spawning an OS thread for every incoming HTTP request",
        "By running separate V8 engines for each client connection",
        "By delegating all execution to the client browser"
      ],
      correctIndex: 0,
      explanation: "Node offloads asynchronous operations (file system, network, DNS) to Libuv's thread pool and notifies the event loop upon completion.",
      conceptNote: "Re-watch the Node.js architecture and Libuv event loop segment."
    },
    {
      id: 2,
      question: "What is middleware in Express.js?",
      options: [
        "Functions that have access to the request (req), response (res), and next middleware function in the cycle",
        "Software that installs npm dependencies automatically",
        "A database abstraction layer for SQL queries",
        "A client-side styling engine"
      ],
      correctIndex: 0,
      explanation: "Express middleware functions can execute code, modify request/response objects, end request-response cycles, and call next().",
      conceptNote: "Review Express middleware pipeline and next() function in the video."
    },
    {
      id: 3,
      question: "Which HTTP method should be used to update only specific fields of an existing resource?",
      options: ["PATCH", "PUT", "POST", "GET"],
      correctIndex: 0,
      explanation: "PATCH applies partial modifications to a resource, whereas PUT typically replaces the entire resource representation.",
      conceptNote: "Review RESTful API design principles and HTTP verbs."
    }
  ],
  "Backend (Part 1)": [
    {
      id: 1,
      question: "What is the purpose of the `npm package.json` file in a backend project?",
      options: [
        "Manages project metadata, installed dependencies, and execution scripts",
        "Stores sensitive database credentials securely in production",
        "Compiles JavaScript directly into bytecode for the CPU",
        "Serves as the primary web server config for Nginx"
      ],
      correctIndex: 0,
      explanation: "package.json tracks project configuration, npm dependencies, versions, and automation scripts (like start or test).",
      conceptNote: "Review initializing Node projects and package.json structure in Part 1."
    },
    {
      id: 2,
      question: "What does CORS (Cross-Origin Resource Sharing) protect against?",
      options: [
        "Unauthorized requests made by malicious web pages to a different domain on behalf of a user",
        "SQL injection attacks in backend queries",
        "Server CPU overutilization during peak traffic",
        "Hard drive failures in database clusters"
      ],
      correctIndex: 0,
      explanation: "CORS is a browser security mechanism that restricts HTTP requests initiated from scripts across different origins.",
      conceptNote: "Re-watch the CORS security explanation in the backend tutorial."
    },
    {
      id: 3,
      question: "How do environment variables (e.g., via `dotenv`) improve application security?",
      options: [
        "They keep sensitive credentials like API keys and database passwords out of source code repositories",
        "They encrypt files stored on the server's hard drive",
        "They automatically sanitize all SQL inputs",
        "They prevent DDoS attacks by rate limiting requests"
      ],
      correctIndex: 0,
      explanation: "Environment variables allow configuring sensitive secrets per deployment environment without hardcoding them into git.",
      conceptNote: "Review using .env files and process.env in Node.js."
    }
  ],
  "Backend (Part 2)": [
    {
      id: 1,
      question: "What are the three parts of a JSON Web Token (JWT)?",
      options: [
        "Header, Payload, and Signature",
        "Username, Password, and Salt",
        "Public Key, Private Key, and Nonce",
        "Issuer, Timestamp, and Session ID"
      ],
      correctIndex: 0,
      explanation: "A JWT consists of three Base64URL-encoded parts: Header (algorithm), Payload (claims), and Signature (cryptographic hash).",
      conceptNote: "Re-watch the JWT authentication breakdown in Part 2."
    },
    {
      id: 2,
      question: "Why should passwords never be stored in plain text in a database?",
      options: [
        "If the database is breached, attacker immediately gains access; passwords must be salted and hashed (e.g., bcrypt)",
        "Plain text passwords take up twice as much disk space",
        "SQL databases cannot index plain text strings",
        "Browsers will refuse to transmit plain text passwords"
      ],
      correctIndex: 0,
      explanation: "Cryptographic hashing with unique salts ensures that even if database records leak, the original passwords remain protected.",
      conceptNote: "Review password hashing with bcrypt and security best practices."
    },
    {
      id: 3,
      question: "What is the purpose of centralized error handling middleware in Express?",
      options: [
        "Catching unhandled exceptions and returning standard, safe error responses without leaking stack traces",
        "Automatically restarting the Node process on every syntax error",
        "Sending error log emails directly to website visitors",
        "Translating error messages into multiple spoken languages"
      ],
      correctIndex: 0,
      explanation: "An Express error handler `(err, req, res, next)` provides a uniform response structure and protects internal details.",
      conceptNote: "Review global error handling middleware in Express."
    }
  ],
  "MongoDB": [
    {
      id: 1,
      question: "How does MongoDB store data internally?",
      options: [
        "In BSON (Binary JSON) documents organized inside collections",
        "In relational tables with strict fixed schemas and foreign keys",
        "In flat CSV files stored on local disks",
        "In memory-only hash rings without disk persistence"
      ],
      correctIndex: 0,
      explanation: "MongoDB is a document-oriented NoSQL database that stores flexible, schema-less data in BSON format.",
      conceptNote: "Review MongoDB document model and BSON format in the tutorial."
    },
    {
      id: 2,
      question: "What is the purpose of an Index in MongoDB?",
      options: [
        "Drastically speeds up query performance by creating a sorted data structure (B-Tree) of field values",
        "Encrypts fields so unauthorized users cannot read them",
        "Enforces relationship constraints between different databases",
        "Generates automatic backups of deleted documents"
      ],
      correctIndex: 0,
      explanation: "Without indexes, MongoDB must perform a collection scan (checking every document). Indexes provide efficient lookup.",
      conceptNote: "Re-watch the indexing and query optimization section in MongoDB."
    },
    {
      id: 3,
      question: "What is the MongoDB Aggregation Pipeline?",
      options: [
        "A framework for multi-stage data processing and transformation (e.g., $match, $group, $sort)",
        "A replication pipeline for syncing read replicas",
        "A network connection pool for Node.js drivers",
        "A tool for migrating MongoDB data into PostgreSQL"
      ],
      correctIndex: 0,
      explanation: "The aggregation pipeline processes documents through ordered stages to filter, group, calculate, and transform data.",
      conceptNote: "Review MongoDB Aggregation framework stages in the video."
    }
  ],
  "SQL": [
    {
      id: 1,
      question: "What is the difference between an INNER JOIN and a LEFT JOIN in SQL?",
      options: [
        "INNER JOIN returns only matching rows from both tables; LEFT JOIN returns all rows from the left table plus matching rows",
        "INNER JOIN sorts by ascending ID; LEFT JOIN sorts descending",
        "LEFT JOIN deletes unmatched rows from the right table",
        "There is no difference; they are interchangeable aliases"
      ],
      correctIndex: 0,
      explanation: "LEFT JOIN retains all records from the left table, populating NULLs for right table columns when no match exists.",
      conceptNote: "Review SQL JOIN types (INNER, LEFT, RIGHT, FULL) in the video."
    },
    {
      id: 2,
      question: "What does the ACID acronym stand for in database management systems?",
      options: [
        "Atomicity, Consistency, Isolation, Durability",
        "Availability, Concurrency, Integrity, Distribution",
        "Authentication, Cryptography, Identity, Decryption",
        "Accuracy, Compression, Indexing, Deduplication"
      ],
      correctIndex: 0,
      explanation: "ACID principles guarantee that database transactions are processed reliably even during crashes or power failures.",
      conceptNote: "Re-watch the explanation of database transactions and ACID properties."
    },
    {
      id: 3,
      question: "How do you protect a web application from SQL Injection attacks?",
      options: [
        "Use parameterized queries (prepared statements) or an ORM instead of string concatenation",
        "Only allow numbers in form input fields",
        "Store database tables in separate cloud accounts",
        "Limit database queries to 10 rows per request"
      ],
      correctIndex: 0,
      explanation: "Parameterized queries ensure user input is treated strictly as data parameters rather than executable SQL syntax.",
      conceptNote: "Review SQL injection prevention and prepared statements."
    }
  ],
  "Relational Database (MySQL/PostgreSQL)": [
    {
      id: 1,
      question: "What is a Foreign Key constraint in a relational database?",
      options: [
        "A field in one table that uniquely identifies a row in another table, enforcing referential integrity",
        "An encrypted access token used to connect across cloud databases",
        "A temporary index dropped after each query execution",
        "A primary key generated on external third-party servers"
      ],
      correctIndex: 0,
      explanation: "Foreign keys enforce referential integrity between tables, ensuring orphaned records are not created.",
      conceptNote: "Review relational database relationships and foreign keys in the lesson."
    },
    {
      id: 2,
      question: "What is Database Normalization (e.g., 1NF, 2NF, 3NF)?",
      options: [
        "The process of structuring tables to reduce data redundancy and improve data integrity",
        "Scaling database servers by adding more CPU cores",
        "Backing up database snapshots on external storage",
        "Converting relational SQL tables into unstructured JSON logs"
      ],
      correctIndex: 0,
      explanation: "Normalization decomposes complex tables into well-structured relations to prevent update anomalies and duplicate data.",
      conceptNote: "Re-watch the Database Normalization rules explanation."
    },
    {
      id: 3,
      question: "What is the primary advantage of PostgreSQL over simple key-value stores for business applications?",
      options: [
        "Support for complex relational queries, strong ACID compliance, indexing types (GIN/GiST), and JSONB support",
        "Inability to query data across multiple tables",
        "Zero disk storage requirement",
        "Exclusive execution in browser local storage"
      ],
      correctIndex: 0,
      explanation: "PostgreSQL is a robust, highly extensible RDBMS supporting complex transactions, relationships, and structured/semi-structured data.",
      conceptNote: "Review PostgreSQL architecture and core strengths in the video."
    }
  ],
  "Redis": [
    {
      id: 1,
      question: "Why is Redis significantly faster than disk-based databases like MySQL for read operations?",
      options: [
        "Redis stores all datasets in RAM (in-memory) with optimized data structures",
        "Redis skips data integrity checks entirely",
        "Redis only allows reading one record per second",
        "Redis compresses queries using lossy compression"
      ],
      correctIndex: 0,
      explanation: "Reading from RAM occurs in nanoseconds/microseconds, orders of magnitude faster than disk I/O.",
      conceptNote: "Review Redis in-memory architecture and performance in the video."
    },
    {
      id: 2,
      question: "What is a TTL (Time-To-Live) in Redis?",
      options: [
        "An expiration timeout after which Redis automatically deletes or invalidates the key",
        "The time taken to establish a TCP socket connection",
        "The delay between database replication intervals",
        "The duration of user authentication tokens"
      ],
      correctIndex: 0,
      explanation: "Setting a TTL ensures cached keys expire automatically, keeping memory usage bounded and preventing stale data.",
      conceptNote: "Re-watch the key expiration and caching patterns section."
    },
    {
      id: 3,
      question: "In the Cache-Aside pattern, what does the application do on a cache miss?",
      options: [
        "Queries the primary database, stores the result in Redis with a TTL, and returns the data to the client",
        "Returns an HTTP 500 error to the client",
        "Wipes the entire Redis cache memory",
        "Pauses execution until another user populates the cache"
      ],
      correctIndex: 0,
      explanation: "On a cache miss, the app loads data from the persistent DB, populates the cache for future requests, and responds to the user.",
      conceptNote: "Review caching strategies (Cache-Aside vs Write-Through) in the lesson."
    }
  ],

  // System Design
  "System Design": [
    {
      id: 1,
      question: "What is horizontal scaling (scaling out)?",
      options: [
        "Adding more server instances to distribute load across a pool of machines",
        "Upgrading a single machine's CPU and RAM specifications",
        "Switching from SQL to a NoSQL database",
        "Reducing database size through compression"
      ],
      correctIndex: 0,
      explanation: "Horizontal scaling scales out by adding commodity nodes, whereas vertical scaling upgrades the existing machine.",
      conceptNote: "Review horizontal vs vertical scaling in the System Design tutorial."
    },
    {
      id: 2,
      question: "What is the primary role of a Load Balancer?",
      options: [
        "Distributing incoming network traffic evenly across a group of backend backend servers",
        "Encrypting user passwords in database tables",
        "Compiling frontend React code into HTML files",
        "Executing cron jobs at midnight"
      ],
      correctIndex: 0,
      explanation: "Load balancers maximize throughput, minimize response time, and ensure no single server becomes a point of failure.",
      conceptNote: "Re-watch the Load Balancing mechanisms section in the video."
    },
    {
      id: 3,
      question: "According to the CAP Theorem, what can a distributed system guarantee during a network partition (P)?",
      options: [
        "Either Consistency (C) or Availability (A), but not both simultaneously",
        "Both Consistency and Availability without compromise",
        "Neither Consistency nor Availability",
        "Unlimited transaction throughput at zero latency"
      ],
      correctIndex: 0,
      explanation: "When network communication fails between nodes (partition), the system must choose between consistent data or responding to all queries.",
      conceptNote: "Review the CAP theorem explanation in the System Design course."
    }
  ],
  "System Design (Part 1)": [
    {
      id: 1,
      question: "What is latency versus throughput in distributed systems?",
      options: [
        "Latency is the time taken to process a single request; throughput is the number of requests processed per second",
        "Latency is total server storage; throughput is network card bandwidth",
        "Latency measures error rate; throughput measures CPU temperature",
        "They are identical metrics measured in milliseconds"
      ],
      correctIndex: 0,
      explanation: "Latency measures delay (e.g., 20ms response time), while throughput measures capacity/volume (e.g., 10,000 requests/sec).",
      conceptNote: "Re-watch the latency vs throughput section in System Design Part 1."
    },
    {
      id: 2,
      question: "What is a Single Point of Failure (SPOF)?",
      options: [
        "A component whose failure will cause the entire system to stop functioning",
        "A bug in a client's JavaScript code",
        "An expired SSL certificate on a dev server",
        "A database query returning zero rows"
      ],
      correctIndex: 0,
      explanation: "Eliminating SPOFs through redundancy (e.g., multiple web servers, database replicas) is critical for high availability.",
      conceptNote: "Review redundancy and high availability principles in the video."
    },
    {
      id: 3,
      question: "What is the primary purpose of a Content Delivery Network (CDN)?",
      options: [
        "Serving static assets (images, CSS, JS) from geographically distributed edge servers closest to users",
        "Hosting backend business logic and authentication endpoints",
        "Managing primary database write transactions",
        "Generating dynamic server-side HTML on every user click"
      ],
      correctIndex: 0,
      explanation: "CDNs cache static assets at edge locations worldwide, drastically reducing round-trip latency for global users.",
      conceptNote: "Review CDNs and caching tiers in the lesson."
    }
  ],
  "System Design (Part 2)": [
    {
      id: 1,
      question: "What is Database Sharding?",
      options: [
        "Horizontally partitioning data across multiple database instances based on a shard key",
        "Creating read-only copies of a database",
        "Compressing database backup files on Amazon S3",
        "Converting relational tables into MongoDB collections"
      ],
      correctIndex: 0,
      explanation: "Sharding splits a huge database into smaller, faster, more manageable pieces called shards across multiple servers.",
      conceptNote: "Re-watch database sharding and partitioning in Part 2."
    },
    {
      id: 2,
      question: "What problem does the Read Replica pattern solve in database architecture?",
      options: [
        "Offloads read-heavy query traffic from the primary write database to multiple read-only copies",
        "Prevents disk crashes by duplicating network cables",
        "Speeds up write transactions by skipping disk persistence",
        "Replaces database passwords with biometric keys"
      ],
      correctIndex: 0,
      explanation: "Since most web apps are read-heavy (90%+ reads), read replicas handle SELECT queries while the primary handles writes.",
      conceptNote: "Review Primary-Replica database replication in the video."
    },
    {
      id: 3,
      question: "What is Asynchronous Processing with Message Queues (e.g., Kafka, RabbitMQ) used for?",
      options: [
        "Decoupling slow tasks (like email sending or video processing) from user-facing HTTP request cycles",
        "Running synchronous database queries faster",
        "Replacing HTTP requests with Bluetooth transfers",
        "Enforcing strict CSS styling rules on mobile clients"
      ],
      correctIndex: 0,
      explanation: "Queues decouple producer and consumer services, allowing long-running jobs to process in the background without blocking users.",
      conceptNote: "Review Message Queues and asynchronous architecture in the lesson."
    }
  ],

  // System Design Hindi (14 phases topics)
  "System Design for Beginners": [
    {
      id: 1,
      question: "In system design, what does 'Stateless Architecture' mean for web servers?",
      options: [
        "Servers do not store client session data locally, allowing any server to handle any incoming request",
        "Servers do not have an operating system installed",
        "Servers discard all database tables on reboot",
        "Servers only accept static HTML files"
      ],
      correctIndex: 0,
      explanation: "Statelessness enables effortless horizontal auto-scaling because requests can be routed to any available instance.",
      conceptNote: "Re-watch the Stateless vs Stateful server architecture section in Piyush Garg's video."
    },
    {
      id: 2,
      question: "What is the difference between Vertical Scaling and Horizontal Scaling?",
      options: [
        "Vertical scaling upgrades CPU/RAM on one machine; Horizontal scaling adds more machines into a cluster",
        "Vertical scaling adds network switches; Horizontal scaling adds hard drives",
        "Vertical scaling is cheaper and infinite; Horizontal scaling has strict hardware ceilings",
        "There is no difference between them"
      ],
      correctIndex: 0,
      explanation: "Vertical scaling has a strict hardware ceiling and downtime risks; horizontal scaling offers high availability and elastic growth.",
      conceptNote: "Review scaling fundamentals in the lesson."
    },
    {
      id: 3,
      question: "Why is a Reverse Proxy (like Nginx) placed in front of application servers?",
      options: [
        "For SSL termination, load balancing, caching, and masking internal server topology",
        "To compile frontend code into binary executables",
        "To act as the primary database storage engine",
        "To restrict internet access for backend developers"
      ],
      correctIndex: 0,
      explanation: "Reverse proxies shield backend servers, handle TLS termination, compress responses, and route traffic efficiently.",
      conceptNote: "Review Reverse Proxy vs Forward Proxy in the video."
    }
  ],
  "System Design Crash Course - Part 2": [
    {
      id: 1,
      question: "What is Database Replication Lag?",
      options: [
        "The delay between a write committed on the primary database and its propagation to read replicas",
        "The time taken to reboot a database server",
        "The latency of typing an SQL query in a terminal",
        "The delay when transferring database tables via FTP"
      ],
      correctIndex: 0,
      explanation: "Asynchronous replication means read replicas may momentarily serve slightly outdated data until synced.",
      conceptNote: "Review asynchronous database replication and replication lag in Part 2."
    },
    {
      id: 2,
      question: "What is a Cache Invalidation strategy?",
      options: [
        "A mechanism to ensure outdated cache entries are removed or updated when the underlying data changes",
        "A method to delete the entire database when cache is full",
        "A script to convert SQL queries into Redis keys",
        "A security measure against DDoS attacks"
      ],
      conceptNote: "Re-watch the cache invalidation and eviction policies section.",
      correctIndex: 0,
      explanation: "Cache invalidation ensures data consistency between the cache and source-of-truth database."
    },
    {
      id: 3,
      question: "Which eviction policy removes the least recently accessed item when the cache reaches memory capacity?",
      options: ["LRU (Least Recently Used)", "FIFO (First In, First Out)", "LFU (Least Frequently Used)", "Random Eviction"],
      correctIndex: 0,
      explanation: "LRU evicts items that haven't been requested for the longest period of time.",
      conceptNote: "Review cache eviction algorithms (LRU, LFU, FIFO) in the video."
    }
  ],
  "System Design - Event Sourcing": [
    {
      id: 1,
      question: "What is the core principle of Event Sourcing in system architecture?",
      options: [
        "Persisting state changes as an immutable, append-only sequence of domain events rather than just the current state",
        "Storing all database records in raw text files",
        "Using third-party analytics trackers on buttons",
        "Generating client UI components dynamically from CSS"
      ],
      correctIndex: 0,
      explanation: "Event Sourcing maintains an append-only log of every state transition, providing 100% auditability and time-travel replay.",
      conceptNote: "Re-watch the Event Sourcing architecture explanation in the video."
    },
    {
      id: 2,
      question: "How is the current state of an entity determined in an Event-Sourced system?",
      options: [
        "By replaying all recorded historical events for that entity in chronological order",
        "By querying a single mutable row updated by UPDATE queries",
        "By requesting the state from the user's browser storage",
        "By calculating a random hash"
      ],
      correctIndex: 0,
      explanation: "Current state is derived by replaying past events, often optimized with periodic snapshotting.",
      conceptNote: "Review event replay and snapshotting concepts in the lesson."
    },
    {
      id: 3,
      question: "What is an Event Snapshot in Event Sourcing?",
      options: [
        "A cached point-in-time state that eliminates the need to replay thousands of historical events from the beginning",
        "A screenshot of the database admin dashboard",
        "An image uploaded by users during an event",
        "A backup file sent to an email address"
      ],
      correctIndex: 0,
      explanation: "Snapshots prevent performance degradation when entities accumulate thousands of historical events.",
      conceptNote: "Re-watch the snapshot optimization section in the video."
    }
  ],
  "CQRS System Design Pattern": [
    {
      id: 1,
      question: "What does the CQRS architectural pattern stand for?",
      options: [
        "Command Query Responsibility Segregation",
        "Centralized Queue Routing Service",
        "Continuous Query Replication Standard",
        "Cluster Quality Resource System"
      ],
      correctIndex: 0,
      explanation: "CQRS separates read (queries) and write (commands) operations into separate models/services.",
      conceptNote: "Review the CQRS concept introduction in the video."
    },
    {
      id: 2,
      question: "Why would a system separate the Read model from the Write model in CQRS?",
      options: [
        "To optimize reads (e.g., denormalized elasticsearch views) independently from transactional writes (e.g., normalized SQL)",
        "To prevent developers from running SELECT queries",
        "To reduce internet bandwidth consumption by 90%",
        "To eliminate the need for an operating system"
      ],
      correctIndex: 0,
      explanation: "Read and write workloads have vastly different scaling, schema, and performance requirements.",
      conceptNote: "Re-watch why CQRS is used in high-scale systems."
    },
    {
      id: 3,
      question: "What consistency model is typically accepted between Command and Query stores in CQRS?",
      options: [
        "Eventual Consistency — the read store updates shortly after the command executes asynchronously",
        "Immediate Strict ACID consistency across all worldwide nodes with zero latency",
        "No consistency — read stores never synchronize with write stores",
        "Manual consistency requiring daily human database syncs"
      ],
      correctIndex: 0,
      explanation: "In distributed CQRS, projections update asynchronously via event buses, resulting in eventual consistency.",
      conceptNote: "Review eventual consistency in CQRS systems."
    }
  ],
  "Back of Envelope Calculation - System Design Concept": [
    {
      id: 1,
      question: "Why are Back-of-the-Envelope calculations critical in system design interviews?",
      options: [
        "To estimate capacity, storage, bandwidth, and server requirements before designing architecture",
        "To test a candidate's handwriting speed on paper",
        "To prove the exact price of AWS bill to the penny",
        "To verify client screen resolution settings"
      ],
      correctIndex: 0,
      explanation: "Calculations evaluate trade-offs and guide choices between memory vs disk, single server vs distributed clusters.",
      conceptNote: "Review back-of-the-envelope estimation methodology in the video."
    },
    {
      id: 2,
      question: "If a system handles 100 Million daily active users, each generating 10 requests per day, what is the approximate QPS (Queries Per Second)?",
      options: [
        "~11,600 QPS (1 Billion requests / ~86,400 seconds in a day)",
        "~100 QPS",
        "~1,000,000 QPS",
        "~500 QPS"
      ],
      correctIndex: 0,
      explanation: "100M * 10 = 1,000,000,000 requests. There are ~86,400 seconds/day. 1,000,000,000 / 86,400 ≈ 11,574 QPS.",
      conceptNote: "Re-watch the QPS calculation example in the video."
    },
    {
      id: 3,
      question: "If each user tweet takes 500 Bytes of storage and 100M tweets are posted daily, how much storage is needed per year?",
      options: [
        "~18.25 Terabytes (TB) per year (50 GB/day * 365)",
        "~500 Megabytes per year",
        "~100 Petabytes per year",
        "~1 Gigabyte per year"
      ],
      correctIndex: 0,
      explanation: "100M * 500 B = 50 GB/day. 50 GB * 365 days = 18,250 GB ≈ 18.25 TB/year.",
      conceptNote: "Review storage capacity planning formulas in the lesson."
    }
  ],
  "Master Rate Limiting - System Design": [
    {
      id: 1,
      question: "What is the primary purpose of Rate Limiting in an API system?",
      options: [
        "Preventing abuse, DDoS attacks, brute force attempts, and protecting backend services from overload",
        "Forcing users to upgrade their web browsers",
        "Compiling server code into faster machine instructions",
        "Deleting inactive user accounts"
      ],
      correctIndex: 0,
      explanation: "Rate limiting controls the rate of traffic sent by clients to maintain service availability and fairness.",
      conceptNote: "Re-watch the introduction to Rate Limiting algorithms in the video."
    },
    {
      id: 2,
      question: "How does the Token Bucket algorithm work?",
      options: [
        "Tokens are added to a bucket at a constant rate; each request consumes a token, and requests are dropped if the bucket is empty",
        "Requests are stored in an infinite array and executed sequentially",
        "All requests in a 1-minute window are blocked if any user makes an error",
        "Tokens are generated by user passwords"
      ],
      correctIndex: 0,
      explanation: "Token Bucket allows short bursts of traffic up to the bucket capacity while maintaining an average rate limit.",
      conceptNote: "Review Token Bucket vs Leaky Bucket algorithms in the lesson."
    },
    {
      id: 3,
      question: "Which HTTP status code is standard for requests rejected due to rate limits?",
      options: ["429 Too Many Requests", "403 Forbidden", "503 Service Unavailable", "400 Bad Request"],
      correctIndex: 0,
      explanation: "HTTP 429 indicates the user has sent too many requests in a given amount of time.",
      conceptNote: "Review standard rate limit response headers (Retry-After, X-RateLimit-Remaining)."
    }
  ],
  "Consistent Hashing - System Design": [
    {
      id: 1,
      question: "What problem does Consistent Hashing solve compared to traditional modulo hashing (`hash(key) % N`)?",
      options: [
        "When nodes are added or removed, only k/N keys need to be remapped instead of almost all keys",
        "It prevents all hash collisions completely",
        "It makes database queries run without using RAM",
        "It generates passwords for database administrators"
      ],
      correctIndex: 0,
      explanation: "In standard modulo hashing, changing N invalidates virtually 100% of cache keys; consistent hashing remaps only a fraction.",
      conceptNote: "Re-watch Piyush Garg's explanation of why modulo hashing fails at scale."
    },
    {
      id: 2,
      question: "What role do 'Virtual Nodes' play in a Consistent Hashing ring?",
      options: [
        "They ensure even distribution of keys across physical nodes, preventing hotspots and load imbalances",
        "They replace physical servers with simulated AI instances",
        "They encrypt network traffic between nodes",
        "They execute database migrations in the background"
      ],
      correctIndex: 0,
      explanation: "Each physical server is mapped to multiple points (virtual nodes) on the hash ring to achieve uniform key distribution.",
      conceptNote: "Review virtual nodes and hash ring balancing in the video."
    },
    {
      id: 3,
      question: "How is a key mapped to a server in a Consistent Hashing ring?",
      options: [
        "The key is hashed to a position on the ring, and you move clockwise until you encounter the first server node",
        "The key is sent to a random server picked by an RNG",
        "The key is duplicated to all servers on the ring simultaneously",
        "The key is routed to the server with the lowest IP address"
      ],
      correctIndex: 0,
      explanation: "Keys map onto the circular ring and are assigned to the first server whose position is greater than or equal to the key's position.",
      conceptNote: "Review the clockwise traversal mechanism on the hash ring."
    }
  ],
  "How Video Streaming Works on Scale - System Design": [
    {
      id: 1,
      question: "Why do modern streaming platforms (YouTube, Netflix) chunk videos into small 2-10 second segments?",
      options: [
        "To enable Adaptive Bitrate Streaming (ABR) and allow instant playback without downloading the full multi-GB file",
        "Because browsers cannot play video files larger than 10 Megabytes",
        "To scramble video data for copyright protection",
        "Because cloud storage cannot store single large files"
      ],
      correctIndex: 0,
      explanation: "Chunking lets players buffer short intervals and switch resolutions (1080p -> 720p -> 480p) dynamically based on network speed.",
      conceptNote: "Re-watch the video chunking and transcoding explanation in the video."
    },
    {
      id: 2,
      question: "What is HLS (HTTP Live Streaming) and MPEG-DASH?",
      options: [
        "Standard adaptive bitrate streaming communication protocols that deliver video over regular HTTP",
        "Proprietary video editing desktop applications",
        "Hardware graphics cards specialized for encoding",
        "Specialized browser plugins required to play sound"
      ],
      correctIndex: 0,
      explanation: "HLS and DASH break streams into HTTP-based file chunks indexed by playlist manifest files (.m3u8 or .mpd).",
      conceptNote: "Review streaming protocols (HLS vs DASH) in the video."
    },
    {
      id: 3,
      question: "How do CDNs handle video streaming for viral content?",
      options: [
        "Cache popular video chunks at edge locations, serving millions of viewers from edge RAM/SSD rather than hitting origin storage",
        "Transcode the video live on each viewer's mobile device",
        "Send the raw video via peer-to-peer torrents to all users",
        "Compress the video into a single animated GIF"
      ],
      correctIndex: 0,
      explanation: "Edge caching absorbs 99%+ of video segment traffic, protecting origin storage servers from collapse.",
      conceptNote: "Review CDN edge caching for video streaming in the lesson."
    }
  ],
  "System Design of UPI Payments": [
    {
      id: 1,
      question: "What is an Idempotency Key in payment processing systems (like UPI or Stripe)?",
      options: [
        "A unique identifier sent with a transaction to ensure duplicate requests (e.g., retries) do not charge the user twice",
        "A user's 4-digit secret ATM pin number",
        "An encryption key used to decode bank statements",
        "A session cookie saved in the mobile phone browser"
      ],
      correctIndex: 0,
      explanation: "Idempotency guarantees that performing an operation multiple times produces the exact same outcome as performing it once.",
      conceptNote: "Re-watch the section on idempotency in financial transactions."
    },
    {
      id: 2,
      question: "How do payment architectures handle transactions across multiple independent banking databases?",
      options: [
        "Using distributed transaction coordination such as the Saga Pattern or Two-Phase Commit (2PC)",
        "By executing regular synchronous SQL statements across all banks without transactions",
        "By allowing banks to reconcile errors once a year",
        "By having the user manually call both banks to confirm transfer"
      ],
      correctIndex: 0,
      explanation: "The Saga pattern coordinates local transactions across microservices using compensating transactions if a step fails.",
      conceptNote: "Review distributed transactions and the Saga pattern in the video."
    },
    {
      id: 3,
      question: "Why are append-only ledgers used in financial banking systems?",
      options: [
        "Financial records must never be overwritten or deleted; corrections are made by appending compensating entries",
        "Relational databases cannot perform UPDATE queries on numbers",
        "Append-only ledgers require zero disk space",
        "To comply with mobile app store guidelines"
      ],
      correctIndex: 0,
      explanation: "Double-entry bookkeeping and append-only audit logs guarantee accountability and prevent fraudulent record tampering.",
      conceptNote: "Review financial ledger design and double-entry accounting in the lesson."
    }
  ],
  "What are Bloom Filters? | System Design": [
    {
      id: 1,
      question: "What is a Bloom Filter?",
      options: [
        "A space-efficient probabilistic data structure used to test whether an element is definitely NOT in a set or MIGHT be in a set",
        "A CSS filter used to blur background images in web apps",
        "A compression algorithm used exclusively for video audio tracks",
        "A database index that guarantees 100% exact matches with zero false positives"
      ],
      correctIndex: 0,
      explanation: "Bloom filters check set membership using bit arrays and hash functions; they can have false positives, but NEVER false negatives.",
      conceptNote: "Re-watch Piyush Garg's definition and properties of Bloom Filters."
    },
    {
      id: 2,
      question: "Can a Bloom Filter return a False Negative (saying an item doesn't exist when it actually does)?",
      options: [
        "No, false negatives are impossible; if a Bloom filter says an element is absent, it is guaranteed absent",
        "Yes, false negatives occur 50% of the time",
        "Yes, if the bit array is completely filled with zeros",
        "It depends on the operating system running the code"
      ],
      correctIndex: 0,
      explanation: "Because bits for an existing element are always set to 1, any 0 bit proves with 100% certainty the element was never added.",
      conceptNote: "Review the mathematical guarantee behind Bloom filter false negatives."
    },
    {
      id: 3,
      question: "Where are Bloom Filters commonly used in real-world systems?",
      options: [
        "Checking username availability, preventing expensive disk/DB lookups for non-existent keys (e.g., BigTable, Cassandra), and malicious URL detection",
        "Rendering 3D graphics in mobile games",
        "Formatting JSON responses in Node.js",
        "Generating authentication passwords"
      ],
      correctIndex: 0,
      explanation: "Databases use Bloom filters to avoid reading from disk if the key is definitely not in the storage file.",
      conceptNote: "Review real-world applications of Bloom Filters in the video."
    }
  ],
  "System Design Behind Multi-Conference Video Calls - WebRTC vs SFU vs MCU": [
    {
      id: 1,
      question: "Why does a peer-to-peer (Mesh) WebRTC connection fail when a call exceeds 4-5 participants?",
      options: [
        "Each user must upload their stream to every other participant (N*(N-1) connections), saturating client uplink bandwidth",
        "WebRTC protocol prohibits more than 2 users by specification",
        "Browser memory crashes when displaying more than 3 video tags",
        "Internet routers block encrypted video packets"
      ],
      correctIndex: 0,
      explanation: "In full mesh, each client encodes and uploads N-1 video streams, which rapidly overwhelms home upstream bandwidth and CPU.",
      conceptNote: "Re-watch the Mesh architecture limitations section in the video."
    },
    {
      id: 2,
      question: "What is an SFU (Selective Forwarding Unit) in video conference architecture?",
      options: [
        "A server that receives one stream from each participant and forwards them to other participants without transcoding or decoding",
        "A client-side video player plugin",
        "A centralized database for storing recorded MP4 files",
        "A network router that prioritizes audio packets over video"
      ],
      correctIndex: 0,
      explanation: "SFUs are lightweight routers: each client uploads only 1 stream to the SFU, and the SFU distributes it to everyone else.",
      conceptNote: "Review SFU vs Mesh vs MCU architecture in the video."
    },
    {
      id: 3,
      question: "What is the primary difference between an MCU (Multipoint Control Unit) and an SFU?",
      options: [
        "An MCU decodes and mixes all participant videos into a single composite video stream on the server before sending to clients",
        "An MCU cannot handle audio streams",
        "An MCU runs directly on the user's mobile browser without servers",
        "An MCU only supports text chat messages"
      ],
      correctIndex: 0,
      explanation: "MCUs mix video on the server (heavy server CPU cost), while SFUs simply forward individual streams (low server CPU cost).",
      conceptNote: "Review MCU vs SFU trade-offs in the lesson."
    }
  ],
  "Gossip Protocol System Design": [
    {
      id: 1,
      question: "What is the Gossip Protocol used for in decentralized distributed systems (e.g., Cassandra, Consul)?",
      options: [
        "Decentralized peer-to-peer communication for node discovery, health monitoring, and state convergence without a master node",
        "Transmitting private chat messages between end users",
        "Formatting SQL queries across read replicas",
        "Compressing image files before cloud upload"
      ],
      correctIndex: 0,
      explanation: "Gossip protocols mimic epidemics: nodes periodically share state with random peers, ensuring exponential cluster-wide convergence.",
      conceptNote: "Re-watch Piyush Garg's introduction to Gossip Protocols."
    },
    {
      id: 2,
      question: "How does the Gossip Protocol handle node failure detection?",
      options: [
        "Nodes increment heartbeats; if a node's heartbeat stops updating after a threshold, gossip marks it suspicious and then dead",
        "The master database immediately sends an SMS to the cluster admin",
        "The failed node automatically deletes its hard drive",
        "Failure cannot be detected without a centralized supervisor"
      ],
      correctIndex: 0,
      explanation: "Decentralized heartbeat counters disseminated via gossip allow the cluster to reach consensus on node liveness.",
      conceptNote: "Review failure detection and heartbeat dissemination in the video."
    },
    {
      id: 3,
      question: "What is a major advantage of the Gossip Protocol's architecture?",
      options: [
        "High fault-tolerance, decentralized resilience, and no Single Point of Failure (SPOF)",
        "Zero network message overhead",
        "Guaranteed instantaneous data synchronization in 0 milliseconds",
        "Elimination of all data replication requirements"
      ],
      correctIndex: 0,
      explanation: "Because there is no central master, the failure of any individual node does not disrupt cluster communication.",
      conceptNote: "Review Gossip Protocol benefits and scalability in the lesson."
    }
  ],
  "Master Queues | System Design Interview": [
    {
      id: 1,
      question: "What is the fundamental difference between RabbitMQ (Message Broker) and Apache Kafka (Event Streaming Platform)?",
      options: [
        "RabbitMQ pushes messages and deletes them once acknowledged; Kafka stores messages in an immutable, replayable distributed commit log",
        "RabbitMQ only works with Python; Kafka only works with C++",
        "Kafka cannot handle high-throughput event streams",
        "RabbitMQ stores messages forever on hard drives without eviction"
      ],
      correctIndex: 0,
      explanation: "RabbitMQ is a smart-broker/dumb-consumer queue (ephemeral), whereas Kafka is a dumb-broker/smart-consumer append-only log.",
      conceptNote: "Re-watch the RabbitMQ vs Kafka comparison in the video."
    },
    {
      id: 2,
      question: "What is a Dead Letter Queue (DLQ)?",
      options: [
        "A queue where messages that fail processing multiple times are sent for inspection and debugging without blocking the main queue",
        "A queue of deleted user accounts awaiting permanent purge",
        "A discarded network packet log in Nginx",
        "An encrypted storage partition for user passwords"
      ],
      correctIndex: 0,
      explanation: "DLQs isolate problematic 'poison pill' messages so valid messages continue processing smoothly.",
      conceptNote: "Review Dead Letter Queues and error recovery in the lesson."
    },
    {
      id: 3,
      question: "How do Consumer Groups in Kafka enable horizontal scaling of message processing?",
      options: [
        "Each partition in a topic is consumed by exactly one consumer within the consumer group, allowing parallel consumption",
        "They encrypt consumer traffic with SSL certificates",
        "They turn all consumers into write-only databases",
        "They combine multiple consumers into a single Docker container"
      ],
      correctIndex: 0,
      explanation: "Kafka partitions allow distributing partition processing across multiple consumer instances in parallel.",
      conceptNote: "Review Kafka consumer groups and partitioning in the video."
    }
  ],
  "System Design Patterns you should Master Right Now": [
    {
      id: 1,
      question: "What does the Circuit Breaker pattern do in microservices architecture?",
      options: [
        "Stops sending requests to a failing service after a failure threshold is reached, returning immediate fallbacks and preventing cascading failure",
        "Shuts down the cloud server when electricity costs spike",
        "Encrypts all database traffic using symmetric keys",
        "Automatically deletes old Git branches"
      ],
      correctIndex: 0,
      explanation: "Circuit breakers have 3 states (Closed, Open, Half-Open) to protect services from cascading failure during downstream outages.",
      conceptNote: "Re-watch the Circuit Breaker pattern explanation in the video."
    },
    {
      id: 2,
      question: "What problem does the Outbox Pattern solve in distributed systems?",
      options: [
        "Ensures atomic synchronization between database writes and message broker publishing without dual-write inconsistencies",
        "Compiles email newsletters before sending them to users",
        "Deletes unread notifications from client mobile devices",
        "Caches static HTML files on CDN edge locations"
      ],
      correctIndex: 0,
      explanation: "The Outbox pattern writes events to an outbox table in the same DB transaction as business data, guaranteeing at-least-once delivery.",
      conceptNote: "Review the Transactional Outbox pattern in the lesson."
    },
    {
      id: 3,
      question: "What is the Bulkhead pattern?",
      options: [
        "Isolating resources (like thread pools or memory) into distinct compartments so failure in one area does not sink the entire application",
        "Merging multiple SQL queries into one string",
        "Splitting a single frontend webpage into multiple iframes",
        "Backing up database tables to magnetic tape"
      ],
      correctIndex: 0,
      explanation: "Named after ship bulkheads, this pattern partitions service resources so that exhaustion in one client pool doesn't crash the whole system.",
      conceptNote: "Review the Bulkhead resilience pattern in the video."
    }
  ],

  // DSA in Python
  "Python Full Course For Beginners | Job Ready Python Course": [
    {
      id: 1,
      question: "What is a list comprehension in Python?",
      options: [
        "A concise, elegant syntax for generating new lists from existing iterables: `[x**2 for x in nums]`",
        "A method to explain code comments to non-programmers",
        "A debugging tool that displays memory addresses",
        "An algorithm for sorting files on disk"
      ],
      correctIndex: 0,
      explanation: "List comprehensions offer a shorter syntax to create new lists based on existing lists/iterables.",
      conceptNote: "Re-watch the Python list comprehension and data structures segment."
    },
    {
      id: 2,
      question: "In Python, what is the difference between a List and a Tuple?",
      options: [
        "Lists are mutable (can be changed); Tuples are immutable (cannot be changed after creation)",
        "Lists can only store numbers; Tuples can only store strings",
        "Tuples cannot be indexed or sliced",
        "Lists are strictly typed while Tuples are dynamically typed"
      ],
      correctIndex: 0,
      explanation: "Tuples are immutable sequences, making them hashable (can be dictionary keys) and memory-efficient.",
      conceptNote: "Review Lists vs Tuples in the Python tutorial."
    },
    {
      id: 3,
      question: "What does the `__init__` method represent in Python classes?",
      options: [
        "The constructor method automatically called when a new instance of the class is created",
        "The method to delete an object from memory",
        "A private function that cannot access `self`",
        "A decorator that turns methods into static functions"
      ],
      correctIndex: 0,
      explanation: "`__init__` initializes object attributes when an instance is instantiated.",
      conceptNote: "Review Object-Oriented Programming and classes in Python."
    }
  ],
  "Data Structures and Algorithms using Python | Full Course": [
    {
      id: 1,
      question: "What is the average time complexity of searching for a key in a Python dictionary (`dict`)?",
      options: ["O(1) - Constant time", "O(N) - Linear time", "O(log N) - Logarithmic time", "O(N^2) - Quadratic time"],
      correctIndex: 0,
      explanation: "Python dictionaries are implemented as hash tables, providing average O(1) lookup, insertion, and deletion.",
      conceptNote: "Re-watch the hash table and dictionary internals section in the DSA course."
    },
    {
      id: 2,
      question: "How does Binary Search achieve O(log N) time complexity on a sorted list?",
      options: [
        "By halving the search range in each iteration by comparing the target with the middle element",
        "By inspecting every element from left to right sequentially",
        "By sorting the list in reverse order before searching",
        "By using two hash maps simultaneously"
      ],
      correctIndex: 0,
      explanation: "Binary search eliminates half the remaining candidates on each step, yielding logarithmic time.",
      conceptNote: "Review Binary Search implementation and complexity in Python."
    },
    {
      id: 3,
      question: "What is the space complexity of a recursive depth-first search on a tree of height H?",
      options: [
        "O(H) due to the call stack frames allocated during recursion",
        "O(1) constant space",
        "O(N^2) quadratic space",
        "O(log N!) factorial space"
      ],
      correctIndex: 0,
      explanation: "Each recursive call consumes a stack frame; at maximum depth, the call stack holds H frames.",
      conceptNote: "Review recursion, call stack mechanics, and tree traversals in the video."
    }
  ],

  // Gen AI (Hindi)
  "Generative AI Full Course (Part 1) | Beginner to Advanced | LangChain, LLMs & Prompt Engineering": [
    {
      id: 1,
      question: "What is the role of 'Tokens' in Large Language Models (LLMs)?",
      options: [
        "Tokens are the basic units of text (sub-words, characters, or words) that LLMs process and predict sequentially",
        "Tokens are cryptocurrency coins used to pay for API hosting",
        "Tokens are private database passwords generated for users",
        "Tokens are CSS styling classes injected into prompts"
      ],
      correctIndex: 0,
      explanation: "LLMs tokenize text into numerical tokens (e.g. 1000 tokens ≈ 750 English words) to process language through neural networks.",
      conceptNote: "Re-watch the tokenization and LLM architecture section in Sheryians Gen AI Part 1."
    },
    {
      id: 2,
      question: "What does the 'Temperature' parameter control in LLM generation?",
      options: [
        "The randomness/creativity of outputs: lower values (e.g., 0.1) are deterministic, higher values (e.g., 0.8) are creative",
        "The CPU temperature limit of the server cluster",
        "The speed at which tokens are streamed to the client",
        "The maximum character length of the generated response"
      ],
      correctIndex: 0,
      explanation: "Temperature scales the logits before softmax; low temperature focuses on high-probability tokens for factual precision.",
      conceptNote: "Review temperature, top-p, and sampling parameters in the lesson."
    },
    {
      id: 3,
      question: "What is 'Few-Shot Prompting'?",
      options: [
        "Providing the LLM with a few input-output examples in the prompt to demonstrate the desired format and reasoning",
        "Calling the API multiple times until it succeeds",
        "Limiting the model output to only three sentences",
        "Running multiple LLM models in parallel voting"
      ],
      correctIndex: 0,
      explanation: "Few-shot prompting provides contextual demonstrations that guide the model to follow specific schemas or logic.",
      conceptNote: "Re-watch prompt engineering strategies (Zero-Shot vs Few-Shot vs CoT) in the video."
    }
  ],
  "Generative AI Full Course (Part 2) | Document Loaders, Text Splitters, Vector Stores & Retrievers": [
    {
      id: 1,
      question: "What is the primary function of a Vector Embedding in AI applications?",
      options: [
        "Converting text into a dense numerical vector where semantically similar meanings are positioned close together in vector space",
        "Compressing PDF files into smaller zip archives",
        "Translating English code into binary machine instructions",
        "Encrypting user passwords before database storage"
      ],
      correctIndex: 0,
      explanation: "Embeddings capture semantic relationships in high-dimensional vector spaces, enabling similarity search via cosine distance.",
      conceptNote: "Re-watch the Vector Embeddings visual explanation in Sheryians Part 2."
    },
    {
      id: 2,
      question: "Why must large documents be chunked with Text Splitters before indexing in RAG systems?",
      options: [
        "To fit within LLM context window limits and retrieve only the most relevant specific passages rather than noisy entire books",
        "Because vector databases cannot store text longer than 10 words",
        "To prevent copyright infringement algorithms from detecting text",
        "To make the text load faster on mobile networks"
      ],
      correctIndex: 0,
      explanation: "Chunking with overlap preserves context while ensuring the retriever returns precise, actionable chunks for the LLM prompt.",
      conceptNote: "Review chunk size, chunk overlap, and RecursiveCharacterTextSplitter in the video."
    },
    {
      id: 3,
      question: "What does a Vector Database (like Chroma, Pinecone, or FAISS) do during a similarity search?",
      options: [
        "Compares the query vector against stored document vectors using distance metrics (cosine similarity, Euclidean distance)",
        "Executes a SQL SELECT query with LIKE '%query%' pattern matching",
        "Sorts documents in alphabetical order by filename",
        "Sends an email alert to the database administrator"
      ],
      correctIndex: 0,
      explanation: "Vector stores use Approximate Nearest Neighbor (ANN) algorithms to find semantically matching document chunks rapidly.",
      conceptNote: "Review Vector Stores and similarity retrieval mechanics in the lesson."
    }
  ],
  "Generative AI Full Course (Part 3) | Tools, AI Agents, Tool Calling, APIs & LangChain": [
    {
      id: 1,
      question: "What is an AI Agent in modern Generative AI systems?",
      options: [
        "An LLM-driven system that can autonomously reason, plan, and call external tools (APIs, databases, web search) to achieve a goal",
        "A customer support chatbot that only replies with pre-written static templates",
        "A background script that compiles Python files into wheels",
        "A hardware chip installed inside self-driving cars"
      ],
      correctIndex: 0,
      explanation: "Agents use the ReAct (Reasoning + Acting) loop to iteratively evaluate observations and select the next tool to execute.",
      conceptNote: "Re-watch the AI Agents architecture and ReAct pattern in Sheryians Part 3."
    },
    {
      id: 2,
      question: "How does LLM Tool Calling (Function Calling) work?",
      options: [
        "The model returns structured JSON containing the tool name and arguments; the application executes the code and feeds the output back to the model",
        "The LLM connects directly to the server terminal and runs bash scripts without supervision",
        "The LLM downloads python libraries into the user's browser",
        "The model rewrites its own neural network weights on the fly"
      ],
      correctIndex: 0,
      explanation: "Tool calling is structured orchestration: the LLM outputs arguments matching a provided schema, and code executes safely on the backend.",
      conceptNote: "Review Tool Calling schemas and LangChain tool decorators in the video."
    },
    {
      id: 3,
      question: "What is LangChain used for in Generative AI development?",
      options: [
        "A framework that provides modular abstractions for models, prompts, memory, chains, retrievers, and agent tools",
        "A new blockchain cryptocurrency for AI models",
        "A programming language that replaces Python",
        "A CSS library for styling AI dashboard interfaces"
      ],
      correctIndex: 0,
      explanation: "LangChain simplifies building complex LLM applications by connecting prompt templates, vector stores, and tools into composable chains.",
      conceptNote: "Review LangChain core components and chains in the lesson."
    }
  ],
  "Build a Multi-Agent AI Research System with LangChain (Full Project)": [
    {
      id: 1,
      question: "What is a Supervisor / Orchestrator pattern in a Multi-Agent system?",
      options: [
        "A central controller agent that receives tasks, delegates sub-tasks to specialized worker agents, and synthesizes the final output",
        "A human operator who approves every single token generated by the model",
        "A database table that stores user passwords",
        "A load balancer distributing HTTP requests across Nginx servers"
      ],
      correctIndex: 0,
      explanation: "The supervisor evaluates the current state and routes execution dynamically to the worker best suited for the sub-task.",
      conceptNote: "Re-watch the Multi-Agent architecture and supervisor workflow in the project video."
    },
    {
      id: 2,
      question: "Why are multiple specialized agents often superior to a single monolithic prompt?",
      options: [
        "Specialized agents have focused system instructions, dedicated tools, smaller context windows, and fewer hallucinations",
        "Running multiple agents is always 10x cheaper than running one agent",
        "Monolithic prompts cannot output English text",
        "Multiple agents don't require any API keys"
      ],
      correctIndex: 0,
      explanation: "Separation of concerns allows each agent to excel at its narrow task (e.g., searcher, writer, fact-checker) with high accuracy.",
      conceptNote: "Review agent specialization and state sharing in the project tutorial."
    },
    {
      id: 3,
      question: "In LangGraph / Multi-Agent systems, how is State managed between agent steps?",
      options: [
        "Through a shared State graph/dictionary that passes messages, outputs, and status flags between agent nodes",
        "By writing text files to a floppy disk",
        "By storing variables in global client browser cookies",
        "State cannot be passed between agents"
      ],
      correctIndex: 0,
      explanation: "The shared state tracks the history of interactions, agent outputs, and pending decisions as execution flows through the graph.",
      conceptNote: "Review LangGraph state schema and message passing in the project video."
    }
  ],
  "AI Video Assistant With RAG | Full Project in Python": [
    {
      id: 1,
      question: "How does the AI Video Assistant extract text from YouTube videos to enable question answering?",
      options: [
        "Transcribing audio with models like OpenAI Whisper or fetching automated captions via YouTube transcript APIs",
        "Taking screenshots of every frame and running OCR on image pixels only",
        "Guessing video content from the video title and thumbnail",
        "Asking the viewer to type the entire transcript manually"
      ],
      correctIndex: 0,
      explanation: "Transcripts or Whisper audio extraction provide the raw textual stream needed for semantic chunking and retrieval.",
      conceptNote: "Re-watch the transcript extraction and audio processing section in the RAG project."
    },
    {
      id: 2,
      question: "What prevents an AI Video Assistant from hallucinating answers to questions about the video?",
      options: [
        "Grounding the response strictly in retrieved transcript chunks with system prompt instructions: 'Answer only using the provided context'",
        "Increasing temperature to 1.5",
        "Using larger fonts on the user interface",
        "Removing all system prompts from the model call"
      ],
      correctIndex: 0,
      explanation: "Strict context grounding forces the model to synthesize answers exclusively from the retrieved transcript segments.",
      conceptNote: "Review context injection and hallucination prevention in RAG systems."
    },
    {
      id: 3,
      question: "How can the assistant provide clickable timestamps in its answers?",
      options: [
        "By preserving timestamp metadata on each transcript chunk and prompting the model to reference the start time in citations",
        "By dividing the video length by the number of words generated",
        "By estimating random seconds between 0 and 60",
        "Timestamps cannot be generated with RAG systems"
      ],
      correctIndex: 0,
      explanation: "Transcript chunks store `{ text, start_time, duration }` metadata, allowing the LLM to link directly to video moments.",
      conceptNote: "Review chunk metadata and timestamp mapping in the project video."
    }
  ],

  // Fullstack Gen AI & Projects
  "Gen AI": [
    {
      id: 1,
      question: "What is RAG (Retrieval-Augmented Generation)?",
      options: [
        "Retrieving relevant external documents from a knowledge base and injecting them into the LLM prompt to generate grounded, accurate answers",
        "Retraining the entire neural network weights from scratch on customer data",
        "A technique to compress LLM weights into smaller quantized files",
        "An algorithm for generating synthetic images from text"
      ],
      correctIndex: 0,
      explanation: "RAG connects proprietary or up-to-date data with LLMs without the immense expense of fine-tuning or pretraining.",
      conceptNote: "Review the RAG architecture overview in the Gen AI lesson."
    },
    {
      id: 2,
      question: "What is Prompt Injection in Generative AI security?",
      options: [
        "An attack where untrusted user input tricks the LLM into ignoring its original system instructions and executing malicious commands",
        "Injecting SQL code into backend database queries",
        "Adding CSS styles into an HTML document",
        "Increasing the API token billing rate by spamming requests"
      ],
      correctIndex: 0,
      explanation: "Prompt injection manipulates the model's instruction-following nature to bypass safety guards or exfiltrate private context.",
      conceptNote: "Re-watch AI safety and prompt injection defenses in the video."
    },
    {
      id: 3,
      question: "What is the purpose of Vector Embeddings in RAG systems?",
      options: [
        "Representing semantic meaning numerically so relevant context can be retrieved via similarity search",
        "Encrypting documents so only AI models can read them",
        "Translating non-English documents into English before saving",
        "Compressing text into single byte representations"
      ],
      correctIndex: 0,
      explanation: "Vector embeddings place semantically similar phrases near each other in geometric space regardless of exact wording.",
      conceptNote: "Review embeddings and vector similarity search in the lesson."
    }
  ],
  "Gen AI (Part 1)": [
    {
      id: 1,
      question: "What is the difference between an AI Foundation Model (e.g. GPT-4, Gemini) and a fine-tuned model?",
      options: [
        "Foundation models are broadly trained on massive internet datasets; fine-tuned models are specialized on domain-specific datasets",
        "Foundation models only know mathematics; fine-tuned models only know languages",
        "Fine-tuned models cannot be called via APIs",
        "There is no difference between them"
      ],
      correctIndex: 0,
      explanation: "Foundation models possess general capabilities; fine-tuning aligns the model for specific formats, styles, or domain tasks.",
      conceptNote: "Review Foundation Models vs Fine-Tuning in Sheryians Gen AI Part 1."
    },
    {
      id: 2,
      question: "What does 'Hallucination' mean in the context of Large Language Models?",
      options: [
        "When an LLM generates plausible-sounding but factually incorrect or fabricated information with high confidence",
        "When the server running the model runs out of RAM",
        "When an API key returns a 429 rate limit error",
        "When the browser fails to render a streaming response"
      ],
      correctIndex: 0,
      explanation: "LLMs predict the next most probable token rather than verifying truth; without grounding, hallucinations can occur.",
      conceptNote: "Re-watch the section on why LLMs hallucinate and how to mitigate it."
    },
    {
      id: 3,
      question: "What is Chain-of-Thought (CoT) prompting?",
      options: [
        "Instructing the model to break complex problems down step-by-step before producing a final answer",
        "Calling multiple models in a round-robin chain",
        "Limiting the model's vocabulary to simple words",
        "A method to stream tokens character by character"
      ],
      correctIndex: 0,
      explanation: "Chain-of-Thought prompting dramatically boosts reasoning accuracy by allowing the model computational steps to think.",
      conceptNote: "Review Chain-of-Thought prompting examples in the video."
    }
  ],
  "Gen AI (Part 2)": [
    {
      id: 1,
      question: "What is Cosine Similarity in vector search?",
      options: [
        "A metric that measures the cosine of the angle between two vectors, indicating directional semantic closeness regardless of magnitude",
        "The time taken to run an SQL query",
        "A method to calculate prompt token pricing",
        "An algorithm for sorting words alphabetically"
      ],
      correctIndex: 0,
      explanation: "Cosine similarity ranges from -1 to 1; vectors pointing in similar directions have values close to 1, showing strong semantic alignment.",
      conceptNote: "Re-watch the Cosine Similarity mathematical explanation in Part 2."
    },
    {
      id: 2,
      question: "What is a major pitfall of setting chunk size too small in a RAG system?",
      options: [
        "The chunk loses critical surrounding context and may become meaningless or incomplete for the LLM",
        "The vector database will run out of hard drive space",
        "The embedding model will fail with an HTTP error",
        "The LLM will stop responding to user queries"
      ],
      correctIndex: 0,
      explanation: "Small chunks (e.g. 50 characters) strip away vital context, while overly large chunks dilute specific details.",
      conceptNote: "Review optimal chunking strategies in the RAG tutorial."
    },
    {
      id: 3,
      question: "What is Hybrid Search in modern retrieval systems?",
      options: [
        "Combining dense vector semantic search with sparse keyword search (BM25) to get the best of both worlds",
        "Searching Google and Bing simultaneously",
        "Running queries across both SQL and NoSQL databases",
        "Searching in two different languages at the same time"
      ],
      correctIndex: 0,
      explanation: "Hybrid search catches exact keywords (serial numbers, names) via BM25 while capturing conceptual meaning via embeddings.",
      conceptNote: "Review Hybrid Search techniques in the vector database lesson."
    }
  ],
  "Gen AI (Part 3)": [
    {
      id: 1,
      question: "What is the ReAct (Reason + Act) loop in AI agents?",
      options: [
        "A cycle where the agent Thoughts -> Action (choose tool) -> Observation (read tool output) -> repeat until task is complete",
        "A React.js library for rendering chat bubbles",
        "A recursive function that reboots the server if an error occurs",
        "A method to train neural networks on user reactions"
      ],
      correctIndex: 0,
      explanation: "ReAct prompts the model to generate reasoning traces and task-specific actions in an interleaved manner.",
      conceptNote: "Re-watch the ReAct framework explanation in Sheryians Part 3."
    },
    {
      id: 2,
      question: "Why should agent tools return structured, concise outputs rather than massive raw JSON payloads?",
      options: [
        "To preserve the LLM's context window and prevent overwhelming the model with irrelevant fields",
        "Because python cannot parse JSON larger than 1 Kilobyte",
        "To encrypt sensitive data on the wire",
        "Because agents only understand plain text words"
      ],
      correctIndex: 0,
      explanation: "Concise tool outputs keep token usage low and allow the LLM to focus directly on the relevant data.",
      conceptNote: "Review Tool Design best practices in LangChain."
    },
    {
      id: 3,
      question: "What is Conversation Memory in LangChain?",
      options: [
        "A mechanism to persist and inject past conversation turns into current prompts so the model remembers chat history",
        "Storing chat messages on a USB drive",
        "An AI model that never forgets any user on earth",
        "A hardware memory module inside GPU clusters"
      ],
      correctIndex: 0,
      explanation: "Memory modules (buffer memory, summary memory) provide conversational continuity across stateless API calls.",
      conceptNote: "Review ConversationBufferMemory and chat history management in the video."
    }
  ],

  // DevOps
  "Linux": [
    {
      id: 1,
      question: "What does the command `chmod 755 script.sh` do?",
      options: [
        "Sets read, write, execute permissions for owner; and read, execute for group and others",
        "Deletes the script if it contains syntax errors",
        "Encrypts the script using 755-bit AES",
        "Transfers the script to port 755 on the remote server"
      ],
      correctIndex: 0,
      explanation: "7 = rwx (4+2+1), 5 = r-x (4+0+1). 755 grants owner full access and read/execute to everyone else.",
      conceptNote: "Re-watch the Linux permissions and chmod section in the video."
    },
    {
      id: 2,
      question: "Which command is used to inspect running processes in real-time on Linux?",
      options: ["top / htop", "ls -la", "cat /proc", "touch"],
      correctIndex: 0,
      explanation: "`top` and `htop` display real-time system metrics, CPU usage, memory, and active process lists.",
      conceptNote: "Review process monitoring commands (ps, top, kill) in the lesson."
    },
    {
      id: 3,
      question: "What does the pipe operator `|` do in the Linux command line?",
      options: [
        "Redirects the standard output (stdout) of one command into the standard input (stdin) of another",
        "Executes two commands simultaneously in separate background threads",
        "Terminates the shell session if the previous command failed",
        "Creates a new directory with the given name"
      ],
      correctIndex: 0,
      explanation: "Piping chains commands together (e.g., `cat access.log | grep 404 | wc -l`).",
      conceptNote: "Review Linux I/O redirection and piping in the tutorial."
    }
  ],
  "Docker": [
    {
      id: 1,
      question: "What is the key difference between a Docker Container and a Virtual Machine (VM)?",
      options: [
        "Containers share the host OS kernel and are lightweight; VMs run a full guest OS on a hypervisor with heavier overhead",
        "Containers only run on Linux; VMs only run on Windows",
        "VMs do not require RAM or CPU to run",
        "Containers can only run static HTML websites"
      ],
      correctIndex: 0,
      explanation: "Containers isolate processes using Linux namespaces and cgroups sharing the host kernel, starting in seconds with minimal RAM.",
      conceptNote: "Re-watch the Container vs Virtual Machine comparison in the Docker course."
    },
    {
      id: 2,
      question: "What is the purpose of a `Dockerfile`?",
      options: [
        "A text file with instructions to build a reproducible, self-contained Docker container image",
        "A configuration file that sets router DNS records",
        "A temporary log file created when a container crashes",
        "A script that installs Docker on Windows"
      ],
      correctIndex: 0,
      explanation: "A Dockerfile automates image creation (FROM, WORKDIR, COPY, RUN, CMD).",
      conceptNote: "Review Dockerfile instructions and multi-stage builds in the video."
    },
    {
      id: 3,
      question: "What is Docker Compose used for?",
      options: [
        "Defining and running multi-container Docker applications using a single YAML configuration file",
        "Composing music inside audio containers",
        "Editing Dockerfiles with a graphical interface",
        "Deploying Kubernetes clusters across global datacenters"
      ],
      correctIndex: 0,
      explanation: "Docker Compose coordinates multiple services (app, database, Redis) on shared networks with `docker compose up`.",
      conceptNote: "Review docker-compose.yml configuration in the lesson."
    }
  ],
  "Kubernetes": [
    {
      id: 1,
      question: "What is the smallest deployable computing unit in Kubernetes?",
      options: ["Pod", "Container", "Node", "Cluster"],
      correctIndex: 0,
      explanation: "A Pod encapsulates one or more closely coupled containers that share storage, network IP, and specifications.",
      conceptNote: "Re-watch the Kubernetes Pods overview in the video."
    },
    {
      id: 2,
      question: "What does a Kubernetes Deployment object do?",
      options: [
        "Declaratively manages ReplicaSets, enabling automated rollout, scaling, and self-healing for Pods",
        "Installs Linux updates on physical server nodes",
        "Acts as an SSL certificate authority",
        "Manages database backup archives on Amazon S3"
      ],
      correctIndex: 0,
      explanation: "Deployments maintain desired pod counts, perform rolling updates with zero downtime, and restart crashed pods.",
      conceptNote: "Review Kubernetes Deployments and self-healing in the lesson."
    },
    {
      id: 3,
      question: "How does a Kubernetes Service enable reliable networking between Pods?",
      options: [
        "Provides a stable virtual IP address and DNS name that load-balances traffic across dynamic, ephemeral Pods",
        "Connects physical Ethernet cables between servers",
        "Requires each Pod to have a static public internet IP address",
        "Disables firewall rules on worker nodes"
      ],
      correctIndex: 0,
      explanation: "Because Pods are frequently created and destroyed with changing IPs, Services provide stable routing abstractions.",
      conceptNote: "Review Kubernetes Services (ClusterIP, NodePort, LoadBalancer) in the video."
    }
  ],
  "AWS": [
    {
      id: 1,
      question: "What is the difference between AWS EC2 and AWS Lambda?",
      options: [
        "EC2 provides virtual servers you configure and manage; Lambda is serverless (event-driven code execution with zero server management)",
        "EC2 is free; Lambda costs $10,000 per month",
        "EC2 only runs Python; Lambda only runs Java",
        "Lambda can only store static images; EC2 is a database"
      ],
      correctIndex: 0,
      explanation: "EC2 gives full OS control with hourly server pricing; Lambda runs functions on-demand, automatically scaling from 0 to thousands.",
      conceptNote: "Re-watch the EC2 vs Serverless Lambda comparison in the AWS tutorial."
    },
    {
      id: 2,
      question: "What AWS service provides highly durable, scalable object storage for files, images, and backups?",
      options: ["Amazon S3 (Simple Storage Service)", "Amazon RDS", "AWS IAM", "Amazon Route 53"],
      correctIndex: 0,
      explanation: "S3 offers 99.999999999% (11 9's) durability for unstructured object storage accessed via HTTP APIs.",
      conceptNote: "Review Amazon S3 buckets and permissions in the video."
    },
    {
      id: 3,
      question: "What is an AWS Security Group in a VPC?",
      options: [
        "A virtual stateful firewall that controls inbound and outbound network traffic to instances",
        "A group of IAM users who manage company passwords",
        "A physical security guard at an Amazon data center",
        "An automated vulnerability scanner for git repositories"
      ],
      correctIndex: 0,
      explanation: "Security Groups filter network packets by protocol, port, and IP range at the virtual interface level.",
      conceptNote: "Review VPC networking and Security Groups in the lesson."
    }
  ],

  // Job Ready Projects
  "Frontend Project": [
    {
      id: 1,
      question: "What is the primary objective of building a production-ready Frontend Capstone project?",
      options: [
        "Demonstrating component reusability, responsive design, state management, API integration, and clean code architecture",
        "Writing 100,000 lines of CSS without using components",
        "Building a website that only works in one browser",
        "Publishing code without version control on GitHub"
      ],
      correctIndex: 0,
      explanation: "Hiring managers look for clean state management, modular component architecture, and responsive UX.",
      conceptNote: "Review frontend portfolio architecture guidelines."
    },
    {
      id: 2,
      question: "How should API loading and error states be handled in a frontend application?",
      options: [
        "With explicit loading skeletons/spinners and informative, recoverable user-friendly error banners",
        "By freezing the UI until the response arrives",
        "By closing the browser window on HTTP 500",
        "By ignoring all errors and displaying blank cards"
      ],
      correctIndex: 0,
      explanation: "Robust apps provide loading indicators and graceful recovery options to ensure a polished user experience.",
      conceptNote: "Review UI state management (loading, error, empty, data states)."
    },
    {
      id: 3,
      question: "Why should environment variables in frontend apps (like Next.js or Vite) be prefixed (e.g., `NEXT_PUBLIC_` or `EXPO_PUBLIC_`)?",
      options: [
        "To explicitly declare which variables are safe to be bundled into public client-side JavaScript code",
        "To encrypt the variables on the client device",
        "To speed up CSS compilation times",
        "To prevent git from committing the .env file"
      ],
      correctIndex: 0,
      explanation: "Without prefixes, frameworks prevent backend secrets from leaking into client-accessible bundles.",
      conceptNote: "Review client vs server environment variables security."
    }
  ],
  "Backend Project": [
    {
      id: 1,
      question: "What makes a backend project production-ready and attractive to recruiters?",
      options: [
        "Robust input validation, secure authentication (JWT/OAuth), comprehensive error handling, database indexing, and documentation (Swagger)",
        "Hardcoding database connection strings in the main file",
        "Returning plain text strings without HTTP status codes",
        "Disabling all CORS security restrictions in production"
      ],
      correctIndex: 0,
      explanation: "Production quality backends show validation, auth, error sanitation, logging, and clear API contracts.",
      conceptNote: "Review backend project architecture and best practices."
    },
    {
      id: 2,
      question: "Why is input validation (e.g. Zod or Joi) critical before processing request bodies in backend routes?",
      options: [
        "Prevents malformed data, prevents injection attacks, and rejects invalid requests early with descriptive 400 errors",
        "Reduces database storage pricing by 50%",
        "Compiles JavaScript into faster C++ code",
        "Eliminates the need for user passwords"
      ],
      correctIndex: 0,
      explanation: "Validating input schemas at the boundary protects database integrity and prevents injection vulnerabilities.",
      conceptNote: "Review schema validation with Zod/Joi in Express."
    },
    {
      id: 3,
      question: "How should database connection pools be configured in production Node.js services?",
      options: [
        "Reuse a persistent connection pool to avoid the high latency of opening a new TCP handshake on every HTTP request",
        "Open 1,000 new database connections on every page refresh",
        "Close and restart the database server every hour",
        "Run database queries over unencrypted HTTP"
      ],
      correctIndex: 0,
      explanation: "Connection pools maintain active database connections, significantly improving throughput under concurrent traffic.",
      conceptNote: "Review database connection pooling in PostgreSQL/MySQL."
    }
  ],
  "Full Stack Project": [
    {
      id: 1,
      question: "In a full stack web application, what is the best strategy for synchronizing server data with client state?",
      options: [
        "Using modern server-state libraries (like TanStack React Query or SWR) for caching, background revalidation, and optimistic updates",
        "Polling the server every 10 milliseconds via setInterval",
        "Reloading the entire webpage on every user click",
        "Saving all database records into client localStorage"
      ],
      correctIndex: 0,
      explanation: "React Query/SWR handle caching, deduplication, background refetching, and pagination efficiently out of the box.",
      conceptNote: "Review full stack state synchronization and React Query patterns."
    },
    {
      id: 2,
      question: "How should sensitive API keys and database credentials be managed in a full stack deployment?",
      options: [
        "Stored strictly in backend server environment variables or secret managers, never exposed in client bundles",
        "Written directly inside public React components",
        "Committed to public GitHub repositories for transparency",
        "Sent in plain text URL query parameters"
      ],
      correctIndex: 0,
      explanation: "Any code sent to the client browser can be inspected by users; secret keys must remain on the backend only.",
      conceptNote: "Review full stack security boundaries and secrets management."
    },
    {
      id: 3,
      question: "What is an Optimistic Update in full stack applications?",
      options: [
        "Updating the UI immediately assuming the server request will succeed, and rolling back if the request fails",
        "Hoping the server never crashes under traffic",
        "Deploying code without running automated tests",
        "Displaying a positive motivational quote to users during errors"
      ],
      correctIndex: 0,
      explanation: "Optimistic UI updates eliminate perceptual latency by updating state immediately while the network request resolves in the background.",
      conceptNote: "Review Optimistic UI updates in React."
    }
  ],
  "Full Stack + Gen AI Project": [
    {
      id: 1,
      question: "Why is Server-Sent Events (SSE) or streaming preferred over standard JSON responses for AI chat applications?",
      options: [
        "Allows displaying tokens to users in real-time as they are generated by the LLM, reducing perceived time-to-first-token (TTFT) latency",
        "Streaming uses 10x less server RAM than JSON",
        "Browsers cannot render JSON in chat windows",
        "Streaming eliminates API token charges completely"
      ],
      correctIndex: 0,
      explanation: "Streaming tokens incrementally gives users instant feedback (TTFT < 500ms) rather than waiting 15 seconds for the full paragraph.",
      conceptNote: "Re-watch the streaming response architecture in the Gen AI project."
    },
    {
      id: 2,
      question: "In a Full Stack Gen AI application, how should conversation history be managed to avoid exceeding token limits?",
      options: [
        "Maintaining a sliding window of recent messages or generating rolling summaries of older messages before sending to the model",
        "Sending the user's entire multi-year chat log on every prompt",
        "Deleting the user's account after 5 messages",
        "Storing chat logs only in temporary browser cookies"
      ],
      correctIndex: 0,
      explanation: "Sliding window or summary memory keeps prompt sizes within budget while preserving the conversation's essential context.",
      conceptNote: "Review memory windowing and context budget management."
    },
    {
      id: 3,
      question: "What is the role of a Vector Database in a production Full Stack Gen AI application?",
      options: [
        "Enables semantic search over user documents, products, or knowledge bases to ground LLM responses with real-time domain facts",
        "Replaces relational databases for user authentication and billing",
        "Stores images and videos directly as binary files",
        "Compiles JavaScript code into machine bytecode"
      ],
      correctIndex: 0,
      explanation: "Vector stores power the retrieval step in RAG pipelines, returning contextual snippets to build augmented prompts.",
      conceptNote: "Review end-to-end RAG architecture in full stack applications."
    }
  ]
};

// Helper to retrieve or generate default fallback quiz if topic title has minor variation
function getTopicQuiz(topicTitle) {
  if (QUIZZES[topicTitle]) {
    return { questions: QUIZZES[topicTitle] };
  }

  // Check partial key matches
  const keys = Object.keys(QUIZZES);
  for (const k of keys) {
    if (topicTitle.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(topicTitle.toLowerCase())) {
      return { questions: QUIZZES[k] };
    }
  }

  // Clean, deterministic fallback if title is custom
  return {
    questions: [
      {
        id: 1,
        question: `What is the primary core concept behind ${topicTitle}?`,
        options: [
          `Understanding functional mechanics and underlying principles of ${topicTitle}`,
          'Ignoring fundamental architectural requirements',
          'Relying solely on external static configurations without code',
          'Executing unverified commands without testing'
        ],
        correctIndex: 0,
        explanation: `${topicTitle} relies on understanding core functional mechanics and architecture.`,
        conceptNote: `Re-watch the introductory section of the video to review core mechanics of ${topicTitle}.`
      },
      {
        id: 2,
        question: `Why is implementing ${topicTitle} according to standard best practices critical?`,
        options: [
          'It ensures scalability, maintainability, and predictable behavior in production',
          'It completely removes the need to write unit tests',
          'It makes the project compile without a JavaScript engine',
          'It disables network latency automatically'
        ],
        correctIndex: 0,
        explanation: 'Following established engineering best practices guarantees predictable system behavior and maintainability.',
        conceptNote: `Review the implementation patterns and guidelines shown in the ${topicTitle} video.`
      },
      {
        id: 3,
        question: `What is the most effective way to verify knowledge gained from ${topicTitle}?`,
        options: [
          'Hands-on practical implementation and building projects applying the concept',
          'Only reading through the titles of documentation pages',
          'Memorizing code without understanding execution logic',
          'Skipping practical assignments entirely'
        ],
        correctIndex: 0,
        explanation: 'Active coding and project-based problem solving are the most effective ways to internalize technical skills.',
        conceptNote: `Complete the practical assignment for ${topicTitle} to test your knowledge.`
      }
    ]
  };
}

// ─── TEMPLATE DEFINITIONS ──────────────────────────────────────────────────────

function buildFullstackEnglish() {
  return {
    title: "Comprehensive Full Stack Development Roadmap",
    description: "End-to-End mastery covering Web Foundations, DSA, Modern Frontend, Scalable Backend, System Design, DevOps, and Gen AI with real-world projects.",
    estimatedDuration: "16 Weeks",
    level: "beginner",
    goal: "job",
    modules: [
      {
        id: 1,
        title: "Web Foundations",
        description: "Master essential web protocols, semantic HTML5, modern CSS3 styling, core JavaScript concepts, and Git version control workflows.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Computer Foundations",
            description: "Understand computer networking, client-server models, internet protocols, and web architecture.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Firm grasp of internet architecture and web protocols",
            resources: [{ name: "Computer Foundations", url: "https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q", type: "video" }],
            quiz: getTopicQuiz("Computer Foundations")
          },
          {
            title: "HTML & CSS",
            description: "Master modern semantic HTML5 and responsive CSS3 layouts including Flexbox and Grid.",
            difficulty: "beginner",
            estimated_time: "4 hours",
            outcome: "Ability to craft responsive, accessible web layouts",
            resources: [{ name: "HTML & CSS", url: "https://youtu.be/HGTJBPNC-Gw?si=Po-CSto-b9rbtEal", type: "video" }],
            quiz: getTopicQuiz("HTML & CSS")
          },
          {
            title: "JavaScript",
            description: "Deep dive into core JavaScript, DOM manipulation, asynchronous programming, closures, and the event loop.",
            difficulty: "beginner",
            estimated_time: "5 hours",
            outcome: "Fluency in modern JavaScript programming",
            resources: [{ name: "JavaScript", url: "https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu", type: "video" }],
            quiz: getTopicQuiz("JavaScript")
          },
          {
            title: "Git & GitHub",
            description: "Learn version control essentials: git staging, committing, branching, merge conflicts, and GitHub collaboration.",
            difficulty: "beginner",
            estimated_time: "2 hours",
            outcome: "Proficiency in Git version control and remote repositories",
            resources: [{ name: "Git & GitHub", url: "https://youtu.be/mAFoROnOfHs?si=30dY06gDl4RbdA6A", type: "video" }],
            quiz: getTopicQuiz("Git & GitHub")
          }
        ],
        assignments: [
          {
            id: 1,
            title: "Web Foundations Portfolio Project",
            problem: "Design and code a multi-page personal portfolio website from scratch using semantic HTML5, CSS Flexbox/Grid, and interactive JavaScript features.",
            requirements: [
              "Use semantic HTML5 elements (header, nav, main, section, footer)",
              "Build responsive layout for mobile, tablet, and desktop using CSS media queries",
              "Add interactive theme toggle (dark/light mode) with JavaScript and localStorage",
              "Publish code to a GitHub repository with clean commit history"
            ],
            expected_output: "A fully responsive portfolio deployed on GitHub Pages with clean, commented source code.",
            level: "beginner"
          }
        ]
      },
      {
        id: 2,
        title: "DSA",
        description: "Master fundamental data structures and algorithmic patterns essential for technical problem solving and coding interviews.",
        duration: "2 Weeks",
        topics: [
          {
            title: "DSA (Part 1)",
            description: "Learn Big-O analysis, dynamic arrays, strings, two-pointer techniques, and stack/queue data structures.",
            difficulty: "beginner",
            estimated_time: "4 hours",
            outcome: "Understanding of core linear data structures and time complexity",
            resources: [{ name: "DSA (Part 1)", url: "https://youtu.be/XpYC980Ft1U", type: "video" }],
            quiz: getTopicQuiz("DSA (Part 1)")
          },
          {
            title: "DSA (Part 2)",
            description: "Explore linked lists, recursion, binary search trees, graph traversals, and dynamic programming fundamentals.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Mastery of non-linear data structures and algorithmic patterns",
            resources: [{ name: "DSA (Part 2)", url: "https://youtu.be/hpsdorIGDv4", type: "video" }],
            quiz: getTopicQuiz("DSA (Part 2)")
          }
        ],
        assignments: [
          {
            id: 2,
            title: "Core Data Structures Implementation",
            problem: "Implement custom Stack, Queue, and Singly Linked List classes with full unit tests and solve 3 standard LeetCode problems.",
            requirements: [
              "Implement Stack with push, pop, peek, and isEmpty methods in O(1)",
              "Implement Singly Linked List with insertAtHead, insertAtTail, and deleteByValue",
              "Solve Two-Sum and Valid Parentheses using your data structures",
              "Analyze time and space complexity for all implemented methods"
            ],
            expected_output: "Documented source files containing tested data structures and solutions with Big-O comments.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 3,
        title: "Frontend",
        description: "Build interactive, production-grade web applications using Tailwind CSS, React, Next.js, and TypeScript.",
        duration: "3 Weeks",
        topics: [
          {
            title: "Tailwind CSS",
            description: "Master utility-first CSS styling, responsive breakpoints, custom theme configuration, and design tokens.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Rapidly style modern responsive user interfaces with utility classes",
            resources: [{ name: "Tailwind CSS", url: "https://youtu.be/ft30zcMlFao?si=ibwPwuE94HQf023R", type: "video" }],
            quiz: getTopicQuiz("Tailwind CSS")
          },
          {
            title: "React JS",
            description: "Master component architecture, state/props, React hooks (useState, useEffect, custom hooks), and virtual DOM reconciliation.",
            difficulty: "intermediate",
            estimated_time: "6 hours",
            outcome: "Ability to architect scalable, interactive React single-page applications",
            resources: [{ name: "React JS", url: "https://youtu.be/CgkZ7MvWUAA?si=vHOLxymEd0V72bod", type: "video" }],
            quiz: getTopicQuiz("React JS")
          },
          {
            title: "Next.js",
            description: "Learn Next.js App Router, Server Components, Server Actions, dynamic routing, and SEO optimization.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Build full-stack server-rendered and statically generated React applications",
            resources: [{ name: "Next.js", url: "https://youtu.be/MZbwu3-uz3Y?si=98_hNNvK-tPGKdDh", type: "video" }],
            quiz: getTopicQuiz("Next.js")
          },
          {
            title: "TypeScript",
            description: "Integrate static typing: type annotations, interfaces, union types, generics, and utility types for bulletproof code.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Write type-safe, maintainable JavaScript applications",
            resources: [{ name: "TypeScript", url: "https://youtu.be/ZchBYjHFCC4?si=Ujdp5u6M3yggoLb4", type: "video" }],
            quiz: getTopicQuiz("TypeScript")
          }
        ],
        assignments: [
          {
            id: 3,
            title: "Next.js & TypeScript Product Catalog",
            problem: "Build a responsive E-commerce product catalog with search, category filtering, cart management, and dark mode using Next.js App Router and Tailwind CSS.",
            requirements: [
              "Implement Next.js App Router with layout and nested dynamic routes",
              "Use TypeScript for strict typing across all components, props, and API interfaces",
              "Style complete UI using Tailwind CSS with responsive mobile drawer navigation",
              "Manage cart state with Context API or Zustand with localStorage persistence"
            ],
            expected_output: "A working Next.js application deployed to Vercel with zero TypeScript compilation warnings.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 4,
        title: "Backend",
        description: "Design secure, robust backend APIs with Node.js, Express, MongoDB, relational SQL databases, and Redis caching.",
        duration: "3 Weeks",
        topics: [
          {
            title: "Node and Express JS",
            description: "Master Node.js event loop, non-blocking I/O, Express routing, middleware, and REST API design.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Architect RESTful backend microservices and APIs",
            resources: [{ name: "Node and Express JS", url: "https://youtu.be/KOutPbKc9UM?si=AwO4NSm3fsbNBkkZ", type: "video" }],
            quiz: getTopicQuiz("Node and Express JS")
          },
          {
            title: "MongoDB",
            description: "Understand document databases, Mongoose schemas, data validation, indexing, and aggregation pipelines.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Design flexible NoSQL database schemas and complex queries",
            resources: [{ name: "MongoDB", url: "https://youtu.be/c2M-rlkkT5o?si=Kk30DWeW_whdVTtb", type: "video" }],
            quiz: getTopicQuiz("MongoDB")
          },
          {
            title: "SQL",
            description: "Learn relational database design, foreign keys, normalization, complex JOINs, transactions, and ACID properties.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Formulate optimized SQL queries and relational schemas",
            resources: [{ name: "SQL", url: "https://youtu.be/5OdVJbNCSso?si=wC4QzdUcWbPZplSQ", type: "video" }],
            quiz: getTopicQuiz("SQL")
          },
          {
            title: "Redis",
            description: "Implement high-speed in-memory caching, key expiration (TTL), session storage, and rate limiting with Redis.",
            difficulty: "intermediate",
            estimated_time: "3 hours",
            outcome: "Accelerate API performance using in-memory caching patterns",
            resources: [{ name: "Redis", url: "https://youtu.be/XCsS_NVAa1g?si=SroCvcxUmbY4yNJj", type: "video" }],
            quiz: getTopicQuiz("Redis")
          }
        ],
        assignments: [
          {
            id: 4,
            title: "Production RESTful API with Authentication & Caching",
            problem: "Develop a secure REST API with JWT authentication, role-based access control (RBAC), database persistence, and Redis caching.",
            requirements: [
              "Create authentication endpoints (signup, login, refresh token) using bcrypt and JWT",
              "Implement CRUD operations on resources with validation middleware (Zod or Joi)",
              "Integrate Redis Cache-Aside pattern for high-frequency GET queries with 60-second TTL",
              "Write centralized error handling middleware and structured JSON responses"
            ],
            expected_output: "Fully functional Express API with Postman collection / OpenAPI spec documenting all routes.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 5,
        title: "System Design",
        description: "Learn to architect highly scalable, available, and fault-tolerant distributed software systems.",
        duration: "2 Weeks",
        topics: [
          {
            title: "System Design",
            description: "Master horizontal vs vertical scaling, load balancers, caching strategies, database sharding, CAP theorem, and CDN architecture.",
            difficulty: "advanced",
            estimated_time: "5 hours",
            outcome: "Architect distributed systems capable of handling millions of daily requests",
            resources: [{ name: "System Design", url: "https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH", type: "video" }],
            quiz: getTopicQuiz("System Design")
          }
        ],
        assignments: [
          {
            id: 5,
            title: "High-Scale URL Shortener (TinyURL) Architecture",
            problem: "Design an end-to-end architecture for a scalable URL Shortener handling 100M URLs per day with low latency and high availability.",
            requirements: [
              "Perform Back-of-the-Envelope estimations for QPS, bandwidth, and storage over 5 years",
              "Design hashing algorithm (Base62 vs key generation service) to prevent collisions",
              "Diagram system components: Load Balancers, API servers, Cache clusters (Redis), Database sharding",
              "Document mitigation strategy for hot keys and caching eviction"
            ],
            expected_output: "A comprehensive system architecture design document with component diagrams and capacity calculations.",
            level: "advanced"
          }
        ]
      },
      {
        id: 6,
        title: "DevOps",
        description: "Containerize applications, automate deployments, and manage cloud infrastructure using Docker, Kubernetes, Linux, and AWS.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Linux",
            description: "Master Linux terminal commands, filesystem navigation, permissions, shell scripting, and process inspection.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Comfortably administer Linux production environments",
            resources: [{ name: "Linux", url: "https://youtu.be/sWbUDq4S6Y8?si=iLzPS5Nc9qy5sfX3", type: "video" }],
            quiz: getTopicQuiz("Linux")
          },
          {
            title: "Docker",
            description: "Learn containerization: creating Dockerfiles, multi-stage builds, container networking, volumes, and Docker Compose.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Package full stack applications into portable containers",
            resources: [{ name: "Docker", url: "https://youtu.be/RqTEHSBrYFw?si=fVT-vMXODGdb9F9l", type: "video" }],
            quiz: getTopicQuiz("Docker")
          },
          {
            title: "Kubernetes",
            description: "Understand container orchestration: Pods, Deployments, Services, ConfigMaps, Secrets, and automated scaling.",
            difficulty: "advanced",
            estimated_time: "4 hours",
            outcome: "Deploy and manage containerized workloads on Kubernetes clusters",
            resources: [{ name: "Kubernetes", url: "https://youtu.be/d6WC5n9G_sM?si=Q2O2eKI-2Hr0Y7Yd", type: "video" }],
            quiz: getTopicQuiz("Kubernetes")
          },
          {
            title: "AWS",
            description: "Deploy production applications to cloud infrastructure: AWS EC2, S3 object storage, VPC, and IAM permissions.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Deploy scalable cloud services on Amazon Web Services",
            resources: [{ name: "AWS", url: "https://youtu.be/B8i49C8fC3E?si=CJTEVOr4l0eMZZ2M", type: "video" }],
            quiz: getTopicQuiz("AWS")
          }
        ],
        assignments: [
          {
            id: 6,
            title: "Containerized Microservices CI/CD Pipeline",
            problem: "Containerize a full stack web app with Docker Compose and write a deployment script with environment separation.",
            requirements: [
              "Create optimized multi-stage Dockerfiles for both frontend and backend",
              "Configure docker-compose.yml managing web app, API, PostgreSQL, and Redis with healthchecks",
              "Set up environment-based configuration without baking secrets into Docker images",
              "Document container restart and backup policies"
            ],
            expected_output: "A working Docker Compose configuration file with tested one-command launch (`docker compose up`).",
            level: "intermediate"
          }
        ]
      },
      {
        id: 7,
        title: "Gen AI",
        description: "Integrate Generative AI, Large Language Models, prompt engineering, and RAG pipelines into modern web applications.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Gen AI",
            description: "Understand LLM foundation models, prompt engineering, tokenization, embeddings, vector databases, and RAG systems.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Build AI-powered web applications using LLMs and vector search",
            resources: [{ name: "Gen AI", url: "https://youtu.be/d4yCWBGFCEs?si=Kh-gxlsDZT9S5J2C", type: "video" }],
            quiz: getTopicQuiz("Gen AI")
          }
        ],
        assignments: [
          {
            id: 7,
            title: "RAG-Powered AI Knowledge Assistant",
            problem: "Build an AI chatbot that answers questions from uploaded PDF documents using vector embeddings and LLM streaming.",
            requirements: [
              "Extract and chunk document text using semantic text splitters",
              "Generate vector embeddings and store in Chroma or pgvector",
              "Perform semantic similarity search on user queries and inject context into LLM prompt",
              "Stream AI responses to frontend using Server-Sent Events (SSE)"
            ],
            expected_output: "A functioning AI application that accurately references uploaded documents without hallucinations.",
            level: "advanced"
          }
        ]
      },
      {
        id: 8,
        title: "Job Ready Projects",
        description: "Build four comprehensive, interview-ready capstone projects that demonstrate end-to-end full stack competence.",
        duration: "4 Weeks",
        topics: [
          {
            title: "Frontend Project",
            description: "Develop a highly polished, responsive frontend project with complex state and animations.",
            difficulty: "intermediate",
            estimated_time: "6 hours",
            outcome: "Showcase advanced frontend UI/UX skills in your portfolio",
            resources: [{ name: "Frontend Project", url: "https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S", type: "video" }],
            quiz: getTopicQuiz("Frontend Project")
          },
          {
            title: "Backend Project",
            description: "Build a production-grade backend service with auth, caching, rate limiting, and database optimization.",
            difficulty: "intermediate",
            estimated_time: "6 hours",
            outcome: "Demonstrate scalable backend architectural competence",
            resources: [{ name: "Backend Project", url: "https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm", type: "video" }],
            quiz: getTopicQuiz("Backend Project")
          },
          {
            title: "Full Stack Project",
            description: "Architect an end-to-end full stack web application integrating frontend, backend, database, and payments.",
            difficulty: "advanced",
            estimated_time: "8 hours",
            outcome: "Deliver complete commercial-grade web products",
            resources: [{ name: "Full Stack Project", url: "https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6", type: "video" }],
            quiz: getTopicQuiz("Full Stack Project")
          },
          {
            title: "Full Stack + Gen AI Project",
            description: "Combine full stack web architecture with cutting-edge Generative AI agents and streaming LLM integrations.",
            difficulty: "advanced",
            estimated_time: "8 hours",
            outcome: "Stand out in tech hiring with modern AI full-stack applications",
            resources: [{ name: "Full Stack + Gen AI Project", url: "https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK", type: "video" }],
            quiz: getTopicQuiz("Full Stack + Gen AI Project")
          }
        ],
        assignments: [
          {
            id: 8,
            title: "Production SaaS Full Stack Capstone",
            problem: "Build and deploy a commercial-grade SaaS platform with user authentication, subscription billing, database relationships, and AI integration.",
            requirements: [
              "Complete authentication system with email verification and session management",
              "Relational database schema with indexes and foreign key constraints",
              "Integrated payment gateway (Stripe or Razorpay) with webhook verification",
              "Deploy live application with custom domain, SSL, and automated CI/CD"
            ],
            expected_output: "Live deployed production SaaS application with GitHub repository, automated tests, and live URL.",
            level: "advanced"
          }
        ]
      }
    ]
  };
}

function buildFullstackHindi() {
  return {
    title: "Comprehensive Full Stack Development Roadmap (Hindi)",
    description: "Complete Web Foundations, DSA, Frontend Mastery, Scalable Backend, System Design, DevOps, and Gen AI in Hindi with Sheryians and industry-standard tutorials.",
    estimatedDuration: "16 Weeks",
    level: "beginner",
    goal: "job",
    modules: [
      {
        id: 1,
        title: "Web Foundations",
        description: "Master networking fundamentals, HTML5, CSS3, JavaScript essentials, and Git/GitHub in Hindi.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Introduction to Computer Networking",
            description: "Learn IP addressing, TCP/UDP, DNS resolution, and client-server architecture in Hindi.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Clear understanding of how internet networking works",
            resources: [{ name: "Introduction to Computer Networking", url: "https://youtu.be/RY32wSQDekE", type: "video" }],
            quiz: getTopicQuiz("Introduction to Computer Networking")
          },
          {
            title: "HTML",
            description: "Learn HTML5 semantic markup, forms, accessibility, and modern tag structures in Hindi.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Build clean, semantic HTML document structures",
            resources: [{ name: "HTML", url: "https://youtu.be/iVCzmDwIQpA", type: "video" }],
            quiz: getTopicQuiz("HTML")
          },
          {
            title: "CSS",
            description: "Master CSS selectors, specificity, the box model, Flexbox, and CSS Grid in Hindi.",
            difficulty: "beginner",
            estimated_time: "4 hours",
            outcome: "Style responsive web pages from scratch",
            resources: [{ name: "CSS", url: "https://youtu.be/ksD9g8cT8lI", type: "video" }],
            quiz: getTopicQuiz("CSS")
          },
          {
            title: "JavaScript (Part 1)",
            description: "Learn variables, data types, loops, functions, scopes, and array methods in Hindi.",
            difficulty: "beginner",
            estimated_time: "4 hours",
            outcome: "Strong command of core JavaScript syntax and logic",
            resources: [{ name: "JavaScript (Part 1)", url: "https://youtu.be/sscX432bMZo?si=8xuiS56FKAtfqNMD", type: "video" }],
            quiz: getTopicQuiz("JavaScript (Part 1)")
          },
          {
            title: "JavaScript (Part 2)",
            description: "Master DOM manipulation, event handling, asynchronous JS, Promises, and async/await in Hindi.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Build dynamic, asynchronous interactive web features",
            resources: [{ name: "JavaScript (Part 2)", url: "https://youtu.be/_TjtAyMkiTI", type: "video" }],
            quiz: getTopicQuiz("JavaScript (Part 2)")
          },
          {
            title: "Git & GitHub",
            description: "Learn Git commits, branches, merge conflicts, remote repositories, and pull requests in Hindi.",
            difficulty: "beginner",
            estimated_time: "2 hours",
            outcome: "Manage source code and collaborate via GitHub",
            resources: [{ name: "Git & GitHub", url: "https://youtu.be/Ez8F0nW6S-w", type: "video" }],
            quiz: getTopicQuiz("Git & GitHub")
          }
        ],
        assignments: [
          {
            id: 1,
            title: "Responsive Landing Page with Interactive JavaScript",
            problem: "Create a modern responsive product landing page using HTML5, CSS Flexbox/Grid, and interactive JavaScript with Git version control.",
            requirements: [
              "Use semantic HTML5 tags and structured sections",
              "Implement mobile-first responsive layout with CSS",
              "Add interactive elements (FAQ accordion, mobile drawer, testimonial slider)",
              "Commit work to a GitHub repository with proper commit messages"
            ],
            expected_output: "A published GitHub repository with live GitHub Pages demo URL.",
            level: "beginner"
          }
        ]
      },
      {
        id: 2,
        title: "DSA",
        description: "Master essential Data Structures and Algorithms with curated Hindi video tutorials.",
        duration: "2 Weeks",
        topics: [
          {
            title: "DSA (Part 1)",
            description: "Learn time complexity, arrays, strings, two-pointer techniques, and linear structures.",
            difficulty: "beginner",
            estimated_time: "4 hours",
            outcome: "Solid foundation in linear data structures and Big-O analysis",
            resources: [{ name: "DSA (Part 1)", url: "https://youtu.be/XpYC980Ft1U", type: "video" }],
            quiz: getTopicQuiz("DSA (Part 1)")
          },
          {
            title: "DSA (Part 2)",
            description: "Master linked lists, recursion, trees, binary search, and graph algorithms.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Competence in non-linear data structures and interview problems",
            resources: [{ name: "DSA (Part 2)", url: "https://youtu.be/hpsdorIGDv4", type: "video" }],
            quiz: getTopicQuiz("DSA (Part 2)")
          }
        ],
        assignments: [
          {
            id: 2,
            title: "DSA Problem Solving Suite",
            problem: "Implement Array and Linked List data structures and solve 5 fundamental algorithmic problems.",
            requirements: [
              "Implement custom Singly Linked List with insertion, deletion, and reversal",
              "Solve Two-Sum, Reverse Linked List, and Valid Anagram",
              "Document time and space complexities for each solution",
              "Write test cases for edge scenarios (empty lists, single elements)"
            ],
            expected_output: "Documented code files with tested solutions and Big-O explanations.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 3,
        title: "Frontend",
        description: "Master Tailwind CSS, React.js, Next.js, and TypeScript with in-depth Hindi tutorials.",
        duration: "3 Weeks",
        topics: [
          {
            title: "Tailwind CSS",
            description: "Build modern UI layouts quickly using utility-first CSS classes and responsive modifiers in Hindi.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Design beautiful web interfaces rapidly with Tailwind",
            resources: [{ name: "Tailwind CSS", url: "https://youtu.be/_9mTJ84uL1Q", type: "video" }],
            quiz: getTopicQuiz("Tailwind CSS")
          },
          {
            title: "React JS (Part 1)",
            description: "Learn React core concepts: JSX, component hierarchy, props, and useState hook in Hindi.",
            difficulty: "beginner",
            estimated_time: "5 hours",
            outcome: "Build reusable React components with managed state",
            resources: [{ name: "React JS (Part 1)", url: "https://youtu.be/FxgM9k1rg0Q", type: "video" }],
            quiz: getTopicQuiz("React JS (Part 1)")
          },
          {
            title: "React JS (Part 2)",
            description: "Learn useEffect, custom hooks, Context API, and form handling in Hindi.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Architect complex client-side applications with React",
            resources: [{ name: "React JS (Part 2)", url: "https://youtu.be/IdlF1zsUN3M", type: "video" }],
            quiz: getTopicQuiz("React JS (Part 2)")
          },
          {
            title: "Next.js",
            description: "Master Next.js App Router, SSR, Server Components, and dynamic routing in Hindi.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Deploy server-rendered React applications with optimal SEO",
            resources: [{ name: "Next.js", url: "https://youtu.be/NZU8U_5HOlQ", type: "video" }],
            quiz: getTopicQuiz("Next.js")
          },
          {
            title: "TypeScript",
            description: "Master static typing, interfaces, types, and generics in TypeScript in Hindi.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Eliminate runtime bugs using static type checking",
            resources: [{ name: "TypeScript", url: "https://youtu.be/kvP6hDXWy88", type: "video" }],
            quiz: getTopicQuiz("TypeScript")
          }
        ],
        assignments: [
          {
            id: 3,
            title: "Interactive React Dashboard with Tailwind CSS",
            problem: "Build an interactive Analytics Dashboard featuring data cards, search filters, modal dialogs, and persistent dark mode.",
            requirements: [
              "Decompose UI into reusable React components with typed props",
              "Implement client-side search and category filtering with instant UI updates",
              "Manage application theme and state with Context API and localStorage",
              "Style cleanly using Tailwind CSS with mobile responsiveness"
            ],
            expected_output: "A working React application deployed to Vercel/Netlify with clean component structure.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 4,
        title: "Backend",
        description: "Learn Node.js, Express, MySQL/PostgreSQL, and Redis caching with comprehensive Hindi tutorials.",
        duration: "3 Weeks",
        topics: [
          {
            title: "Backend (Part 1)",
            description: "Understand Node.js architecture, modules, HTTP server, and Express basics in Hindi.",
            difficulty: "beginner",
            estimated_time: "4 hours",
            outcome: "Understand server runtime mechanics and basic REST APIs",
            resources: [{ name: "Backend (Part 1)", url: "https://youtu.be/7fjOw8ApZ1I", type: "video" }],
            quiz: getTopicQuiz("Backend (Part 1)")
          },
          {
            title: "Backend (Part 2)",
            description: "Master Express middleware, routing, JWT authentication, and security in Hindi.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Build secure RESTful backends with token-based authentication",
            resources: [{ name: "Backend (Part 2)", url: "https://youtu.be/8k-kK3tsJFY", type: "video" }],
            quiz: getTopicQuiz("Backend (Part 2)")
          },
          {
            title: "Relational Database (MySQL/PostgreSQL)",
            description: "Master relational database concepts, tables, keys, queries, and joins in Hindi.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Design normalized database schemas and write optimized SQL queries",
            resources: [{ name: "Relational Database (MySQL/PostgreSQL)", url: "https://youtu.be/hlGoQC332VM", type: "video" }],
            quiz: getTopicQuiz("Relational Database (MySQL/PostgreSQL)")
          },
          {
            title: "Redis",
            description: "Learn in-memory caching, key expiration, and session caching with Redis in Hindi.",
            difficulty: "intermediate",
            estimated_time: "3 hours",
            outcome: "Accelerate backend performance by integrating Redis cache",
            resources: [{ name: "Redis", url: "https://youtu.be/Y46wlauVH_o", type: "video" }],
            quiz: getTopicQuiz("Redis")
          }
        ],
        assignments: [
          {
            id: 4,
            title: "Secure E-Commerce Backend API",
            problem: "Build an Express.js backend API with user authentication, relational database models, and Redis caching.",
            requirements: [
              "Create signup/login endpoints with password hashing (bcrypt) and JWT",
              "Design relational schema for Users, Products, and Orders",
              "Implement Redis caching on product listing endpoints",
              "Include comprehensive error handling middleware"
            ],
            expected_output: "Complete Express backend with tested routes and API documentation.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 5,
        title: "System Design",
        description: "Master system design principles, horizontal scaling, caching, and microservices in Hindi with Piyush Garg.",
        duration: "2 Weeks",
        topics: [
          {
            title: "System Design (Part 1)",
            description: "Learn foundational system design, scaling principles, load balancing, and high availability in Hindi.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Understand core concepts of scalable system architecture",
            resources: [{ name: "System Design (Part 1)", url: "https://youtu.be/lFeYU31TnQ8", type: "video" }],
            quiz: getTopicQuiz("System Design (Part 1)")
          },
          {
            title: "System Design (Part 2)",
            description: "Master database replication, sharding, caching tiers, and distributed patterns in Hindi.",
            difficulty: "advanced",
            estimated_time: "4 hours",
            outcome: "Design distributed data architectures and caching layers",
            resources: [{ name: "System Design (Part 2)", url: "https://youtu.be/YuB3OuF3MUE", type: "video" }],
            quiz: getTopicQuiz("System Design (Part 2)")
          }
        ],
        assignments: [
          {
            id: 5,
            title: "Scalable Notification Service Architecture",
            problem: "Design a high-throughput Notification Service that sends millions of SMS, Email, and Push notifications reliably.",
            requirements: [
              "Calculate back-of-the-envelope capacity estimates for 50M daily notifications",
              "Design asynchronous message queue architecture (Kafka or RabbitMQ)",
              "Detail retry policies, dead-letter queues, and rate-limiting to external providers",
              "Draw complete system architecture diagram with data flows"
            ],
            expected_output: "Detailed system design document with diagrams and failure recovery strategies.",
            level: "advanced"
          }
        ]
      },
      {
        id: 6,
        title: "DevOps",
        description: "Learn Linux, Docker, Kubernetes, and AWS infrastructure deployment in Hindi.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Linux",
            description: "Learn essential Linux terminal commands, permissions, and server operations in Hindi.",
            difficulty: "beginner",
            estimated_time: "3 hours",
            outcome: "Navigate and manage Linux servers confidently",
            resources: [{ name: "Linux", url: "https://youtu.be/e01GGTKmtpc", type: "video" }],
            quiz: getTopicQuiz("Linux")
          },
          {
            title: "Docker",
            description: "Learn container basics, Dockerfiles, volumes, and multi-container setups in Hindi.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Package web applications into portable Docker containers",
            resources: [{ name: "Docker", url: "https://youtu.be/exmSJpJvIPs", type: "video" }],
            quiz: getTopicQuiz("Docker")
          },
          {
            title: "Kubernetes",
            description: "Understand cluster architecture, Pods, Deployments, and scaling in Hindi.",
            difficulty: "advanced",
            estimated_time: "4 hours",
            outcome: "Orchestrate containerized applications with Kubernetes",
            resources: [{ name: "Kubernetes", url: "https://youtu.be/XuSQU5Grv1g", type: "video" }],
            quiz: getTopicQuiz("Kubernetes")
          },
          {
            title: "AWS",
            description: "Learn Amazon Web Services core features: EC2, S3, and cloud deployment in Hindi.",
            difficulty: "intermediate",
            estimated_time: "4 hours",
            outcome: "Deploy production applications on AWS cloud",
            resources: [{ name: "AWS", url: "https://youtu.be/Uf6PXnagtsg", type: "video" }],
            quiz: getTopicQuiz("AWS")
          }
        ],
        assignments: [
          {
            id: 6,
            title: "Dockerized Full Stack Deployment Setup",
            problem: "Create a complete multi-container Docker environment for a full stack web app with automated database provisioning.",
            requirements: [
              "Write multi-stage Dockerfile for the web application",
              "Compose file linking web app, PostgreSQL, and Redis containers",
              "Configure persistent volume storage for database files",
              "Verify environment variable injection without leaking secrets"
            ],
            expected_output: "Tested Docker Compose setup running locally with clean healthchecks.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 7,
        title: "Gen AI",
        description: "Master Generative AI, Prompt Engineering, LangChain, and RAG in Hindi with Sheryians AI School.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Gen AI (Part 1)",
            description: "Introduction to Generative AI, LLMs, prompt engineering, and LangChain basics in Hindi.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Understand LLM mechanics and prompt engineering techniques",
            resources: [{ name: "Gen AI (Part 1)", url: "https://youtu.be/vwncYfhxbR0", type: "video" }],
            quiz: getTopicQuiz("Gen AI (Part 1)")
          },
          {
            title: "Gen AI (Part 2)",
            description: "Learn Document Loaders, Text Splitters, Vector Stores, and Retrievers in Hindi.",
            difficulty: "intermediate",
            estimated_time: "5 hours",
            outcome: "Build semantic search and vector retrieval pipelines",
            resources: [{ name: "Gen AI (Part 2)", url: "https://youtu.be/yodh-oEFnb4", type: "video" }],
            quiz: getTopicQuiz("Gen AI (Part 2)")
          },
          {
            title: "Gen AI (Part 3)",
            description: "Master AI Agents, Tool Calling, APIs, and complex LangChain workflows in Hindi.",
            difficulty: "advanced",
            estimated_time: "5 hours",
            outcome: "Build autonomous AI agents with custom tools",
            resources: [{ name: "Gen AI (Part 3)", url: "https://youtu.be/CUDT5E6jz84", type: "video" }],
            quiz: getTopicQuiz("Gen AI (Part 3)")
          }
        ],
        assignments: [
          {
            id: 7,
            title: "Autonomous AI Research Agent",
            problem: "Build an AI agent that takes a user topic, searches the web or documents using custom tools, and writes an executive report.",
            requirements: [
              "Configure LangChain agent with custom function calling tools",
              "Implement conversation memory to remember past research context",
              "Include error recovery if an external API tool fails",
              "Output structured markdown reports with source citations"
            ],
            expected_output: "Working Python/Node.js script executing the autonomous agent loop successfully.",
            level: "advanced"
          }
        ]
      },
      {
        id: 8,
        title: "Job Ready Projects",
        description: "Build four comprehensive capstone projects covering frontend, backend, full stack, and Gen AI integrations.",
        duration: "4 Weeks",
        topics: [
          {
            title: "Frontend Project",
            description: "Develop a polished, responsive frontend project demonstrating modern UI components and state management.",
            difficulty: "intermediate",
            estimated_time: "6 hours",
            outcome: "Showcase polished frontend engineering skills",
            resources: [{ name: "Frontend Project", url: "https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S", type: "video" }],
            quiz: getTopicQuiz("Frontend Project")
          },
          {
            title: "Backend Project",
            description: "Build a robust backend API featuring secure authentication, caching, and database schemas.",
            difficulty: "intermediate",
            estimated_time: "6 hours",
            outcome: "Demonstrate scalable backend capabilities to employers",
            resources: [{ name: "Backend Project", url: "https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm", type: "video" }],
            quiz: getTopicQuiz("Backend Project")
          },
          {
            title: "Full Stack Project",
            description: "Build an end-to-end full stack web application integrating frontend, backend, and database.",
            difficulty: "advanced",
            estimated_time: "8 hours",
            outcome: "Deliver a complete production-ready full stack web product",
            resources: [{ name: "Full Stack Project", url: "https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6", type: "video" }],
            quiz: getTopicQuiz("Full Stack Project")
          },
          {
            title: "Full Stack + Gen AI Project",
            description: "Build a full stack web application with streaming AI responses, vector search, and agentic features.",
            difficulty: "advanced",
            estimated_time: "8 hours",
            outcome: "Stand out with commercial-grade AI full-stack applications",
            resources: [{ name: "Full Stack + Gen AI Project", url: "https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK", type: "video" }],
            quiz: getTopicQuiz("Full Stack + Gen AI Project")
          }
        ],
        assignments: [
          {
            id: 8,
            title: "End-to-End Full Stack Portfolio Capstone",
            problem: "Build and deploy a full stack web platform that integrates authentication, database storage, and AI features.",
            requirements: [
              "Responsive frontend built with Next.js/React and Tailwind CSS",
              "Secure RESTful API backend with JWT authentication",
              "Database persistence with optimized queries and indexes",
              "Live deployment with public domain and documented repository"
            ],
            expected_output: "Live web application link with GitHub repository documenting system design.",
            level: "advanced"
          }
        ]
      }
    ]
  };
}

function buildSystemDesignHindi() {
  const phaseList = [
    { title: "System Design for Beginners", url: "https://youtu.be/lFeYU31TnQ8?si=r4bZNW52Iv7G5Kc4", duration: "4 hours", desc: "Core client-server concepts, vertical vs horizontal scaling, stateless architectures, and reverse proxies." },
    { title: "System Design Crash Course - Part 2", url: "https://youtu.be/YuB3OuF3MUE?si=YU97ijHyYxedfFnU", duration: "4 hours", desc: "Database replication lag, primary-replica models, cache invalidation, and eviction strategies." },
    { title: "System Design - Event Sourcing", url: "https://youtu.be/JTmgi0vO5Ug?si=isa7iMqnO1cbRt_t", duration: "3 hours", desc: "Append-only immutable event stores, state reconstruction, auditability, and snapshots." },
    { title: "CQRS System Design Pattern", url: "https://youtu.be/vNplj9LwQSw?si=bsRIvYMJrIRgkFL_", duration: "3 hours", desc: "Command Query Responsibility Segregation, asymmetric scaling of reads and writes, and eventual consistency." },
    { title: "Back of Envelope Calculation - System Design Concept", url: "https://youtu.be/DwqTon7ZS_s?si=BKM3KUBjnpf9sZdl", duration: "3 hours", desc: "Formulas and methodology for estimating QPS, storage requirements, bandwidth, and memory budgets." },
    { title: "Master Rate Limiting - System Design", url: "https://youtu.be/CVItTb_jdkE?si=jjMLataIg9YXFzs_", duration: "3 hours", desc: "Token Bucket, Leaky Bucket, Sliding Window Counter, and distributed rate limiting with Redis." },
    { title: "Consistent Hashing - System Design", url: "https://youtu.be/IC5Y1EE-aj4?si=A9CCzbhuH3fBI6Rq", duration: "3 hours", desc: "Hash rings, virtual nodes, minimizing key remapping during server additions and removals." },
    { title: "How Video Streaming Works on Scale - System Design", url: "https://youtu.be/-JtjQ-OA7XE?si=Hz64xDTqYHS5qcZ9", duration: "4 hours", desc: "Adaptive Bitrate Streaming (HLS/DASH), video chunking, transcoding pipelines, and CDN edge caching." },
    { title: "System Design of UPI Payments", url: "https://youtu.be/fqySz1Me2pI?si=o1SUUCN6S2THBMXC", duration: "4 hours", desc: "Financial ledger design, idempotency keys, distributed transaction coordination, and ACID compliance." },
    { title: "What are Bloom Filters? | System Design", url: "https://youtu.be/vz0QUa4CS3o?si=lcxMQOL1QUMiFimA", duration: "2 hours", desc: "Probabilistic data structures, zero false negative guarantees, hash functions, and DB read optimization." },
    { title: "System Design Behind Multi-Conference Video Calls - WebRTC vs SFU vs MCU", url: "https://youtu.be/Zaz6hYVm-WE?si=iMFPIjCejT3ZvRjE", duration: "4 hours", desc: "Real-time communication, WebRTC mesh limitations, Selective Forwarding Units (SFU), and MCU mixing." },
    { title: "Gossip Protocol System Design", url: "https://youtu.be/TUc_hPtxyf8?si=yXiu54Cj-eViqNXz", duration: "3 hours", desc: "Decentralized peer-to-peer epidemic protocols, failure detection heartbeats, and cluster state convergence." },
    { title: "Master Queues | System Design Interview", url: "https://youtu.be/2tCfITBVKjA?si=eK0XKe5FcEKCEHtB", duration: "3 hours", desc: "Message broker internals, RabbitMQ vs Apache Kafka, consumer groups, backpressure, and dead-letter queues." },
    { title: "System Design Patterns you should Master Right Now", url: "https://youtu.be/OdNpY3WQniQ?si=L_lY7RIA8WVp4lgl", duration: "4 hours", desc: "Resilience patterns: Circuit Breakers, Bulkheads, Outbox pattern, and graceful degradation." }
  ];

  return {
    title: "Comprehensive System Design Roadmap (Hindi)",
    description: "Complete 14-phase System Design curriculum in Hindi covering scaling, distributed databases, streaming, payments, queues, and resilience patterns.",
    estimatedDuration: "14 Weeks",
    level: "beginner",
    goal: "job",
    modules: phaseList.map((p, idx) => ({
      id: idx + 1,
      title: p.title,
      description: p.desc,
      duration: "1 Week",
      topics: [
        {
          title: p.title,
          description: p.desc,
          difficulty: idx < 4 ? "beginner" : (idx < 9 ? "intermediate" : "advanced"),
          estimated_time: p.duration,
          outcome: `Mastery of ${p.title} and real-world implementation trade-offs`,
          resources: [{ name: p.title, url: p.url, type: "video" }],
          quiz: getTopicQuiz(p.title)
        }
      ],
      assignments: [
        {
          id: idx + 1,
          title: `${p.title} — Architectural Blueprint`,
          problem: `Produce an in-depth architectural design blueprint and analysis applying the concepts of ${p.title}.`,
          requirements: [
            `Explain the core architectural challenge addressed by ${p.title}`,
            "Diagram the data flow and system interactions during normal and failure states",
            "Detail performance metrics, trade-offs, and scalability implications",
            "Document edge case handling and recovery protocols"
          ],
          expected_output: `Comprehensive design document and architecture diagram for ${p.title}.`,
          level: idx < 4 ? "beginner" : (idx < 9 ? "intermediate" : "advanced")
        }
      ]
    }))
  };
}

function buildDsaHindi() {
  return {
    title: "Data Structures & Algorithms in Python Roadmap",
    description: "Complete DSA mastery in Python: from language fundamentals and standard libraries to advanced algorithms, dynamic programming, and interview problem solving.",
    estimatedDuration: "8 Weeks",
    level: "beginner",
    goal: "job",
    modules: [
      {
        id: 1,
        title: "Python Full Course For Beginners",
        description: "Master Python programming from scratch: syntax, data types, lists, dictionaries, functions, OOP, and file handling.",
        duration: "3 Weeks",
        topics: [
          {
            title: "Python Full Course For Beginners | Job Ready Python Course",
            description: "Complete beginner to job-ready Python programming course with practical coding exercises.",
            difficulty: "beginner",
            estimated_time: "10 hours",
            outcome: "Proficiency in Python programming and core language data structures",
            resources: [{ name: "Python Full Course For Beginners | Job Ready Python Course", url: "https://youtu.be/gPvYox9JIYI?si=ltey7Ov--9-dQFLg", type: "video" }],
            quiz: getTopicQuiz("Python Full Course For Beginners | Job Ready Python Course")
          }
        ],
        assignments: [
          {
            id: 1,
            title: "Python Fundamentals & OOP Suite",
            problem: "Build an Object-Oriented Banking System in Python demonstrating classes, inheritance, encapsulation, and error handling.",
            requirements: [
              "Create BankAccount class with deposit, withdraw, and transaction history",
              "Implement SavingsAccount and CheckingAccount child classes with specific rules",
              "Use custom Python exceptions for insufficient funds",
              "Write unit tests verifying all calculations"
            ],
            expected_output: "Documented Python source file with working tests and clean OOP design.",
            level: "beginner"
          }
        ]
      },
      {
        id: 2,
        title: "Data Structures and Algorithms in Python",
        description: "Master Big-O analysis, Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Sorting, Binary Search, and Dynamic Programming in Python.",
        duration: "5 Weeks",
        topics: [
          {
            title: "Data Structures and Algorithms using Python | Full Course",
            description: "Deep dive into data structures and algorithmic implementations in Python for technical coding interviews.",
            difficulty: "intermediate",
            estimated_time: "12 hours",
            outcome: "Ability to solve complex algorithmic interview problems in Python",
            resources: [{ name: "Data Structures and Algorithms using Python | Full Course", url: "https://youtu.be/mj4kU-XDI3I?si=1pd5s3JGDZEalNyJ", type: "video" }],
            quiz: getTopicQuiz("Data Structures and Algorithms using Python | Full Course")
          }
        ],
        assignments: [
          {
            id: 2,
            title: "DSA Interview Problem Set",
            problem: "Implement custom Binary Search Tree (BST) and Graph data structures and solve 5 classic algorithmic challenges in Python.",
            requirements: [
              "Implement BST with insert, search, and in-order traversal methods",
              "Implement Graph with BFS and DFS traversal algorithms",
              "Solve Two-Sum, Invert Binary Tree, and Number of Islands",
              "Document Big-O time and space complexity for every solution"
            ],
            expected_output: "Complete Python module containing clean, commented data structure implementations and passing test cases.",
            level: "intermediate"
          }
        ]
      }
    ]
  };
}

function buildGenAiHindi() {
  return {
    title: "Generative AI & LLM Applications Roadmap",
    description: "End-to-End Generative AI mastery in Hindi: LLMs, LangChain, Prompt Engineering, Vector Databases, RAG, AI Agents, and full-stack production projects.",
    estimatedDuration: "10 Weeks",
    level: "beginner",
    goal: "job",
    modules: [
      {
        id: 1,
        title: "Generative AI Full Course - Part 1",
        description: "Foundations of Generative AI: Large Language Models, Tokenization, Prompt Engineering, Temperature, and LangChain setup.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Generative AI Full Course (Part 1) | Beginner to Advanced | LangChain, LLMs & Prompt Engineering",
            description: "Learn foundation models, tokens, sampling parameters, prompt engineering strategies, and LangChain initialization.",
            difficulty: "beginner",
            estimated_time: "6 hours",
            outcome: "Solid understanding of LLM mechanics and prompt engineering techniques",
            resources: [{ name: "Generative AI Full Course (Part 1) | Beginner to Advanced | LangChain, LLMs & Prompt Engineering", url: "https://youtu.be/vwncYfhxbR0?si=nvc6LouTrYsnaO9Z", type: "video" }],
            quiz: getTopicQuiz("Generative AI Full Course (Part 1) | Beginner to Advanced | LangChain, LLMs & Prompt Engineering")
          }
        ],
        assignments: [
          {
            id: 1,
            title: "Prompt Engineering & Evaluation Suite",
            problem: "Design a suite of Zero-Shot, Few-Shot, and Chain-of-Thought prompts that extract structured JSON data from messy user inputs.",
            requirements: [
              "Construct system prompt with strict persona and formatting guidelines",
              "Include few-shot demonstrations illustrating complex edge cases",
              "Implement JSON output parsing with error retries",
              "Document token usage and latency differences across temperature settings"
            ],
            expected_output: "Tested Python script running prompt pipelines and validating structured outputs.",
            level: "beginner"
          }
        ]
      },
      {
        id: 2,
        title: "Generative AI Full Course - Part 2",
        description: "Vector embeddings, document loaders, semantic text splitters, vector stores (Chroma, FAISS), and retriever pipelines.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Generative AI Full Course (Part 2) | Document Loaders, Text Splitters, Vector Stores & Retrievers",
            description: "Learn document parsing, chunking strategies, vector embeddings, similarity search, and vector databases in Hindi.",
            difficulty: "intermediate",
            estimated_time: "6 hours",
            outcome: "Build semantic retrieval and vector storage pipelines",
            resources: [{ name: "Generative AI Full Course (Part 2) | Document Loaders, Text Splitters, Vector Stores & Retrievers", url: "https://youtu.be/yodh-oEFnb4?si=t9ZpRAcmNsAwcNwd", type: "video" }],
            quiz: getTopicQuiz("Generative AI Full Course (Part 2) | Document Loaders, Text Splitters, Vector Stores & Retrievers")
          }
        ],
        assignments: [
          {
            id: 2,
            title: "Custom Document Vector Store Pipeline",
            problem: "Build a document ingestion pipeline that loads technical PDFs, chunks them with semantic overlap, and indexes them into ChromaDB.",
            requirements: [
              "Load multi-page PDF documents using LangChain Document Loaders",
              "Chunk text using RecursiveCharacterTextSplitter with 500-token chunk size and 50-token overlap",
              "Generate embeddings and store vectors with metadata in ChromaDB",
              "Implement similarity query search returning top-3 matching passages with confidence scores"
            ],
            expected_output: "Working Python script demonstrating indexing and semantic search over custom documents.",
            level: "intermediate"
          }
        ]
      },
      {
        id: 3,
        title: "Generative AI Full Course - Part 3",
        description: "Autonomous AI Agents, Tool Calling, Function Calling schemas, APIs, and complex LangChain orchestrations.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Generative AI Full Course (Part 3) | Tools, AI Agents, Tool Calling, APIs & LangChain",
            description: "Learn the ReAct agent framework, tool calling, API integrations, and memory management in LangChain.",
            difficulty: "advanced",
            estimated_time: "6 hours",
            outcome: "Build autonomous AI agents equipped with custom execution tools",
            resources: [{ name: "Generative AI Full Course (Part 3) | Tools, AI Agents, Tool Calling, APIs & LangChain", url: "https://youtu.be/CUDT5E6jz84?si=o_FWfTvrbSPzTvMj", type: "video" }],
            quiz: getTopicQuiz("Generative AI Full Course (Part 3) | Tools, AI Agents, Tool Calling, APIs & LangChain")
          }
        ],
        assignments: [
          {
            id: 3,
            title: "Financial Analysis AI Agent",
            problem: "Build an AI agent equipped with stock price lookup, currency conversion, and calculator tools that answers complex financial questions.",
            requirements: [
              "Define custom tools using LangChain `@tool` decorator with strict type schemas",
              "Initialize an AgentExecutor using ReAct framework",
              "Implement conversation memory to retain context across user queries",
              "Handle edge cases such as tool errors or nonexistent stock tickers"
            ],
            expected_output: "Tested agent script that decides which tools to call and synthesizes final answers.",
            level: "advanced"
          }
        ]
      },
      {
        id: 4,
        title: "Project - Multi-Agent AI Research System",
        description: "Build a production multi-agent research team: coordinator agent, web searcher agent, and writer agent collaborating to produce reports.",
        duration: "2 Weeks",
        topics: [
          {
            title: "Build a Multi-Agent AI Research System with LangChain (Full Project)",
            description: "Step-by-step project building a multi-agent orchestration system that conducts in-depth web research and synthesizes comprehensive reports.",
            difficulty: "advanced",
            estimated_time: "7 hours",
            outcome: "Deliver complex multi-agent collaborative workflows",
            resources: [{ name: "Build a Multi-Agent AI Research System with LangChain (Full Project)", url: "https://youtu.be/P22qI2RnNjA?si=KJzUnuDbc-mAjeCb", type: "video" }],
            quiz: getTopicQuiz("Build a Multi-Agent AI Research System with LangChain (Full Project)")
          }
        ],
        assignments: [
          {
            id: 4,
            title: "Multi-Agent Industry Research System",
            problem: "Implement a multi-agent workflow where a Lead Researcher agent breaks down queries, sends sub-tasks to Searcher Agents, and passes findings to an Editor Agent.",
            requirements: [
              "Implement supervisor routing pattern in LangChain / LangGraph",
              "Maintain shared state dictionary tracking intermediate findings",
              "Integrate real web search (Tavily or SerpAPI)",
              "Generate formatted markdown report with citations"
            ],
            expected_output: "Complete Python project executing the multi-agent team and producing high quality reports.",
            level: "advanced"
          }
        ]
      },
      {
        id: 5,
        title: "Project - AI Video Assistant With RAG",
        description: "Build a full-stack AI Video Assistant: extract transcripts, chunk content, index in vector stores, and answer user questions with timestamps.",
        duration: "2 Weeks",
        topics: [
          {
            title: "AI Video Assistant With RAG | Full Project in Python",
            description: "Full end-to-end project building a YouTube Video Assistant with Retrieval-Augmented Generation, transcript extraction, and citation timestamps.",
            difficulty: "advanced",
            estimated_time: "7 hours",
            outcome: "Deploy complete production RAG application with video ground truth",
            resources: [{ name: "AI Video Assistant With RAG | Full Project in Python", url: "https://youtu.be/xlYJhtL0qbQ?si=yQqF-1hoSK3Erux5", type: "video" }],
            quiz: getTopicQuiz("AI Video Assistant With RAG | Full Project in Python")
          }
        ],
        assignments: [
          {
            id: 5,
            title: "Interactive Video RAG Web Application",
            problem: "Build an interactive web app (Streamlit or FastAPI + React) where users paste a YouTube link and ask questions answered with exact video timestamps.",
            requirements: [
              "Extract transcripts using YouTube Transcript API or Whisper",
              "Chunk text with timestamp metadata preservation",
              "Perform semantic search in ChromaDB",
              "Return answers citing exact clickable timestamps where concepts are discussed"
            ],
            expected_output: "Working web application demonstrating grounded video question-answering with timestamp links.",
            level: "advanced"
          }
        ]
      }
    ]
  };
}

// ─── SEED RUNNER ───────────────────────────────────────────────────────────────

async function seedAll() {
  console.log("==================================================================");
  console.log("🌱 STARTING ROADMAP TEMPLATES & QUIZZES SEED SCRIPT");
  console.log("==================================================================");

  const templatesToSeed = [
    {
      category: 'fullstack',
      skill: 'Fullstack Development',
      language: 'english',
      roadmap_json: buildFullstackEnglish()
    },
    {
      category: 'fullstack',
      skill: 'Fullstack Development',
      language: 'hindi',
      roadmap_json: buildFullstackHindi()
    },
    {
      category: 'systemdesign',
      skill: 'System Design',
      language: 'hindi',
      roadmap_json: buildSystemDesignHindi()
    },
    {
      category: 'systemdesign',
      skill: 'System Design',
      language: 'english',
      roadmap_json: buildSystemDesignHindi() // Both languages supported
    },
    {
      category: 'dsa',
      skill: 'Data Structures and Algorithms',
      language: 'hindi',
      roadmap_json: buildDsaHindi()
    },
    {
      category: 'dsa',
      skill: 'Data Structures and Algorithms',
      language: 'english',
      roadmap_json: buildDsaHindi() // Both languages supported
    },
    {
      category: 'genai',
      skill: 'Generative AI',
      language: 'hindi',
      roadmap_json: buildGenAiHindi()
    },
    {
      category: 'genai',
      skill: 'Generative AI',
      language: 'english',
      roadmap_json: buildGenAiHindi() // Both languages supported
    }
  ];

  // Levels supported by the onboarding flow
  const LEVELS = ['student', 'freelancer', 'experienced', 'other', 'beginner'];

  let totalInserted = 0;

  for (const t of templatesToSeed) {
    const modules = t.roadmap_json.modules;
    let quizCount = 0;
    modules.forEach(m => {
      (m.topics || []).forEach(top => {
        if (top.quiz && top.quiz.questions && top.quiz.questions.length > 0) {
          quizCount++;
        }
      });
    });

    console.log(`\n📦 Processing Template: ${t.category} [${t.language.toUpperCase()}]`);
    console.log(`   - Modules: ${modules.length}`);
    console.log(`   - Embedded Quizzes: ${quizCount}`);

    for (const level of LEVELS) {
      const templateData = {
        category: t.category,
        skill: t.skill,
        level: level,
        language: t.language,
        roadmap_json: {
          ...t.roadmap_json,
          level: level
        },
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('roadmap_templates')
        .upsert(templateData, { onConflict: 'category,level,language' })
        .select('id');

      if (error) {
        console.error(`   ❌ Failed upsert for level "${level}":`, error.message);
      } else {
        totalInserted++;
      }
    }
    console.log(`   ✅ Seeded for all levels: ${LEVELS.join(', ')}`);
  }

  console.log("\n==================================================================");
  console.log(`🎉 COMPLETED! Successfully inserted/updated ${totalInserted} template records.`);
  console.log("==================================================================");
}

seedAll()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("FATAL Seed error:", err);
    process.exit(1);
  });
