/**
 * Pre-baked Roadmap Template Definitions for Supabase DB
 * Covers all 4 supported roadmaps:
 *   1. Full Stack (English & Hindi)
 *   2. Gen AI (Hindi & English)
 *   3. System Design (Hindi & English — 14 phases)
 *   4. DSA in Python (Hindi & English — 2 phases)
 *
 * Each module includes:
 *   - Curated video resources
 *   - Practical assignment per phase
 *   - Embedded 3-question MCQ quiz for every topic
 */

const { getTopicQuiz } = require('./quizData');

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

function getPrebakedTemplate(category, language = 'english', level = 'beginner') {
  const normCat = (category || '').toLowerCase();
  const isHindi = (language || '').toLowerCase().includes('hi');

  let template = null;
  if (normCat === 'fullstack' || normCat.includes('web') || normCat.includes('software')) {
    template = isHindi ? buildFullstackHindi() : buildFullstackEnglish();
  } else if (normCat === 'genai' || normCat.includes('ai') || normCat.includes('llm')) {
    template = buildGenAiHindi();
  } else if (normCat === 'systemdesign' || normCat.includes('system') || normCat.includes('architecture')) {
    template = buildSystemDesignHindi();
  } else if (normCat === 'dsa' || normCat.includes('algorithm') || normCat.includes('data')) {
    template = buildDsaHindi();
  } else {
    template = isHindi ? buildFullstackHindi() : buildFullstackEnglish();
  }

  return {
    ...template,
    level: level || 'beginner'
  };
}

module.exports = {
  buildFullstackEnglish,
  buildFullstackHindi,
  buildSystemDesignHindi,
  buildDsaHindi,
  buildGenAiHindi,
  getPrebakedTemplate
};
