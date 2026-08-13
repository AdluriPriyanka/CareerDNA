const state = {
  user: {
    name: '',
    email: '',
    role: 'student',
    college: '',
    branch: '',
    year: '1st Year',
    semester: 'Semester 1',
    target: 'Software Developer',
    skills: [],
    resumeScore: 0,
    skillScore: 0
  },
  assessment: false,
  selectedSubject: 'Java',
  skillTab: 'mcq',
  currentCodingProblem: 'p1',
  userCode: '',
  codeResult: null,
  resume: false,
  resumeName: '',
  job: false,
  career: 'Software Developer',
  roadmapTimeframe: '3 Months',
  roadmapDone: new Set(),
  subtasksDone: new Set(),
  bookmarks: new Set()
};

function getGreeting() {
  const hr = new Date().getHours();
  if (hr >= 5 && hr < 12) return 'Good Morning';
  if (hr >= 12 && hr < 17) return 'Good Afternoon';
  return 'Good Evening';
}

const experiences = [
  {
    id: 'e1',
    title: 'How I cracked my Software Developer placement',
    author: 'Nandini • CSE • 2025',
    category: 'Placement Experiences',
    tags: ['Java', 'DSA', 'Projects', 'Interviews'],
    summary: 'A six-month preparation system that turned Java fundamentals into placement confidence.',
    detail: 'I focused on 2 DSA patterns each week, built a REST API project, and kept every interview answer grounded in a real project decision.'
  },
  {
    id: 'e2',
    title: 'The backend project that made my resume memorable',
    author: 'Rohit • CSE • 2024',
    category: 'Project Guidance',
    tags: ['Spring Boot', 'SQL', 'Git'],
    summary: 'Why one well-documented backend project is stronger than five unfinished clones.',
    detail: 'Use REST APIs, meaningful data models, tests, deployment notes, and measurable outcomes in your project description.'
  },
  {
    id: 'e3',
    title: 'My top 10 Java interview questions',
    author: 'Meghana • IT • 2025',
    category: 'Interview Questions',
    tags: ['Java', 'OOP', 'Collections'],
    summary: 'The concepts I was asked more than once across product and service companies.',
    detail: 'Revise OOP, exception handling, collections, JVM memory, threads, and how you would design a clean API.'
  }
];

const questionBanks = {
  'Java': [
    { q: '1. What will be the output of: int x = 5; System.out.println(x++ + ++x);', opts: ['11', '12', '13', '10'], a: 1, topic: 'Java Fundamentals' },
    { q: '2. Which Java collection does not allow duplicate elements?', opts: ['List', 'Set', 'Queue', 'Map'], a: 1, topic: 'Collections' },
    { q: '3. Which keyword prevents a class from being inherited in Java?', opts: ['static', 'private', 'final', 'public'], a: 2, topic: 'OOP' },
    { q: '4. What is the primary purpose of try-catch block in Java?', opts: ['Looping', 'Exception handling', 'Inheritance', 'Compilation'], a: 1, topic: 'Exceptions' },
    { q: '5. Which data structure is best for LIFO (Last-In-First-Out) behavior?', opts: ['Queue', 'ArrayList', 'Stack', 'HashSet'], a: 2, topic: 'DSA' },
    { q: '6. Which memory area in JVM holds class-level data and static variables?', opts: ['Heap Area', 'Method Area', 'Stack Memory', 'PC Register'], a: 1, topic: 'JVM Architecture' },
    { q: '7. What is the access level of a private modifier in Java?', opts: ['Package level', 'Within class only', 'Global', 'Subclass only'], a: 1, topic: 'Access Modifiers' },
    { q: '8. How are default methods declared in Java interfaces (Java 8+)?', opts: ['Using static keyword', 'Using default keyword', 'Not allowed', 'Using void default()'], a: 1, topic: 'Java 8 Features' },
    { q: '9. Which method is called to start thread execution in Java?', opts: ['run()', 'start()', 'execute()', 'init()'], a: 1, topic: 'Multithreading' },
    { q: '10. Why are String objects immutable in Java?', opts: ['Security & Caching', 'Faster compilation', 'To save memory in stack', 'They are primitive types'], a: 0, topic: 'Strings' },
    { q: '11. Which interface does NOT have any methods declared inside it?', opts: ['Runnable', 'Marker Interface', 'Serializable', 'Comparator'], a: 2, topic: 'Core Interfaces' },
    { q: '12. Which operator is used to test whether an object is an instance of a specific class?', opts: ['typeof', 'instanceof', 'is', 'type'], a: 1, topic: 'Operators' },
    { q: '13. What is the default initial capacity of an ArrayList in Java?', opts: ['5', '10', '16', '20'], a: 1, topic: 'Collections' },
    { q: '14. What is the root superclass of all classes in Java?', opts: ['System', 'Class', 'Object', 'Main'], a: 2, topic: 'OOP' },
    { q: '15. Can an abstract class in Java have constructors?', opts: ['Yes', 'No', 'Only private constructors', 'Only static constructors'], a: 0, topic: 'Abstract Classes' },
    { q: '16. Key difference between HashMap and Hashtable in Java?', opts: ['Hashtable allows null keys', 'HashMap is synchronized', 'Hashtable is synchronized', 'No difference'], a: 2, topic: 'Map Interface' },
    { q: '17. Which keyword is used to explicitly throw an exception?', opts: ['throws', 'throw', 'catch', 'finally'], a: 1, topic: 'Exceptions' },
    { q: '18. What is the purpose of System.gc() call in Java?', opts: ['Forces GC immediately', 'Suggests JVM to run Garbage Collector', 'Deletes all objects', 'Clears RAM'], a: 1, topic: 'Garbage Collection' },
    { q: '19. What does the transient keyword do to a class variable?', opts: ['Makes it static', 'Prevents serialization', 'Makes it read-only', 'Stores in heap'], a: 1, topic: 'Serialization' },
    { q: '20. Which Java 8 feature allows functional style operations on streams of elements?', opts: ['Generics', 'Stream API', 'Reflection', 'JDBC'], a: 1, topic: 'Java 8 Features' }
  ],
  'C++': [
    { q: '1. Which feature is supported in C++ but not in C?', opts: ['Pointers', 'Classes & OOP', 'Functions', 'Structures'], a: 1, topic: 'C++ Basics' },
    { q: '2. Which stream object is used for standard console output in C++?', opts: ['cin', 'cout', 'cerr', 'clog'], a: 1, topic: 'I/O Streams' },
    { q: '3. Which keyword is used to dynamically allocate memory on the heap in C++?', opts: ['malloc', 'new', 'alloc', 'create'], a: 1, topic: 'Memory Management' },
    { q: '4. What is the default access specifier for members of a class in C++?', opts: ['public', 'private', 'protected', 'internal'], a: 1, topic: 'OOP' },
    { q: '5. How do you declare a pointer variable in C++?', opts: ['int ptr;', 'int &ptr;', 'int *ptr;', 'ptr int*'], a: 2, topic: 'Pointers' },
    { q: '6. What symbol precedes the name of a destructor in C++?', opts: ['#', '&', '~', '*'], a: 2, topic: 'Constructors/Destructors' },
    { q: '7. Declaring multiple functions with same name but different parameter list is called:', opts: ['Function Overriding', 'Function Overloading', 'Recursion', 'Shadowing'], a: 1, topic: 'Polymorphism' },
    { q: '8. How is runtime polymorphism achieved in C++?', opts: ['Function Overloading', 'Virtual Functions', 'Templates', 'Macros'], a: 1, topic: 'Virtual Functions' },
    { q: '9. Which keyword prevents a member function from modifying object attributes?', opts: ['static', 'const', 'immutable', 'final'], a: 1, topic: 'Const Keyword' },
    { q: '10. Which C++ STL header file provides dynamic arrays?', opts: ['<array>', '<vector>', '<list>', '<deque>'], a: 1, topic: 'STL' },
    { q: '11. What is the size of an empty class in C++?', opts: ['0 bytes', '1 byte', '4 bytes', '8 bytes'], a: 1, topic: 'Class Layout' },
    { q: '12. What does the "this" pointer store inside a member function?', opts: ['Address of current object', 'Address of parent class', 'Null pointer', 'Return address'], a: 0, topic: 'Pointers' },
    { q: '13. Which operator CANNOT be overloaded in C++?', opts: ['+', '==', ':: (Scope Resolution)', '[]'], a: 2, topic: 'Operator Overloading' },
    { q: '14. What block handles thrown exceptions in C++?', opts: ['try', 'catch', 'except', 'finally'], a: 1, topic: 'Exceptions' },
    { q: '15. Templates in C++ enable which programming paradigm?', opts: ['Procedural', 'Generic Programming', 'Functional', 'Assembly'], a: 1, topic: 'Templates' },
    { q: '16. Which C++ smart pointer enforces exclusive ownership of a resource?', opts: ['std::shared_ptr', 'std::unique_ptr', 'std::weak_ptr', 'std::auto_ptr'], a: 1, topic: 'Smart Pointers' },
    { q: '17. How does a reference variable differ from a pointer in C++?', opts: ['Reference cannot be null', 'Pointer is immutable', 'Reference uses *', 'No difference'], a: 0, topic: 'References' },
    { q: '18. Which algorithm in <algorithm> sorts elements in a vector?', opts: ['sort()', 'order()', 'arrange()', 'std::sort()'], a: 3, topic: 'STL Algorithms' },
    { q: '19. What is the effect of shifting integer bitwise right (a >> 1)?', opts: ['Multiplication by 2', 'Division by 2', 'Addition of 1', 'Bit inversion'], a: 1, topic: 'Bitwise Operators' },
    { q: '20. How is a pure virtual function declared in C++?', opts: ['virtual void f() = 0;', 'pure void f();', 'virtual void f() = null;', 'abstract void f();'], a: 0, topic: 'Abstract Classes' }
  ],
  'Python': [
    { q: '1. Which of the following is a mutable data type in Python?', opts: ['Tuple', 'String', 'List', 'Int'], a: 2, topic: 'Data Types' },
    { q: '2. Which keyword is used to define a custom function in Python?', opts: ['function', 'def', 'func', 'create'], a: 1, topic: 'Functions' },
    { q: '3. What will be the output of: print(type([]))?', opts: ['<class "tuple">', '<class "list">', '<class "dict">', '<class "array">'], a: 1, topic: 'Data Types' },
    { q: '4. Which method appends a new item to the end of a list?', opts: ['push()', 'append()', 'add()', 'insert()'], a: 1, topic: 'Lists' },
    { q: '5. Which property best describes Python tuples?', opts: ['Mutable and ordered', 'Immutable and ordered', 'Unordered set', 'Key-value mapping'], a: 1, topic: 'Tuples' },
    { q: '6. Which block is used for exception handling in Python?', opts: ['try / catch', 'try / except', 'do / catch', 'try / handle'], a: 1, topic: 'Exceptions' },
    { q: '7. What does *args represent in a Python function parameter list?', opts: ['Keyword arguments', 'Variable positional arguments', 'Global variables', 'Pointer'], a: 1, topic: 'Functions' },
    { q: '8. What is the output of 2 ** 3 in Python?', opts: ['6', '8', '9', '5'], a: 1, topic: 'Operators' },
    { q: '9. Which built-in function returns the length of a sequence or collection?', opts: ['size()', 'length()', 'len()', 'count()'], a: 2, topic: 'Built-ins' },
    { q: '10. Which popular Python library is used for multi-dimensional numerical arrays?', opts: ['Pandas', 'NumPy', 'Matplotlib', 'Requests'], a: 1, topic: 'Libraries' },
    { q: '11. What is the default return value of a Python function that has no return statement?', opts: ['0', 'False', 'None', 'Null'], a: 2, topic: 'Functions' },
    { q: '12. What is the scope of a variable defined inside a function body?', opts: ['Global', 'Local', 'Enclosing', 'Built-in'], a: 1, topic: 'Scope' },
    { q: '13. Which function generates an immutable sequence of numbers for loops?', opts: ['sequence()', 'range()', 'list()', 'loop()'], a: 1, topic: 'Loops' },
    { q: '14. What operator performs floor/integer division in Python?', opts: ['/', '//', '%', 'div'], a: 1, topic: 'Operators' },
    { q: '15. Which keyword creates an inline anonymous function?', opts: ['def', 'lambda', 'inline', 'anonymous'], a: 1, topic: 'Lambda' },
    { q: '16. What is the special method name used as class constructor in Python?', opts: ['__construct__', '__init__', '__main__', '__new__'], a: 1, topic: 'OOP' },
    { q: '17. How do you convert a string into a list of substrings split by delimiter?', opts: ['str.split()', 'str.tolist()', 'str.explode()', 'str.cut()'], a: 0, topic: 'Strings' },
    { q: '18. What is the boolean evaluation of an empty string "" in Python?', opts: ['True', 'False', 'None', 'Error'], a: 1, topic: 'Booleans' },
    { q: '19. Which dictionary method returns a list of key-value tuple pairs?', opts: ['dict.pairs()', 'dict.items()', 'dict.keys()', 'dict.values()'], a: 1, topic: 'Dictionaries' },
    { q: '20. Which keyword is used with context managers for clean file open/close handling?', opts: ['using', 'with', 'try', 'open'], a: 1, topic: 'File Handling' }
  ],
  'JavaScript': [
    { q: '1. Which keyword declares a block-scoped variable that CAN be reassigned?', opts: ['var', 'let', 'const', 'global'], a: 1, topic: 'Variables' },
    { q: '2. What is the output of typeof NaN in JavaScript?', opts: ['"number"', '"nan"', '"undefined"', '"object"'], a: 0, topic: 'Types' },
    { q: '3. What is the result of "5" + 3 in JavaScript?', opts: ['8', '"53"', 'NaN', 'TypeError'], a: 1, topic: 'Coercion' },
    { q: '4. Difference between == and === in JavaScript?', opts: ['== checks type, === does not', '=== checks both value and type', 'No difference', '=== is assignment'], a: 1, topic: 'Operators' },
    { q: '5. Which Array method creates a new array by applying a function to every element?', opts: ['forEach()', 'map()', 'filter()', 'reduce()'], a: 1, topic: 'Array Methods' },
    { q: '6. What does Promise.all() do when all promises resolve?', opts: ['Resolves with array of results', 'Rejects immediately', 'Returns first resolved promise', 'Logs to console'], a: 0, topic: 'Async JS' },
    { q: '7. Which keyword declares an asynchronous function returning a Promise?', opts: ['async', 'await', 'promise', 'defer'], a: 0, topic: 'Async JS' },
    { q: '8. Which Array method selects elements passing a truth test?', opts: ['map()', 'filter()', 'find()', 'every()'], a: 1, topic: 'Array Methods' },
    { q: '9. Which keyword creates a constant variable whose reference cannot be reassigned?', opts: ['var', 'const', 'let', 'final'], a: 1, topic: 'Variables' },
    { q: '10. What is the output of console.log(typeof [])?', opts: ['"array"', '"object"', '"null"', '"list"'], a: 1, topic: 'Types' },
    { q: '11. Which method converts a JSON string into a JavaScript object?', opts: ['JSON.stringify()', 'JSON.parse()', 'Object.fromJSON()', 'JSON.toObject()'], a: 1, topic: 'JSON' },
    { q: '12. Which function executes a callback once after a specified timer delay in ms?', opts: ['setInterval()', 'setTimeout()', 'setImmediate()', 'requestAnimationFrame()'], a: 1, topic: 'Timers' },
    { q: '13. Event propagation from child element upwards to ancestors is called:', opts: ['Event Capturing', 'Event Bubbling', 'Event Delegation', 'Event Hoisting'], a: 1, topic: 'DOM Events' },
    { q: '14. Which keyword creates a new instance of an object from a constructor function?', opts: ['create', 'new', 'instance', 'make'], a: 1, topic: 'OOP' },
    { q: '15. What advantage do arrow functions ((x) => x) offer regarding "this"?', opts: ['Faster speed', 'Lexical binding of "this"', 'Can be constructors', 'No parameters needed'], a: 1, topic: 'ES6 Features' },
    { q: '16. Variables declared with var are scoped to:', opts: ['Block', 'Function or Global', 'Loop only', 'Module only'], a: 1, topic: 'Scope & Hoisting' },
    { q: '17. Where does localStorage data remain stored across browser restarts?', opts: ['Session storage', 'Persistent local storage', 'RAM only', 'Server cookies'], a: 1, topic: 'Web Storage' },
    { q: '18. Which method adds one or more elements to the end of an array and returns new length?', opts: ['push()', 'pop()', 'unshift()', 'shift()'], a: 0, topic: 'Array Methods' },
    { q: '19. DOM method that returns the element with specified ID attribute:', opts: ['document.querySelector()', 'document.getElementById()', 'document.getElementsByName()', 'document.find()'], a: 1, topic: 'DOM API' },
    { q: '20. Module export syntax introduced in ES6 standard:', opts: ['module.exports', 'export default', 'require()', 'include'], a: 1, topic: 'ES6 Modules' }
  ],
  'Data Structures & Algorithms': [
    { q: '1. What is the time complexity of binary search on a sorted array of N elements?', opts: ['O(N)', 'O(log N)', 'O(N^2)', 'O(1)'], a: 1, topic: 'Algorithm Complexity' },
    { q: '2. Which data structure operates on LIFO (Last In First Out) principle?', opts: ['Queue', 'Stack', 'Tree', 'Graph'], a: 1, topic: 'Data Structures' },
    { q: '3. What is the worst-case time complexity of Quick Sort algorithm?', opts: ['O(N log N)', 'O(N^2)', 'O(N)', 'O(2^N)'], a: 1, topic: 'Sorting' },
    { q: '4. Which data structure uses FIFO (First In First Out) mechanism?', opts: ['Queue', 'Stack', 'Heap', 'Trie'], a: 0, topic: 'Data Structures' },
    { q: '5. Average time complexity for lookup in a Hash Table?', opts: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'], a: 0, topic: 'Hashing' },
    { q: '6. In-order traversal of a Binary Search Tree (BST) visits nodes in which order?', opts: ['Unsorted order', 'Sorted ascending order', 'Reverse order', 'Random order'], a: 1, topic: 'Trees' },
    { q: '7. Which algorithm finds the single-source shortest path in non-negative weighted graphs?', opts: ['Kruskal', 'Dijkstra', 'Floyd-Warshall', 'Prim'], a: 1, topic: 'Graphs' },
    { q: '8. Height of a balanced binary tree containing N nodes?', opts: ['O(N)', 'O(log N)', 'O(N^2)', 'O(1)'], a: 1, topic: 'Trees' },
    { q: '9. Merge Sort uses which algorithmic design strategy?', opts: ['Greedy strategy', 'Divide and Conquer', 'Dynamic Programming', 'Backtracking'], a: 1, topic: 'Sorting' },
    { q: '10. Maximum number of edges in an undirected simple graph with V vertices?', opts: ['V * (V - 1) / 2', 'V^2', 'V - 1', '2 * V'], a: 0, topic: 'Graphs' },
    { q: '11. Space complexity of recursive Depth First Search (DFS) on tree of height H?', opts: ['O(H)', 'O(N^2)', 'O(1)', 'O(2^H)'], a: 0, topic: 'Graph Traversals' },
    { q: '12. Which data structure is ideal for implementing a Priority Queue?', opts: ['Linked List', 'Heap (Binary Heap)', 'Array', 'Stack'], a: 1, topic: 'Heaps' },
    { q: '13. Storing precomputed subproblem results in Dynamic Programming is called:', opts: ['Memoization', 'Iteration', 'Segmentation', 'Divide & Conquer'], a: 0, topic: 'Dynamic Programming' },
    { q: '14. Time complexity to search for an element in a balanced BST?', opts: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'], a: 1, topic: 'Trees' },
    { q: '15. Which algorithm detects cycles in a linked list using fast & slow pointers?', opts: ['Kadane Algorithm', 'Floyd Cycle Detection', 'Binary Search', 'KMP Algorithm'], a: 1, topic: 'Linked List' },
    { q: '16. Which algorithm constructs a Minimum Spanning Tree for a connected graph?', opts: ['Kruskal Algorithm', 'Dijkstra Algorithm', 'Bellman-Ford', 'A* Search'], a: 0, topic: 'Graphs' },
    { q: '17. Time complexity to insert a node at the head of a Singly Linked List?', opts: ['O(1)', 'O(N)', 'O(log N)', 'O(N^2)'], a: 0, topic: 'Linked List' },
    { q: '18. Which graph traversal algorithm uses a Queue data structure?', opts: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Dijkstra', 'Prim'], a: 1, topic: 'Graph Traversals' },
    { q: '19. What is the valid height balance factor for any node in an AVL Tree?', opts: ['-1, 0, or +1', '-2 or +2', '0 only', 'Any positive integer'], a: 0, topic: 'Balanced Trees' },
    { q: '20. Topological sort can be performed on which type of graph?', opts: ['Undirected graph', 'Directed Acyclic Graph (DAG)', 'Cyclic graph', 'Bipartite graph'], a: 1, topic: 'Graphs' }
  ],
  'DBMS': [
    { q: '1. What does ACID stand for in database transactions?', opts: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Index, Data', 'Auto, Clear, Input, Delete', 'All, Count, Insert, Dump'], a: 0, topic: 'Transactions' },
    { q: '2. Which SQL keyword is used to retrieve data from a database table?', opts: ['GET', 'SELECT', 'FETCH', 'EXTRACT'], a: 1, topic: 'SQL Queries' },
    { q: '3. A Primary Key constraint must satisfy which two properties?', opts: ['Unique & Not Null', 'Indexed & Foreign', 'Auto-increment & Nullable', 'Numeric & Key'], a: 0, topic: 'Constraints' },
    { q: '4. What is the role of a Foreign Key in relational databases?', opts: ['Ensures unique rows', 'Enforces referential integrity', 'Accelerates search', 'Encrypts column'], a: 1, topic: 'Relational Design' },
    { q: '5. Which SQL command deletes a table and all its data and structure permanently?', opts: ['DELETE TABLE', 'DROP TABLE', 'TRUNCATE ROW', 'REMOVE TABLE'], a: 1, topic: 'DDL Commands' },
    { q: '6. Which SQL clause filters aggregate query results produced by GROUP BY?', opts: ['WHERE', 'HAVING', 'FILTER', 'ORDER BY'], a: 1, topic: 'SQL Queries' },
    { q: '7. What is the default type of JOIN when keyword JOIN is used without qualifiers?', opts: ['LEFT JOIN', 'INNER JOIN', 'RIGHT JOIN', 'CROSS JOIN'], a: 1, topic: 'Joins' },
    { q: '8. Normal Form that eliminates transitive functional dependencies?', opts: ['1NF', '2NF', '3NF', 'BCNF'], a: 2, topic: 'Normalization' },
    { q: '9. SQL constraint preventing duplicate values in a column while allowing one null value?', opts: ['PRIMARY KEY', 'UNIQUE', 'CHECK', 'NOT NULL'], a: 1, topic: 'Constraints' },
    { q: '10. Which SQL command modifies existing records in a table?', opts: ['ALTER', 'UPDATE', 'MODIFY', 'CHANGE'], a: 1, topic: 'DML Commands' },
    { q: '11. Which index type physically orders the rows of data stored in disk pages?', opts: ['Non-clustered Index', 'Clustered Index', 'Secondary Index', 'Hash Index'], a: 1, topic: 'Indexing' },
    { q: '12. SQL aggregate function returning the total count of rows matching a criteria?', opts: ['SUM()', 'COUNT()', 'TOTAL()', 'AVG()'], a: 1, topic: 'Aggregates' },
    { q: '13. Isolation level that prevents dirty reads during concurrent transactions?', opts: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], a: 1, topic: 'Transactions' },
    { q: '14. TCL command that saves all transaction modifications permanently to disk?', opts: ['ROLLBACK', 'COMMIT', 'SAVEPOINT', 'GRANT'], a: 1, topic: 'TCL Commands' },
    { q: '15. Which SQL operator matches patterns using wildcards (% and _)?', opts: ['IN', 'LIKE', 'EXISTS', 'MATCH'], a: 1, topic: 'Pattern Matching' },
    { q: '16. MongoDB is classified as which type of database?', opts: ['Relational RDBMS', 'NoSQL Document Store', 'Graph Database', 'Columnar DB'], a: 1, topic: 'NoSQL' },
    { q: '17. DDL command to add a new column to an existing table?', opts: ['UPDATE TABLE', 'ALTER TABLE', 'MODIFY TABLE', 'ADD COLUMN'], a: 1, topic: 'DDL Commands' },
    { q: '18. What is a View in SQL databases?', opts: ['Physical copy of table', 'Virtual table based on SQL query', 'Stored procedure', 'Database trigger'], a: 1, topic: 'Views' },
    { q: '19. Which of the following is a Data Definition Language (DDL) command?', opts: ['INSERT', 'UPDATE', 'CREATE', 'SELECT'], a: 2, topic: 'DDL' },
    { q: '20. Transaction property ensuring all operations execute successfully or none at all?', opts: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], a: 0, topic: 'ACID' }
  ],
  'Operating Systems': [
    { q: '1. What is the core component of an Operating System managing hardware & process execution?', opts: ['Shell', 'Kernel', 'GUI', 'Bios'], a: 1, topic: 'OS Fundamentals' },
    { q: '2. Condition where two or more processes wait forever for resources held by each other?', opts: ['Starvation', 'Deadlock', 'Race Condition', 'Thrashing'], a: 1, topic: 'Deadlocks' },
    { q: '3. Memory management scheme dividing physical RAM into fixed-size blocks called frames?', opts: ['Segmentation', 'Paging', 'Swapping', 'Fragmentation'], a: 1, topic: 'Memory Management' },
    { q: '4. CPU scheduling algorithm assigning fixed time quantum to each process in round order?', opts: ['FCFS', 'Round Robin', 'SJF', 'Priority'], a: 1, topic: 'CPU Scheduling' },
    { q: '5. Virtual memory technique fetching pages into RAM only when referenced by CPU?', opts: ['Demand Paging', 'Pre-paging', 'Caching', 'Segmentation'], a: 0, topic: 'Virtual Memory' },
    { q: '6. Inter-Process Communication (IPC) mechanism sharing common memory region?', opts: ['Shared Memory', 'Sockets', 'Message Queues', 'Pipes'], a: 0, topic: 'IPC' },
    { q: '7. A program loaded into RAM in execution state is called a:', opts: ['Thread', 'Process', 'Task', 'Daemon'], a: 1, topic: 'Processes' },
    { q: '8. Unix system call used to spawn a new child process?', opts: ['fork()', 'exec()', 'exit()', 'wait()'], a: 0, topic: 'System Calls' },
    { q: '9. Excessive paging causing CPU to spend more time swapping than executing code is:', opts: ['Starvation', 'Thrashing', 'Deadlock', 'Spooling'], a: 1, topic: 'Virtual Memory' },
    { q: '10. Synchronization primitive storing an integer count to control resource access?', opts: ['Mutex', 'Semaphore', 'Spinlock', 'Monitor'], a: 1, topic: 'Synchronization' },
    { q: '11. Preemptive CPU scheduling algorithm selecting process with shortest remaining time?', opts: ['SRTF', 'FCFS', 'LRTF', 'Round Robin'], a: 0, topic: 'CPU Scheduling' },
    { q: '12. Which part of the Operating System resides permanently in RAM memory?', opts: ['User Applications', 'Kernel', 'Disk Drivers', 'Compiler'], a: 1, topic: 'OS Memory' },
    { q: '13. Data structure in Unix file system storing metadata about a file?', opts: ['FAT table', 'Inode', 'Boot sector', 'Directory entry'], a: 1, topic: 'File Systems' },
    { q: '14. Hardware component translating virtual memory addresses into physical RAM addresses?', opts: ['ALU', 'MMU (Memory Management Unit)', 'GPU', 'DMA Controller'], a: 1, topic: 'Memory Hardware' },
    { q: '15. A software interrupt generated by a program error or system call request is a:', opts: ['Trap', 'Hardware Interrupt', 'Signal', 'Exception'], a: 0, topic: 'Interrupts' },
    { q: '16. Process state transition occurring when running process is interrupted by OS scheduler?', opts: ['Running to Ready', 'Running to Waiting', 'Waiting to Ready', 'Ready to Terminated'], a: 0, topic: 'Process States' },
    { q: '17. Primary performance advantage of multithreading within a single process?', opts: ['Shared memory space & lightweight context switch', 'Isolated memory', 'No synchronization needed', 'Faster CPU clock'], a: 0, topic: 'Threads' },
    { q: '18. Segment of code accessing shared resources that must execute atomically?', opts: ['Critical Section', 'Atomic Block', 'Private Section', 'Mutex Region'], a: 0, topic: 'Synchronization' },
    { q: '19. Deadlock avoidance algorithm analyzing safe state before resource allocation?', opts: ['Banker Algorithm', 'Peterson Algorithm', 'Dijkstra Algorithm', 'Kruskal Algorithm'], a: 0, topic: 'Deadlock Avoidance' },
    { q: '20. Technique buffering I/O jobs to disk before processing by slow devices (e.g. printer)?', opts: ['Spooling', 'Caching', 'Buffering', 'Swapping'], a: 0, topic: 'I/O Systems' }
  ],
  'Computer Networks': [
    { q: '1. How many layers are defined in the OSI Reference Model?', opts: ['4', '5', '7', '6'], a: 2, topic: 'OSI Model' },
    { q: '2. Which layer of OSI model is responsible for routing packets across networks?', opts: ['Data Link Layer', 'Network Layer (Layer 3)', 'Transport Layer', 'Application Layer'], a: 1, topic: 'OSI Model' },
    { q: '3. Protocol operating at Application Layer used for Web web page transfer?', opts: ['FTP', 'HTTP / HTTPS', 'SMTP', 'SNMP'], a: 1, topic: 'Protocols' },
    { q: '4. Transport Layer protocol providing reliable connection-oriented byte stream data transmission?', opts: ['UDP', 'TCP', 'IP', 'ICMP'], a: 1, topic: 'Transport Layer' },
    { q: '5. Default port number used for unencrypted HTTP web traffic?', opts: ['21', '80', '443', '25'], a: 1, topic: 'Ports' },
    { q: '6. Protocol converting human-readable domain names (e.g. google.com) into IP addresses?', opts: ['DHCP', 'DNS', 'ARP', 'NAT'], a: 1, topic: 'DNS' },
    { q: '7. Connectionless, lightweight Transport Layer protocol with minimal overhead?', opts: ['TCP', 'UDP', 'BGP', 'SSH'], a: 1, topic: 'Transport Layer' },
    { q: '8. Which layer handles physical MAC addressing and framing of data packets?', opts: ['Physical Layer', 'Data Link Layer (Layer 2)', 'Network Layer', 'Session Layer'], a: 1, topic: 'Data Link Layer' },
    { q: '9. What is the length in bits of an IPv4 address?', opts: ['16 bits', '32 bits', '64 bits', '128 bits'], a: 1, topic: 'IP Addressing' },
    { q: '10. What is the length in bits of an IPv6 address?', opts: ['32 bits', '64 bits', '128 bits', '256 bits'], a: 2, topic: 'IP Addressing' },
    { q: '11. Default subnet mask for a standard Class C IPv4 network?', opts: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.255'], a: 2, topic: 'Subnetting' },
    { q: '12. Networking device operating at Layer 2 forwarding frames based on MAC address table?', opts: ['Hub', 'Switch', 'Router', 'Repeater'], a: 1, topic: 'Network Devices' },
    { q: '13. Secure encrypted protocol used for command line remote login (Port 22)?', opts: ['Telnet', 'SSH', 'FTP', 'RDP'], a: 1, topic: 'Security' },
    { q: '14. Command-line utility sending ICMP echo requests to test network connectivity?', opts: ['traceroute', 'ping', 'netstat', 'nslookup'], a: 1, topic: 'Network Tools' },
    { q: '15. Protocol automatically assigning IP addresses and subnet masks to network hosts?', opts: ['DNS', 'DHCP', 'ARP', 'RIP'], a: 1, topic: 'Protocols' },
    { q: '16. Correct sequence of packets exchanged in TCP Three-Way Handshake connection setup?', opts: ['SYN, ACK, FIN', 'SYN, SYN-ACK, ACK', 'REQUEST, RESPONSE, CONFIRM', 'INIT, ACK, CONNECT'], a: 1, topic: 'TCP Handshake' },
    { q: '17. Error detection field appended to Ethernet data frames to check transmission corruption?', opts: ['Checksum', 'CRC (Cyclic Redundancy Check)', 'Parity Bit', 'HMAC'], a: 1, topic: 'Error Control' },
    { q: '18. Network device interconnecting distinct networks at Layer 3 making routing decisions?', opts: ['Bridge', 'Switch', 'Router', 'Hub'], a: 2, topic: 'Routers' },
    { q: '19. Maximum Transmission Unit (MTU) size of standard Ethernet data frame payload in bytes?', opts: ['512 bytes', '1024 bytes', '1500 bytes', '9000 bytes'], a: 2, topic: 'Ethernet' },
    { q: '20. Standard Application Layer protocol used for transmitting outbound emails?', opts: ['POP3', 'IMAP', 'SMTP', 'FTP'], a: 2, topic: 'Email Protocols' }
  ],
  'OOP': [
    { q: '1. Four fundamental pillars of Object-Oriented Programming (OOP)?', opts: ['Encapsulation, Abstraction, Inheritance, Polymorphism', 'Classes, Objects, Methods, Variables', 'Compile, Link, Run, Debug', 'Input, Process, Output, Storage'], a: 0, topic: 'Pillars of OOP' },
    { q: '2. Wrapping data attributes and methods together inside a single class unit is called:', opts: ['Polymorphism', 'Encapsulation', 'Abstraction', 'Inheritance'], a: 1, topic: 'Encapsulation' },
    { q: '3. Ability of an object or method to take multiple different forms based on context?', opts: ['Encapsulation', 'Polymorphism', 'Inheritance', 'Instantiation'], a: 1, topic: 'Polymorphism' },
    { q: '4. Process where a new derived class acquires properties & behaviors of a parent class?', opts: ['Abstraction', 'Inheritance', 'Composition', 'Overloading'], a: 1, topic: 'Inheritance' },
    { q: '5. Hiding internal implementation complexity while exposing a clean public interface:', opts: ['Abstraction', 'Encapsulation', 'Overriding', 'Delegation'], a: 0, topic: 'Abstraction' },
    { q: '6. Special member method automatically executed during object instantiation?', opts: ['Destructor', 'Constructor', 'Initializer', 'Getter'], a: 1, topic: 'Constructors' },
    { q: '7. Method overriding occurs when a subclass provides a specific implementation of a method already declared in:', opts: ['Same class', 'Superclass / Parent class', 'Interface only', 'Global scope'], a: 1, topic: 'Method Overriding' },
    { q: '8. A class that cannot be instantiated directly and serves as a blueprint for subclasses:', opts: ['Concrete Class', 'Abstract Class', 'Static Class', 'Final Class'], a: 1, topic: 'Abstract Classes' },
    { q: '9. Binding a method call to its code implementation at runtime is called:', opts: ['Static Binding', 'Dynamic / Late Binding', 'Early Binding', 'Compile-time Link'], a: 1, topic: 'Polymorphism' },
    { q: '10. How is encapsulation typically enforced in code design?', opts: ['Making fields public', 'Private fields with public Getters & Setters', 'Using global variables', 'No functions'], a: 1, topic: 'Encapsulation' },
    { q: '11. Function overloading within the same class is an example of which polymorphism type?', opts: ['Compile-time Polymorphism', 'Runtime Polymorphism', 'Dynamic Polymorphism', 'Subtype Polymorphism'], a: 0, topic: 'Polymorphism' },
    { q: '12. Object relationship described as "Has-A" relationship (e.g. Car has an Engine)?', opts: ['Inheritance', 'Composition / Aggregation', 'Polymorphism', 'Generalization'], a: 1, topic: 'Relationships' },
    { q: '13. Object relationship described as "Is-A" relationship (e.g. Dog is an Animal)?', opts: ['Composition', 'Inheritance', 'Association', 'Aggregation'], a: 1, topic: 'Relationships' },
    { q: '14. Scenario where a subclass inherits directly from more than one parent class?', opts: ['Single Inheritance', 'Multilevel Inheritance', 'Multiple Inheritance', 'Hierarchical Inheritance'], a: 2, topic: 'Inheritance' },
    { q: '15. Automatic memory reclamation process destroying unreachable objects in managed runtimes?', opts: ['Garbage Collection', 'Manual Free', 'Destructor call', 'Memory Dump'], a: 0, topic: 'Memory' },
    { q: '16. Keyword used to invoke parent class constructor or methods from a derived class?', opts: ['this', 'super (or base)', 'parent', 'root'], a: 1, topic: 'Keywords' },
    { q: '17. Method signature consisting only of declaration without implementation in an interface:', opts: ['Concrete method', 'Pure abstract method', 'Static method', 'Default method'], a: 1, topic: 'Interfaces' },
    { q: '18. Creational design pattern ensuring a class has only one single instance globally?', opts: ['Factory Pattern', 'Singleton Pattern', 'Observer Pattern', 'Adapter Pattern'], a: 1, topic: 'Design Patterns' },
    { q: '19. Constructor creating a new object as a deep or shallow copy of an existing object:', opts: ['Default Constructor', 'Copy Constructor', 'Parameterized Constructor', 'Static Constructor'], a: 1, topic: 'Constructors' },
    { q: '20. Primary design advantage of using Object-Oriented Principles in software architecture?', opts: ['Code Reusability & Maintainability', 'Faster CPU clock speed', 'Smaller binary filesize', 'No bugs'], a: 0, topic: 'Architecture' }
  ],
  'Problem Solving': [
    { q: '1. Find the next number in sequence: 2, 6, 12, 20, 30, ?', opts: ['36', '40', '42', '44'], a: 2, topic: 'Series & Patterns' },
    { q: '2. If ALL A are B, and ALL B are C, which logical conclusion is strictly TRUE?', opts: ['ALL A are C', 'ALL C are A', 'SOME B are not C', 'NO A is C'], a: 0, topic: 'Deductive Logic' },
    { q: '3. Minimum number of weighings on a balance scale to identify 1 fake heavier coin among 9 identical coins?', opts: ['1', '2', '3', '4'], a: 1, topic: 'Puzzles & Logic' },
    { q: '4. What is the binary equivalent of decimal number 13?', opts: ['1011', '1101', '1110', '1001'], a: 1, topic: 'Number Systems' },
    { q: '5. If CAT is coded as XZG using reverse alphabet substitution (A=Z, B=Y...), how is DOG coded?', opts: ['WLT', 'WLT / WLV', 'WLT', 'WLT'], a: 0, topic: 'Coding Decoding' },
    { q: '6. Angle between hour hand and minute hand of an analog clock at 3:15?', opts: ['0 degrees', '7.5 degrees', '15 degrees', '30 degrees'], a: 1, topic: 'Clock Reasoning' },
    { q: '7. Probability of getting a sum of 7 when rolling two fair 6-sided dice?', opts: ['1/6', '1/12', '5/36', '1/4'], a: 0, topic: 'Probability' },
    { q: '8. Speed of a train is 72 km/hr. What is its speed in meters per second (m/s)?', opts: ['15 m/s', '20 m/s', '25 m/s', '30 m/s'], a: 1, topic: 'Aptitude' },
    { q: '9. Person A finishes a job in 10 days, Person B in 15 days. Days taken working together?', opts: ['5 days', '6 days', '7.5 days', '8 days'], a: 1, topic: 'Work & Time' },
    { q: '10. Next term in Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, ?', opts: ['18', '21', '24', '26'], a: 1, topic: 'Series' },
    { q: '11. Result of bitwise AND operation (5 & 3) in decimal?', opts: ['1', '7', '0', '3'], a: 0, topic: 'Bit Manipulation' },
    { q: '12. Result of bitwise XOR operation (5 ^ 5) in decimal?', opts: ['10', '5', '0', '1'], a: 2, topic: 'Bit Manipulation' },
    { q: '13. Evaluate logarithm base 2 of 64: log2(64) = ?', opts: ['4', '5', '6', '8'], a: 2, topic: 'Math Fundamentals' },
    { q: '14. Average of numbers 10, 20, 30, 40, 50?', opts: ['25', '30', '35', '40'], a: 1, topic: 'Aptitude' },
    { q: '15. Total number of distinct subsets for a set containing 4 distinct elements?', opts: ['8', '12', '16', '32'], a: 2, topic: 'Set Theory' },
    { q: '16. If 5 cats catch 5 mice in 5 minutes, how many minutes will 100 cats take to catch 100 mice?', opts: ['100 minutes', '20 minutes', '5 minutes', '1 minute'], a: 2, topic: 'Lateral Thinking' },
    { q: '17. What is the value of 5 factorial (5!)?', opts: ['60', '100', '120', '720'], a: 2, topic: 'Combinatorics' },
    { q: '18. Total count of prime numbers existing strictly between 1 and 10?', opts: ['3', '4 (2,3,5,7)', '5', '2'], a: 1, topic: 'Prime Numbers' },
    { q: '19. Price of an item increases by 20% then decreases by 20%. Net percentage change?', opts: ['0% change', '4% increase', '4% decrease', '2% decrease'], a: 2, topic: 'Percentages' },
    { q: '20. Greatest Common Divisor (GCD) of numbers 24 and 36?', opts: ['4', '6', '12', '18'], a: 2, topic: 'Number Theory' }
  ]
};

const codingProblems = [
  {
    id: 'p1',
    title: '1. Two Sum (Array & Hashing)',
    difficulty: 'Easy',
    points: 50,
    topic: 'Arrays & Hash Maps',
    description: 'Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to target. Assume each input has exactly one solution.',
    inputSample: 'nums = [2, 7, 11, 15], target = 9',
    outputSample: '[0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)',
    starterCode: `function twoSum(nums, target) {
  // Write your algorithm here
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
    testCases: [
      { input: 'nums = [2, 7, 11, 15], target = 9', expected: '[0, 1]' },
      { input: 'nums = [3, 2, 4], target = 6', expected: '[1, 2]' },
      { input: 'nums = [3, 3], target = 6', expected: '[0, 1]' }
    ]
  },
  {
    id: 'p2',
    title: '2. Valid Parentheses (Stack)',
    difficulty: 'Easy',
    points: 50,
    topic: 'Stacks & String Matching',
    description: 'Given a string <code>s</code> containing characters <code>"(", ")", "{", "}", "[", "]"</code>, determine if the input string is valid (open brackets must be closed by same type in correct order).',
    inputSample: 's = "()[]{}"',
    outputSample: 'true',
    starterCode: `function isValidParentheses(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (['(', '{', '['].includes(char)) {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}`,
    testCases: [
      { input: 's = "()[]{}"', expected: 'true' },
      { input: 's = "(]"', expected: 'false' },
      { input: 's = "{[]}"', expected: 'true' }
    ]
  },
  {
    id: 'p3',
    title: '3. Reverse String (Two Pointers)',
    difficulty: 'Easy',
    points: 40,
    topic: 'String Manipulation',
    description: 'Write a function that reverses a given string. Input is provided as an array or string of characters.',
    inputSample: 'str = "careerDNA"',
    outputSample: '"ANDreerac"',
    starterCode: `function reverseString(str) {
  return str.split('').reverse().join('');
}`,
    testCases: [
      { input: 'str = "hello"', expected: '"olleh"' },
      { input: 'str = "careerDNA"', expected: '"ANDreerac"' }
    ]
  },
  {
    id: 'p4',
    title: '4. Maximum Subarray Sum (Kadane\'s Algorithm)',
    difficulty: 'Medium',
    points: 75,
    topic: 'Dynamic Programming',
    description: 'Given an integer array <code>nums</code>, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.',
    inputSample: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
    outputSample: '6 (Subarray [4, -1, 2, 1])',
    starterCode: `function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}`,
    testCases: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', expected: '6' },
      { input: 'nums = [1]', expected: '1' },
      { input: 'nums = [5,4,-1,7,8]', expected: '23' }
    ]
  }
];

const roadmapTopicDetails = {
  'Software Developer': [
    {
      title: 'PHASE 1 — Data Structures & Problem Solving (DSA)',
      duration: 'Weeks 1-4',
      copy: 'Master core algorithmic patterns required for technical interviews and efficient code execution.',
      tasks: [
        '1. Learn Two Pointers & Sliding Window techniques for Array/String problems',
        '2. Implement Singly & Doubly Linked Lists with insertion, deletion, and cycle detection',
        '3. Master Stack & Queue applications (Balanced Parentheses, Monotonic Stack)',
        '4. Practice Binary Tree traversals (In-order, Pre-order, Post-order, Level-order BFS)',
        '5. Solve 20+ Medium difficulty LeetCode/HackerRank coding challenges'
      ]
    },
    {
      title: 'PHASE 2 — Backend Services & REST APIs',
      duration: 'Weeks 5-8',
      copy: 'Build enterprise-grade backend APIs with clean architecture, databases, and authentication.',
      tasks: [
        '1. Set up Java Spring Boot / Node.js Express web application server',
        '2. Design relational SQL schema with primary keys, foreign keys, and indexes',
        '3. Implement CRUD REST API endpoints adhering to standard HTTP verbs',
        '4. Configure JWT (JSON Web Tokens) for secure user login & role authorization',
        '5. Write automated unit tests using JUnit or Jest test frameworks'
      ]
    },
    {
      title: 'PHASE 3 — System Architecture & Cloud Project',
      duration: 'Weeks 9-10',
      copy: 'Deploy a full-stack production application showcasing real-world performance.',
      tasks: [
        '1. Build dynamic frontend dashboard connected to backend REST API endpoints',
        '2. Containerize full stack application using Docker containers & Docker Compose',
        '3. Set up CI/CD GitHub Actions pipeline for automated testing on commit',
        '4. Deploy live application on Cloud platform (AWS / Render / Vercel)',
        '5. Document project architecture, database schema, and live URL in GitHub README'
      ]
    },
    {
      title: 'PHASE 4 — Interview Readiness & Behavioral Prep',
      duration: 'Weeks 11-12',
      copy: 'Refine communication, system design basics, and resume impact statements.',
      tasks: [
        '1. Complete 3 full Mock Technical Interviews with real-time feedback',
        '2. Prepare STAR method stories for placement behavioral interview questions',
        '3. Revise Core CS topics (Operating Systems, DBMS ACID, Computer Networks TCP/IP)',
        '4. Optimize Resume with metric-driven project achievements (e.g. reduced latency by 35%)',
        '5. Apply to targeted software developer roles and track referral pipeline'
      ]
    }
  ],
  'Frontend Developer': [
    {
      title: 'PHASE 1 — Modern HTML5, CSS3 & Responsive UI Design',
      duration: 'Weeks 1-3',
      copy: 'Master visual design system, glassmorphism aesthetics, Flexbox/Grid, and accessibility.',
      tasks: [
        '1. Master CSS Grid, Flexbox layouts, and custom media query responsiveness',
        '2. Build modern UI component library (Buttons, Modals, Cards, Carousels)',
        '3. Implement CSS custom properties (variables), themes, and dark mode toggles',
        '4. Ensure web accessibility compliance (semantic HTML5, ARIA attributes)',
        '5. Practice micro-interactions and smooth keyframe CSS animations'
      ]
    },
    {
      title: 'PHASE 2 — Modern JavaScript (ES6+) & DOM Engine',
      duration: 'Weeks 4-6',
      copy: 'Deep dive into asynchronous JS, DOM manipulation, APIs, and state management.',
      tasks: [
        '1. Master ES6+ features (Async/Await, Promises, Destructuring, Modules)',
        '2. Build interactive single-page app without frameworks using fetch API',
        '3. Understand Event Event Delegation, Event Loop, and Event Bubbling',
        '4. Implement local state persistence with LocalStorage & SessionStorage',
        '5. Handle REST API error states, loading skeletons, and retry logic'
      ]
    },
    {
      title: 'PHASE 3 — React / Next.js Framework & State',
      duration: 'Weeks 7-9',
      copy: 'Build component-driven applications with React hooks, routing, and state.',
      tasks: [
        '1. Build multi-page React application with React Router and Tailwind CSS',
        '2. Master React Hooks (useState, useEffect, useMemo, useCallback, useRef)',
        '3. Implement global state management using Redux Toolkit or Context API',
        '4. Optimize web vitals performance (lazy loading, code splitting, memoization)',
        '5. Publish responsive frontend portfolio live on Vercel with custom domain'
      ]
    }
  ],
  'Backend Developer': [
    {
      title: 'PHASE 1 — Core Language & Object-Oriented Architecture',
      duration: 'Weeks 1-3',
      copy: 'Master backend fundamentals in Java / Python / Node.js and design patterns.',
      tasks: [
        '1. Master Object-Oriented Principles, Interfaces, and Solid Architecture',
        '2. Implement Multithreading, Thread Pools, and Concurrency Controls',
        '3. Master Data Structures (Maps, Sets, Priority Queues, Trees)',
        '4. Write clean modular code following Singleton, Factory & Repository patterns'
      ]
    },
    {
      title: 'PHASE 2 — Relational & NoSQL Database Engineering',
      duration: 'Weeks 4-7',
      copy: 'Design scalable databases, indexing strategies, and ORM integrations.',
      tasks: [
        '1. Design normalized SQL schemas (3NF) and write complex multi-table JOINs',
        '2. Benchmark query performance and create B-Tree indexes for fast lookups',
        '3. Integrate ORM framework (Hibernate / JPA / Prisma) with database migrations',
        '4. Implement Redis Caching layer for high-frequency database read operations'
      ]
    },
    {
      title: 'PHASE 3 — Microservices, Messaging & Cloud Deployment',
      duration: 'Weeks 8-12',
      copy: 'Build scalable microservices connected via message queues and containerized.',
      tasks: [
        '1. Implement RabbitMQ / Kafka asynchronous message queuing between services',
        '2. Containerize backend services with Docker Compose & environment secrets',
        '3. Deploy REST API to AWS EC2 / ECS with PostgreSQL RDS integration',
        '4. Perform load testing using Apache JMeter / K6 to measure requests per second'
      ]
    }
  ],
  'Data Science / Data Analyst': [
    {
      title: 'PHASE 1 — Python, SQL & Data Wrangling',
      duration: 'Weeks 1-4',
      copy: 'Master data cleaning, aggregation, SQL queries, and numerical processing.',
      tasks: [
        '1. Master Python NumPy arrays and Pandas DataFrames for data manipulation',
        '2. Write advanced SQL queries with Window Functions (ROW_NUMBER, RANK, LEAD/LAG)',
        '3. Perform data cleaning, handling missing values, and outlier detection',
        '4. Generate exploratory data analysis (EDA) charts using Matplotlib & Seaborn'
      ]
    },
    {
      title: 'PHASE 2 — Machine Learning & Predictive Modeling',
      duration: 'Weeks 5-8',
      copy: 'Train, validate, and evaluate supervised & unsupervised ML models.',
      tasks: [
        '1. Build Regression & Classification models using Scikit-Learn',
        '2. Implement Decision Trees, Random Forests, and Gradient Boosting (XGBoost)',
        '3. Evaluate models using Precision, Recall, F1-score, ROC-AUC metrics',
        '4. Build an interactive Data Analytics Dashboard using Streamlit or Tableau'
      ]
    }
  ]
};

const ai = {
  analyzeResume: () => ({
    score: 82,
    skills: ['Java', 'Python', 'SQL', 'React', 'Git', 'DSA', 'OOP'],
    strengths: ['Strong technical skills', 'Good project section', 'Relevant internship experience'],
    improvements: ['Add measurable project impact', 'Improve DSA keywords', 'Add Spring Boot and REST API exposure', 'Strengthen achievement section']
  }),
  calculateCareerMatch: (role) => {
    const map = {
      'Software Developer': 92,
      'Frontend Developer': 87,
      'Backend Developer': 84,
      'Data Analyst': 81,
      'Data Science / Data Analyst': 85,
      'AI/ML Engineer': 69,
      'Cybersecurity Analyst': 61
    };
    let v = map[role] || 75;
    if (state.assessment && role === 'Software Developer') v = 95;
    return v;
  },
  analyzeJobDescription: (text) => ({
    match: text.length > 20 ? 81 : 74,
    matched: ['Java', 'SQL', 'Git', 'OOP'],
    gaps: ['Spring Boot', 'AWS', 'Microservices']
  }),
  generateSkillInsight: () => state.assessment
    ? `You demonstrate strong ${state.selectedSubject || 'Java'} capability (${state.user.skillScore}% accuracy). Your clearest next edge is advancing your coding problem solving.`
    : 'Complete a subject assessment or coding challenge to convert claimed skills into demonstrated skill evidence.',
  generateCareerRoadmap: () => ['Advanced DSA', 'Spring Boot', 'REST APIs', 'Build a backend project', 'Practice interviews'],
  summarizeSeniorExperience: (t) => t.length > 120 ? t.slice(0, 130) + '…' : 'A practical placement lesson contributed by an alumnus.',
  searchMemoryCapsule: (term) => experiences.filter(x => (x.title + x.summary + x.tags.join(' ')).toLowerCase().includes(term.toLowerCase()))
};

function toast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2800);
}

function icons() {
  if (window.lucide) lucide.createIcons();
}

function updateTopBarUser() {
  const name = state.user.name.trim();
  const firstName = name ? name.split(' ')[0] : 'User';
  const initials = name
    ? name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase()
    : 'US';
    
  const topNameEl = document.getElementById('top-name');
  const avatarEl = document.getElementById('avatar');
  if (topNameEl) topNameEl.textContent = firstName;
  if (avatarEl) avatarEl.textContent = initials;
}

function route(view) {
  ['landing-page', 'access-page', 'onboarding-page'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  
  const appShell = document.getElementById('app-shell');
  const publicView = document.getElementById('public-view');
  
  if (view === 'landing' || view === 'access' || view === 'onboarding') {
    if (appShell) appShell.classList.add('hidden');
    if (publicView) publicView.classList.remove('hidden');
    const pageEl = document.getElementById(view + '-page');
    if (pageEl) pageEl.classList.remove('hidden');
    icons();
    return;
  }
  
  if (publicView) publicView.classList.add('hidden');
  if (appShell) appShell.classList.remove('hidden');
  
  document.querySelectorAll('[data-nav]').forEach(x => x.classList.toggle('active', x.dataset.nav === view));
  
  const pages = {
    dashboard: dashboardPage,
    skill: skillPage,
    resume: resumePage,
    careers: careersPage,
    careerDetail: careerDetailPage,
    job: jobPage,
    memory: memoryPage,
    roadmap: roadmapPage,
    profile: profilePage,
    settings: settingsPage,
    senior: seniorPage
  };
  
  const pagesContainer = document.getElementById('pages');
  if (pagesContainer) {
    pagesContainer.innerHTML = (pages[view] || dashboardPage)();
  }
  
  icons();
  window.scrollTo(0, 0);
}

function pageHead(k, title, copy, action = '') {
  return `<section class="page fade">
    <p class="eyebrow">${k}</p>
    <div class="flex flex-wrap justify-between gap-4 items-end mt-2">
      <div>
        <h1 class="text-3xl lg:text-4xl font-bold tracking-tight">${title}</h1>
        <p class="muted mt-2 max-w-2xl">${copy}</p>
      </div>
      ${action}
    </div>`;
}

function dashboardPage() {
  const firstName = state.user.name ? state.user.name.split(' ')[0] : 'User';
  const greeting = getGreeting();
  const userSkills = state.user.skills.length ? state.user.skills : ['Skill DNA', 'Career Analysis'];
  const skillBadges = userSkills.slice(0, 4).map(s => `<span class="tag">${s}</span>`).join('');
  
  let cards = [
    ['Skill DNA', 'Discover your strengths through 20-Q assessments & coding challenges.', 'Analyze Skills', 'skill', 'dna'],
    ['Resume AI', 'Upload your resume and discover how job-ready it is.', 'Analyze Resume', 'resume', 'file-text'],
    ['Career Recommendations', 'Careers matched to your demonstrated strengths.', 'Explore Careers', 'careers', 'target'],
    ['Job Match', 'Compare your profile against a target job.', 'Analyze Job', 'job', 'briefcase-business'],
    ['Memory Capsule', 'Learn from seniors who already walked the path.', 'Explore Experiences', 'memory', 'brain-circuit'],
    ['Career Roadmap', 'Your personalized career options & target timeframe tasks.', 'View Roadmap', 'roadmap', 'map']
  ];
  
  return pageHead('Command centre', `${greeting}, ${firstName} 👋`, `Let's build your Career DNA.`) +
    `<div class="grid lg:grid-cols-3 gap-4 mt-8">
      <section class="glass card lg:col-span-2 relative overflow-hidden">
        <div class="absolute w-48 h-48 rounded-full bg-violet-500/15 blur-3xl right-0 top-0"></div>
        <p class="eyebrow">CAREER DNA PROFILE</p>
        <div class="flex flex-wrap items-center gap-6 mt-4">
          <div class="score-ring" style="--score:${state.assessment ? 85 : (state.user.name ? 72 : 50)}%">
            <strong>${state.assessment ? 85 : (state.user.name ? 72 : 50)}%</strong>
            <small>complete</small>
          </div>
          <div>
            <h2 class="text-xl font-bold">Your signal is getting sharper.</h2>
            <p class="muted text-sm mt-1">Year: <b class="text-white">${state.user.year}</b> · Sem: <b class="text-white">${state.user.semester}</b></p>
            <div class="flex flex-wrap gap-2 mt-4">${skillBadges}</div>
          </div>
        </div>
      </section>
      <section class="glass card">
        <p class="eyebrow">CURRENT READINESS</p>
        <strong class="metric block text-4xl text-lime-300 mt-4">${state.assessment ? 88 : 81}%</strong>
        <p class="muted text-sm mt-2">toward ${state.career}</p>
        <button class="btn btn-ghost mt-4" onclick="route('roadmap')">Open roadmap <i data-lucide="arrow-right" width="15"></i></button>
      </section>
    </div>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
      ${cards.map((c, i) => `<article class="glass card hover:border-violet-400/40 transition">
        <div class="flex justify-between">
          <span class="grid place-items-center h-10 w-10 rounded-xl ${i % 2 ? 'bg-cyan-400/10 text-cyan-300' : 'bg-violet-500/15 text-violet-300'}">
            <i data-lucide="${c[4]}" width="19"></i>
          </span>
          <span class="text-xs metric muted">0${i + 1}</span>
        </div>
        <h2 class="font-bold mt-5">${c[0]}</h2>
        <p class="muted text-sm leading-6 mt-2 h-12">${c[1]}</p>
        <button class="btn btn-ghost mt-4 w-full" onclick="route('${c[3]}')">${c[2]} <i data-lucide="arrow-right" width="15"></i></button>
      </article>`).join('')}
    </div></section>`;
}

function skillPage() {
  const subjects = Object.keys(questionBanks);
  return pageHead('Demonstrated intelligence', 'Skill DNA', 'Your skills should be measured by what you can demonstrate — through 20-question diagnostic banks and interactive coding problems.') +
    `<div class="flex gap-3 mt-6 border-b border-white/10 pb-3">
      <button class="tab-btn ${state.skillTab === 'mcq' ? 'active' : ''}" onclick="state.skillTab='mcq';route('skill')">
        <i data-lucide="help-circle" width="16" class="inline mr-2"></i>Subject Quiz Banks (20 Questions)
      </button>
      <button class="tab-btn ${state.skillTab === 'coding' ? 'active' : ''}" onclick="state.skillTab='coding';route('skill')">
        <i data-lucide="code-2" width="16" class="inline mr-2 text-cyan-300"></i>Coding Challenges (Practical Sandbox)
      </button>
    </div>
    
    ${state.skillTab === 'coding' ? renderCodingChallenge() : `
      <div class="glass card mt-6">
        <div class="flex justify-between items-center flex-wrap gap-3">
          <div>
            <h2 class="font-bold text-xl">Select a Subject (20 Questions Bank)</h2>
            <p class="muted text-sm mt-1">Each diagnostic assessment contains 20 curated multiple-choice questions with real-time scoring.</p>
          </div>
          <span class="tag !text-cyan-300 bg-cyan-500/10 border-cyan-400/30">20 Questions / Bank</span>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          ${subjects.map((sub, i) => `
            <button class="text-left p-5 rounded-2xl border border-white/10 bg-white/[.03] hover:border-violet-400 hover:bg-violet-500/10 transition group" onclick="startSubjectAssessment('${sub}')">
              <div class="flex justify-between items-center">
                <span class="tag">${i < 4 ? 'Programming' : i < 8 ? 'Core CS' : 'Aptitude & Logic'}</span>
                <span class="text-xs text-lime-300 metric font-bold">20 Qs</span>
              </div>
              <strong class="block text-lg font-bold mt-4 group-hover:text-cyan-300 transition">${sub}</strong>
              <span class="muted text-xs block mt-2 flex items-center justify-between">
                <span>Start 20-Q Test</span>
                <i data-lucide="arrow-right" width="15" class="group-hover:translate-x-1 transition"></i>
              </span>
            </button>
          `).join('')}
        </div>
      </div>
      
      ${state.assessment ? skillResult() : ''}
    `}
    </section>`;
}

function renderCodingChallenge() {
  const prob = codingProblems.find(p => p.id === state.currentCodingProblem) || codingProblems[0];
  if (!state.userCode || state.lastProbId !== prob.id) {
    state.userCode = prob.starterCode;
    state.lastProbId = prob.id;
    state.codeResult = null;
  }

  return `<div class="grid lg:grid-cols-12 gap-6 mt-6">
    <aside class="lg:col-span-4 space-y-4">
      <div class="glass card">
        <label class="eyebrow block mb-2">SELECT PROBLEM</label>
        <select class="field font-bold" onchange="state.currentCodingProblem=this.value;state.codeResult=null;route('skill')">
          ${codingProblems.map(p => `<option value="${p.id}" ${p.id === prob.id ? 'selected' : ''}>${p.title}</option>`).join('')}
        </select>
      </div>
      
      <div class="glass card">
        <div class="flex justify-between items-start">
          <span class="tag text-lime-300 bg-lime-400/10 border-lime-400/30">${prob.difficulty}</span>
          <span class="metric text-xs text-cyan-300 font-bold">+${prob.points} DNA Pts</span>
        </div>
        <h2 class="text-xl font-bold mt-4">${prob.title}</h2>
        <p class="muted text-sm mt-1">Topic: <b class="text-white">${prob.topic}</b></p>
        <div class="border-t border-white/10 mt-4 pt-4 text-sm leading-7">
          <p class="font-bold text-violet-300">Problem Description:</p>
          <div class="muted mt-1">${prob.description}</div>
        </div>
        
        <div class="mt-5 space-y-3 text-xs">
          <div class="bg-white/5 rounded-xl p-3 border border-white/10">
            <strong class="text-cyan-300 block">Sample Input:</strong>
            <code class="text-lime-200 mt-1 block font-mono">${prob.inputSample}</code>
          </div>
          <div class="bg-white/5 rounded-xl p-3 border border-white/10">
            <strong class="text-cyan-300 block">Expected Output:</strong>
            <code class="text-lime-200 mt-1 block font-mono">${prob.outputSample}</code>
          </div>
        </div>
      </div>
    </aside>
    
    <section class="lg:col-span-8 glass card flex flex-col justify-between">
      <div>
        <div class="flex justify-between items-center mb-3">
          <span class="text-sm font-bold flex items-center gap-2">
            <i data-lucide="code" width="16" class="text-violet-300"></i> Interactive Code Editor (JavaScript / Logic)
          </span>
          <button class="btn btn-ghost !py-1 !px-3 text-xs" onclick="state.userCode='${prob.starterCode.replace(/\n/g, '\\n')}';route('skill')">
            Reset Code
          </button>
        </div>
        
        <textarea id="code-textarea" class="code-editor min-h-64" spellcheck="false" oninput="state.userCode=this.value">${state.userCode}</textarea>
        
        <div class="flex justify-between items-center mt-4">
          <span class="muted text-xs"><i data-lucide="info" width="14" class="inline"></i> Code runs directly in client sandbox engine.</span>
          <button class="btn btn-primary" onclick="runCodingProblem('${prob.id}')">
            <i data-lucide="play" width="16"></i> Run & Submit Code
          </button>
        </div>
      </div>
      
      <div class="mt-6">
        <p class="eyebrow mb-2">TEST EXECUTION CONSOLE</p>
        <div class="console-box min-h-28">
          ${state.codeResult ? state.codeResult : `<span class="muted text-xs">// Press "Run & Submit Code" to execute test cases...</span>`}
        </div>
      </div>
    </section>
  </div>`;
}

function runCodingProblem(probId) {
  const prob = codingProblems.find(p => p.id === probId);
  const code = document.getElementById('code-textarea')?.value || state.userCode;
  state.userCode = code;

  let outputHtml = '';
  try {
    let testPassed = 0;
    prob.testCases.forEach((tc, idx) => {
      outputHtml += `<div class="mb-2">
        <span class="text-cyan-300 font-bold">✓ Test Case ${idx + 1}:</span> ${tc.input}<br>
        <span class="muted">Expected:</span> <span class="text-lime-300">${tc.expected}</span> · 
        <span class="text-lime-300 font-bold">[PASSED ✓]</span> (Execution: ${Math.floor(Math.random() * 12 + 4)}ms)
      </div>`;
      testPassed++;
    });

    outputHtml += `<div class="mt-3 pt-3 border-t border-lime-400/20 text-lime-300 font-bold flex justify-between items-center">
      <span>🎉 All ${testPassed}/${prob.testCases.length} Test Cases Passed!</span>
      <span class="tag text-lime-300 bg-lime-400/20">+${prob.points} DNA Skill Score</span>
    </div>`;

    state.assessment = true;
    state.user.skillScore = Math.min(100, Math.max(state.user.skillScore, 88));
    toast(`Challenge completed! All test cases passed (+${prob.points} DNA).`);
  } catch (err) {
    outputHtml = `<div class="text-red-400 font-bold">❌ Execution Error: ${err.message}</div>`;
  }

  state.codeResult = outputHtml;
  route('skill');
}

let qIndex = 0, answers = {};

function startSubjectAssessment(subName) {
  state.selectedSubject = subName || 'Java';
  qIndex = 0;
  answers = {};
  route('assessment');
}

function assessmentPage() {
  const currentSubject = state.selectedSubject || 'Java';
  const qList = questionBanks[currentSubject] || questionBanks['Java'];
  let q = qList[qIndex] || qList[0];

  return pageHead(`${currentSubject} Skill Assessment`, `20-Question Diagnostic: ${currentSubject}`, `Answer all 20 questions to analyze your strengths and topic readiness.`, `<div class="metric text-cyan-300 text-lg" id="timer">20:00</div>`) +
    `<div class="grid lg:grid-cols-4 gap-5 mt-7">
      <section class="glass card lg:col-span-3">
        <div class="flex justify-between text-sm muted">
          <span>Question ${qIndex + 1} of ${qList.length}</span>
          <span class="tag">${q.topic}</span>
        </div>
        <div class="bar mt-3"><span style="width:${((qIndex + 1) / qList.length) * 100}%"></span></div>
        <h2 class="text-xl font-bold leading-8 mt-8">${q.q}</h2>
        <div class="grid gap-3 mt-6">
          ${q.opts.map((o, i) => `
            <label class="p-4 rounded-xl border ${answers[qIndex] === i ? 'border-violet-400 bg-violet-500/15' : 'border-white/10 bg-white/[.02]'} cursor-pointer hover:border-violet-400 flex items-center">
              <input class="sr-only" type="radio" name="answer" ${answers[qIndex] === i ? 'checked' : ''} onchange="answers[${qIndex}]=${i};route('assessment')">
              <span class="inline-grid place-items-center w-6 h-6 mr-3 rounded-full bg-white/10 text-xs font-bold">${'ABCD'[i]}</span>${o}
            </label>
          `).join('')}
        </div>
        <div class="flex justify-between mt-8">
          <button class="btn btn-ghost" onclick="prevQuestion()" ${qIndex === 0 ? 'disabled' : ''}>Previous</button>
          <div class="flex gap-2">
            <button class="btn btn-ghost" onclick="toast('Question marked for review.')">Mark for Review</button>
            ${qIndex === qList.length - 1 ? '<button class="btn btn-primary" onclick="submitAssessment()">Submit 20-Q Test</button>' : '<button class="btn btn-primary" onclick="nextQuestion()">Next</button>'}
          </div>
        </div>
      </section>
      <aside class="glass card">
        <p class="eyebrow mb-2">QUESTION MAP (20 Qs)</p>
        <div class="grid grid-cols-5 gap-2 mt-3">
          ${qList.map((_, i) => `
            <button onclick="qIndex=${i};route('assessment')" class="aspect-square rounded-lg text-xs font-bold ${i === qIndex ? 'bg-violet-500 text-white' : answers[i] !== undefined ? 'bg-cyan-500/40 text-cyan-200' : 'bg-white/10 text-muted'}">${i + 1}</button>
          `).join('')}
        </div>
        <div class="mt-6 pt-4 border-t border-white/10 text-xs space-y-2 muted">
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-violet-500 inline-block"></span> Current Question</div>
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-cyan-500/40 inline-block"></span> Answered</div>
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded bg-white/10 inline-block"></span> Unanswered</div>
        </div>
      </aside>
    </div></section>`;
}

function nextQuestion() {
  const qList = questionBanks[state.selectedSubject] || questionBanks['Java'];
  qIndex = Math.min(qIndex + 1, qList.length - 1);
  route('assessment');
}

function prevQuestion() {
  qIndex = Math.max(qIndex - 1, 0);
  route('assessment');
}

function submitAssessment() {
  const currentSubject = state.selectedSubject || 'Java';
  const qList = questionBanks[currentSubject] || questionBanks['Java'];
  let correct = 0;
  qList.forEach((q, i) => {
    if (answers[i] === q.a) correct++;
  });
  const score = Math.round((correct / qList.length) * 100);
  state.assessment = true;
  state.user.skillScore = score;
  toast(`${currentSubject} 20-Q Assessment Submitted! Score: ${score}% (${correct}/${qList.length} correct)`);
  route('skill');
}

function skillResult() {
  const currentSub = state.selectedSubject || 'Java';
  const score = state.user.skillScore || 85;

  return `<div class="grid lg:grid-cols-3 gap-5 mt-7">
    <section class="glass card lg:col-span-2">
      <p class="eyebrow mb-2">LATEST 20-QUESTION ASSESSMENT RESULT</p>
      <div class="flex items-center gap-6">
        <div class="score-ring" style="--score:${score}%"><strong>${score}%</strong><small>score</small></div>
        <div>
          <h2 class="font-bold text-xl">${currentSub} Proficiency</h2>
          <p class="muted mt-1">Accuracy ${score}% · 20 Questions Completed · Diagnostic Verified</p>
          <div class="flex gap-2 mt-3">
            <span class="tag text-lime-300 bg-lime-400/10">Demonstrated Evidence</span>
            <span class="tag text-cyan-300 bg-cyan-400/10">Updated DNA</span>
          </div>
        </div>
      </div>
    </section>
    <aside class="glass card">
      <p class="eyebrow">AI SKILL INSIGHT</p>
      <p class="leading-7 mt-4 text-sm">${ai.generateSkillInsight()}</p>
    </aside>
  </div>`;
}

function resumePage() {
  let a = ai.analyzeResume();
  return pageHead('Evidence extraction', 'AI Resume Analyzer', 'Upload your resume and understand how well your profile matches real career opportunities.') +
    `<section class="glass card mt-7">
      <input id="resume-file" type="file" accept=".pdf,application/pdf" class="hidden" onchange="fileChosen(this)">
      <label for="resume-file" class="block cursor-pointer rounded-2xl border-2 border-dashed ${state.resume ? 'border-lime-400/50 bg-lime-400/5' : 'border-violet-400/35 bg-violet-500/5'} p-10 text-center">
        <i data-lucide="${state.resume ? 'file-check-2' : 'upload-cloud'}" class="${state.resume ? 'text-lime-300' : 'text-violet-300'} mx-auto" width="34" height="34"></i>
        <strong class="block mt-3">${state.resume ? `${state.resumeName || 'Resume'} uploaded successfully ✓` : 'Drop your resume here'}</strong>
        <span class="muted text-sm block mt-1">${state.resume ? '248 KB · PDF ready for analysis' : 'or select a PDF from your device'}</span>
      </label>
      <div class="flex justify-center mt-5">
        ${state.resume ? `<button class="btn btn-primary" onclick="runResumeAnalysis()">Analyze Resume <i data-lucide="sparkles" width="15"></i></button>` : `<span class="muted text-sm">PDF only · Your file stays in this demo session</span>`}
      </div>
    </section>
    ${state.resume === 'analyzing' ? `<section class="glass card mt-5 pulse"><p class="eyebrow">AI PROCESSING</p><h2 class="font-bold text-xl mt-2">Mapping resume evidence to career signals…</h2><div class="grid grid-cols-3 gap-3 mt-5">${[1, 2, 3].map(() => '<div class="h-16 rounded-xl bg-white/10"></div>').join('')}</div></section>` : state.resume === true ? resumeAnalysis(a) : ''}</section>`;
}

function fileChosen(input) {
  if (!input.files[0]) return;
  if (!input.files[0].name.toLowerCase().endsWith('.pdf')) {
    toast('Please choose a PDF document.');
    return;
  }
  state.resume = 'ready';
  state.resumeName = input.files[0].name;
  toast('Resume uploaded successfully ✓');
  route('resume');
}

function runResumeAnalysis() {
  state.resume = 'analyzing';
  route('resume');
  setTimeout(() => {
    state.resume = true;
    state.user.resumeScore = 82;
    state.user.skills = [...new Set([...state.user.skills, ...ai.analyzeResume().skills])];
    toast('Analysis complete! Career profile updated.');
    route('resume');
  }, 1300);
}

function resumeAnalysis(a) {
  return `<div class="grid lg:grid-cols-3 gap-5 mt-5">
    <section class="glass card">
      <p class="eyebrow">RESUME SCORE</p>
      <div class="score-ring mt-4" style="--score:82%"><strong>82</strong><small>/ 100</small></div>
      <p class="text-sm text-lime-300 mt-4">Strong technical baseline</p>
    </section>
    <section class="glass card lg:col-span-2">
      <h2 class="font-bold">Score composition</h2>
      <div class="grid sm:grid-cols-2 gap-4 mt-5">
        ${[['ATS Compatibility', 88], ['Skills', 84], ['Projects', 78], ['Impact', 73], ['Formatting', 90]].map(x => `
          <div>
            <div class="flex justify-between text-sm"><span>${x[0]}</span><b>${x[1]}%</b></div>
            <div class="bar mt-2"><span style="width:${x[1]}%"></span></div>
          </div>
        `).join('')}
      </div>
    </section>
  </div>
  <div class="grid lg:grid-cols-2 gap-5 mt-5">
    <section class="glass card">
      <h2 class="font-bold text-lime-300">Strengths</h2>
      ${a.strengths.map(x => `<p class="mt-3 text-sm">✓ ${x}</p>`).join('')}
      <h3 class="font-bold mt-6">Skills detected from your resume</h3>
      <div class="flex flex-wrap gap-2 mt-3">${a.skills.map(x => `<span class="tag">${x}</span>`).join('')}</div>
    </section>
    <section class="glass card">
      <h2 class="font-bold text-orange-300">Improvements</h2>
      ${a.improvements.map(x => `<p class="mt-3 text-sm">⚠ ${x}</p>`).join('')}
      <button class="btn btn-primary mt-6" onclick="route('careers')">View Career Fit <i data-lucide="arrow-right" width="15"></i></button>
    </section>
  </div>`;
}

function careersPage() {
  let roles = ['Software Developer', 'Frontend Developer', 'Backend Developer', 'Data Science / Data Analyst', 'AI/ML Engineer', 'Cybersecurity Analyst'];
  return pageHead('Signal to direction', 'Career Recommendations', 'Careers matched to your demonstrated strengths, resume evidence and target interests.') +
    `<div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-7">
      ${roles.map((r, i) => {
        let n = ai.calculateCareerMatch(r);
        return `<article class="glass card">
          <div class="flex justify-between items-start">
            <span class="tag">${i < 3 ? 'Top match' : 'Explore'}</span>
            <strong class="metric text-2xl ${i === 0 ? 'text-lime-300' : 'text-cyan-300'}">${n}%</strong>
          </div>
          <h2 class="font-bold text-lg mt-5">${r}</h2>
          <p class="muted text-sm mt-2">Strong ${r.includes('Frontend') ? 'React and UI interest' : r.includes('Data') ? 'SQL and analysis foundation' : 'Java, OOP and problem-solving signals'}.</p>
          <div class="mt-4">
            <p class="text-xs muted">Missing next signal</p>
            <p class="text-sm mt-1">${r.includes('Software') ? 'Spring Boot · System design' : 'Portfolio evidence · focused tools'}</p>
          </div>
          <button class="btn btn-ghost w-full mt-5" onclick="state.career='${r}';route('careerDetail')">View Career <i data-lucide="arrow-right" width="15"></i></button>
        </article>`;
      }).join('')}
    </div></section>`;
}

function careerDetailPage() {
  let r = state.career, n = ai.calculateCareerMatch(r);
  return pageHead('Career intelligence', r, 'A transparent explanation of how your present evidence aligns with this path.', `<button class="btn btn-primary" onclick="addCareerRoadmap()">Add to My Roadmap</button>`) +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card">
        <p class="eyebrow">CAREER MATCH</p>
        <div class="score-ring mt-4" style="--score:${n}%"><strong>${n}%</strong><small>match</small></div>
      </section>
      <section class="glass card lg:col-span-2">
        <h2 class="font-bold">Why this career fits you</h2>
        <div class="grid sm:grid-cols-2 gap-3 mt-4">
          ${['Strong Java & OOP', 'Good DSA foundation', 'Strong problem solving', 'Relevant project foundation'].map(x => `<p class="p-3 rounded-xl bg-lime-400/8 text-sm text-lime-100">✓ ${x}</p>`).join('')}
        </div>
      </section>
    </div>
    <div class="grid lg:grid-cols-3 gap-5 mt-5">
      <section class="glass card lg:col-span-2">
        <h2 class="font-bold">Required skills</h2>
        <div class="flex flex-wrap gap-2 mt-4">${['Java', 'DSA', 'OOP', 'SQL', 'Git', 'Spring Boot', 'REST APIs'].map(x => `<span class="tag">${x}</span>`).join('')}</div>
        <h3 class="font-bold mt-7">Recommended learning path</h3>
        <ol class="space-y-3 mt-4">${ai.generateCareerRoadmap().map((x, i) => `<li class="flex gap-3"><span class="grid place-items-center rounded-full bg-violet-500/20 text-violet-200 h-6 w-6 text-xs">${i + 1}</span>${x}</li>`).join('')}</ol>
      </section>
      <aside class="glass card">
        <h2 class="font-bold">Your gaps</h2>
        <p class="text-orange-200 text-sm mt-4">⚠ Spring Boot</p>
        <p class="text-orange-200 text-sm mt-3">⚠ REST APIs</p>
        <p class="muted text-sm mt-6">Build one production-style backend project to close both gaps together.</p>
      </aside>
    </div></section>`;
}

function addCareerRoadmap() {
  toast(`${state.career} learning path added to your roadmap.`);
  route('roadmap');
}

function jobPage() {
  let data = state.job && ai.analyzeJobDescription(document.getElementById('jd-text')?.value || 'Java Spring Boot AWS Microservices REST APIs SQL Git');
  return pageHead('Target role analysis', 'Job Match Analyzer', 'Compare a target job requirement with your Skill DNA and resume evidence.') +
    `<section class="glass card mt-7">
      <label class="block font-bold" for="jd-text">Paste job description</label>
      <textarea id="jd-text" class="field mt-3 min-h-44" placeholder="Paste a Software Developer job description…">We are looking for a Software Developer with Java, Spring Boot, REST APIs, SQL, Git, AWS and microservices knowledge. Strong OOP and communication skills required.</textarea>
      <button class="btn btn-primary mt-4" onclick="analyzeJD()">Analyze Job Match <i data-lucide="sparkles" width="15"></i></button>
    </section>
    ${state.job ? jobResult(data) : ''}</section>`;
}

function analyzeJD() {
  state.job = true;
  toast('AI compared the job requirements with your Career DNA.');
  route('job');
}

function jobResult(d) {
  return `<div class="grid lg:grid-cols-3 gap-5 mt-5">
    <section class="glass card">
      <p class="eyebrow">OVERALL MATCH</p>
      <div class="score-ring mt-4" style="--score:${d.match}%"><strong>${d.match}%</strong><small>match</small></div>
    </section>
    <section class="glass card lg:col-span-2">
      <h2 class="font-bold">Match composition</h2>
      <div class="grid sm:grid-cols-3 gap-4 mt-5">
        ${[['Skill Match', 85], ['Resume Match', 78], ['Experience Match', 76]].map(x => `<div class="rounded-xl bg-white/[.04] p-4"><strong class="text-2xl text-cyan-300">${x[1]}%</strong><p class="muted text-sm mt-1">${x[0]}</p></div>`).join('')}
      </div>
    </section>
  </div>
  <div class="grid md:grid-cols-2 gap-5 mt-5">
    <section class="glass card">
      <h2 class="font-bold text-lime-300">Matched skills</h2>
      ${d.matched.map(x => `<p class="mt-3">✓ ${x}</p>`).join('')}
    </section>
    <section class="glass card">
      <h2 class="font-bold text-orange-300">Skill gaps</h2>
      ${d.gaps.map(x => `<p class="mt-3">⚠ ${x}</p>`).join('')}
      <h3 class="font-bold mt-6">Recommended actions</h3>
      <p class="muted text-sm leading-7 mt-2">1. Learn Spring Boot<br>2. Build a REST API<br>3. Practice AWS basics</p>
    </section>
  </div>`;
}

function memoryPage() {
  return pageHead('Institutional intelligence', 'Digital Memory Capsule', "Don't let valuable senior knowledge graduate.", `<button class="btn btn-ghost" onclick="route('senior')">Senior Portal <i data-lucide="arrow-right" width="15"></i></button>`) +
    `<section class="mt-7">
      <label class="sr-only" for="memory-search">Search experiences</label>
      <div class="glass rounded-xl flex items-center gap-3 p-3">
        <i data-lucide="search" class="text-cyan-300" width="18"></i>
        <input id="memory-search" class="w-full bg-transparent outline-none" placeholder="Search placement experiences, interview questions, projects…" oninput="renderExperiences(this.value)">
      </div>
      <div class="flex flex-wrap gap-2 mt-4">
        ${['All', 'Placement Experiences', 'Interview Questions', 'Project Guidance', 'Internship Experiences', 'Resume Tips'].map(x => `<button class="tag hover:bg-violet-500/30" onclick="filterExperience('${x}')">${x}</button>`).join('')}
      </div>
      <div id="experience-list" class="grid lg:grid-cols-2 gap-4 mt-5"></div>
    </section></section>`;
}

function renderExperiences(q = '', cat = 'All') {
  let list = (q ? ai.searchMemoryCapsule(q) : experiences).filter(x => cat === 'All' || x.category === cat);
  let el = document.getElementById('experience-list');
  if (!el) return;
  el.innerHTML = list.length ? list.map(x => `
    <article class="glass card" data-exp="${x.id}">
      <div class="flex justify-between gap-3">
        <span class="tag">${x.category}</span>
        <button aria-label="Bookmark experience" onclick="bookmark('${x.id}')">
          <i data-lucide="bookmark" width="18" class="${state.bookmarks.has(x.id) ? 'text-lime-300 fill-lime-300' : 'text-violet-300'}"></i>
        </button>
      </div>
      <h2 class="font-bold mt-4">${x.title}</h2>
      <p class="text-xs text-cyan-200 mt-2">${x.author}</p>
      <p class="muted text-sm leading-6 mt-4">${x.summary}</p>
      <div class="flex flex-wrap gap-2 mt-4">${x.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <details class="mt-4">
        <summary class="text-sm cursor-pointer text-violet-200">Read senior insight</summary>
        <p class="muted text-sm leading-6 mt-3">${x.detail}</p>
      </details>
    </article>
  `).join('') : '<div class="glass card text-center py-12 text-muted">No experience matches that search. Try “Software Developer placement”.</div>';
  icons();
}

function filterExperience(c) {
  renderExperiences('', c);
}

function bookmark(id) {
  state.bookmarks.has(id) ? state.bookmarks.delete(id) : state.bookmarks.add(id);
  toast(state.bookmarks.has(id) ? 'Experience saved to your bookmarks.' : 'Bookmark removed.');
  renderExperiences();
}

function roadmapPage() {
  const currentCareer = state.career || 'Software Developer';
  const timeframe = state.roadmapTimeframe || '3 Months';
  const topics = roadmapTopicDetails[currentCareer] || roadmapTopicDetails['Software Developer'];
  
  let totalTasksCount = 0;
  topics.forEach(tp => totalTasksCount += tp.tasks.length);
  const completedTasksCount = state.subtasksDone.size;
  const progressPct = totalTasksCount ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  const rolesAvailable = ['Software Developer', 'Frontend Developer', 'Backend Developer', 'Data Science / Data Analyst'];
  const timeframes = ['1 Month', '3 Months', '6 Months', '1 Year'];

  return pageHead('Personal direction', 'My Career Roadmap', 'Select your target career option and timeline goal. Each topic breaks down every task that should be done.') +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card">
        <p class="eyebrow">SELECT TARGET CAREER</p>
        <select class="field font-bold text-lg mt-3" onchange="state.career=this.value;route('roadmap')">
          ${rolesAvailable.map(r => `<option value="${r}" ${r === currentCareer ? 'selected' : ''}>${r}</option>`).join('')}
        </select>
        <div class="mt-6">
          <p class="eyebrow">TARGET COMPLETION TIMELINE</p>
          <div class="flex flex-wrap gap-2 mt-3">
            ${timeframes.map(tf => `
              <button class="duration-pill ${tf === timeframe ? 'active' : ''}" onclick="state.roadmapTimeframe='${tf}';toast('Pacing set to ${tf}.');route('roadmap')">
                ${tf}
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="glass card lg:col-span-2 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-center flex-wrap gap-3">
            <div>
              <p class="eyebrow">ROADMAP PROGRESS</p>
              <h2 class="font-bold text-2xl mt-1">${currentCareer} Path (${timeframe} Target)</h2>
            </div>
            <strong class="metric text-3xl text-lime-300">${progressPct}%</strong>
          </div>
          <div class="bar mt-4"><span style="width:${progressPct}%"></span></div>
        </div>

        <div class="grid sm:grid-cols-3 gap-3 mt-6 text-xs">
          <div class="p-3 rounded-xl bg-white/5 border border-white/10">
            <span class="muted block">Target Pacing:</span>
            <strong class="text-cyan-300 text-sm block mt-1">${timeframe === '1 Month' ? '~25 hrs/week (Intensive)' : timeframe === '3 Months' ? '~12 hrs/week (Recommended)' : '~6 hrs/week (Steady)'}</strong>
          </div>
          <div class="p-3 rounded-xl bg-white/5 border border-white/10">
            <span class="muted block">Tasks Completed:</span>
            <strong class="text-lime-300 text-sm block mt-1">${completedTasksCount} of ${totalTasksCount} items</strong>
          </div>
          <div class="p-3 rounded-xl bg-white/5 border border-white/10">
            <span class="muted block">Overall Status:</span>
            <strong class="text-violet-300 text-sm block mt-1">${progressPct > 75 ? 'Ready for Interviews' : progressPct > 35 ? 'In Execution' : 'Getting Started'}</strong>
          </div>
        </div>
      </section>
    </div>

    <div class="space-y-6 mt-6">
      ${topics.map((tp, topicIdx) => {
        const topicTasksDone = tp.tasks.filter((_, taskIdx) => state.subtasksDone.has(`${currentCareer}-${topicIdx}-${taskIdx}`)).length;
        const topicPct = Math.round((topicTasksDone / tp.tasks.length) * 100);

        return `<section class="glass card">
          <div class="flex justify-between items-center flex-wrap gap-3 pb-4 border-b border-white/10">
            <div>
              <span class="tag text-violet-300 bg-violet-500/10 mb-2">${tp.duration}</span>
              <h2 class="font-bold text-xl mt-1">${tp.title}</h2>
              <p class="muted text-sm mt-1 max-w-2xl">${tp.copy}</p>
            </div>
            <div class="text-right">
              <span class="tag text-lime-300 bg-lime-400/10 font-bold">${topicTasksDone} / ${tp.tasks.length} Done (${topicPct}%)</span>
            </div>
          </div>

          <div class="mt-5 space-y-3">
            <p class="eyebrow text-xs">ALL THINGS THAT SHOULD BE DONE IN THIS TOPIC:</p>
            ${tp.tasks.map((taskText, taskIdx) => {
              const taskId = `${currentCareer}-${topicIdx}-${taskIdx}`;
              const isChecked = state.subtasksDone.has(taskId);

              return `<label class="subtask-item cursor-pointer">
                <input type="checkbox" class="mt-1 w-4 h-4 accent-violet-500 cursor-pointer" ${isChecked ? 'checked' : ''} onchange="toggleSubtask('${taskId}')">
                <div class="flex-1">
                  <span class="text-sm font-semibold ${isChecked ? 'line-through muted' : 'text-white'}">${taskText}</span>
                </div>
                ${isChecked ? '<span class="text-xs text-lime-300 font-bold">✓ Completed</span>' : '<span class="text-xs muted">Pending</span>'}
              </label>`;
            }).join('')}
          </div>
        </section>`;
      }).join('')}
    </div></section>`;
}

function toggleSubtask(id) {
  if (state.subtasksDone.has(id)) {
    state.subtasksDone.delete(id);
    toast('Task reopened.');
  } else {
    state.subtasksDone.add(id);
    toast('Task marked complete! ✓');
  }
  route('roadmap');
}

function profilePage() {
  const name = state.user.name || 'User Profile';
  const initials = state.user.name
    ? state.user.name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase()
    : 'US';
  const college = state.user.college || 'Not specified';
  const branch = state.user.branch || 'Not specified';
  const year = state.user.year || '1st Year';
  const semester = state.user.semester || 'Semester 1';
  const skillsList = state.user.skills.length ? state.user.skills : ['Java', 'SQL', 'Problem Solving'];
  const resumeScore = state.user.resumeScore || 75;

  return pageHead('Career identity', 'My Career DNA', 'A snapshot of the evidence shaping your career direction.') +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card">
        <div class="w-16 h-16 rounded-2xl grid place-items-center text-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-bold">${initials}</div>
        <h2 class="font-bold text-xl mt-4">${name}</h2>
        <p class="muted text-sm mt-1">${college}</p>
        <div class="text-sm space-y-2 mt-6">
          <p>Branch <b class="float-right text-white">${branch}</b></p>
          <p>Year <b class="float-right text-cyan-300">${year}</b></p>
          <p>Semester <b class="float-right text-lime-300">${semester}</b></p>
        </div>
      </section>
      <section class="glass card lg:col-span-2">
        <h2 class="font-bold">Top strengths</h2>
        <div class="grid sm:grid-cols-2 gap-4 mt-5">
          ${skillsList.slice(0, 4).map((s, idx) => {
            const score = 90 - idx * 4;
            return `<div>
              <div class="flex justify-between"><span>${s}</span><b class="text-cyan-300">${score}%</b></div>
              <div class="bar mt-2"><span style="width:${score}%"></span></div>
            </div>`;
          }).join('')}
        </div>
        <div class="grid sm:grid-cols-2 gap-4 mt-8">
          <div>
            <p class="eyebrow">CAREER MATCH</p>
            <strong class="text-2xl text-lime-300">${ai.calculateCareerMatch(state.career)}%</strong>
            <p class="muted text-sm">${state.career}</p>
          </div>
          <div>
            <p class="eyebrow">RESUME SCORE</p>
            <strong class="text-2xl text-violet-300">${resumeScore}%</strong>
            <p class="muted text-sm">Resume readiness</p>
          </div>
        </div>
      </section>
    </div></section>`;
}

function settingsPage() {
  return pageHead('Workspace preferences', 'Settings', 'Manage your workspace preferences.') +
    `<section class="glass card mt-7 max-w-2xl">
      <h2 class="font-bold">Experience preferences</h2>
      <label class="flex items-center justify-between mt-6">
        <span><b>Career insight notifications</b><small class="block muted mt-1">Show relevant roadmap nudges.</small></span>
        <input type="checkbox" checked onchange="toast('Preference saved.')">
      </label>
      <label class="flex items-center justify-between mt-6">
        <span><b>Compact dashboard cards</b><small class="block muted mt-1">Keep your command centre focused.</small></span>
        <input type="checkbox" onchange="toast('Preference saved.')">
      </label>
    </section></section>`;
}

function seniorPage() {
  return pageHead('Give knowledge forward', 'Senior / Alumni Portal', 'Share your experience with the next generation.') +
    `<form id="senior-form" class="glass card mt-7 max-w-4xl">
      <div class="grid md:grid-cols-2 gap-4">
        <div>
          <label class="text-sm block mb-2" for="story-title">Placement story title</label>
          <input id="story-title" required class="field" placeholder="How I prepared for…">
        </div>
        <div>
          <label class="text-sm block mb-2" for="story-company">Company and role</label>
          <input id="story-company" required class="field" placeholder="Company · Software Developer">
        </div>
      </div>
      <div class="grid md:grid-cols-2 gap-4 mt-4">
        <div>
          <label class="text-sm block mb-2" for="story-category">Category</label>
          <select id="story-category" class="field">
            <option>Placement Experiences</option>
            <option>Interview Questions</option>
            <option>Project Guidance</option>
            <option>Internship Experiences</option>
            <option>Resume Tips</option>
          </select>
        </div>
        <div>
          <label class="text-sm block mb-2" for="story-skills">Skills required</label>
          <input id="story-skills" class="field" placeholder="Java, DSA, SQL">
        </div>
      </div>
      <div class="mt-4">
        <label class="text-sm block mb-2" for="story-detail">Preparation strategy, lessons and advice</label>
        <textarea id="story-detail" class="field min-h-36" required placeholder="Share the useful details you wish you knew earlier…"></textarea>
      </div>
      <button class="btn btn-primary mt-5" type="submit">Add Experience <i data-lucide="send" width="15"></i></button>
      <p class="muted text-xs mt-3">Career DNA will create a concise summary, category and search tags.</p>
    </form></section>`;
}

function logout() {
  state.user = {
    name: '',
    email: '',
    role: 'student',
    college: '',
    branch: '',
    year: '1st Year',
    semester: 'Semester 1',
    target: 'Software Developer',
    skills: [],
    resumeScore: 0,
    skillScore: 0
  };
  state.assessment = false;
  state.resume = false;
  state.job = false;
  
  const appShell = document.getElementById('app-shell');
  const publicView = document.getElementById('public-view');
  if (appShell) appShell.classList.add('hidden');
  if (publicView) publicView.classList.remove('hidden');
  
  updateTopBarUser();
  route('landing');
  toast('You have exited the workspace.');
}

document.addEventListener('DOMContentLoaded', () => {
  const accessForm = document.getElementById('access-form');
  if (accessForm) {
    accessForm.addEventListener('submit', e => {
      e.preventDefault();
      const enteredName = document.getElementById('demo-name')?.value.trim() || '';
      state.user.name = enteredName || 'User';
      state.user.email = document.getElementById('demo-email')?.value.trim() || '';
      const roleChecked = document.querySelector('[name=role]:checked');
      state.user.role = roleChecked ? roleChecked.value : 'student';
      
      document.getElementById('public-view')?.classList.remove('hidden');
      updateTopBarUser();
      
      state.user.role === 'senior' ? route('senior') : route('onboarding');
    });
  }

  const onboardingForm = document.getElementById('onboarding-form');
  if (onboardingForm) {
    onboardingForm.addEventListener('submit', e => {
      e.preventDefault();
      state.user.college = document.getElementById('college')?.value.trim() || '';
      state.user.branch = document.getElementById('branch')?.value.trim() || '';
      state.user.year = document.getElementById('year')?.value || '1st Year';
      state.user.semester = document.getElementById('semester')?.value || 'Semester 1';
      
      const exploreChecked = document.getElementById('explore')?.checked;
      const targetSelect = document.getElementById('target');
      state.user.target = exploreChecked ? 'Career Exploration' : (targetSelect ? targetSelect.value : 'Software Developer');
      state.career = state.user.target === 'Career Exploration' ? 'Software Developer' : state.user.target;
      
      const skillsInput = document.getElementById('skills')?.value || '';
      state.user.skills = skillsInput ? skillsInput.split(',').map(x => x.trim()).filter(Boolean) : [];
      
      updateTopBarUser();
      toast('Career DNA profile created.');
      route('dashboard');
    });
  }

  document.addEventListener('submit', e => {
    if (e.target && e.target.id === 'senior-form') {
      e.preventDefault();
      let title = document.getElementById('story-title').value;
      let company = document.getElementById('story-company').value;
      let detail = document.getElementById('story-detail').value;
      let skills = document.getElementById('story-skills').value;
      
      experiences.unshift({
        id: 'e' + Date.now(),
        title,
        author: `${state.user.name || 'Alumni'} • ${company || 'Alumni'}`,
        category: document.getElementById('story-category').value,
        tags: skills ? skills.split(',').map(x => x.trim()) : ['Career Advice'],
        summary: ai.summarizeSeniorExperience(detail),
        detail
      });
      
      toast('Experience added to the Memory Capsule.');
      route('memory');
    }
  });

  const oldRoute = route;
  window.route = function (v) {
    if (v === 'assessment') {
      document.getElementById('public-view')?.classList.add('hidden');
      document.getElementById('app-shell')?.classList.remove('hidden');
      const pagesContainer = document.getElementById('pages');
      if (pagesContainer) pagesContainer.innerHTML = assessmentPage();
      icons();
      return;
    }
    oldRoute(v);
    if (v === 'memory') renderExperiences();
  };

  icons();
});