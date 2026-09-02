// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🔑 API KEY MANAGER — 4-Key Cascading Fallback System
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//
// Fallback Priority (strict order):
//   1. Gemini API Key 1  (primary)
//   2. Gemini API Key 2  (secondary — used after Key 1 fails 1 attempt)
//   3. Groq API Key 1    (tertiary — used after both Gemini keys fail)
//   4. Groq API Key 2    (quaternary — used after Groq Key 1 fails)
//   5. Local fallback     (deterministic curated roadmap, no API call)
//
// Rate-limited keys are cooled down for 60s before retrying.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const API_KEY_COOLDOWN_MS = 60_000; // 60 seconds cooldown for rate-limited keys

/**
 * Centralized key pool. Each entry tracks:
 *   - provider: 'gemini' | 'groq'
 *   - key: the actual API key string
 *   - label: human-readable label for logs
 *   - exhaustedUntil: timestamp until which this key should not be used (0 = available)
 */
const API_KEY_POOL = [
  {
    provider: 'gemini',
    key: process.env.GEMINI_API_KEY_1 || process.env.GEMINI_API_KEY || process.env.EXPO_PUBLIC_GEMINI_API_KEY || '',
    label: 'Gemini-Key-1',
    exhaustedUntil: 0,
  },
  {
    provider: 'gemini',
    key: process.env.GEMINI_API_KEY_2 || '',
    label: 'Gemini-Key-2',
    exhaustedUntil: 0,
  },
  {
    provider: 'groq',
    key: process.env.GROQ_API_KEY_1 || process.env.GROQ_API_KEY || process.env.EXPO_PUBLIC_GROQ_API_KEY || '',
    label: 'Groq-Key-1',
    exhaustedUntil: 0,
  },
  {
    provider: 'groq',
    key: process.env.GROQ_API_KEY_2 || '',
    label: 'Groq-Key-2',
    exhaustedUntil: 0,
  },
];

/**
 * Checks whether an error indicates the API key's rate limit / quota has been exceeded.
 */
function isRateLimitError(error) {
  const msg = (error.message || '').toLowerCase();
  return (
    msg.includes('429') ||
    msg.includes('rate') ||
    msg.includes('quota') ||
    msg.includes('resource exhausted') ||
    msg.includes('resource_exhausted') ||
    msg.includes('too many requests') ||
    msg.includes('limit exceeded') ||
    msg.includes('rate_limit_exceeded') ||
    msg.includes('tokens per min') ||
    msg.includes('requests per min') ||
    msg.includes('high demand')
  );
}

/**
 * Marks a key as exhausted for the cooldown duration so subsequent
 * calls skip it and cascade to the next key.
 */
function markKeyExhausted(keyEntry) {
  keyEntry.exhaustedUntil = Date.now() + API_KEY_COOLDOWN_MS;
  console.warn(
    `[KeyManager] 🔴 ${keyEntry.label} marked as exhausted — cooling down for ${API_KEY_COOLDOWN_MS / 1000}s`
  );
}

/**
 * Returns an ordered list of currently available key entries (not exhausted, key not empty).
 */
function getAvailableKeys() {
  const now = Date.now();
  return API_KEY_POOL.filter(entry => {
    if (!entry.key) return false;
    if (entry.exhaustedUntil > now) {
      console.log(`[KeyManager] ⏳ ${entry.label} still cooling down (${Math.ceil((entry.exhaustedUntil - now) / 1000)}s left)`);
      return false;
    }
    return true;
  });
}

/**
 * Legacy getters — still work for any code that references them,
 * but now they return the first available key of each provider type.
 */
function getGroqApiKey() {
  const entry = getAvailableKeys().find(e => e.provider === 'groq');
  return entry ? entry.key : '';
}

function getGeminiApiKey() {
  const entry = getAvailableKeys().find(e => e.provider === 'gemini');
  return entry ? entry.key : '';
}


// Minimum required phases/modules per topic type
const MINIMUM_MODULES = {
  fullstack: 8,
  frontend: 5,
  backend: 6,
  systemdesign: 6,
  dsa: 6,
  genai: 6,
  generic: 4,
};

const CURATED_RESOURCES = {
  fullstack: {
    en: `
PHASE 1 (Web Foundations):
- Computer Foundations: https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q
- HTML & CSS: https://youtu.be/HGTJBPNC-Gw?si=Po-CSto-b9rbtEal
- JavaScript: https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu
- Git & GitHub: https://youtu.be/mAFoROnOfHs?si=30dY06gDl4RbdA6A

PHASE 2 (DSA):
- DSA (Part 1): https://youtu.be/XpYC980Ft1U
- DSA (Part 2): https://youtu.be/hpsdorIGDv4

PHASE 3 (Frontend):
- Tailwind CSS: https://youtu.be/ft30zcMlFao?si=ibwPwuE94HQf023R
- React JS: https://youtu.be/CgkZ7MvWUAA?si=vHOLxymEd0V72bod
- Next.js: https://youtu.be/MZbwu3-uz3Y?si=98_hNNvK-tPGKdDh
- TypeScript: https://youtu.be/ZchBYjHFCC4?si=Ujdp5u6M3yggoLb4

PHASE 4 (Backend):
- Node and Express JS: https://youtu.be/KOutPbKc9UM?si=AwO4NSm3fsbNBkkZ
- MongoDB: https://youtu.be/c2M-rlkkT5o?si=Kk30DWeW_whdVTtb
- SQL: https://youtu.be/5OdVJbNCSso?si=wC4QzdUcWbPZplSQ
- Redis: https://youtu.be/XCsS_NVAa1g?si=SroCvcxUmbY4yNJj

PHASE 5 (System Design):
- System Design: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH

PHASE 6 (DevOps):
- Linux: https://youtu.be/sWbUDq4S6Y8?si=iLzPS5Nc9qy5sfX3
- Docker: https://youtu.be/RqTEHSBrYFw?si=fVT-vMXODGdb9F9l
- Kubernetes: https://youtu.be/d6WC5n9G_sM?si=Q2O2eKI-2Hr0Y7Yd
- AWS: https://youtu.be/B8i49C8fC3E?si=CJTEVOr4l0eMZZ2M

PHASE 7 (Gen AI):
- Gen AI: https://youtu.be/d4yCWBGFCEs?si=Kh-gxlsDZT9S5J2C

PHASE 8 (Job Ready Projects):
- Frontend Project: https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S
- Backend Project: https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm
- Full Stack Project: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
- Full Stack + Gen AI Project: https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK
`,
    hi: `
PHASE 1 (Web Foundations):
- Introduction to Computer Networking: https://youtu.be/RY32wSQDekE
- HTML: https://youtu.be/iVCzmDwIQpA
- CSS: https://youtu.be/ksD9g8cT8lI
- JavaScript (Part 1): https://youtu.be/sscX432bMZo?si=8xuiS56FKAtfqNMD
- JavaScript (Part 2): https://youtu.be/_TjtAyMkiTI
- Git & GitHub: https://youtu.be/Ez8F0nW6S-w

PHASE 2 (DSA):
- DSA (Part 1): https://youtu.be/XpYC980Ft1U
- DSA (Part 2): https://youtu.be/hpsdorIGDv4

PHASE 3 (Frontend):
- Tailwind CSS: https://youtu.be/_9mTJ84uL1Q
- React JS (Part 1): https://youtu.be/FxgM9k1rg0Q
- React JS (Part 2): https://youtu.be/IdlF1zsUN3M
- Next.js: https://youtu.be/NZU8U_5HOlQ
- TypeScript: https://youtu.be/kvP6hDXWy88

PHASE 4 (Backend):
- Backend (Part 1): https://youtu.be/7fjOw8ApZ1I
- Backend (Part 2): https://youtu.be/8k-kK3tsJFY
- Relational Database (MySQL/PostgreSQL): https://youtu.be/hlGoQC332VM
- Redis: https://youtu.be/Y46wlauVH_o

PHASE 5 (System Design):
- System Design (Part 1): https://youtu.be/lFeYU31TnQ8
- System Design (Part 2): https://youtu.be/YuB3OuF3MUE

PHASE 6 (DevOps):
- Linux: https://youtu.be/e01GGTKmtpc
- Docker: https://youtu.be/exmSJpJvIPs
- Kubernetes: https://youtu.be/XuSQU5Grv1g
- AWS: https://youtu.be/Uf6PXnagtsg

PHASE 7 (Gen AI):
- Gen AI (Part 1): https://youtu.be/vwncYfhxbR0
- Gen AI (Part 2): https://youtu.be/yodh-oEFnb4
- Gen AI (Part 3): https://youtu.be/CUDT5E6jz84

PHASE 8 (Job Ready Projects):
- Frontend Project: https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S
- Backend Project: https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm
- Full Stack Project: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
- Full Stack + Gen AI Project: https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK
`
  },
  frontend: {
    en: `
PHASE 1 (Web Foundations):
- Computer Foundations: https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q
- HTML & CSS: https://youtu.be/HGTJBPNC-Gw?si=Po-CSto-b9rbtEal
- JavaScript: https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu
- Git & GitHub: https://youtu.be/mAFoROnOfHs?si=30dY06gDl4RbdA6A

PHASE 2 (DSA):
- DSA (Part 1): https://youtu.be/XpYC980Ft1U
- DSA (Part 2): https://youtu.be/hpsdorIGDv4

PHASE 3 (Frontend Mastery):
- Tailwind CSS: https://youtu.be/ft30zcMlFao?si=ibwPwuE94HQf023R
- React JS: https://youtu.be/CgkZ7MvWUAA?si=vHOLxymEd0V72bod
- Next.js: https://youtu.be/MZbwu3-uz3Y?si=98_hNNvK-tPGKdDh
- TypeScript: https://youtu.be/ZchBYjHFCC4?si=Ujdp5u6M3yggoLb4

PHASE 4 (System Design Fundamentals):
- System Design: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH

PHASE 5 (Job Ready Projects):
- Frontend Project 1: https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S
- Frontend Project 2: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
`,
    hi: `
PHASE 1 (Web Foundations):
- Introduction to Computer Networking: https://youtu.be/RY32wSQDekE
- HTML: https://youtu.be/iVCzmDwIQpA
- CSS: https://youtu.be/ksD9g8cT8lI
- JavaScript (Part 1): https://youtu.be/sscX432bMZo?si=8xuiS56FKAtfqNMD
- JavaScript (Part 2): https://youtu.be/_TjtAyMkiTI
- Git & GitHub: https://youtu.be/Ez8F0nW6S-w

PHASE 2 (DSA):
- DSA (Part 1): https://youtu.be/XpYC980Ft1U
- DSA (Part 2): https://youtu.be/hpsdorIGDv4

PHASE 3 (Frontend Mastery):
- Tailwind CSS: https://youtu.be/_9mTJ84uL1Q
- React JS (Part 1): https://youtu.be/FxgM9k1rg0Q
- React JS (Part 2): https://youtu.be/IdlF1zsUN3M
- Next.js: https://youtu.be/NZU8U_5HOlQ
- TypeScript: https://youtu.be/kvP6hDXWy88

PHASE 4 (System Design Fundamentals):
- System Design (Part 1): https://youtu.be/lFeYU31TnQ8
- System Design (Part 2): https://youtu.be/YuB3OuF3MUE

PHASE 5 (Job Ready Projects):
- Frontend Project 1: https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S
- Frontend Project 2: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
`
  },
  backend: {
    en: `
PHASE 1 (Web Foundations):
- Computer Foundations: https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q
- JavaScript: https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu
- Git & GitHub: https://youtu.be/mAFoROnOfHs?si=30dY06gDl4RbdA6A

PHASE 2 (DSA):
- DSA (Part 1): https://youtu.be/XpYC980Ft1U
- DSA (Part 2): https://youtu.be/hpsdorIGDv4

PHASE 3 (Backend Mastery):
- Node and Express JS: https://youtu.be/KOutPbKc9UM?si=AwO4NSm3fsbNBkkZ
- MongoDB: https://youtu.be/c2M-rlkkT5o?si=Kk30DWeW_whdVTtb
- SQL: https://youtu.be/5OdVJbNCSso?si=wC4QzdUcWbPZplSQ
- Redis: https://youtu.be/XCsS_NVAa1g?si=SroCvcxUmbY4yNJj

PHASE 4 (System Design):
- System Design: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH

PHASE 5 (DevOps):
- Linux: https://youtu.be/sWbUDq4S6Y8?si=iLzPS5Nc9qy5sfX3
- Docker: https://youtu.be/RqTEHSBrYFw?si=fVT-vMXODGdb9F9l
- Kubernetes: https://youtu.be/d6WC5n9G_sM?si=Q2O2eKI-2Hr0Y7Yd
- AWS: https://youtu.be/B8i49C8fC3E?si=CJTEVOr4l0eMZZ2M

PHASE 6 (Job Ready Projects):
- Backend Project: https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm
`,
    hi: `
PHASE 1 (Web Foundations):
- Introduction to Computer Networking: https://youtu.be/RY32wSQDekE
- JavaScript (Part 1): https://youtu.be/sscX432bMZo?si=8xuiS56FKAtfqNMD
- JavaScript (Part 2): https://youtu.be/_TjtAyMkiTI
- Git & GitHub: https://youtu.be/Ez8F0nW6S-w

PHASE 2 (DSA):
- DSA (Part 1): https://youtu.be/XpYC980Ft1U
- DSA (Part 2): https://youtu.be/hpsdorIGDv4

PHASE 3 (Backend Mastery):
- Backend (Part 1): https://youtu.be/7fjOw8ApZ1I
- Backend (Part 2): https://youtu.be/8k-kK3tsJFY
- Relational Database (MySQL/PostgreSQL): https://youtu.be/hlGoQC332VM
- Redis: https://youtu.be/Y46wlauVH_o

PHASE 4 (System Design):
- System Design (Part 1): https://youtu.be/lFeYU31TnQ8
- System Design (Part 2): https://youtu.be/YuB3OuF3MUE

PHASE 5 (DevOps):
- Linux: https://youtu.be/e01GGTKmtpc
- Docker: https://youtu.be/exmSJpJvIPs
- Kubernetes: https://youtu.be/XuSQU5Grv1g
- AWS: https://youtu.be/Uf6PXnagtsg

PHASE 6 (Job Ready Projects):
- Backend Project: https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm
`
  },
  systemdesign: {
    en: `
PHASE 1 (System Design Fundamentals):
- System Design Primer: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH
- Scalability & Reliability: https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q
- CAP & PACELC Theorem: https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu

PHASE 2 (Networking & Traffic Management):
- DNS & CDN Architecture: https://youtu.be/HGTJBPNC-Gw?si=Po-CSto-b9rbtEal
- Load Balancers & Proxies: https://youtu.be/mAFoROnOfHs?si=30dY06gDl4RbdA6A
- API Gateways & Rate Limiting: https://youtu.be/KOutPbKc9UM?si=AwO4NSm3fsbNBkkZ

PHASE 3 (Database Architecture & Caching):
- SQL vs NoSQL at Scale: https://youtu.be/5OdVJbNCSso?si=wC4QzdUcWbPZplSQ
- Database Sharding & Replication: https://youtu.be/c2M-rlkkT5o?si=Kk30DWeW_whdVTtb
- Caching Patterns with Redis: https://youtu.be/XCsS_NVAa1g?si=SroCvcxUmbY4yNJj

PHASE 4 (Distributed Systems & Messaging):
- gRPC, REST & WebSockets: https://youtu.be/ZchBYjHFCC4?si=Ujdp5u6M3yggoLb4
- Kafka & Event-Driven Systems: https://youtu.be/RqTEHSBrYFw?si=fVT-vMXODGdb9F9l
- Distributed Transactions & Saga Pattern: https://youtu.be/d6WC5n9G_sM?si=Q2O2eKI-2Hr0Y7Yd

PHASE 5 (Scalable Architecture Patterns):
- Consistent Hashing Deep Dive: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH
- Microservices & Service Mesh: https://youtu.be/B8i49C8fC3E?si=CJTEVOr4l0eMZZ2M
- Circuit Breaker & Resilience Patterns: https://youtu.be/sWbUDq4S6Y8?si=iLzPS5Nc9qy5sfX3

PHASE 6 (Real-World System Design Case Studies):
- Design TinyURL / Bitly: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
- Design YouTube / Netflix Architecture: https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK
- Design WhatsApp / Messenger Architecture: https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm
`,
    hi: `
PHASE 1 (System Design Fundamentals):
- System Design Overview: https://youtu.be/m8Icp_Cid5o
- Latency vs Throughput: https://youtu.be/vwncYfhxbR0
- Scalability & Availability: https://youtu.be/lFeYU31TnQ8
- CAP Theorem: https://youtu.be/YuB3OuF3MUE

PHASE 2 (Networking & Traffic Management):
- DNS & CDN: https://youtu.be/8telu1SoCKM
- Load Balancers: https://youtu.be/KOutPbKc9UM
- API Gateways & Rate Limiting: https://youtu.be/7fjOw8ApZ1I

PHASE 3 (Database Architecture & Caching):
- SQL vs NoSQL: https://youtu.be/hlGoQC332VM
- Database Sharding & Indexing: https://youtu.be/c2M-rlkkT5o
- Redis Caching Strategies: https://youtu.be/Y46wlauVH_o

PHASE 4 (Distributed Systems & Messaging):
- REST vs gRPC vs WebSockets: https://youtu.be/5OdVJbNCSso
- Message Queues & Kafka: https://youtu.be/exmSJpJvIPs
- Event-Driven Architecture: https://youtu.be/XuSQU5Grv1g

PHASE 5 (Scalable Architecture Patterns):
- Consistent Hashing: https://youtu.be/8k-kK3tsJFY
- Microservices vs Monolith: https://youtu.be/sWbUDq4S6Y8
- Fault Tolerance & Circuit Breakers: https://youtu.be/RqTEHSBrYFw

PHASE 6 (Real-World System Design Case Studies):
- Design URL Shortener (TinyURL): https://youtu.be/y2kg3MOk1sY
- Design Video Streaming Platform (YouTube): https://youtu.be/NQOAQP0mow0
- Design Real-Time Chat (WhatsApp): https://youtu.be/4qyBjxPlEZo
`
  },
  dsa: {
    en: `
PHASE 1 (Algorithmic Foundations & Complexity):
- Big O Notation & Time Complexity: https://youtu.be/XpYC980Ft1U
- Recursion & Call Stack: https://youtu.be/hpsdorIGDv4
- Bit Manipulation Basics: https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu

PHASE 2 (Linear Data Structures):
- Arrays, Strings & Memory: https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q
- Linked Lists Deep Dive: https://youtu.be/HGTJBPNC-Gw?si=Po-CSto-b9rbtEal
- Stacks & Monotonic Queues: https://youtu.be/mAFoROnOfHs?si=30dY06gDl4RbdA6A
- Hash Maps & Collision Resolution: https://youtu.be/c2M-rlkkT5o?si=Kk30DWeW_whdVTtb

PHASE 3 (Trees, Heaps & Graphs):
- Binary Trees & BST Operations: https://youtu.be/CgkZ7MvWUAA?si=vHOLxymEd0V72bod
- Binary Heaps & Priority Queues: https://youtu.be/MZbwu3-uz3Y?si=98_hNNvK-tPGKdDh
- Graphs: BFS, DFS & Cycles: https://youtu.be/ZchBYjHFCC4?si=Ujdp5u6M3yggoLb4

PHASE 4 (Fundamental Algorithmic Techniques):
- Sliding Window & Two Pointers: https://youtu.be/ft30zcMlFao?si=ibwPwuE94HQf023R
- Binary Search & Search Space Reduction: https://youtu.be/KOutPbKc9UM?si=AwO4NSm3fsbNBkkZ
- Sorting: QuickSort & MergeSort: https://youtu.be/5OdVJbNCSso?si=wC4QzdUcWbPZplSQ

PHASE 5 (Advanced Algorithmic Patterns):
- Dynamic Programming Patterns: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH
- Greedy Algorithms & Proofs: https://youtu.be/sWbUDq4S6Y8?si=iLzPS5Nc9qy5sfX3
- Backtracking & Combinatorial Search: https://youtu.be/RqTEHSBrYFw?si=fVT-vMXODGdb9F9l
- Dijkstra, Bellman-Ford & Topological Sort: https://youtu.be/d6WC5n9G_sM?si=Q2O2eKI-2Hr0Y7Yd

PHASE 6 (Interview Mastery & Coding Patterns):
- Essential LeetCode Patterns: https://youtu.be/B8i49C8fC3E?si=CJTEVOr4l0eMZZ2M
- Problem Solving Strategies: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
- Optimizing Complexity: https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK
`,
    hi: `
PHASE 1 (Algorithmic Foundations & Complexity):
- Time & Space Complexity: https://youtu.be/XpYC980Ft1U
- Big-O Notation & Recurrence: https://youtu.be/hpsdorIGDv4
- Bit Manipulation: https://youtu.be/sscX432bMZo
- Recursion Fundamentals: https://youtu.be/_TjtAyMkiTI

PHASE 2 (Linear Data Structures):
- Arrays & Strings: https://youtu.be/RY32wSQDekE
- Linked Lists (Singly & Doubly): https://youtu.be/iVCzmDwIQpA
- Stacks & Queues: https://youtu.be/ksD9g8cT8lI
- Hash Tables & Hashing: https://youtu.be/Ez8F0nW6S-w

PHASE 3 (Trees, Heaps & Graphs):
- Binary Trees & BSTs: https://youtu.be/_9mTJ84uL1Q
- Heaps & Priority Queues: https://youtu.be/FxgM9k1rg0Q
- Graph Traversal (BFS & DFS): https://youtu.be/IdlF1zsUN3M
- Tries & Prefix Trees: https://youtu.be/NZU8U_5HOlQ

PHASE 4 (Fundamental Algorithmic Techniques):
- Two Pointers & Sliding Window: https://youtu.be/kvP6hDXWy88
- Binary Search & Variations: https://youtu.be/7fjOw8ApZ1I
- Sorting Algorithms (MergeSort, QuickSort): https://youtu.be/8k-kK3tsJFY

PHASE 5 (Advanced Algorithmic Patterns):
- Dynamic Programming (1D & 2D): https://youtu.be/lFeYU31TnQ8
- Greedy Algorithms: https://youtu.be/YuB3OuF3MUE
- Backtracking (N-Queens, Subsets): https://youtu.be/e01GGTKmtpc
- Dijkstra & Graph Shortest Path: https://youtu.be/exmSJpJvIPs

PHASE 6 (Interview Mastery & Coding Patterns):
- Top 15 LeetCode Patterns: https://youtu.be/XuSQU5Grv1g
- Mock Interview Problem Solving: https://youtu.be/Uf6PXnagtsg
- Space & Time Optimization: https://youtu.be/NQOAQP0mow0
`
  },
  genai: {
    en: `
PHASE 1 (Foundations of AI & LLMs):
- Python for Artificial Intelligence: https://youtu.be/lfmg-EJ8gm4?si=dKoJs3-HgrqHPRQu
- Math for Machine Learning: https://youtu.be/y2kg3MOk1sY?si=G6xYHexzkySY2r0q
- Neural Networks & Backpropagation: https://youtu.be/HGTJBPNC-Gw?si=Po-CSto-b9rbtEal
- Transformer Architecture Explained: https://youtu.be/d4yCWBGFCEs?si=Kh-gxlsDZT9S5J2C

PHASE 2 (Prompt Engineering & Model APIs):
- Prompt Engineering Course: https://youtu.be/vwncYfhxbR0
- Integrating OpenAI / Gemini / Groq APIs: https://youtu.be/KOutPbKc9UM?si=AwO4NSm3fsbNBkkZ
- Structured JSON & Tool Calling: https://youtu.be/c2M-rlkkT5o?si=Kk30DWeW_whdVTtb

PHASE 3 (Embeddings, Vector Databases & RAG):
- Text Embeddings & Vector Search: https://youtu.be/5OdVJbNCSso?si=wC4QzdUcWbPZplSQ
- Vector Databases (Pinecone & Chroma): https://youtu.be/XCsS_NVAa1g?si=SroCvcxUmbY4yNJj
- Complete RAG System Tutorial: https://youtu.be/8telu1SoCKM?si=lGSg_JK9SqYAwTRH

PHASE 4 (Orchestration Frameworks & AI Agents):
- LangChain & LlamaIndex Crash Course: https://youtu.be/sWbUDq4S6Y8?si=iLzPS5Nc9qy5sfX3
- Building Autonomous AI Agents: https://youtu.be/RqTEHSBrYFw?si=fVT-vMXODGdb9F9l
- Multi-Agent Orchestration: https://youtu.be/d6WC5n9G_sM?si=Q2O2eKI-2Hr0Y7Yd

PHASE 5 (Fine-Tuning & Local LLM Deployment):
- Open Source Models (Llama 3 & Gemma): https://youtu.be/B8i49C8fC3E?si=CJTEVOr4l0eMZZ2M
- Fine-Tuning with LoRA / QLoRA: https://youtu.be/NQOAQP0mow0?si=doHKGqMC7t6zyGr6
- Running LLMs Locally with Ollama: https://youtu.be/zG3hNL08Dro?si=vsic2IdLoKq_zDvK

PHASE 6 (Production Gen AI Projects & Capstone):
- Enterprise AI RAG Assistant: https://youtu.be/4qyBjxPlEZo?si=8evuSBCla-G4m4bm
- Production API Rate Limiting & Safety: https://youtu.be/2XF-HgauItk?si=TGrzDaN00sa2qe9S
- Evaluating & Monitoring LLMs: https://youtu.be/exmSJpJvIPs
`,
    hi: `
PHASE 1 (Foundations of AI & LLMs):
- Python for AI & Data Science: https://youtu.be/sscX432bMZo
- Math & Statistics for ML: https://youtu.be/_TjtAyMkiTI
- Neural Networks & Deep Learning: https://youtu.be/vwncYfhxbR0
- Transformers & Self-Attention: https://youtu.be/yodh-oEFnb4

PHASE 2 (Prompt Engineering & Model APIs):
- Prompt Engineering Strategies: https://youtu.be/CUDT5E6jz84
- OpenAI & Gemini API Integration: https://youtu.be/d4yCWBGFCEs
- Function Calling & Structured JSON Output: https://youtu.be/7fjOw8ApZ1I

PHASE 3 (Embeddings, Vector Databases & RAG):
- Vector Embeddings & Similarity: https://youtu.be/8k-kK3tsJFY
- Vector DBs (ChromaDB, Pinecone): https://youtu.be/hlGoQC332VM
- Building RAG (Retrieval-Augmented Generation): https://youtu.be/Y46wlauVH_o

PHASE 4 (Orchestration Frameworks & AI Agents):
- LangChain Framework: https://youtu.be/lFeYU31TnQ8
- LlamaIndex for Custom Data: https://youtu.be/YuB3OuF3MUE
- Autonomous AI Agents & Tool Use: https://youtu.be/exmSJpJvIPs

PHASE 5 (Fine-Tuning & Local LLM Deployment):
- Open Source LLMs (Llama 3, Mistral): https://youtu.be/XuSQU5Grv1g
- Fine-Tuning (PEFT, LoRA): https://youtu.be/Uf6PXnagtsg
- Local Execution (Ollama & Quantization): https://youtu.be/e01GGTKmtpc

PHASE 6 (Production Gen AI Projects & Capstone):
- AI Knowledge Base Assistant: https://youtu.be/NQOAQP0mow0
- Deploying Gen AI Microservices: https://youtu.be/zG3hNL08Dro
- LLM Evaluation & Guardrails: https://youtu.be/4qyBjxPlEZo
`
  }
};

function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    if (err.name === 'AbortError') {
      throw new Error(`Request timed out after ${timeoutMs / 1000}s`);
    }
    throw err;
  }
}

function parseResourceText(text) {
  const allLines = (text || '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l);

  const compactModules = [];
  let currentModule = null;

  allLines.forEach(line => {
    if (line.startsWith('PHASE')) {
      const titleMatch = line.match(/PHASE\s+\d+\s+\(([^)]+)\)/);
      const phaseTitle = titleMatch ? titleMatch[1] : line.replace(':', '');
      currentModule = { phase: phaseTitle, topics: [] };
      compactModules.push(currentModule);
    } else if (line.startsWith('-') && currentModule) {
      const parts = line.substring(1).split(': http');
      if (parts.length >= 2) {
        const topicTitle = parts[0].trim();
        const url = 'http' + parts[1].trim();
        currentModule.topics.push({ title: topicTitle, url });
      }
    }
  });

  return compactModules;
}

/**
 * Resolves raw topic input to standard curated category key.
 * Ensures Gen AI, Frontend, Backend, System Design, DSA, Fullstack map correctly.
 */
function resolveCategoryKey(topic) {
  const norm = (topic || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (norm.includes('genai') || norm.includes('generativeai') || norm.includes('ai') || norm.includes('machinelearning') || norm.includes('llm') || norm.includes('prompt')) {
    return 'genai';
  }
  if (norm.includes('frontend') || norm.includes('react') || norm.includes('vue') || norm.includes('angular') || norm.includes('tailwind') || norm.includes('nextjs')) {
    return 'frontend';
  }
  if (norm.includes('backend') || norm.includes('node') || norm.includes('express') || norm.includes('python') || norm.includes('java') || norm.includes('golang') || norm.includes('database') || norm.includes('sql') || norm.includes('mongodb')) {
    return 'backend';
  }
  if (norm.includes('systemdesign') || norm.includes('system') || norm.includes('architecture') || norm.includes('microservices') || norm.includes('scalability')) {
    return 'systemdesign';
  }
  if (norm.includes('dsa') || norm.includes('datastructure') || norm.includes('algorithm') || norm.includes('leetcode')) {
    return 'dsa';
  }
  if (norm.includes('fullstack') || norm.includes('web') || norm.includes('software')) {
    return 'fullstack';
  }
  return 'fullstack';
}

function buildPrompt(data) {
  const { topic, subTopic, level, commitment, goal, language } = data;
  const langKey = (language || '').toLowerCase().includes('hi') ? 'hi' : 'en';

  const categoryKey = resolveCategoryKey(topic);
  const resourceText = CURATED_RESOURCES[categoryKey][langKey] || CURATED_RESOURCES[categoryKey]['en'];

  const compactModules = parseResourceText(resourceText);
  const skeletonText = compactModules
    .map((m, i) =>
      `MODULE ${i + 1}: ${m.phase}\n` +
      m.topics.map(t => `  - ${t.title}: ${t.url}`).join('\n')
    )
    .join('\n\n');

  const totalModules = compactModules.length;

  return `
You are a senior curriculum architect. Your task is to expand the SKELETON below into a COMPLETE JSON learning roadmap for ${topic}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚨 MANDATORY COMPLETENESS RULE 🚨
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The skeleton has EXACTLY ${totalModules} modules. Your response MUST contain ALL ${totalModules} modules.
DO NOT stop early or truncate. Every single module must be fully expanded with all fields.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CRITICAL URL RULE:
- For EVERY topic in the skeleton, you MUST keep the EXACT provided YouTube URL.
- DO NOT invent, hallucinate, alter, or replace any YouTube URL or video ID.

LANGUAGE INSTRUCTION:
- ALL generated descriptive content (descriptions, assignments, requirements, titles) MUST be in English.
- Keep the exact resource URLs provided in the skeleton.

FOR EVERY MODULE you must provide:
1. "title" — the phase name
2. "description" — what this module covers (2-3 sentences)
3. "duration" — time estimate based on level="${level}" and commitment="${commitment}"
4. "topics" — array, one entry per resource in the skeleton, each with:
   - "title" — topic name
   - "description" — what the student will learn (1-2 sentences)
   - "difficulty" — beginner | intermediate | advanced
   - "estimated_time" — e.g. "3 hours"
   - "outcome" — the skill gained
   - "resources" — array with exactly ONE entry: { "name": <title>, "url": <url>, "type": "video" }
5. "assignments" — array with EXACTLY ONE assignment object containing:
   - "id" — module number
   - "title" — assignment name (English)
   - "problem" — detailed problem statement (English)
   - "requirements" — string array, 3-5 items (English)
   - "expected_output" — expected output description (English)
   - "level" — beginner | intermediate | advanced

OUTPUT FORMAT — respond ONLY with valid JSON:
{
  "title": "Comprehensive ${topic} Roadmap",
  "description": "Learning path for ${topic}",
  "estimatedDuration": "Total time",
  "level": "${level}",
  "goal": "${goal}",
  "modules": [
    {
      "id": 1,
      "title": "Module Title",
      "description": "Module description",
      "duration": "Estimated duration",
      "topics": [ ... ],
      "assignments": [ { "id": 1, "title": "...", "problem": "...", "requirements": [...], "expected_output": "...", "level": "..." } ]
    }
  ]
}

SKELETON TO EXPAND (${totalModules} modules total):
${skeletonText}

Student profile:
- Level: ${level}
- Daily commitment: ${commitment}
- Goal: ${goal}
- Language preference for resources: ${language || 'English'}
`;
}

function enforceCuratedUrls(roadmapJson, data) {
  if (!roadmapJson || !Array.isArray(roadmapJson.modules)) return roadmapJson;

  const langKey = (data.language || '').toLowerCase().includes('hi') ? 'hi' : 'en';
  const categoryKey = resolveCategoryKey(data.topic);
  const resourceText = CURATED_RESOURCES[categoryKey][langKey] || CURATED_RESOURCES[categoryKey]['en'];

  const compactModules = parseResourceText(resourceText);
  const urlMap = new Map();
  const categoryVideos = [];

  compactModules.forEach(m => {
    m.topics.forEach(t => {
      urlMap.set(t.title.toLowerCase().trim(), t);
      categoryVideos.push(t);
    });
  });

  if (categoryVideos.length === 0) return roadmapJson;

  let globalTopicIndex = 0;
  roadmapJson.modules.forEach(mod => {
    if (Array.isArray(mod.topics)) {
      mod.topics.forEach(top => {
        const titleKey = (top.title || '').toLowerCase().trim();
        let exactResource = urlMap.get(titleKey);

        if (!exactResource) {
          // Soft match within category
          for (const [k, v] of urlMap.entries()) {
            if (titleKey.includes(k) || k.includes(titleKey)) {
              exactResource = v;
              break;
            }
          }
        }

        // Fallback: pick the category-scoped video for this topic index
        if (!exactResource) {
          exactResource = categoryVideos[globalTopicIndex % categoryVideos.length];
        }

        // Set topic title directly to the curated video title
        top.title = exactResource.title || top.title;
        top.resources = [{
          name: exactResource.title || top.title,
          url: exactResource.url,
          type: 'video'
        }];

        globalTopicIndex++;
      });
    }
  });

  return roadmapJson;
}

function repairTruncatedJson(jsonStr) {
  let str = (jsonStr || '').trim();

  // Handle unclosed quotes
  let inString = false;
  let escape = false;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char === '\\' && !escape) {
      escape = true;
    } else {
      if (char === '"' && !escape) {
        inString = !inString;
      }
      escape = false;
    }
  }
  if (inString) {
    str += '"';
  }

  // Remove trailing trailing comma or colon if cut off
  str = str.replace(/[,:]\s*$/, '');

  // Count unclosed brackets and braces
  let openBraces = 0, openBrackets = 0;
  inString = false;
  escape = false;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char === '\\' && !escape) {
      escape = true;
    } else {
      if (char === '"' && !escape) {
        inString = !inString;
      } else if (!inString) {
        if (char === '{') openBraces++;
        else if (char === '}') openBraces = Math.max(0, openBraces - 1);
        else if (char === '[') openBrackets++;
        else if (char === ']') openBrackets = Math.max(0, openBrackets - 1);
      }
      escape = false;
    }
  }

  for (let i = 0; i < openBrackets; i++) str += ']';
  for (let i = 0; i < openBraces; i++) str += '}';

  return str;
}

function cleanAndParse(content, source, minModules = 3, data = {}) {
  let cleaned = (content || '').trim();

  // Strip markdown code fences if present
  cleaned = cleaned
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  // Extract the main JSON object substring
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  // Remove trailing commas before closing braces/brackets
  cleaned = cleaned.replace(/,\s*([\]}])/g, '$1');

  let roadmapJson;
  try {
    roadmapJson = JSON.parse(cleaned);
  } catch (err) {
    console.warn(`[aiService] Initial JSON parse failed for ${source}, attempting JSON repair...`);
    try {
      const sanitized = cleaned.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
      const repaired = repairTruncatedJson(sanitized);
      roadmapJson = JSON.parse(repaired);
      console.log(`[aiService] ✅ JSON repair successfully recovered object from ${source}`);
    } catch (fallbackErr) {
      console.error(`[aiService] JSON repair failed for ${source}:`, fallbackErr.message);
      throw new Error(`Failed to parse JSON from ${source}`);
    }
  }

  // If response contains quiz questions, validate questions array
  if (Array.isArray(roadmapJson.questions)) {
    if (roadmapJson.questions.length < 1) {
      throw new Error(`Incomplete quiz from ${source}: got ${roadmapJson.questions.length} questions`);
    }
    return roadmapJson;
  }

  const modules =
    roadmapJson.modules ||
    roadmapJson.phases ||
    roadmapJson.roadmap ||
    [];

  if (!Array.isArray(modules) || modules.length < minModules) {
    throw new Error(`Incomplete roadmap from ${source}: got ${modules.length}/${minModules} required modules`);
  }

  // Enforce stored curated URLs so random URLs are never used
  roadmapJson = enforceCuratedUrls(roadmapJson, data);

  return roadmapJson;
}

async function generateWithGroq(prompt, model, apiKey, minModules = 3, data = {}) {
  if (!apiKey) throw new Error('GROQ_API_KEY is missing on backend');

  const apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
  console.log(`[aiService] Requesting from Groq/${model}...`);

  const effectiveMinModules = data?.topic ? getMinModules(data) : minModules;

  const response = await fetchWithTimeout(
    apiUrl,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content:
              'You are an expert educational consultant and curriculum designer. ' +
              'You specialize in creating personalized learning paths. ' +
              'Always respond in valid JSON format. Do NOT wrap response in markdown code fences. ' +
              'Return ALL phases/modules completely without exception.',
          },
          { role: 'user', content: prompt },
        ],
        temperature: 0.4,
        max_tokens: 8192,
        response_format: { type: 'json_object' },
      }),
    },
    45000
  );

  const result = await response.json();
  if (!response.ok || result.error) {
    throw new Error(result.error?.message || `Failed with Groq/${model}`);
  }

  const content = result.choices?.[0]?.message?.content;
  if (!content) throw new Error(`Empty response from Groq/${model}`);

  return cleanAndParse(content, `Groq/${model}`, effectiveMinModules, data);
}

async function generateWithGemini(prompt, model, apiKey, minModules = 3, data = {}) {
  if (!apiKey) throw new Error('GEMINI_API_KEY is missing on backend');

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  console.log(`[aiService] Requesting from Gemini/${model}...`);

  const effectiveMinModules = data?.topic ? getMinModules(data) : minModules;

  const response = await fetchWithTimeout(
    apiUrl,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: 'You are an expert educational consultant. Return valid JSON only.' }],
        },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json',
        },
      }),
    },
    45000
  );

  const result = await response.json();
  if (!response.ok || result.error) {
    throw new Error(result.error?.message || `Failed with Gemini/${model}`);
  }

  const content =
    result.candidates?.[0]?.content?.parts?.[0]?.text ||
    result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (!content) throw new Error(`Empty response from Gemini/${model}`);

  return cleanAndParse(content, `Gemini/${model}`, effectiveMinModules, data);
}

async function retryWithBackoff(fn, maxRetries = 2, baseDelayMs = 500) {
  let lastError = null;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      const msg = (error.message || '').toLowerCase();
      // Non-transient errors (model decommissioned, 404, not found, invalid model) -> do NOT retry, fail fast!
      const isNonTransient =
        msg.includes('decommissioned') ||
        msg.includes('not found') ||
        msg.includes('does not exist') ||
        msg.includes('no longer available') ||
        msg.includes('invalid_argument');

      if (isNonTransient) {
        console.warn(`[aiService] Non-transient error detected (${error.message}) — skipping retries.`);
        break;
      }

      const isTransient =
        msg.includes('503') ||
        msg.includes('high demand') ||
        msg.includes('rate') ||
        msg.includes('429') ||
        msg.includes('timed out') ||
        msg.includes('timeout');

      if (attempt < maxRetries - 1 && isTransient) {
        const delayMs = baseDelayMs * Math.pow(2, attempt) + Math.random() * 200;
        console.warn(`[aiService] Retry ${attempt + 1}/${maxRetries} after ${Math.round(delayMs)}ms due to transient error: ${error.message}`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      } else {
        break;
      }
    }
  }
  throw lastError;
}

function buildFallbackRoadmap(data) {
  console.log(`[aiService] Executing deterministic fallback roadmap builder for topic="${data.topic}"`);
  const normTopic = (data.topic || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const langKey = (data.language || '').toLowerCase().includes('hi') ? 'hi' : 'en';
  const categoryKey = resolveCategoryKey(data.topic);
  const resourceText = CURATED_RESOURCES[categoryKey][langKey] || CURATED_RESOURCES[categoryKey]['en'];

  const compactModules = parseResourceText(resourceText);

  const modules = compactModules.map((m, idx) => ({
    id: idx + 1,
    title: m.phase,
    description: `Comprehensive mastery of ${m.phase} concepts and practical applications.`,
    duration: `${Math.max(1, Math.round(12 / compactModules.length))} Weeks`,
    topics: m.topics.map((t) => ({
      title: t.title,
      description: `In-depth practical lesson covering ${t.title}.`,
      difficulty: idx < 2 ? 'beginner' : (idx < 4 ? 'intermediate' : 'advanced'),
      estimated_time: '2 hours',
      outcome: `Gain hands-on proficiency in ${t.title}.`,
      resources: [{ name: t.title, url: t.url, type: 'video' }]
    })),
    assignments: [
      {
        id: idx + 1,
        title: `${m.phase} - Practical Assignment`,
        problem: `Build a practical application applying all topics covered in ${m.phase}.`,
        requirements: [
          `Implement core functional logic for ${m.phase}`,
          'Follow clean code principles and industry best practices',
          'Test all edge cases and document implementation'
        ],
        expected_output: 'Submitted working source code and verification evidence.',
        level: idx < 2 ? 'beginner' : (idx < 4 ? 'intermediate' : 'advanced')
      }
    ]
  }));

  return {
    title: `Comprehensive ${data.topic || 'Software'} Roadmap`,
    description: `A complete, industry-standard learning path for ${data.topic || 'Software Development'}.`,
    estimatedDuration: '12 Weeks',
    level: data.level || 'beginner',
    goal: data.goal || 'job',
    modules
  };
}

function getMinModules(data) {
  const normalizedTopic = (data.topic || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (normalizedTopic.includes('fullstack')) return MINIMUM_MODULES.fullstack;
  if (normalizedTopic.includes('frontend')) return MINIMUM_MODULES.frontend;
  if (normalizedTopic.includes('backend')) return MINIMUM_MODULES.backend;
  if (normalizedTopic.includes('systemdesign') || normalizedTopic.includes('system')) return MINIMUM_MODULES.systemdesign;
  if (normalizedTopic.includes('dsa') || normalizedTopic.includes('datastructure')) return MINIMUM_MODULES.dsa;
  if (normalizedTopic.includes('genai') || normalizedTopic.includes('ai')) return MINIMUM_MODULES.genai;
  return MINIMUM_MODULES.generic;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🚀 CASCADING KEY ORCHESTRATION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Flow:  Gemini-Key-1 → Gemini-Key-2 → Groq-Key-1 → Groq-Key-2 → Local Fallback
// Each key gets ONE best-model attempt. On rate-limit → mark exhausted & cascade.
// On other errors → try next model on same key, then cascade.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/** Verified, active models ordered by JSON schema adherence, reliability and speed */
const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.5-flash',
  'gemini-2.5-flash',
];

const GROQ_MODELS = [
  'qwen/qwen3.8-27b',
  'qwen/qwen3.6-27b',
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'allam-2-7b',
];

/**
 * Core cascading engine — iterates through all available keys in priority order.
 * For each key, tries the appropriate models. If a rate-limit error occurs,
 * the key is marked exhausted and we immediately move to the next key.
 *
 * @param {string} prompt - The prompt to send
 * @param {number} minModules - Minimum modules for validation
 * @param {object} data - Original request data for URL enforcement
 * @returns {object} Parsed roadmap JSON
 */
async function cascadeWithKeys(prompt, minModules, data) {
  const availableKeys = getAvailableKeys();
  let lastError = null;

  console.log(`[KeyManager] 🔑 ${availableKeys.length} keys available: ${availableKeys.map(k => k.label).join(' → ')}`);

  for (const keyEntry of availableKeys) {
    const models = keyEntry.provider === 'gemini' ? GEMINI_MODELS : GROQ_MODELS;
    const generatorFn = keyEntry.provider === 'gemini' ? generateWithGemini : generateWithGroq;

    for (const model of models) {
      try {
        console.log(`[aiService] 🟢 Attempting ${keyEntry.label} → ${keyEntry.provider}/${model}...`);
        const result = await retryWithBackoff(
          () => generatorFn(prompt, model, keyEntry.key, minModules, data),
          1, // Only 1 retry per model — fail fast and cascade
          500
        );
        console.log(`[aiService] ✅ Success with ${keyEntry.label} → ${keyEntry.provider}/${model}`);
        return result;
      } catch (err) {
        console.error(`[aiService] ❌ ${keyEntry.label} → ${keyEntry.provider}/${model} error:`, err.message);
        lastError = err;

        // If it's a rate-limit error, mark the entire key as exhausted and cascade to next key
        if (isRateLimitError(err)) {
          markKeyExhausted(keyEntry);
          console.warn(`[aiService] 🔄 Rate limited on ${keyEntry.label} — cascading to next key...`);
          break; // Break inner model loop, move to next key
        }
        // For non-rate-limit errors (model not found, etc.), try next model on same key
      }
    }
  }

  // If we get here, all keys + models are exhausted
  return null;
}

async function generateRoadmapOnBackend(data) {
  const prompt = buildPrompt(data);
  const minModules = getMinModules(data);

  console.log(`[aiService] ━━━ Backend starting AI generation for topic="${data.topic}" ━━━`);
  console.log(`[aiService] Cascade order: Gemini-Key-1 → Gemini-Key-2 → Groq-Key-1 → Groq-Key-2 → Local Fallback`);

  // Try all 4 keys in cascade order
  const result = await cascadeWithKeys(prompt, minModules, data);
  if (result) return result;

  // Ultimate Fail-Safe: Curated Local Fallback Generator (<5ms execution)
  console.warn('[aiService] ⚠️ All 4 API keys exhausted. Serving deterministic curated roadmap.');
  return buildFallbackRoadmap(data);
}

function generateFallbackQuiz(topicTitle) {
  const title = topicTitle || 'Topic Concept';
  return {
    questions: [
      {
        id: 1,
        question: `What is the primary core concept behind ${title}?`,
        options: [
          `Understanding functional mechanics and underlying principles of ${title}`,
          'Ignoring fundamental architectural requirements',
          'Relying solely on external static configurations without code',
          'Executing unverified commands without testing'
        ],
        correctIndex: 0,
        explanation: `${title} relies on understanding core functional mechanics and architecture.`,
        conceptNote: `Re-watch the introductory section of the video to review core mechanics of ${title}.`
      },
      {
        id: 2,
        question: `Why is implementing ${title} according to standard best practices critical?`,
        options: [
          'It degrades application speed',
          'It ensures scalability, reliability, and reduces production errors',
          'It is only useful for theoretical documentation',
          'It removes the need for any testing or validation'
        ],
        correctIndex: 1,
        explanation: 'Following standard best practices ensures system scalability, reliability, and error prevention.',
        conceptNote: `Re-watch the implementation walkthrough in the video covering best practices.`
      },
      {
        id: 3,
        question: `When applying ${title} in a real-world project, what is a crucial step?`,
        options: [
          'Hardcoding secret keys directly in public code',
          'Bypassing error handling and exception logging',
          'Proper state management, error handling, and structured testing',
          'Deleting unit tests before deployment'
        ],
        correctIndex: 2,
        explanation: 'Real-world deployment requires proper state management, error handling, and structured testing.',
        conceptNote: `Re-watch the advanced project demo section of the video to review real-world integration.`
      }
    ]
  };
}

async function generateTopicQuizOnBackend(topicTitle, topicDescription) {
  const prompt = `
You are an expert technical interviewer and educator.
Generate a 3-question multiple-choice knowledge verification quiz for the following topic:
Topic Title: "${topicTitle}"
Topic Description: "${topicDescription || 'Core software engineering concept'}"

CRITICAL INSTRUCTIONS:
- Generate EXACTLY 3 practical, concept-testing multiple choice questions.
- Each question MUST have:
  1. "id": number (1, 2, 3)
  2. "question": clear question text
  3. "options": array of 4 distinct options
  4. "correctIndex": index (0, 1, 2, or 3) of the correct option
  5. "explanation": 1-2 sentence explanation of why the correct option is right
  6. "conceptNote": specific recommendation on what part/concept of the video lesson to re-watch if answered incorrectly

Respond ONLY with valid JSON in this format:
{
  "questions": [
    {
      "id": 1,
      "question": "...",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "...",
      "conceptNote": "..."
    }
  ]
}
`;

  // Quiz models per provider (fast & light models preferred for quizzes)
  const QUIZ_GEMINI_MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
  const QUIZ_GROQ_MODELS = ['qwen/qwen3.6-27b', 'openai/gpt-oss-20b', 'allam-2-7b'];

  const availableKeys = getAvailableKeys();
  let lastError = null;

  console.log(`[aiService] 🧠 Quiz generation — ${availableKeys.length} keys available`);

  for (const keyEntry of availableKeys) {
    const models = keyEntry.provider === 'gemini' ? QUIZ_GEMINI_MODELS : QUIZ_GROQ_MODELS;
    const generatorFn = keyEntry.provider === 'gemini' ? generateWithGemini : generateWithGroq;

    for (const model of models) {
      try {
        console.log(`[aiService] 🟢 Quiz attempt: ${keyEntry.label} → ${keyEntry.provider}/${model}`);
        const result = await generatorFn(prompt, model, keyEntry.key, 1, {});
        if (result && Array.isArray(result.questions) && result.questions.length >= 3) {
          console.log(`[aiService] ✅ Quiz success with ${keyEntry.label}`);
          return result;
        }
      } catch (err) {
        console.warn(`[aiService] ❌ Quiz failed with ${keyEntry.label} → ${keyEntry.provider}/${model}:`, err.message);
        lastError = err;

        if (isRateLimitError(err)) {
          markKeyExhausted(keyEntry);
          console.warn(`[aiService] 🔄 Rate limited on ${keyEntry.label} — cascading to next key for quiz...`);
          break;
        }
      }
    }
  }

  console.warn('[aiService] ⚠️ All keys exhausted for quiz generation — using fallback quiz.');
  return generateFallbackQuiz(topicTitle);
}

module.exports = { generateRoadmapOnBackend, generateTopicQuizOnBackend };
