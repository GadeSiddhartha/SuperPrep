-- Seed Technologies
INSERT INTO technologies (name, slug, description, icon, color, category, is_trending) VALUES
('JavaScript', 'javascript', 'The language of the web - versatile, dynamic, and everywhere.', '🟨', '#F7DF1E', 'frontend', TRUE),
('React.js', 'react', 'A JavaScript library for building user interfaces.', '⚛️', '#61DAFB', 'frontend', TRUE),
('Node.js', 'nodejs', 'JavaScript runtime built on Chrome\'s V8 engine.', '🟩', '#339933', 'backend', TRUE),
('Python', 'python', 'Simple, powerful, and versatile programming language.', '🐍', '#3776AB', 'backend', TRUE),
('TypeScript', 'typescript', 'JavaScript with syntax for types - safer and more scalable.', '🔷', '#3178C6', 'frontend', TRUE),
('Next.js', 'nextjs', 'The React framework for production.', '▲', '#000000', 'frontend', TRUE),
('Express.js', 'express', 'Fast, unopinionated, minimalist web framework for Node.js.', '🚀', '#000000', 'backend', FALSE),
('MySQL', 'mysql', 'The world\'s most popular open source relational database.', '🐬', '#4479A1', 'database', FALSE),
('MongoDB', 'mongodb', 'The developer data platform for modern applications.', '🍃', '#47A248', 'database', FALSE),
('PostgreSQL', 'postgresql', 'The world\'s most advanced open source relational database.', '🐘', '#336791', 'database', FALSE),
('Docker', 'docker', 'Accelerate how you build, share, and run applications.', '🐳', '#2496ED', 'devops', TRUE),
('Git', 'git', 'A free and open source distributed version control system.', '🌿', '#F05032', 'devops', FALSE),
('GraphQL', 'graphql', 'A query language for APIs.', '⬡', '#E10098', 'backend', FALSE),
('Vue.js', 'vue', 'The progressive JavaScript framework.', '💚', '#4FC08D', 'frontend', FALSE),
('Java', 'java', 'Write once, run anywhere - enterprise-grade language.', '☕', '#ED8B00', 'backend', FALSE),
('System Design', 'system-design', 'Design large-scale distributed systems.', '🏗️', '#6366F1', 'other', TRUE),
('Data Structures', 'dsa', 'Algorithms and data structures for technical interviews.', '📊', '#8B5CF6', 'other', TRUE),
('CSS', 'css', 'The styling language of the web.', '🎨', '#1572B6', 'frontend', FALSE),
('AWS', 'aws', 'Amazon Web Services - cloud computing platform.', '☁️', '#FF9900', 'devops', TRUE),
('Kubernetes', 'kubernetes', 'Production-grade container orchestration.', '⎈', '#326CE5', 'devops', FALSE)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- JavaScript Interview Questions - Fresher
INSERT INTO interview_questions (technology_slug, question, answer, level, category) VALUES
('javascript', 'What is JavaScript and what are its key features?', 
'JavaScript is a lightweight, interpreted programming language with first-class functions. Key features include:\n\n1. **Dynamic Typing** - Variables can hold any type of value\n2. **Prototype-based OOP** - Objects inherit directly from other objects\n3. **First-class Functions** - Functions are treated as values\n4. **Event-driven** - Supports asynchronous programming\n5. **Single-threaded** - Uses event loop for concurrency\n6. **Cross-platform** - Runs in browsers and servers (Node.js)', 
'fresher', 'fundamentals'),

('javascript', 'What is the difference between var, let, and const?',
'- **var**: Function-scoped, hoisted (initialized as undefined), can be redeclared\n- **let**: Block-scoped, hoisted but not initialized (Temporal Dead Zone), cannot be redeclared\n- **const**: Block-scoped, must be initialized at declaration, cannot be reassigned\n\n```js\nvar x = 1; // function scope\nlet y = 2; // block scope\nconst z = 3; // block scope, immutable binding\n```\n\nBest practice: Use `const` by default, `let` when reassignment is needed, avoid `var`.',
'fresher', 'fundamentals'),

('javascript', 'Explain the concept of hoisting in JavaScript.',
'Hoisting is JavaScript''s behavior of moving declarations to the top of their scope before execution.\n\n- **var declarations** are hoisted and initialized as `undefined`\n- **function declarations** are fully hoisted (both declaration and definition)\n- **let/const** are hoisted but NOT initialized (Temporal Dead Zone)\n\n```js\nconsole.log(x); // undefined (var hoisted)\nvar x = 5;\n\nconsole.log(y); // ReferenceError (let TDZ)\nlet y = 5;\n\nfoo(); // Works! (function hoisted)\nfunction foo() { return "hello"; }\n```',
'fresher', 'fundamentals'),

('javascript', 'What are the different data types in JavaScript?',
'JavaScript has 8 data types:\n\n**Primitive Types (7):**\n1. `string` - Text values\n2. `number` - Integers and floats (64-bit IEEE 754)\n3. `bigint` - Arbitrary precision integers\n4. `boolean` - true/false\n5. `undefined` - Variable declared but not assigned\n6. `null` - Intentional absence of value\n7. `symbol` - Unique identifiers\n\n**Reference Type (1):**\n8. `object` - Includes arrays, functions, objects\n\nUse `typeof` operator to check types: `typeof "hello" === "string"`',
'fresher', 'fundamentals'),

('javascript', 'What is the difference between == and === in JavaScript?',
'- `==` (loose equality): Compares values after type coercion\n- `===` (strict equality): Compares both value AND type without coercion\n\n```js\n0 == false  // true (coercion)\n0 === false // false (different types)\n\nnull == undefined  // true\nnull === undefined // false\n\n"5" == 5   // true (string coerced to number)\n"5" === 5  // false\n```\n\n**Best practice**: Always use `===` to avoid unexpected coercion bugs.',
'fresher', 'fundamentals');

-- JavaScript - Beginner
INSERT INTO interview_questions (technology_slug, question, answer, level, category) VALUES
('javascript', 'What is a closure in JavaScript?',
'A closure is a function that has access to its outer (enclosing) function''s variables even after the outer function has returned.\n\n```js\nfunction counter() {\n  let count = 0; // enclosed variable\n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    getCount: () => count\n  };\n}\n\nconst myCounter = counter();\nmyCounter.increment(); // 1\nmyCounter.increment(); // 2\nmyCounter.getCount();  // 2\n```\n\n**Use cases**: Data privacy, currying, memoization, event handlers with state.',
'beginner', 'advanced concepts'),

('javascript', 'Explain the event loop in JavaScript.',
'The event loop is what allows JavaScript to perform non-blocking operations despite being single-threaded.\n\n**Components:**\n- **Call Stack**: Where JS executes synchronous code\n- **Web APIs**: Browser-provided async APIs (setTimeout, fetch, etc.)\n- **Callback Queue (Task Queue)**: Holds callbacks from Web APIs\n- **Microtask Queue**: Holds Promises (.then, async/await)\n- **Event Loop**: Continuously checks if call stack is empty, then processes microtasks first, then tasks\n\n```js\nconsole.log("1");          // sync\nsetTimeout(() => console.log("2"), 0); // task queue\nPromise.resolve().then(() => console.log("3")); // microtask\nconsole.log("4");          // sync\n// Output: 1, 4, 3, 2\n```',
'beginner', 'runtime'),

('javascript', 'What are Promises in JavaScript and how do they work?',
'A Promise represents the eventual completion or failure of an asynchronous operation.\n\n**States:** `pending` → `fulfilled` | `rejected`\n\n```js\nconst promise = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("Data!"), 1000);\n});\n\n// Consuming\npromise\n  .then(data => console.log(data))\n  .catch(err => console.error(err))\n  .finally(() => console.log("Done"));\n\n// With async/await\nasync function fetchData() {\n  try {\n    const data = await promise;\n    console.log(data);\n  } catch(err) {\n    console.error(err);\n  }\n}\n```\n\n**Key methods**: `Promise.all()`, `Promise.race()`, `Promise.allSettled()`, `Promise.any()`',
'beginner', 'async'),

('javascript', 'What is the difference between null and undefined?',
'Both represent absence of value but differ in origin and use:\n\n- **`undefined`**: System-assigned when variable is declared but not initialized\n  - Function return without explicit return\n  - Missing function parameters\n  - Missing object properties\n\n- **`null`**: Developer-assigned intentional absence\n  - Explicitly setting a variable to "no value"\n  - Resetting a reference\n\n```js\nlet x;          // undefined\nlet y = null;   // null (intentional)\n\ntypeof undefined // "undefined"\ntypeof null      // "object" (historic bug!)\n\nnull == undefined  // true\nnull === undefined // false\n```',
'beginner', 'fundamentals');

-- React Questions - Fresher
INSERT INTO interview_questions (technology_slug, question, answer, level, category) VALUES
('react', 'What is React and why is it used?',
'React is an open-source JavaScript library created by Facebook for building user interfaces, particularly single-page applications.\n\n**Key reasons to use React:**\n1. **Component-based** - Build encapsulated, reusable UI components\n2. **Virtual DOM** - Efficient updates, only re-renders what changed\n3. **One-way data flow** - Predictable, easier to debug\n4. **Large ecosystem** - Huge community, many libraries\n5. **JSX** - HTML-like syntax in JavaScript\n6. **React Native** - Share code with mobile development\n\n**Core concepts**: Components, Props, State, JSX, Hooks',
'fresher', 'basics'),

('react', 'What is JSX and why do we use it?',
'JSX (JavaScript XML) is a syntax extension for JavaScript that allows writing HTML-like code inside JavaScript files.\n\n```jsx\n// JSX\nconst element = <h1 className="title">Hello, {name}!</h1>;\n\n// Compiles to\nconst element = React.createElement(\n  "h1",\n  { className: "title" },\n  "Hello, ",\n  name,\n  "!"\n);\n```\n\n**Why use JSX?**\n- More readable and intuitive\n- Catches HTML errors at compile time\n- Full JavaScript power within markup\n- Encourages component separation\n\n**Rules**: Use `className` not `class`, `htmlFor` not `for`, all tags must close.',
'fresher', 'jsx'),

('react', 'What are props in React?',
'Props (properties) are read-only inputs passed from parent to child components, enabling component reusability.\n\n```jsx\n// Parent\nfunction App() {\n  return <Button label="Click me" color="blue" onClick={handleClick} />;\n}\n\n// Child\nfunction Button({ label, color, onClick }) {\n  return (\n    <button\n      style={{ backgroundColor: color }}\n      onClick={onClick}\n    >\n      {label}\n    </button>\n  );\n}\n```\n\n**Key rules:**\n- Props flow one-way (parent → child)\n- Props are READ-ONLY (immutable in the child)\n- Can pass any JS value: strings, numbers, objects, functions, components\n- `children` prop contains content between component tags',
'fresher', 'core'),

('react', 'What is state in React?',
'State is mutable data that belongs to a component and triggers re-renders when changed.\n\n```jsx\nimport { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0); // [state, setter]\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>+</button>\n      <button onClick={() => setCount(count - 1)}>-</button>\n    </div>\n  );\n}\n```\n\n**Key rules:**\n- Never mutate state directly: `state.value = x` ❌\n- Always use setter: `setState(newValue)` ✓\n- State updates are asynchronous\n- For objects, spread to update: `setState({ ...state, key: newVal })`',
'fresher', 'core');

-- React - Professional
INSERT INTO interview_questions (technology_slug, question, answer, level, category) VALUES
('react', 'Explain React''s reconciliation and the Virtual DOM.',
'The Virtual DOM (VDOM) is an in-memory representation of the real DOM. React''s reconciliation algorithm (Fiber) determines the minimal set of changes needed to update the real DOM.\n\n**Process:**\n1. State/props change triggers re-render\n2. React creates new VDOM tree\n3. **Diffing**: React compares new vs old VDOM (O(n) algorithm)\n4. **Commit**: Only changed DOM nodes are updated\n\n**Diffing Rules:**\n- Elements of different types = destroy + rebuild\n- Same type = update attributes only\n- Lists use `key` prop to identify elements\n\n```jsx\n// Keys help reconciliation\n{items.map(item => (\n  <Item key={item.id} data={item} /> // Stable key!\n))}\n```\n\n**Fiber (React 16+)**: Incremental rendering - can pause, resume, and prioritize updates for better performance.',
'professional', 'internals'),

('react', 'What are React Hooks and why were they introduced?',
'Hooks are functions that let functional components use React features previously only available in class components.\n\n**Why introduced (React 16.8):**\n- Reuse stateful logic without HOCs or render props\n- Split complex components by concern, not lifecycle\n- Classes are confusing (this binding, boilerplate)\n\n**Built-in Hooks:**\n```jsx\nuseState()     // local state\nuseEffect()    // side effects\nuseContext()   // consume context\nuseRef()       // mutable refs, DOM access\nuseMemo()      // memoize expensive values\nuseCallback()  // memoize functions\nuseReducer()   // complex state logic\nuseLayoutEffect() // sync DOM effects\n```\n\n**Rules of Hooks:**\n1. Only call at top level (not inside loops/conditions)\n2. Only call from React functions',
'professional', 'hooks');

-- Node.js Questions
INSERT INTO interview_questions (technology_slug, question, answer, level, category) VALUES
('nodejs', 'What is Node.js and how does it work?',
'Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome''s V8 engine that executes JavaScript outside the browser.\n\n**How it works:**\n1. V8 engine compiles JS to native machine code\n2. libuv provides event loop and async I/O\n3. Single-threaded but non-blocking via event loop\n4. OS-level threads handle I/O operations in background\n\n**Key characteristics:**\n- Event-driven, non-blocking I/O\n- Single-threaded event loop\n- NPM ecosystem (2M+ packages)\n- Great for I/O-intensive applications\n\n**NOT ideal for**: CPU-intensive tasks (use worker threads)',
'fresher', 'fundamentals'),

('nodejs', 'What is the difference between synchronous and asynchronous code in Node.js?',
'**Synchronous**: Operations execute sequentially, blocking the thread until complete.\n\n**Asynchronous**: Operations run without blocking - callback/promise is called when done.\n\n```js\n// Sync (blocking)\nconst data = fs.readFileSync("file.txt", "utf8");\nconsole.log(data);\nconsole.log("This waits for file");\n\n// Async (non-blocking)\nfs.readFile("file.txt", "utf8", (err, data) => {\n  console.log(data);\n});\nconsole.log("This runs immediately");\n\n// Modern: Async/Await\nconst data = await fs.promises.readFile("file.txt", "utf8");\n```\n\nNode.js is designed for async I/O. Sync operations block the event loop and hurt performance.',
'fresher', 'async'),

('nodejs', 'Explain middleware in Express.js.',
'Middleware functions are functions that have access to request (req), response (res), and the next function in the pipeline.\n\n```js\n// Types of middleware\napp.use(express.json());           // Built-in\napp.use(cors());                   // Third-party\napp.use("/api", authMiddleware);   // Custom route-specific\n\n// Custom middleware\nconst authMiddleware = (req, res, next) => {\n  const token = req.headers.authorization?.split(" ")[1];\n  if (!token) return res.status(401).json({ error: "No token" });\n\n  try {\n    req.user = jwt.verify(token, process.env.JWT_SECRET);\n    next(); // Pass to next middleware\n  } catch {\n    res.status(401).json({ error: "Invalid token" });\n  }\n};\n\n// Error middleware (4 params)\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: err.message });\n});\n```',
'beginner', 'express');

-- System Design Questions
INSERT INTO interview_questions (technology_slug, question, answer, level, category) VALUES
('system-design', 'How would you design a URL shortener like bit.ly?',
'**Requirements:**\n- Functional: Shorten URL, redirect, custom aliases, analytics\n- Non-functional: 100M URLs/day, <50ms redirect, 99.9% availability\n\n**Core Components:**\n```\nClient → Load Balancer → API Servers → Cache (Redis)\n                                    ↓\n                              Database (MySQL)\n                                    ↓\n                           Analytics Service\n```\n\n**Key Design Decisions:**\n1. **ID Generation**: Base62 encoding of auto-increment ID or MD5 hash first 7 chars\n2. **Caching**: Cache hot URLs in Redis (80/20 rule)\n3. **Database**: Separate read replicas for redirect (high traffic)\n4. **Redirect**: 301 (permanent, browser caches) vs 302 (temporary, track analytics)\n5. **Custom aliases**: Check availability, store separately\n\n**Schema:**\n```sql\nCREATE TABLE urls (\n  id BIGINT PRIMARY KEY,\n  short_code VARCHAR(10) UNIQUE,\n  original_url TEXT,\n  created_at TIMESTAMP,\n  expires_at TIMESTAMP,\n  user_id INT\n);\n```',
'professional', 'design'),

('dsa', 'Explain the difference between arrays and linked lists.',
'**Array:**\n- Contiguous memory allocation\n- O(1) random access by index\n- O(n) insertion/deletion in middle (shifting)\n- Fixed size (static arrays) or dynamic (ArrayList)\n- Better cache performance\n\n**Linked List:**\n- Non-contiguous nodes with pointers\n- O(n) access (must traverse)\n- O(1) insertion/deletion if pointer is known\n- Dynamic size, no wasted memory\n- Overhead of storing pointer per node\n\n```\nArray:    [1][2][3][4][5] - contiguous\nLinkedList: 1→2→3→4→5→null - chained nodes\n```\n\n**Use Array when**: Frequent random access, cache performance matters\n**Use Linked List when**: Frequent insertions/deletions, unknown size, implementing stacks/queues',
'fresher', 'data structures');

-- Resources
DELETE FROM resources;

INSERT INTO resources (technology_slug, title, description, url, type, is_free) VALUES
-- JavaScript
('javascript', 'LeetCode JavaScript Problems', 'Solve JavaScript-specific challenges on LeetCode', 'https://leetcode.com/tag/javascript/', 'tool', TRUE),
('javascript', 'HackerRank 10 Days of JS', 'Learn and practice JavaScript fundamentals step-by-step', 'https://www.hackerrank.com/domains/tutorials/10-days-of-javascript', 'tool', TRUE),
('javascript', 'GeeksforGeeks JavaScript Interview Questions', 'Top JS interview questions, concepts, and coding snippets', 'https://www.geeksforgeeks.org/javascript-interview-questions-and-answers/', 'article', TRUE),
('javascript', 'freeCodeCamp JavaScript Course', 'Complete JavaScript Algorithms and Data Structures certification', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', 'course', TRUE),
('javascript', 'MDN JavaScript Guide', 'The official and most comprehensive JavaScript reference', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', 'documentation', TRUE),
('javascript', 'JavaScript.info', 'Modern JavaScript tutorial - from basics to advanced', 'https://javascript.info', 'article', TRUE),

-- React
('react', 'LeetCode React Discussion & Questions', 'Community-curated React interview questions and coding tasks', 'https://leetcode.com/discuss/interview-question?q=react', 'tool', TRUE),
('react', 'GeeksforGeeks React Interview Questions', 'Comprehensive list of React.js interview questions', 'https://www.geeksforgeeks.org/reactjs-interview-questions/', 'article', TRUE),
('react', 'freeCodeCamp React Course', 'Learn React 18 step-by-step with practical projects', 'https://www.freecodecamp.org/news/tag/react/', 'course', TRUE),
('react', 'Official React Documentation', 'The new React docs with interactive examples', 'https://react.dev', 'documentation', TRUE),
('react', 'React Patterns', 'Common React patterns and best practices', 'https://reactpatterns.com', 'article', TRUE),

-- Node.js
('nodejs', 'GeeksforGeeks Node.js Interview Questions', 'Important Node.js and Express backend interview questions', 'https://www.geeksforgeeks.org/node-js-interview-questions/', 'article', TRUE),
('nodejs', 'freeCodeCamp Node.js Course', 'Backend development and APIs with Node.js and Express', 'https://www.freecodecamp.org/news/tag/nodejs/', 'course', TRUE),
('nodejs', 'LeetCode Node.js Questions', 'Discuss and solve backend Node.js problems', 'https://leetcode.com/discuss/interview-question?q=node.js', 'tool', TRUE),
('nodejs', 'Node.js Official Docs', 'Complete Node.js documentation and API reference', 'https://nodejs.org/en/docs', 'documentation', TRUE),

-- Python
('python', 'LeetCode Python Practice', 'Practice coding problems using Python on LeetCode', 'https://leetcode.com/tag/python/', 'tool', TRUE),
('python', 'Codeforces Python Problems', 'Competitive programming tasks solved in Python', 'https://codeforces.com/problemset?tags=python', 'tool', TRUE),
('python', 'HackerRank Python Domain', 'Solve Python exercises from basic to advanced levels', 'https://www.hackerrank.com/domains/python', 'tool', TRUE),
('python', 'NeetCode Python Practice', 'Curated DSA sheets and video explanations in Python', 'https://neetcode.io/practice', 'tool', TRUE),
('python', 'GeeksforGeeks Python Interview Questions', 'Top Python coding and conceptual interview questions', 'https://www.geeksforgeeks.org/python-interview-questions/', 'article', TRUE),
('python', 'freeCodeCamp Python Course', 'Comprehensive video tutorials and coding certifications for Python', 'https://www.freecodecamp.org/news/tag/python/', 'course', TRUE),

-- TypeScript
('typescript', 'LeetCode TypeScript Exercises', 'Type puzzles and coding problems in TypeScript', 'https://leetcode.com/tag/typescript/', 'tool', TRUE),
('typescript', 'GeeksforGeeks TypeScript Interview Prep', 'Detailed TypeScript interview questions and answers', 'https://www.geeksforgeeks.org/typescript-interview-questions-and-answers/', 'article', TRUE),
('typescript', 'freeCodeCamp TypeScript Handbook', 'TypeScript tutorial for beginners and professionals', 'https://www.freecodecamp.org/news/tag/typescript/', 'course', TRUE),

-- Next.js
('nextjs', 'GeeksforGeeks Next.js Interview Prep', 'Learn standard Next.js concepts and interview questions', 'https://www.geeksforgeeks.org/next-js-interview-questions-and-answers/', 'article', TRUE),
('nextjs', 'freeCodeCamp Next.js Course', 'Learn routing, rendering strategies, and SEO in Next.js', 'https://www.freecodecamp.org/news/tag/nextjs/', 'course', TRUE),
('nextjs', 'LeetCode Next.js Discussions', 'Interview queries and system setups for Next.js', 'https://leetcode.com/discuss/interview-question?q=nextjs', 'tool', TRUE),

-- Express.js
('express', 'GeeksforGeeks Express.js Interview Questions', 'Popular Express.js questions for backend roles', 'https://www.geeksforgeeks.org/express-js-interview-questions-and-answers/', 'article', TRUE),
('express', 'freeCodeCamp Express.js Tutorials', 'Build microservices and REST APIs with Express', 'https://www.freecodecamp.org/news/tag/express/', 'course', TRUE),

-- MySQL
('mysql', 'LeetCode SQL Study Plan', 'Practice 50 SQL queries and database tasks on LeetCode', 'https://leetcode.com/studyplan/sql-50/', 'tool', TRUE),
('mysql', 'HackerRank SQL Practice', 'Solve MySQL and SQL relational database challenges', 'https://www.hackerrank.com/domains/sql', 'tool', TRUE),
('mysql', 'GeeksforGeeks MySQL Questions', 'Relational database concepts and SQL queries for interviews', 'https://www.geeksforgeeks.org/mysql-interview-questions/', 'article', TRUE),
('mysql', 'freeCodeCamp SQL Course', 'Learn database design and SQL querying', 'https://www.freecodecamp.org/news/tag/sql/', 'course', TRUE),

-- MongoDB
('mongodb', 'GeeksforGeeks MongoDB Interview Questions', 'Top NoSQL and MongoDB questions for developers', 'https://www.geeksforgeeks.org/mongodb-interview-questions/', 'article', TRUE),
('mongodb', 'freeCodeCamp MongoDB Tutorial', 'Learn NoSQL database schema design and integration', 'https://www.freecodecamp.org/news/tag/mongodb/', 'course', TRUE),
('mongodb', 'LeetCode MongoDB Discussions', 'Database system design and MongoDB interview topics', 'https://leetcode.com/discuss/interview-question?q=mongodb', 'tool', TRUE),

-- PostgreSQL
('postgresql', 'LeetCode SQL 50', 'Practice PostgreSQL compatible SQL queries on LeetCode', 'https://leetcode.com/studyplan/sql-50/', 'tool', TRUE),
('postgresql', 'HackerRank PostgreSQL Practice', 'Relational query practice exercises', 'https://www.hackerrank.com/domains/sql', 'tool', TRUE),
('postgresql', 'GeeksforGeeks PostgreSQL Questions', 'Learn PostgreSQL features, indexing, and optimization', 'https://www.geeksforgeeks.org/postgresql-interview-questions/', 'article', TRUE),
('postgresql', 'freeCodeCamp PostgreSQL Course', 'Full relational database tutorial using PostgreSQL', 'https://www.freecodecamp.org/news/tag/postgresql/', 'course', TRUE),

-- Docker
('docker', 'GeeksforGeeks Docker Interview Prep', 'Understand containers, volumes, and networks for interviews', 'https://www.geeksforgeeks.org/docker-interview-questions/', 'article', TRUE),
('docker', 'freeCodeCamp Docker Handbook', 'Learn to containerize Node, Python, and Java apps', 'https://www.freecodecamp.org/news/tag/docker/', 'course', TRUE),
('docker', 'LeetCode DevOps Discussions', 'Practice container setup and platform architecture questions', 'https://leetcode.com/discuss/interview-question?q=docker', 'tool', TRUE),

-- Git
('git', 'GeeksforGeeks Git Interview Questions', 'Top version control and branching questions', 'https://www.geeksforgeeks.org/git-interview-questions/', 'article', TRUE),
('git', 'freeCodeCamp Git Guide', 'Master commands like merge, rebase, cherry-pick, and bisect', 'https://www.freecodecamp.org/news/tag/git/', 'course', TRUE),
('git', 'HackerRank Git Skill Verification', 'Test your fundamental version control knowledge', 'https://www.hackerrank.com/skills-verification/git', 'tool', TRUE),

-- GraphQL
('graphql', 'GeeksforGeeks GraphQL Interview Questions', 'Top queries, schemas, and resolver questions', 'https://www.geeksforgeeks.org/graphql-interview-questions/', 'article', TRUE),
('graphql', 'freeCodeCamp GraphQL Guide', 'Learn to build Apollo/GraphQL servers and clients', 'https://www.freecodecamp.org/news/tag/graphql/', 'course', TRUE),
('graphql', 'LeetCode GraphQL Discussions', 'API design and GraphQL vs REST comparison questions', 'https://leetcode.com/discuss/interview-question?q=graphql', 'tool', TRUE),

-- Vue.js
('vue', 'GeeksforGeeks Vue.js Interview Questions', 'Vue components, routing, and state management questions', 'https://www.geeksforgeeks.org/vue-js-interview-questions-and-answers/', 'article', TRUE),
('vue', 'freeCodeCamp Vue.js Course', 'Learn Vue 3 from scratch by building interactive frontends', 'https://www.freecodecamp.org/news/tag/vue/', 'course', TRUE),
('vue', 'LeetCode Vue.js Discussions', 'Vue-specific frontend design questions', 'https://leetcode.com/discuss/interview-question?q=vue', 'tool', TRUE),

-- Java
('java', 'LeetCode Java Practice', 'Practice coding challenges in Java on LeetCode', 'https://leetcode.com/tag/java/', 'tool', TRUE),
('java', 'Codeforces Java Problems', 'Solve advanced competitive programming algorithms with Java', 'https://codeforces.com/problemset?tags=java', 'tool', TRUE),
('java', 'HackerRank Java Domain', 'Understand Java syntax, OOP, and collections through practice', 'https://www.hackerrank.com/domains/java', 'tool', TRUE),
('java', 'NeetCode Java Practice', 'Curated DSA sheets with Java code implementations', 'https://neetcode.io/practice', 'tool', TRUE),
('java', 'GeeksforGeeks Java Interview Questions', 'OOP concepts, concurrency, JVM internals, and coding questions', 'https://www.geeksforgeeks.org/java-interview-questions/', 'article', TRUE),
('java', 'freeCodeCamp Java Certification', 'Core Java and OOP principles course', 'https://www.freecodecamp.org/news/tag/java/', 'course', TRUE),

-- System Design
('system-design', 'NeetCode System Design Course', 'Visual and concise guide to system design concepts', 'https://neetcode.io/courses/system-design-intro', 'course', TRUE),
('system-design', 'GeeksforGeeks System Design Tutorial', 'Comprehensive guide to scaling, databases, and microservices', 'https://www.geeksforgeeks.org/system-design-tutorial/', 'article', TRUE),
('system-design', 'freeCodeCamp System Design Video', 'High-level architecture, load balancers, and caching explained', 'https://www.freecodecamp.org/news/tag/system-design/', 'course', TRUE),
('system-design', 'LeetCode System Design Discussions', 'Real-world system design interview templates and feedback', 'https://leetcode.com/discuss/interview-question?q=system+design', 'tool', TRUE),
('system-design', 'System Design Primer', 'Learn how to design large-scale systems - GitHub', 'https://github.com/donnemartin/system-design-primer', 'article', TRUE),

-- Data Structures & Algorithms (dsa)
('dsa', 'LeetCode Problem List', 'Practice coding problems for technical interviews', 'https://leetcode.com/problemset/all/', 'tool', TRUE),
('dsa', 'Codeforces Problemset', 'Solve competitive programming tasks to master complexity', 'https://codeforces.com/problemset', 'tool', TRUE),
('dsa', 'NeetCode practice list', '150 curated Leetcode questions categorized by topic', 'https://neetcode.io/practice', 'tool', TRUE),
('dsa', 'HackerRank Algorithms', 'Solve algorithmic challenges across dynamic programming, trees, and graphs', 'https://www.hackerrank.com/domains/algorithms', 'tool', TRUE),
('dsa', 'GeeksforGeeks DSA Tutorials', 'Core data structures and algorithms tutorials with implementations', 'https://www.geeksforgeeks.org/data-structures/', 'article', TRUE),
('dsa', 'freeCodeCamp DSA Course', 'Visual DSA courses covering trees, graphs, sorting, and dynamic programming', 'https://www.freecodecamp.org/news/tag/dsa/', 'course', TRUE),

-- CSS
('css', 'freeCodeCamp CSS Tutorials', 'Learn responsive design, Flexbox, Grid, and animations', 'https://www.freecodecamp.org/news/tag/css/', 'course', TRUE),
('css', 'GeeksforGeeks CSS Interview Questions', 'Styling questions, box model, selectors, and layout engines', 'https://www.geeksforgeeks.org/css-interview-questions/', 'article', TRUE),
('css', 'LeetCode CSS & Layout Discussions', 'Frontend layout questions asked in big tech interviews', 'https://leetcode.com/discuss/interview-question?q=css', 'tool', TRUE),

-- AWS
('aws', 'GeeksforGeeks AWS Interview Prep', 'Top Amazon Web Services cloud computing questions', 'https://www.geeksforgeeks.org/aws-interview-questions/', 'article', TRUE),
('aws', 'freeCodeCamp AWS Certification Courses', 'Free tutorials preparing you for Practitioner and Solutions Architect exams', 'https://www.freecodecamp.org/news/tag/aws/', 'course', TRUE),
('aws', 'LeetCode AWS & Cloud Discussions', 'Cloud architecture and serverless question lists', 'https://leetcode.com/discuss/interview-question?q=aws', 'tool', TRUE),

-- Kubernetes
('kubernetes', 'GeeksforGeeks Kubernetes Interview Questions', 'Top K8s orchestrator questions, pods, and deployments', 'https://www.geeksforgeeks.org/kubernetes-interview-questions/', 'article', TRUE),
('kubernetes', 'freeCodeCamp Kubernetes Course', 'Learn container orchestration from basics to HELM charts', 'https://www.freecodecamp.org/news/tag/kubernetes/', 'course', TRUE),
('kubernetes', 'LeetCode Kubernetes Discussions', 'DevOps architecture and scaling questions', 'https://leetcode.com/discuss/interview-question?q=kubernetes', 'tool', TRUE);

-- Roadmaps
INSERT INTO roadmaps (technology_slug, title, description, level, estimated_weeks, steps) VALUES
('javascript', 'JavaScript Mastery Roadmap', 'Complete roadmap to master JavaScript from zero to hero', 'fresher', 12, 
'[{"step":1,"title":"Fundamentals","topics":["Variables & Data Types","Operators","Control Flow","Functions","Arrays & Objects"]},{"step":2,"title":"DOM & Browser","topics":["DOM Manipulation","Events","Forms","Local Storage","Fetch API"]},{"step":3,"title":"Advanced JS","topics":["Closures","Prototypes","Async/Await","ES6+ Features","Error Handling"]},{"step":4,"title":"Tools & Ecosystem","topics":["Git","NPM","Webpack/Vite","Testing","Debugging"]}]'),

('react', 'React Developer Roadmap', 'From React beginner to production-ready developer', 'beginner', 10,
'[{"step":1,"title":"React Basics","topics":["Components & JSX","Props & State","Event Handling","Lists & Keys","Conditional Rendering"]},{"step":2,"title":"React Hooks","topics":["useState","useEffect","useContext","useRef","Custom Hooks"]},{"step":3,"title":"Ecosystem","topics":["React Router","State Management","React Query","Testing","Performance"]},{"step":4,"title":"Production","topics":["Deployment","CI/CD","Monitoring","Optimization","Security"]}]'),

('nodejs', 'Node.js Backend Roadmap', 'Build production-grade backends with Node.js', 'beginner', 8,
'[{"step":1,"title":"Node.js Basics","topics":["Modules","File System","HTTP Module","Events","Streams"]},{"step":2,"title":"Express.js","topics":["Routing","Middleware","REST APIs","Authentication","Error Handling"]},{"step":3,"title":"Database","topics":["MySQL/PostgreSQL","MongoDB","ORM/ODM","Migrations","Caching"]},{"step":4,"title":"Production","topics":["Docker","PM2","Logging","Security","Performance"]}]');
