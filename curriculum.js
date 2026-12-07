const curriculumByLanguage = {
  "en": [
    {
      "id": 1,
      "title": "Computer Fundamentals",
      "objective": "Trace what happens when you open, edit, and save a photo. Explain how the same bits can represent a number, a letter, or a color.",
      "topics": [
        "Hardware and software",
        "The CPU (Central Processing Unit — the processor that runs instructions), RAM (Random Access Memory — working memory for running programs), storage, and input/output devices",
        "Operating systems and applications",
        "Bits, bytes, binary, and hexadecimal",
        "Unicode, UTF-8 (Unicode Transformation Format, 8-bit — a text encoding built from 8-bit units), and RGB (Red, Green, Blue — red, green, and blue light channels) pixels",
        "Capacity, latency, and data transfer rates"
      ],
      "notes": [
        "When you open a photo, the app asks the operating system to read the file from storage. The data moves into memory so the app can decode it. The central processing unit (CPU) runs the instructions, and a graphics processor may help display the image. Saving writes the edited version back to storage. If you close the app while your changes are only in RAM, you may lose them.",
        "Each place in a binary number stands for a power of two. Read 01000001 as an unsigned integer and you get 64 + 1 = 65. Read it as ASCII (American Standard Code for Information Interchange — a character code in which 65 represents A) text and you get the letter A. One byte has eight bits, so it has 256 possible patterns. UTF-8 uses one to four bytes for each Unicode code point. Counting letters on the screen can therefore give a different result from counting bytes in a file.",
        "A pixel is one colored square. A 2 × 2 picture has two rows of two squares, or four pixels. In 8-bit RGB, each pixel stores three numbers from 0 to 255 for red, green, and blue light. A yellow pixel (255, 255, 0) uses one byte for each number, including zero. That is 3 bytes for yellow and 3 + 3 + 3 + 3 = 12 bytes for all four raw pixels. Add one column and you have 3 × 2 = 6 pixels, or 18 bytes.",
        "A 100 × 100 RGB image with eight bits per color channel needs 100 × 100 × 3 = 30,000 bytes for its raw pixels. Compression and file information affect the size on disk. One MB (megabyte — a unit equal to 1,000,000 bytes) is 1,000,000 bytes. One MiB (mebibyte — a unit equal to 1,048,576 bytes) is 1,048,576 bytes. Latency tells you how long you wait for an operation. Bandwidth tells you how much data can move per unit of time."
      ],
      "exercise": "Open your system information and record the CPU model, RAM size, and storage capacity. Check memory use before and after opening a large image. Identify the parts in a teardown photo of your model or in a powered-off practice computer. Create two UTF-8 files without a final newline. Put A in one and the single character ế in the other, then compare their byte counts.",
      "project": "Create a one-page computer profile with a parts diagram, your measurements, and the path a photo takes through the machine. Compare your predicted raw image size with the actual file size. Give one possible reason for the difference.",
      "mastery": "Predict the raw size of a 1920 × 1080 RGBA (Red, Green, Blue, Alpha — color channels plus an alpha channel for opacity) image with eight bits per channel. Check it with a short program. Time several reads of the same file and explain how a cache might affect the results. Identify one conclusion the measurements cannot support. Move on if you can explain your steps and back them up with measurements.",
      "outcome": "Read a computer's specifications, estimate raw data size, and point to where the data lives at each step.",
      "assessment": "Convert 13 to binary (1101) and explain the four place values. Show why the RGBA example needs 8,294,400 bytes. On your diagram, point to the step that saves the image to persistent storage. Give one reason the file size can differ from the raw pixel size.",
      "teaching": [
        "Slides · Show an SSD (Solid-State Drive — a drive that stores data in solid-state memory), RAM, and a CPU side by side. Draw SSD → RAM ↔ CPU and ask learners to trace a photo as it opens. Add an arrow from RAM to the SSD when the user saves.",
        "Class activity · Label four cards 8, 4, 2, and 1. Turn cards on or off to show 5, 10, and 13. Read the pattern your partner makes.",
        "Quiz · How many bytes do the pixels of a 2 × 2 RGB image need at one byte per channel? Answer: 12 bytes, from four pixels with three channels each."
      ],
      "resources": [
        [
          "Beginner · Watch CS50x Week 0 through the section on how bits represent numbers, letters, and images.",
          "https://cs50.harvard.edu/x/"
        ],
        [
          "Go deeper · In Nand2Tetris Project 1, build NOT and AND gates from NAND gates. Test every input combination.",
          "https://www.nand2tetris.org/project01"
        ]
      ],
      "stage": 0,
      "deps": [],
      "hours": [
        10,
        4
      ],
      "level": "Introductory",
      "label": "Computers & Information",
      "abbreviations": [
        "ASCII · American Standard Code for Information Interchange — a character code in which 65 represents A",
        "CPU · Central Processing Unit — the processor that runs instructions",
        "MB · megabyte — a unit equal to 1,000,000 bytes",
        "MiB · mebibyte — a unit equal to 1,048,576 bytes",
        "RAM · Random Access Memory — working memory for running programs",
        "RGB · Red, Green, Blue — red, green, and blue light channels",
        "RGBA · Red, Green, Blue, Alpha — color channels plus an alpha channel for opacity",
        "SSD · Solid-State Drive — a drive that stores data in solid-state memory",
        "UTF-8 · Unicode Transformation Format, 8-bit — a text encoding built from 8-bit units"
      ]
    },
    {
      "id": 2,
      "title": "Computational Thinking & Programming",
      "objective": "Turn a written request into an algorithm with clear inputs, outputs, and edge cases. Implement it in Python and check the results against answers you worked out by hand.",
      "topics": [
        "Breaking a problem into parts and choosing which details matter",
        "Pseudocode and flowcharts",
        "Variables, types, conditions, and loops",
        "Functions and variable scope",
        "Lists, dictionaries, and strings",
        "JSON (JavaScript Object Notation — a text format for storing or exchanging data) files, exceptions, debugging, and testing"
      ],
      "notes": [
        "Start with a small example you can solve by hand. To list unfinished tasks, take a list where each task has an ID (identifier — a value that identifies an item), a name, and a status. Visit each task and keep it if it is unfinished. After each step, the result should contain exactly the unfinished tasks you have visited. This rule helps you check the loop even when the input is empty.",
        "Act out the loop with three tasks. Task 11 is unfinished, 12 is done, and 13 is unfinished. Start with []. After task 11 the result is [11]. Task 12 is done, so the result stays [11]. Task 13 adds its ID, giving [11, 13]. Return the result after visiting every task. Returning on the first pass would leave out task 13.",
        "Python variables refer to objects. If a is a list and you write b = a, adding an item to b changes the list seen through a as well. A function that builds a new result list can leave the input alone. Give each function one job, such as filtering tasks, reading a file, or showing results. This makes the logic easy to test with a small example.",
        "Decide how to handle three cases before writing the file code. A missing file can mean this is the first run. A valid empty list means there are no tasks yet. If the JSON is damaged, report the error and keep the file so the user can repair it. Save data in one run and open it in another to check that it lasts."
      ],
      "exercise": "Draw a flowchart for completing a task. Trace it with an empty list, a valid ID, and a missing ID. Write a function that filters unfinished tasks. Predict each output, then run the function. Add a test that checks the input is still the same after filtering.",
      "project": "Build a command-line task manager that can add tasks, list them, and mark them complete by a stable ID. Save the tasks as JSON between runs. Write an example that lets a classmate create two tasks with the same name, finish just one, and reopen the list.",
      "mastery": "Use an earlier Python or Java project as your starting test. Separate the task rules from the file operations. Reproduce a state bug with a test and keep that test to catch the bug if it returns. Design a save operation that writes a temporary file and then replaces the original on the same file system. Explain what the user will find if the program stops halfway through. Skip syntax practice if your existing work shows these skills.",
      "outcome": "Build a small program that saves data, interpret errors while it runs, and turn a behavior requirement into a repeatable test.",
      "assessment": "Demonstrate all three commands across two runs. Check an empty list, duplicate names, and a missing ID. Damage a copy of the data file. Verify that the program reports the error and preserves that copy. Explain when the task search loop stops.",
      "teaching": [
        "Slides · Write three tasks on cards with different IDs. Draw a decision diamond labeled “Done?” with branches for keeping or skipping a card. Place the result cards beside three lines of loop pseudocode.",
        "Class activity · One partner plays the computer while the other reads the filtering instructions. Swap roles and try an empty list before running Python.",
        "Quiz · Two tasks have the same name and different IDs. Which one might a function update if it searches by name? Answer: it depends on the search order. A unique ID lets the caller choose exactly one."
      ],
      "resources": [
        [
          "Beginner · In CS50P, practice functions, conditions, and loops. Use Unit Tests and File I/O (Input/Output — reading input and writing output) for the project.",
          "https://cs50.harvard.edu/python/"
        ],
        [
          "Go deeper · Compare your command-line design with Data Structures, Input and Output, and Errors and Exceptions in the Python Tutorial.",
          "https://docs.python.org/3/tutorial/"
        ]
      ],
      "stage": 0,
      "deps": [
        1
      ],
      "hours": [
        32,
        8
      ],
      "level": "Introductory",
      "label": "Problem Solving & Programming",
      "abbreviations": [
        "I/O · Input/Output — reading input and writing output",
        "ID · identifier — a value that identifies an item",
        "JSON · JavaScript Object Notation — a text format for storing or exchanging data"
      ]
    },
    {
      "id": 3,
      "title": "Mathematics for CS",
      "objective": "Write true-or-false conditions using logic, prove a claim about discrete objects, and use probability or linear algebra to model a small decision.",
      "topics": [
        "Statements, quantifiers, and truth tables",
        "Sets, relations, and functions",
        "Counting, induction, and counterexamples",
        "Graphs and prerequisite relationships",
        "Conditional probability, independence, and expected value",
        "Vectors, dot products, and matrix multiplication"
      ],
      "notes": [
        "Let P be the set of prerequisites and D the set of completed modules. A module is available if P ⊆ D, meaning every item in P is also in D. If P is empty, any D meets the rule. The opposite of “all prerequisites are complete” is “at least one prerequisite is missing.” Mixing up “all” and “any” could unlock a module after just one requirement is met.",
        "Suppose A takes 2 hours for 3 points, and B takes 3 hours for 4 points. Taking both uses 2 + 3 = 5 hours and earns 3 + 4 = 7 points. That makes the schedule feasible under a five-hour limit. To show it is optimal, compare it with all other feasible schedules. For example, A and C earn 9 points but take 6 hours, so rule that schedule out before comparing scores.",
        "A proof by induction needs a starting case and a step. The empty set has one subset. Add a new item to a set of n items. For each old subset you now have two choices: include the new item or leave it out. The count doubles from 2ⁿ to 2⁽ⁿ⁺¹⁾. Small examples suggest the pattern. The induction step proves it for every nonnegative integer n.",
        "Pick one of four flashcards at random, with each card equally likely. Two are math cards and two are networking cards. Once you know you drew a math card, only two possibilities remain. If you reviewed one math card, the chance you reviewed the card you drew is 1/2. To find expected study time, multiply each possible duration by its probability and add the results. Expected times for several activities add together even when the activities depend on each other.",
        "The vector x = (1, 0, 1) selects the first and third sessions. If their durations are given by h = (2, 3, 4), the dot product h·x is 6 hours. Put several rows into a matrix A and Ax can calculate hours, cost, and other resource use at once. Use the same unit for all terms you add within a row."
      ],
      "exercise": "Build a truth table for completing both A and B. List all subsets of three sessions and check the count by induction. Make a table of reviewed cards by subject and use it to calculate a conditional probability. Multiply a 2 × 3 matrix by a session selection vector by hand.",
      "project": "Plan a review schedule with five hours available. Three sessions take (2, 3, 4) hours and are worth (3, 4, 6) points. List all eight subsets and calculate hours and points for each. Show every feasible schedule and the one with the most points. Check your hand calculations against a Python program.",
      "mastery": "Model the schedule with binary variables. If session j requires session i, use xⱼ ≤ xᵢ. Check your mixed-integer linear programming (MILP) model by listing every choice for a small example. Then try large neighborhood search (LNS) on a larger example. Record the feasible solution, runtime, random seed, and any bound. Claim an optimum only if the bound proves it or you have checked every choice.",
      "outcome": "Express a requirement in symbols, disprove a false claim with a counterexample, and explain the meaning of each coefficient in a decision model.",
      "assessment": "Prove there are eight subsets of three sessions. Show that the first two sessions earn seven points in five hours. Use your table to prove this is optimal. Write the unlock rule for two prerequisites and give a counterexample to replacing AND with OR. Explain the denominator in your conditional probability calculation.",
      "teaching": [
        "Slides · Draw sets for required and completed modules. Lay out cards for sessions of 2, 3, and 4 hours. Use three on/off boxes to select cards and add the hours.",
        "Class activity · Divide the eight possible schedules among small groups. Record hours and points in one table. Explain how you know every choice is present.",
        "Quiz · If B requires A, does xB = 0 force xA = 0? Answer: no. The rule xB ≤ xA allows (xA, xB) = (1, 0)."
      ],
      "resources": [
        [
          "Beginner · In the MIT (Massachusetts Institute of Technology — a university that publishes open course materials) 6.042J open textbook, work through examples on statements, sets, counting, and probability.",
          "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
        ],
        [
          "Go deeper · Study systems of equations and matrix multiplication in MIT 18.06SC Unit I. Explain what each row in your schedule model measures.",
          "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"
        ]
      ],
      "stage": 0,
      "deps": [
        2
      ],
      "hours": [
        40,
        24
      ],
      "level": "Intermediate",
      "label": "Math for Computer Science",
      "abbreviations": [
        "LNS · Large Neighborhood Search — a search that reconsiders a group of choices at a time",
        "MILP · Mixed-Integer Linear Programming — linear optimization with integer decisions",
        "MIT · Massachusetts Institute of Technology — a university that publishes open course materials"
      ]
    },
    {
      "id": 4,
      "title": "Data Structures & Algorithms",
      "objective": "Choose a data structure based on the operations you need. Explain why your algorithm works and predict how its cost changes as the input grows.",
      "topics": [
        "Arrays and linked lists: the cost of reading, inserting, and deleting items",
        "Stacks, queues, hash tables, collisions, and load factor",
        "Search trees, heaps, graphs, breadth-first search (BFS), and depth-first search (DFS)",
        "Sorting, binary search, and loop invariants",
        "Greedy algorithms, dynamic programming, and counterexamples",
        "Time and space complexity, worst-case cost, and amortized cost"
      ],
      "notes": [
        "An array lets you calculate an item's address from its index. Inserting at the front of a packed array means shifting the remaining items. In a linked list, inserting takes only a few link changes once you have found the position. Finding it can take a walk through the entire list. Include that search when comparing costs.",
        "A stack removes the newest item first, which helps when you need to retrace your steps. A queue removes the oldest item first. BFS uses a queue to visit a graph one layer at a time. With adjacency lists and a visited mark set when each vertex enters the queue, BFS takes O(V + E) time for V vertices and E edges. In an unweighted graph, it finds a path with the fewest edges.",
        "A hash function narrows the search to a bucket. When keys collide, the program must compare keys within that bucket. An expected lookup cost of O(1) depends on a good spread of keys and a suitable load factor. A balanced search tree supports range queries and keeps lookup time at O(log n).",
        "A greedy algorithm makes choices it never takes back. You need a reason each choice is safe. To make 6 with coins worth 1, 3, and 4, taking the largest first uses three coins. Two 3s are enough. Dynamic programming starts with d[0] = 0. For each sum s, try each coin c ≤ s that leaves a reachable sum. Set d[s] to the smallest 1 + d[s − c]. For k coin values and integer target S, this takes O(kS) time and O(S) space."
      ],
      "exercise": "Trace a stack and a queue on paper. Use a hash table to count how often items occur. Implement binary search on a sorted list. Test an empty list, repeated keys, a missing key, and keys at both ends. Count comparisons as you double the input size.",
      "project": "Build a route finder that uses the fewest hops between classrooms. Read an edge list, build adjacency lists, and record each vertex's parent during BFS. Use the parents to print a route. Submit a map, your code, and tests for a trip to the same room, a cycle, and an unreachable room.",
      "mastery": "Design two solutions to the same scheduling or coin-change problem. Find an input where a shortcut fails. Compare both solutions with exhaustive search on small examples. Identify inputs for which each approach is worth using. Report time, memory, input sizes, and the limits of your conclusion.",
      "outcome": "Turn a problem description into a model, implement and test a solution, and explain which assumptions make it correct.",
      "assessment": "Recover a shortest path on a new graph using BFS. Explain what the visited set does and derive the time bound by counting vertex and edge visits. For mastery, change one assumption and show why the old solution can lose its guarantee.",
      "teaching": [
        "Slides · Draw A–B–D and A–C–E–D. Color the layers starting at A. Follow the parent links back from D to A.",
        "Pair activity · One person holds vertex cards in a queue. The other records which vertices have been seen. Add edge B–C. Explain why each vertex still enters the queue only once.",
        "Quiz · If edges have different travel times, does BFS guarantee the fastest trip? Answer: BFS minimizes the number of edges. Two fast edges can take less time than one slow edge."
      ],
      "resources": [
        [
          "Beginner · Watch the Algorithms and Data Structures weeks of CS50x. Trace one search yourself.",
          "https://cs50.harvard.edu/x/"
        ],
        [
          "Go deeper · Try the graph search and dynamic programming exercises in MIT (Massachusetts Institute of Technology — a university that publishes open course materials) 6.006 before checking the solutions.",
          "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
        ]
      ],
      "stage": 1,
      "deps": [
        2,
        3
      ],
      "hours": [
        48,
        32
      ],
      "level": "Intermediate",
      "label": "Data Structures & Algorithms",
      "abbreviations": [
        "BFS · Breadth-First Search — graph search that visits one layer at a time",
        "DFS · Depth-First Search — graph search that follows one branch before backtracking",
        "MIT · Massachusetts Institute of Technology — a university that publishes open course materials"
      ]
    },
    {
      "id": 5,
      "title": "Computer Architecture & Operating Systems",
      "objective": "Trace a machine instruction as it changes a register. Explain how an operating system shares CPU (Central Processing Unit — the processor that runs instructions) time, protects memory, and stores data.",
      "topics": [
        "Logic gates, adders, the arithmetic logic unit (ALU), registers, and the instruction cycle",
        "Instruction sets, assembly language, machine code, cache, and RAM (Random Access Memory — working memory for running programs)",
        "The kernel, system calls, processes, threads, and scheduling",
        "Virtual addresses, paging, page faults, and resident memory",
        "File systems, files, directories, buffers, and durable writes",
        "Concurrency, race conditions, mutexes, and deadlocks"
      ],
      "notes": [
        "A logic gate transforms input bits according to a truth table. A circuit such as an ALU computes a result from its current inputs. A register holds a value across clock cycles. In a simple CPU, the program counter points to the instruction to fetch. The control unit decodes it and selects a path for the data. The CPU then updates registers or memory.",
        "A process has its own virtual address space and resources managed by the kernel, the core of the operating system. Threads in one process share data, but each has its own stack and execution state. A system call lets a program ask the kernel to do work, such as reading a file or creating a process, within its permissions.",
        "A page table maps virtual pages to physical memory frames. If a page is missing, a page fault lets the kernel allocate a frame or load the data. Resident set size (RSS) measures memory currently in RAM. Virtual size can include space the process has only reserved. A file write can also sit in a buffer. To promise that saved data will survive a failure, an app must account for how it flushes writes and what the storage system guarantees.",
        "Two threads increasing the same variable can both read the same old value and write back the same result. One increase is lost. A mutex is a lock that can protect the whole read–change–write sequence. Threads that take several locks in different orders can wait for each other forever. Using a consistent order prevents this circular wait."
      ],
      "exercise": "On Linux or in a Linux virtual machine, run sleep 60 in the background. Use ps to find its process ID (identifier — a value that identifies an item) (PID (Process Identifier — a process identifier)), parent ID (PPID (Parent Process Identifier — the identifier of the parent process)), and state. In a Python program, compare RSS before and after allocating and keeping a 16 MiB (mebibyte — a unit equal to 1,048,576 bytes) bytearray, then pause the program. Create a file, read it after the writer exits, and draw the layers involved.",
      "project": "Create an observation log for a local process. Record the launch command, parent and child processes, RSS, and open files listed in /proc/PID/fd for your process. Draw the path of a file write and predict what will remain after the process exits.",
      "mastery": "Build a multithreaded counter in Java or C++. Write one version with a mutex and another with an atomic integer. Compare the final counts with the expected number of increases. Measure what happens as you add threads. Explain how competition for shared data can slow the program down. Trace a short Hack assembly program by hand to connect addition with a register update.",
      "outcome": "Use measurements to distinguish a busy CPU from memory pressure. Draw the boundary between a user program and the kernel. Identify the data threads share.",
      "assessment": "Predict the state of a sleeping process, explain the difference between virtual size and RSS, and draw an order of thread operations that loses an update. For mastery, use measurements to defend your choice of synchronization and identify one limit of the experiment.",
      "teaching": [
        "Slides · Draw LOAD, ADD, and STORE beside three memory cells. Show two threads reading a cell that holds 4. Circle the three steps the lock must protect.",
        "Class activity · Two learners act as threads. Both read the number on the board, add one on paper, and take turns writing the result. Repeat with a lock card. Only its holder may do the three steps.",
        "Quiz · Two threads read 4 and each writes 5. How much did the counter increase? Answer: one. The second write stores the same result as the first."
      ],
      "resources": [
        [
          "Beginner · In Nand2Tetris Project 4, use the CPU Emulator to watch the registers change one instruction at a time.",
          "https://www.nand2tetris.org/project04"
        ],
        [
          "Go deeper · Read the OSTEP (Operating Systems: Three Easy Pieces — an operating systems textbook) chapters on processes, address spaces, locks, and file system implementation. Try the chapter simulations.",
          "https://pages.cs.wisc.edu/~remzi/OSTEP/"
        ]
      ],
      "stage": 1,
      "deps": [
        1,
        2
      ],
      "hours": [
        40,
        32
      ],
      "level": "Intermediate",
      "label": "Architecture & Operating Systems",
      "abbreviations": [
        "ALU · Arithmetic Logic Unit — the unit that computes arithmetic and logical operations",
        "CPU · Central Processing Unit — the processor that runs instructions",
        "ID · identifier — a value that identifies an item",
        "MiB · mebibyte — a unit equal to 1,048,576 bytes",
        "OSTEP · Operating Systems: Three Easy Pieces — an operating systems textbook",
        "PID · Process Identifier — a process identifier",
        "PPID · Parent Process Identifier — the identifier of the parent process",
        "RAM · Random Access Memory — working memory for running programs",
        "RSS · Resident Set Size — the amount of a process's memory currently in physical memory"
      ]
    },
    {
      "id": 6,
      "title": "Computer Networks & Internet",
      "objective": "Trace a web request across a local network and the Internet. Calculate network addresses and identify which layer to check when a connection fails.",
      "topics": [
        "OSI (Open Systems Interconnection — a seven-layer reference model for networking) and TCP (Transmission Control Protocol — a protocol for reliable, ordered byte streams)/IP (Internet Protocol — the protocol for addressing and routing packets) layers and how they wrap data",
        "Ethernet, MAC (Media Access Control — in networking, a MAC address identifies a link-layer interface) addresses, ARP (Address Resolution Protocol — a protocol for looking up a local link-layer address), switches, and routers",
        "IPv4 (Internet Protocol version 4 — the version of IP with 32-bit addresses), subnet masks, CIDR (Classless Inter-Domain Routing — addressing and routing using network prefixes such as /26) prefixes, gateways, and DHCP (Dynamic Host Configuration Protocol — a protocol that gives hosts their network settings)",
        "IP, TCP, UDP (User Datagram Protocol — a protocol for sending individual datagrams), ports, and sockets",
        "DNS (Domain Name System — the system that looks up records for domain names), HTTP (Hypertext Transfer Protocol — the web request and response protocol), HTTPS (Hypertext Transfer Protocol Secure — HTTP over a connection secured by TLS), and TLS (Transport Layer Security — a protocol for securing a connection)",
        "Secure connections, certificate checks, and service access controls"
      ],
      "notes": [
        "Each network layer wraps the data it receives. On a local Ethernet network, a switch forwards frames using MAC addresses. A router chooses the next hop using the destination IP prefix. A new frame usually carries the packet after each router hop. The OSI model gives names to these functions. TCP/IP describes the protocols you actually use.",
        "In 192.168.10.0/26, the first 26 bits are the network prefix. The remaining six bits allow 64 addresses. Here .0 identifies the network, .63 is the broadcast address, and ordinary hosts can use .1 through .62. The prefix tells a host whether to send directly or use its gateway. When a host joins, DHCP can supply its address, prefix length, gateway, and DNS server.",
        "DNS looks up records for a name. A and AAAA records give IP addresses. For HTTPS over HTTP/1.1 or HTTP/2, the client opens a TCP connection and uses TLS to check the server's certificate and protect the data. HTTP/3 uses QUIC over UDP. An HTTP 404 means the client received an application-level response.",
        "A request takes time to resolve a name, connect, transfer data, and process it. A second visit may reuse a DNS result, an existing connection, or cached content. To investigate the cause, keep the URL (Uniform Resource Locator — the address of a resource such as a web page) and network conditions the same. Record the cache settings and compare the timing charts in your browser's developer tools."
      ],
      "exercise": "Split 192.168.10.0/24 into four /26 subnets. Give the network address, broadcast address, and one valid gateway for each. Open a web page and use the browser's Network panel to record its URL, status code, protocol, and response wait time.",
      "project": "Draw and build two local networks in a simulator. Connect them with a router and use one switch per network. Put a client at 192.168.10.2/26 and a web server at 192.168.10.66/26. Assign the router interfaces .1 and .65. Give each machine a gateway in its own subnet. Open the page from the client and save the address table and test results.",
      "mastery": "On your own service, measure DNS time, connection time, and the wait for the first byte. Compare at least five visits and record the cache conditions. Describe the destination addresses or names used by the switch, router, and application at each step. Use your results to choose where to improve performance.",
      "outcome": "Plan addresses for a small network, connect two subnets, and explain test results layer by layer.",
      "assessment": "Give the correct host ranges for all four subnets. Have a partner rebuild the network from your notes. If the server works by IP but the name fails to resolve, choose a DNS check and explain why you would start there.",
      "teaching": [
        "Slides · Draw laptop – switch – router – switch – server. Label the final destination IP on the packet and the next hop's MAC on the frame. Redraw the frame after the router.",
        "Class activity · Put one envelope inside another. Change the outer recipient at each hop and keep the inner destination label. Match the labels to addresses on your network diagram.",
        "Quiz · When 192.168.10.2/26 sends to .66, whose MAC address does it look up with ARP? Answer: its local gateway's MAC address, because .66 is on the next subnet."
      ],
      "resources": [
        [
          "Beginner · Read MDN (Mozilla Developer Network — the original name of the MDN Web Docs reference)'s How does the Internet work? Draw the route between two networks.",
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"
        ],
        [
          "Go deeper · Use Kurose and Ross's online lectures, interactive subnet exercises, and Wireshark labs with sample traces.",
          "https://gaia.cs.umass.edu/kurose_ross/"
        ]
      ],
      "stage": 1,
      "deps": [
        5
      ],
      "hours": [
        30,
        24
      ],
      "level": "Intermediate",
      "label": "Networks & the Internet",
      "abbreviations": [
        "ARP · Address Resolution Protocol — a protocol for looking up a local link-layer address",
        "CIDR · Classless Inter-Domain Routing — addressing and routing using network prefixes such as /26",
        "DHCP · Dynamic Host Configuration Protocol — a protocol that gives hosts their network settings",
        "DNS · Domain Name System — the system that looks up records for domain names",
        "HTTP · Hypertext Transfer Protocol — the web request and response protocol",
        "HTTPS · Hypertext Transfer Protocol Secure — HTTP over a connection secured by TLS",
        "IP · Internet Protocol — the protocol for addressing and routing packets",
        "IPv4 · Internet Protocol version 4 — the version of IP with 32-bit addresses",
        "MAC · Media Access Control — in networking, a MAC address identifies a link-layer interface",
        "MDN · Mozilla Developer Network — the original name of the MDN Web Docs reference",
        "OSI · Open Systems Interconnection — a seven-layer reference model for networking",
        "TCP · Transmission Control Protocol — a protocol for reliable, ordered byte streams",
        "TLS · Transport Layer Security — a protocol for securing a connection",
        "UDP · User Datagram Protocol — a protocol for sending individual datagrams",
        "URL · Uniform Resource Locator — the address of a resource such as a web page"
      ]
    },
    {
      "id": 7,
      "title": "Database & Data Management",
      "objective": "Turn business rules into a data model, keep those rules true during simultaneous updates, and read a query execution plan.",
      "topics": [
        "Entity-relationship diagrams (ERDs (Entity–Relationship Diagram — a diagram of entities and their relationships)), entities, relationship counts, primary keys, and foreign keys",
        "SQL (Structured Query Language — a language for working with relational data), JOIN, GROUP BY, NULL, and constraints",
        "Functional dependencies, normalization, and update problems",
        "B-tree indexes, selectivity, and EXPLAIN",
        "Transactions, ACID (Atomicity, Consistency, Isolation, Durability — four properties of database transactions), isolation levels, and recovery",
        "NoSQL (Not Only SQL — a family of data systems including document and key-value stores), document models, embedding, and references"
      ],
      "notes": [
        "An enrollment row links a learner to a class. A combined key (learner_id, class_id) prevents duplicate enrollments. Copying the learner's name onto every row would mean updating several copies when it changes. Put the name in a Learner table and refer to it with a foreign key. A JOIN brings the related rows back together.",
        "A B-tree index keeps keys in order, which helps the database find values or ranges. If a query needs most rows, reading the table in order can cost less than many index lookups. An index also uses storage and adds work to writes. Check the scan type, estimated rows, and actual rows to explain a plan.",
        "A transaction groups changes into one unit. It can commit them or roll them back. ACID describes four properties. Atomicity makes the changes take effect together. Consistency relies on constraints and correct business rules. Isolation controls how simultaneous transactions interact. Durability protects committed changes according to the database and storage settings.",
        "A document database can embed data you often read together, such as the lines of an order. When several documents hold the same information, decide which copy to update first and how to keep the others in sync. Use size, update frequency, and common queries to choose between embedding data and storing a reference."
      ],
      "exercise": "Create tables for learners, classes, and enrollments. Count learners in every class, including empty classes. Use LEFT JOIN and count the learner key on the enrollment side. Try a duplicate enrollment and an invalid foreign key to test the constraints.",
      "project": "Design a class enrollment database with limited seats. Submit an ERD, table definitions, sample data, and a report of remaining seats. In a transaction, reduce the seat count with an UPDATE that requires seats > 0. Insert the enrollment only if exactly one row was updated. Roll back the whole transaction if enrollment fails.",
      "mastery": "Use two SQL sessions to claim the last seat at the same time. Record a timeline, then check seats and enrollments. Create a large dataset with unevenly distributed values. Compare EXPLAIN ANALYZE for a SELECT before and after adding an index. Explain why the optimizer might still scan the table.",
      "outcome": "Create a schema with constraints, write a report with a JOIN, preserve the seat count, and use an execution plan to decide whether an index helps.",
      "assessment": "Check that the report includes empty classes, a duplicate enrollment never takes a seat, and only one of two simultaneous requests gets the last seat. For mastery, explain what keeps these rules true and what your new index costs on writes.",
      "teaching": [
        "Slides · Draw two learners and two classes. Use an enrollment card to link each pair that belongs together. Arrange the cards into a table with two foreign-key columns.",
        "Class activity · Use one ticket for the last seat. Let two people both read “one seat left” and then record their enrollments. Repeat with one person at a time checking and taking the ticket in a single turn.",
        "Quiz · After a LEFT JOIN, what does COUNT(enrollment.learner_id) return for a class with no enrollments? Answer: zero. The added row has NULL on the enrollment side, and COUNT of a column skips NULL."
      ],
      "resources": [
        [
          "Beginner · Work through tables, joins, aggregates, foreign keys, and transactions in the PostgreSQL Tutorial.",
          "https://www.postgresql.org/docs/current/tutorial.html"
        ],
        [
          "Go deeper · After your SQL project runs, study indexes, query planning, and concurrency control in CMU (Carnegie Mellon University — a university offering the database systems course) 15-445.",
          "https://15445.courses.cs.cmu.edu/"
        ]
      ],
      "stage": 1,
      "deps": [
        4
      ],
      "hours": [
        32,
        28
      ],
      "level": "Intermediate",
      "label": "Databases",
      "abbreviations": [
        "ACID · Atomicity, Consistency, Isolation, Durability — four properties of database transactions",
        "CMU · Carnegie Mellon University — a university offering the database systems course",
        "ERD · Entity–Relationship Diagram — a diagram of entities and their relationships",
        "NoSQL · Not Only SQL — a family of data systems including document and key-value stores",
        "SQL · Structured Query Language — a language for working with relational data"
      ]
    },
    {
      "id": 8,
      "title": "Software Engineering",
      "objective": "Turn the rule “people can manage only their own tasks” into an API (Application Programming Interface — an interface that lets programs call each other's functions) contract, rules in your code, and tests you can run again.",
      "topics": [
        "Object-oriented programming (OOP), encapsulation, and rules an object must always satisfy",
        "SOLID (Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — five principles for designing objects and their interfaces) principles, separate responsibilities, and the Strategy design pattern",
        "UML (Unified Modeling Language — a modeling language for class and sequence diagrams) class diagrams and sequence diagrams",
        "Git, feature branches, code review, and integration",
        "REST (Representational State Transfer — an architectural style for services built around resources) APIs, input checks, authentication, and authorization",
        "Unit, integration, and end-to-end tests"
      ],
      "notes": [
        "Start with an invariant: a rule that must stay true. For example, a completed task must have a completion time. A complete() method can update the status and time together. Let the task class own this rule. The HTTP (Hypertext Transfer Protocol — the web request and response protocol) handler can translate JSON (JavaScript Object Notation — a text format for storing or exchanging data) into a method call. You can then test the rule without starting a server.",
        "Draw a sequence diagram for editing a task. Follow the request from the browser through authentication, the request handler, and the task service to storage. The login session tells you who is making the request. To check permission, look at the action, the user's ID (identifier — a value that identifies an item), and the owner of the actual record. Use an established session library and a dedicated password hashing function.",
        "Use SOLID principles where you can identify a reason for code to change. Suppose normal and urgent tasks have different deadline rules. The Strategy pattern lets both rules use the same interface, so the caller can select either one. Test each rule with examples. If there is only one stable rule, a small function can express it clearly.",
        "An API contract describes the method, path, data format, and expected result. For POST /tasks, specify the required fields and the 201 response for successful creation. Unit tests check task state changes. Integration tests use a test database to check transactions and how objects map to rows. An end-to-end test logs in, creates a task, and reloads the page."
      ],
      "exercise": "Create sample accounts for Alex and Ben. Draw a permissions table for viewing, editing, and deleting Alex's task. Fill in the allowed actions for a guest, Alex, and Ben. Turn each cell into a test. Create a Git branch, change a permission rule, rerun the tests, and explain the change in the commit message.",
      "project": "Turn the task manager into a web app. Use a familiar framework to support login sessions, add and complete tasks, and save data in SQL (Structured Query Language — a language for working with relational data). Submit a sequence diagram for completing a task, contracts for three endpoints, sample data, run instructions, and tests. A single HTML (HyperText Markup Language — a markup language for structuring web pages) page is enough for the beginner version.",
      "mastery": "Start with an API you have built. Trace a request through the controller, service, and database transaction. Design a way to handle two simultaneous edits to one task. For example, store a version number and update only if it still matches. Test with two transactions, record the outcomes, and explain when you would choose a lock.",
      "outcome": "A classmate can download the code, run your tests, sign in with two accounts, and verify that each user can edit only the data they are allowed to change.",
      "assessment": "For the beginner track, show that data survives a restart, invalid requests get clear errors, all permission tests match the table, and the business rules have their own tests. For mastery, send two valid updates based on the same version. Show that just one succeeds and explain the response to the other request.",
      "teaching": [
        "Slides · Draw User → API → Database. Label the tasks with owner cards for Alex and Ben. Color each cell of the permissions table.",
        "Pair activity · One learner plays the API. Another hands over a slip naming the user, action, and owner. The API checks the rule before changing the task card.",
        "Quiz · Ben signs in successfully. Can he complete Alex's task? Answer: login confirms Ben's identity. The owner-only rule makes the API reject his update."
      ],
      "resources": [
        [
          "Beginner · Read Object-Oriented Programming on Dev.java and model a task as a class.",
          "https://dev.java/learn/"
        ],
        [
          "Beginner · Follow the Spring REST service guide to build an endpoint that returns JSON. Replace the greeting with a task.",
          "https://spring.io/guides/gs/rest-service/"
        ],
        [
          "Go deeper · Use Spring's Testing the Web Layer guide to separate HTTP tests from tests of business rules.",
          "https://spring.io/guides/gs/testing-web/"
        ],
        [
          "Go deeper · Check your permissions table against the access control principles in the OWASP (Open Worldwide Application Security Project — an open project on application security) Authorization Cheat Sheet.",
          "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
        ]
      ],
      "stage": 2,
      "deps": [
        6,
        7
      ],
      "hours": [
        48,
        36
      ],
      "level": "Intermediate",
      "label": "Software Engineering",
      "abbreviations": [
        "API · Application Programming Interface — an interface that lets programs call each other's functions",
        "HTML · HyperText Markup Language — a markup language for structuring web pages",
        "HTTP · Hypertext Transfer Protocol — the web request and response protocol",
        "ID · identifier — a value that identifies an item",
        "JSON · JavaScript Object Notation — a text format for storing or exchanging data",
        "OOP · Object-Oriented Programming — programming based on objects",
        "OWASP · Open Worldwide Application Security Project — an open project on application security",
        "REST · Representational State Transfer — an architectural style for services built around resources",
        "SOLID · Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — five principles for designing objects and their interfaces",
        "SQL · Structured Query Language — a language for working with relational data",
        "UML · Unified Modeling Language — a modeling language for class and sequence diagrams"
      ]
    },
    {
      "id": 9,
      "title": "Infrastructure & Cloud",
      "objective": "Release a version of your app on Linux. Trace a request through the services, locate the stored data, and restore the service from a known release.",
      "topics": [
        "Linux servers, service accounts, file permissions, and logs",
        "Virtual machines, containers, images, and volumes",
        "Dockerfiles, Compose, and internal networks",
        "Nginx as a reverse proxy, TLS (Transport Layer Security — a protocol for securing a connection), and health checks",
        "Continuous integration and delivery (CI/CD (Continuous Delivery — keeping tested software ready to release)), releases, backups, and recovery",
        "Monitoring, latency, error rate, AWS (Amazon Web Services — Amazon's cloud platform), and Azure"
      ],
      "notes": [
        "A virtual machine runs a guest operating system with its own kernel. Linux containers share the Linux host's kernel while limiting which resources their processes can see. An image contains read-only layers and startup instructions. Each container gets its own writable layer. Store the database in a volume so that you can replace the container and keep the data.",
        "In a three-service setup, the browser sends a request to Nginx. Nginx forwards it to the API (Application Programming Interface — an interface that lets programs call each other's functions) over an internal network. The API looks up the database by its service name. A port published on the host can differ from the port the container listens on. Each hop can fail separately. Put the same request ID (identifier — a value that identifies an item) in the logs at each hop so you can follow a single request.",
        "Continuous integration runs tests for each change and builds an image labeled with the commit ID. The delivery pipeline deploys that tested image, waits until the app is ready, and checks a read and a write through the proxy. Track error rate and p95 latency, the response time at or below which about 95% of requests finish. Record the sample count and time window when comparing releases.",
        "A volume survives container replacement but can still be lost with its disk. Use a database backup tool to make a consistent copy. Store it separately and restore it into a fresh database to check the records. An older app image can run only if it still understands the schema. Add new fields before removing columns that an older version reads.",
        "On AWS or Azure, identify the compute, networking, storage, and service identity resources. An EC2 (Elastic Compute Cloud — Amazon's virtual server service) or Azure virtual machine can run the app. S3 (Simple Storage Service — Amazon's object storage service) or Blob Storage can hold backups. On a deployment diagram, label the data region, each service's permissions, and the resources that cost money. You can do the entire lab in a local virtual machine."
      ],
      "exercise": "On a local Linux machine, find the API process and port, read the logs for one request, package the app, and attach a database volume. Create a sample task, replace both the app and database containers, and check that the task remains. Stop only the API and compare the proxy response with the logs.",
      "project": "Deploy the task manager on Linux with Compose, Nginx, an API, and a database. Add a pipeline that tests the code, builds an image for the commit, deploys to a test environment, and checks a read and a write. Write an operations guide covering startup, health checks, logs, rolling back the image, and restoring sample data.",
      "mastery": "Trace a request through a deployed release and mark where each service can fail. Measure p50 (median), p95, and error rate under the same load before and after one change. Practice deploying a broken release, rolling back, and restoring a backup into a new volume. Measure recovery time and identify which changes since the last backup could be lost.",
      "outcome": "Recreate an environment from saved configuration, use evidence to locate a proxy, app, or database failure, and hand over release and recovery instructions.",
      "assessment": "Have someone deploy on a fresh machine using your guide. Check that the release passes a read/write test and that the restored backup contains all sample data. For mastery, report the test load, sample size, latency percentiles, and recovery time. Explain one limit of the measurement.",
      "teaching": [
        "Slides · Draw Browser → Nginx → API → Database. Place a volume beside the database. Swap out the container card while leaving the volume card in place.",
        "Lab · Create a task named “Study session” and record its ID. Replace the container and find the task by ID. Restore a backup to an empty volume and look it up again.",
        "Quiz · What can you restore if the disk holding both the volume and its only backup fails? Answer: recovery needs a consistent copy stored separately from that disk. Test it by performing a restore."
      ],
      "resources": [
        [
          "Beginner · Practice the command line, permissions, and processes with Linux Journey.",
          "https://linuxjourney.com/"
        ],
        [
          "Beginner · Learn images, containers, and volumes in Docker Docs. Run an app with several services.",
          "https://docs.docker.com/get-started/"
        ],
        [
          "Beginner · Find Azure Fundamentals on Microsoft Learn. Match compute, storage, and networking resources to your local diagram.",
          "https://learn.microsoft.com/training/"
        ],
        [
          "Go deeper · Use the shell and version control lessons from MIT (Massachusetts Institute of Technology — a university that publishes open course materials) Missing Semester to automate checks before a release.",
          "https://missing.csail.mit.edu/"
        ]
      ],
      "stage": 2,
      "deps": [
        5,
        6,
        8
      ],
      "hours": [
        36,
        30
      ],
      "level": "Challenging",
      "label": "Infrastructure & Cloud",
      "abbreviations": [
        "API · Application Programming Interface — an interface that lets programs call each other's functions",
        "AWS · Amazon Web Services — Amazon's cloud platform",
        "CD · Continuous Delivery — keeping tested software ready to release",
        "CI · Continuous Integration — regular integration with automated checks",
        "EC2 · Elastic Compute Cloud — Amazon's virtual server service",
        "ID · identifier — a value that identifies an item",
        "MIT · Massachusetts Institute of Technology — a university that publishes open course materials",
        "S3 · Simple Storage Service — Amazon's object storage service",
        "TLS · Transport Layer Security — a protocol for securing a connection"
      ]
    },
    {
      "id": 10,
      "title": "Advanced Topics",
      "objective": "Choose a question you can test, build a prototype, compare it with a simple starting approach (a baseline), and explain how far your results apply.",
      "topics": [
        "Web and mobile development: interfaces, state, and offline use",
        "Backend and distributed systems: queues, retries, and consistency",
        "Data engineering: extract, transform, load (ETL), quality checks, and repeat runs",
        "Data science and machine learning: statistics, data splits, and evaluation",
        "Large language models (LLMs) and retrieval-augmented generation (RAG): retrieval, citations, and evaluation",
        "Cybersecurity: threat modeling and defensive design",
        "Research: mixed-integer linear programming, large neighborhood search, and repeatable experiments"
      ],
      "notes": [
        "Web and mobile development · After software engineering, build a task dashboard. On the web, operate it using only the keyboard, then time how long a large list takes to appear. On mobile, save a draft locally and close and reopen the app offline. Write down how you choose the final version when two devices edit the same task.",
        "Backend and distributed systems · After networking, databases, and infrastructure, move reminders into a queue. A worker can finish a reminder and stop before acknowledging the message, so the queue delivers it again. Give the reminder a stable key and enforce uniqueness when saving the result. Feed in two messages with that key and count the stored results.",
        "Data engineering · After SQL (Structured Query Language — a language for working with relational data) and programming, load task completion logs into an events table and summarize the results by week. Choose an event key so running a batch again keeps the same row count. Track duplicates, missing fields, and late events. Submit the input, queries, expected row counts, and summary table.",
        "Data science and machine learning · After probability, linear algebra, and data handling, try predicting which tasks will be late. Train on earlier data and evaluate on a later period. Use only facts available at prediction time. Compare against a simple rule such as flagging tasks near their deadline. Report precision (how often an alert is right), recall (how many late tasks you catch), and the cost of a false alert.",
        "LLMs and RAG · Split your notes into passages with source IDs (identifier — a value that identifies an item) and page numbers. A retriever selects a few using keywords or vector similarity. A language model receives the question and those passages and produces an answer with citations. Score two things separately: whether retrieval found the right passage, and whether the passage supports the answer. Include questions outside the notes to see whether the system recognizes missing evidence.",
        "Cybersecurity · After networking, operating systems, and software engineering, draw the trust boundaries around the API and database. List the data to protect, who may read it, and the impact of a leak. Give each service only the permissions it needs, keep secrets out of Git, check permission for each action, and verify the permissions table with sample accounts. Submit your diagram and defensive test results.",
        "Research · After discrete math, probability, and algorithms, study task assignment with capacity limits. Let a binary variable xᵢⱼ say whether person i gets task j. Give each task to exactly one person and keep each person's total workload within capacity. Minimize total linear cost. Large neighborhood search (LNS) keeps part of a feasible solution, reopens some choices, and looks for a better way to fill them in. Use an independent constraint checker to catch low-cost solutions that break the rules."
      ],
      "exercise": "Choose a branch from the notes. Before coding, write down the question, inputs, outputs, and one metric. For RAG, create 12 questions about five documents you wrote. Label the answer passage for eight and mark four as outside the documents. Run keyword retrieval and count how often the right passage is in the first three results.",
      "project": "Build one product in your chosen branch. For example, make a RAG chatbot that answers Vietnamese-language questions about your own documents. Include a passage ID the reader can check and say when the evidence is missing. Submit labeled questions, a table separating retrieval errors from answer-writing errors, a demo, instructions for repeating the run, and three examples explaining a success or failure.",
      "mastery": "If you have studied MILP and LNS, compare a greedy solution, a MILP solver, and LNS on the same problems, machine, and time budget. Record solver status, best feasible solution, any bound, runtime, and the spread across random seeds. Keep evaluation data separate from tuning data. For RAG, change one factor such as passage length. Use the same questions and examine every answer whose result changes.",
      "outcome": "Build a portfolio for one specialty with a working product, evaluation criteria, measurements, an analysis of one failure, and a next research or engineering question.",
      "assessment": "Have someone run the prototype on a new input, reproduce your baseline, and find evidence for your conclusion. For RAG, report how many of the eight answerable questions retrieve the right source in the top three, how many answers cite supporting evidence, and how many of the four out-of-scope questions the system correctly declines. For optimization, check every reported solution against the constraints and state the compute budget and number of runs.",
      "teaching": [
        "Slides · Put a question on the left and three note cards on the right. Circle the ID of the card that contains evidence. Write a short answer with its source ID.",
        "Lab · One learner picks a card. A partner answers using only that card. Replace a relevant card with a distracting one and identify the step where the error first appears.",
        "Quiz · The retriever found the right passage, but the chatbot gave the wrong answer. What should you check next? Answer: compare each claim with the passage supplied to the model, then check how the model interpreted and cited it."
      ],
      "resources": [
        [
          "Beginner · Use MDN (Mozilla Developer Network — the original name of the MDN Web Docs reference) Learn for semantic HTML (HyperText Markup Language — a markup language for structuring web pages), forms, and accessibility in the web branch.",
          "https://developer.mozilla.org/en-US/docs/Learn_web_development"
        ],
        [
          "Beginner · Build your first screen in Android Basics with Compose, then move on to local storage.",
          "https://developer.android.com/courses/android-basics-compose/course"
        ],
        [
          "Go deeper · Study replication and fault tolerance in MIT (Massachusetts Institute of Technology — a university that publishes open course materials) 6.5840 to analyze queue behavior.",
          "https://pdos.csail.mit.edu/6.5840/"
        ],
        [
          "Go deeper · Read Common pitfalls in scikit-learn and design a check for data leakage.",
          "https://scikit-learn.org/stable/common_pitfalls.html"
        ],
        [
          "Go deeper · Use Microsoft Learn to identify the retrieval and generation steps in a RAG system.",
          "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"
        ],
        [
          "Go deeper · Model task assignment with mixed-integer programming using Google OR-Tools.",
          "https://developers.google.com/optimization/mip"
        ]
      ],
      "stage": 3,
      "deps": [
        4
      ],
      "hours": [
        48,
        60
      ],
      "level": "Advanced",
      "label": "Choose a Specialty",
      "branchPrep": "Choose a specialty after M04. For web or mobile, complete M08. For distributed backend systems, complete M06 through M09. Data engineering uses M02 and M07. Data science and machine learning use M03 and data cleaning skills from M07. For LLMs (Large Language Model — a model trained on large amounts of language data) and RAG (Retrieval-Augmented Generation — generating an answer using retrieved source material), review vectors in M03, queries in M07, and APIs (Application Programming Interface — an interface that lets programs call each other's functions) in M08. Cybersecurity builds on M05, M06, and M08. MILP (Mixed-Integer Linear Programming — linear optimization with integer decisions) and LNS (Large Neighborhood Search — a search that reconsiders a group of choices at a time) research uses M03 and M04. Add M09 if you need to deploy a service.",
      "abbreviations": [
        "API · Application Programming Interface — an interface that lets programs call each other's functions",
        "ETL · Extract, Transform, Load — a three-step process for moving and preparing data",
        "HTML · HyperText Markup Language — a markup language for structuring web pages",
        "ID · identifier — a value that identifies an item",
        "LLM · Large Language Model — a model trained on large amounts of language data",
        "LNS · Large Neighborhood Search — a search that reconsiders a group of choices at a time",
        "MDN · Mozilla Developer Network — the original name of the MDN Web Docs reference",
        "MILP · Mixed-Integer Linear Programming — linear optimization with integer decisions",
        "MIT · Massachusetts Institute of Technology — a university that publishes open course materials",
        "RAG · Retrieval-Augmented Generation — generating an answer using retrieved source material",
        "SQL · Structured Query Language — a language for working with relational data"
      ]
    }
  ],
  "vi": [
    {
      "id": 1,
      "title": "Nền tảng máy tính",
      "objective": "Theo dấu một bức ảnh từ ổ đĩa vào RAM (Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng), qua CPU (Central Processing Unit — bộ xử lý trung tâm thực thi lệnh) rồi trở lại ổ đĩa khi lưu. Giải thích cách một dãy bit biểu diễn số, chữ hoặc màu.",
      "topics": [
        "Phần cứng và phần mềm",
        "CPU, RAM, lưu trữ và thiết bị vào/ra",
        "Hệ điều hành và ứng dụng",
        "Bit, byte, hệ nhị phân và hệ 16",
        "Unicode, UTF-8 (Unicode Transformation Format, 8-bit — dạng mã hóa văn bản dùng đơn vị 8 bit) và điểm ảnh RGB (Red, Green, Blue — ba kênh màu đỏ, lục và lam)",
        "Dung lượng, độ trễ và băng thông"
      ],
      "notes": [
        "Khi mở ảnh, ứng dụng yêu cầu hệ điều hành đọc tệp vào bộ nhớ để giải mã. CPU thực hiện lệnh xử lý, còn bộ xử lý đồ họa có thể hỗ trợ hiển thị. Khi lưu, ứng dụng ghi phiên bản mới xuống ổ đĩa. Nếu đóng ứng dụng trước khi lưu, thay đổi trong RAM có thể mất.",
        "Mỗi vị trí trong số nhị phân có trọng số là một lũy thừa của 2. Dãy 01000001 có giá trị 65 khi đọc như số nguyên không dấu và biểu diễn chữ A trong ASCII (American Standard Code for Information Interchange — bảng mã ký tự, chẳng hạn 65 biểu diễn chữ A). Một byte gồm tám bit nên có 256 mẫu. UTF-8 dùng từ một đến bốn byte cho một điểm mã Unicode.",
        "Một pixel là một ô màu. Ảnh 2 × 2 có hai hàng, mỗi hàng hai ô, tổng cộng bốn pixel. Trong RGB 8 bit/kênh, mỗi ô lưu ba số từ 0 đến 255, lần lượt cho ánh sáng đỏ, lục và lam. Ô vàng (255, 255, 0) dùng một byte cho mỗi số, kể cả số 0. Ô vàng cần 3 byte; bốn ô cần 3 + 3 + 3 + 3 = 12 byte cho phần điểm ảnh thô. Nếu vẽ thêm một cột, ảnh có 3 × 2 = 6 ô và cần 18 byte.",
        "Ảnh RGB 100 × 100 có ba kênh, mỗi kênh một byte, nên cần 30.000 byte cho điểm ảnh. Nén và thông tin mô tả ảnh hưởng đến kích thước tệp. Một MB (megabyte — đơn vị bằng 1.000.000 byte) là 1.000.000 byte, một MiB (mebibyte — đơn vị bằng 1.048.576 byte) là 1.048.576 byte. Độ trễ đo thời gian chờ, còn băng thông đo lượng dữ liệu truyền được trong một đơn vị thời gian."
      ],
      "exercise": "Ghi mẫu CPU, dung lượng RAM và ổ đĩa của máy. So bộ nhớ sử dụng trước và sau khi mở ảnh lớn. Nhận diện linh kiện qua ảnh tháo máy đúng mẫu hoặc máy thực hành đã ngắt nguồn. Tạo hai tệp UTF-8 chứa A và ế, không xuống dòng ở cuối, rồi so số byte.",
      "project": "Lập hồ sơ máy tính một trang với sơ đồ linh kiện, kết quả đo và đường đi của bức ảnh. So kích thước điểm ảnh đã tính với kích thước tệp và giải thích chênh lệch.",
      "mastery": "Tính dung lượng ảnh RGBA (Red, Green, Blue, Alpha — ba kênh màu và kênh alpha biểu diễn độ trong suốt) 1920 × 1080 với tám bit mỗi kênh rồi kiểm tra bằng chương trình. Đo thời gian đọc một tệp nhiều lần. Giải thích tác động có thể có của bộ nhớ đệm và một điều chưa thể kết luận từ phép đo.",
      "outcome": "Đọc thông số máy, ước lượng dung lượng dữ liệu thô và chỉ ra nơi dữ liệu được giữ trong từng bước.",
      "assessment": "Đổi 13 thành 1101 và giải thích trọng số từng bit. Chứng minh ảnh RGBA trên cần 8.294.400 byte. Chỉ bước lưu bền trên sơ đồ và nêu một lý do kích thước tệp khác kích thước điểm ảnh.",
      "teaching": [
        "Slide · Vẽ SSD (Solid-State Drive — ổ lưu trữ dùng bộ nhớ bán dẫn) → RAM ↔ CPU. Cho học viên lần theo đường mở ảnh rồi thêm mũi tên từ RAM về SSD khi lưu.",
        "Thực hành · Dùng bốn thẻ 8, 4, 2, 1 để biểu diễn 5, 10 và 13. Đọc mẫu thẻ bạn học tạo.",
        "Quiz · Ảnh RGB 2 × 2 với một byte mỗi kênh cần bao nhiêu byte cho điểm ảnh? Đáp án: 4 × 3 = 12 byte."
      ],
      "resources": [
        [
          "Người mới · Xem CS50x tuần 0 đến phần biểu diễn số, chữ và ảnh bằng bit.",
          "https://cs50.harvard.edu/x/"
        ],
        [
          "Đào sâu · Dựng cổng NOT và AND từ NAND trong dự án 1 của Nand2Tetris. Thử mọi tổ hợp đầu vào.",
          "https://www.nand2tetris.org/project01"
        ]
      ],
      "stage": 0,
      "deps": [],
      "hours": [
        10,
        4
      ],
      "level": "Nhập môn",
      "label": "Máy tính và thông tin",
      "abbreviations": [
        "ASCII · American Standard Code for Information Interchange — bảng mã ký tự, chẳng hạn 65 biểu diễn chữ A",
        "CPU · Central Processing Unit — bộ xử lý trung tâm thực thi lệnh",
        "MB · megabyte — đơn vị bằng 1.000.000 byte",
        "MiB · mebibyte — đơn vị bằng 1.048.576 byte",
        "RAM · Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng",
        "RGB · Red, Green, Blue — ba kênh màu đỏ, lục và lam",
        "RGBA · Red, Green, Blue, Alpha — ba kênh màu và kênh alpha biểu diễn độ trong suốt",
        "SSD · Solid-State Drive — ổ lưu trữ dùng bộ nhớ bán dẫn",
        "UTF-8 · Unicode Transformation Format, 8-bit — dạng mã hóa văn bản dùng đơn vị 8 bit"
      ]
    },
    {
      "id": 2,
      "title": "Tư duy tính toán và lập trình",
      "objective": "Chuyển yêu cầu bằng lời thành thuật toán có đầu vào, đầu ra và trường hợp biên. Viết lời giải bằng Python rồi đối chiếu với kết quả tính tay.",
      "topics": [
        "Chia nhỏ vấn đề và chọn chi tiết cần thiết",
        "Mã giả và lưu đồ",
        "Biến, kiểu dữ liệu, điều kiện và vòng lặp",
        "Hàm và phạm vi biến",
        "Danh sách, từ điển và chuỗi",
        "Tệp JSON (JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu), ngoại lệ, gỡ lỗi và kiểm thử"
      ],
      "notes": [
        "Bắt đầu bằng ví dụ nhỏ tính được bằng tay. Để lọc việc chưa xong, duyệt danh sách có mã, tên và trạng thái. Sau mỗi lượt, kết quả phải chứa đúng các việc chưa xong đã duyệt. Dùng quy tắc này để kiểm tra cả danh sách rỗng.",
        "Hãy đóng vai vòng lặp với ba việc: mã 11 chưa xong, mã 12 đã xong, mã 13 chưa xong. Bắt đầu với []. Sau việc 11, kết quả là [11]. Việc 12 đã xong nên kết quả vẫn là [11]. Việc 13 chưa xong nên kết quả thành [11, 13]. Chỉ trả kết quả sau khi đã xét hết. Nếu trả ngay ở lượt đầu, mã 13 sẽ không xuất hiện.",
        "Trong Python, biến tham chiếu đến đối tượng. Sau b = a với a là danh sách, thêm phần tử qua b cũng làm danh sách mà a trỏ tới thay đổi. Hàm lọc có thể tạo danh sách mới để giữ nguyên đầu vào. Tách việc lọc, đọc tệp và hiển thị để dễ kiểm thử.",
        "Tệp chưa có có thể là lần chạy đầu. Danh sách rỗng hợp lệ nghĩa là chưa có việc. Nếu JSON bị hỏng, báo lỗi và giữ tệp gốc để người dùng sửa. Lưu dữ liệu rồi mở lại ở phiên khác để kiểm tra."
      ],
      "exercise": "Vẽ lưu đồ đánh dấu hoàn tất rồi chạy tay với danh sách rỗng, mã đúng và mã không tồn tại. Viết hàm lọc việc chưa xong. Dự đoán kết quả và kiểm tra đầu vào vẫn nguyên vẹn.",
      "project": "Xây chương trình dòng lệnh để thêm, liệt kê và hoàn tất việc theo mã ổn định. Lưu JSON giữa các phiên. Viết ví dụ tạo hai việc trùng tên, hoàn tất một việc và mở lại danh sách.",
      "mastery": "Dùng dự án Python hoặc Java cũ để tách nghiệp vụ khỏi thao tác tệp. Viết test tái hiện một lỗi trạng thái và giữ làm test hồi quy. Thiết kế cách ghi tệp tạm rồi thay tệp đích trên cùng hệ thống tệp. Giải thích kết quả nếu bị dừng giữa chừng.",
      "outcome": "Viết chương trình nhỏ có lưu dữ liệu, đọc được lỗi khi chạy và chuyển yêu cầu thành kiểm thử lặp lại được.",
      "assessment": "Chứng minh ba lệnh hoạt động qua hai phiên. Thử danh sách rỗng, tên trùng và mã sai. Làm hỏng một bản sao JSON và xác nhận chương trình báo lỗi, giữ nguyên tệp. Giải thích khi nào vòng tìm việc dừng.",
      "teaching": [
        "Slide · Đặt ba thẻ việc có mã khác nhau cạnh lưu đồ “Đã xong?” và mã giả cho vòng lặp.",
        "Thực hành · Một người đọc hướng dẫn, người còn lại lọc thẻ. Đổi vai và thử danh sách rỗng trước khi chạy Python.",
        "Quiz · Tìm theo tên khi hai việc trùng tên sẽ cập nhật việc nào? Đáp án phụ thuộc thứ tự tìm. Dùng mã duy nhất để chọn đúng việc."
      ],
      "resources": [
        [
          "Người mới · Học hàm, điều kiện, vòng lặp, kiểm thử và thao tác tệp trong CS50P.",
          "https://cs50.harvard.edu/python/"
        ],
        [
          "Đào sâu · Đối chiếu thiết kế với các mục cấu trúc dữ liệu, vào/ra và ngoại lệ trong Python Tutorial.",
          "https://docs.python.org/3/tutorial/"
        ]
      ],
      "stage": 0,
      "deps": [
        1
      ],
      "hours": [
        32,
        8
      ],
      "level": "Nhập môn",
      "label": "Tư duy và lập trình",
      "abbreviations": [
        "JSON · JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu"
      ]
    },
    {
      "id": 3,
      "title": "Toán học cho khoa học máy tính",
      "objective": "Biểu diễn điều kiện bằng logic, chứng minh tính chất rời rạc và dùng xác suất hoặc đại số tuyến tính để mô hình hóa quyết định.",
      "topics": [
        "Mệnh đề, lượng từ và bảng chân trị",
        "Tập hợp, quan hệ và hàm",
        "Đếm, quy nạp và phản ví dụ",
        "Đồ thị và quan hệ tiên quyết",
        "Xác suất có điều kiện, độc lập và kỳ vọng",
        "Vector, tích vô hướng và nhân ma trận"
      ],
      "notes": [
        "Gọi P là tập tiên quyết, D là tập đã hoàn thành. Điều kiện mở khóa là P ⊆ D. Nếu P rỗng, mọi D đều đạt. Phủ định của “mọi điều kiện đều đạt” là “có ít nhất một điều kiện chưa đạt”. Nhầm “mọi” với “một” có thể mở khóa quá sớm.",
        "Với A dài 2 giờ được 3 điểm và B dài 3 giờ được 4 điểm, chọn cả hai dùng 2 + 3 = 5 giờ và đạt 3 + 4 = 7 điểm. Lịch này khả thi khi ngân sách là 5 giờ. Để gọi nó là tối ưu, hãy so với mọi lịch khả thi khác. Ví dụ, A và C tổng cộng 9 điểm nhưng cần 6 giờ, nên phải loại trước khi so điểm.",
        "Quy nạp cần cơ sở và bước chuyển. Tập rỗng có một tập con. Thêm phần tử mới vào tập n phần tử sẽ nhân đôi số tập con vì mỗi tập cũ có hai lựa chọn: lấy hoặc bỏ phần tử mới. Số tập con tăng từ 2ⁿ lên 2⁽ⁿ⁺¹⁾.",
        "Bốn thẻ gồm hai thẻ Toán và hai thẻ Mạng, mỗi thẻ có cơ hội được rút như nhau. Biết đã rút thẻ Toán thì chỉ còn hai khả năng. Nếu đã ôn một thẻ Toán, xác suất thẻ đó đã ôn là 1/2. Để tính kỳ vọng, nhân từng giá trị với xác suất rồi cộng. Kỳ vọng của tổng bằng tổng kỳ vọng cả khi các biến phụ thuộc nhau.",
        "Vector x = (1, 0, 1) chọn buổi đầu và buổi cuối. Với thời lượng h = (2, 3, 4), tích vô hướng h·x bằng 6 giờ. Mỗi hàng trong ma trận A có thể đo một tài nguyên để Ax cho nhiều kết quả cùng lúc. Các số hạng trong từng hàng phải cùng đơn vị."
      ],
      "exercise": "Lập bảng chân trị cho điều kiện đã học cả A và B. Liệt kê các tập con của ba buổi và kiểm bằng quy nạp. Tự lập bảng thẻ đã ôn, tính xác suất theo môn rồi nhân tay ma trận 2 × 3 với vector chọn buổi.",
      "project": "Lập lịch trong 5 giờ với thời lượng (2, 3, 4) và điểm (3, 4, 6). Liệt kê tám cách chọn, tính giờ và điểm. In các lịch khả thi cùng lịch tốt nhất rồi đối chiếu bằng Python.",
      "mastery": "Dùng biến nhị phân và ràng buộc xⱼ ≤ xᵢ nếu buổi j cần buổi i. Kiểm mô hình quy hoạch tuyến tính nguyên hỗn hợp (MILP (Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp)) bằng vét cạn bộ nhỏ. Thử tìm kiếm lân cận lớn (LNS (Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có)) trên bộ lớn, ghi nghiệm khả thi, thời gian, seed và cận. Chỉ kết luận tối ưu khi cận chứng minh được hoặc đã vét cạn.",
      "outcome": "Viết yêu cầu thành ký hiệu, dùng phản ví dụ để bác bỏ mệnh đề sai và giải thích từng hệ số trong mô hình.",
      "assessment": "Chứng minh có tám tập con. Dùng bảng để chứng minh hai buổi đầu đạt tối ưu 7 điểm trong 5 giờ. Viết điều kiện hai tiên quyết và phản ví dụ khi thay AND bằng OR. Giải thích mẫu số của xác suất có điều kiện.",
      "teaching": [
        "Slide · Vẽ tập yêu cầu và tập đã học. Dùng ba ô bật/tắt để chọn thẻ buổi học và tính giờ.",
        "Thực hành · Chia tám lịch cho các nhóm tính giờ, điểm và chứng minh không sót lịch.",
        "Quiz · B cần A. Nếu xB = 0 thì xA phải bằng 0 không? Không. Điều kiện xB ≤ xA cho phép (1, 0)."
      ],
      "resources": [
        [
          "Người mới · Làm ví dụ về mệnh đề, tập hợp, đếm và xác suất trong giáo trình mở MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) 6.042J.",
          "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/"
        ],
        [
          "Đào sâu · Học hệ phương trình và nhân ma trận ở phần I của MIT 18.06SC. Diễn giải từng hàng trong mô hình lịch học.",
          "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"
        ]
      ],
      "stage": 0,
      "deps": [
        2
      ],
      "hours": [
        40,
        24
      ],
      "level": "Trung bình",
      "label": "Toán cho khoa học máy tính",
      "abbreviations": [
        "LNS · Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có",
        "MILP · Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp",
        "MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts"
      ]
    },
    {
      "id": 4,
      "title": "Cấu trúc dữ liệu và giải thuật",
      "objective": "Chọn cấu trúc dữ liệu theo thao tác cần thực hiện, giải thích tính đúng và dự đoán chi phí khi đầu vào tăng.",
      "topics": [
        "Mảng, danh sách liên kết và chi phí đọc, chèn, xóa",
        "Stack, queue, bảng băm, va chạm và hệ số tải",
        "Cây tìm kiếm, heap, đồ thị, BFS (Breadth-First Search — tìm kiếm theo chiều rộng, thăm đồ thị từng lớp) và DFS (Depth-First Search — tìm kiếm theo chiều sâu, đi sâu một nhánh trước)",
        "Sắp xếp, tìm kiếm nhị phân và bất biến vòng lặp",
        "Tham lam, quy hoạch động và phản ví dụ",
        "Độ phức tạp thời gian, bộ nhớ, trường hợp xấu nhất và chi phí khấu hao"
      ],
      "notes": [
        "Mảng cho phép tính địa chỉ từ chỉ số, nhưng chèn vào đầu mảng đặc phải dời các phần tử. Danh sách liên kết chỉ cần đổi vài liên kết khi đã biết vị trí. Phải tính cả thời gian tìm vị trí đó.",
        "Stack lấy phần tử mới nhất trước, phù hợp cho quay lui. Queue lấy phần tử cũ nhất trước, giúp BFS thăm từng lớp. Với danh sách kề và đánh dấu ngay khi đưa đỉnh vào hàng, BFS dùng O(V + E) thời gian và tìm được đường ít cạnh nhất trên đồ thị không trọng số.",
        "Hàm băm chọn vùng tra cứu. Khi va chạm, cần so sánh khóa. Chi phí kỳ vọng O(1) phụ thuộc phân bố khóa và hệ số tải. Cây tìm kiếm cân bằng hỗ trợ truy vấn khoảng và giữ chi phí tìm O(log n).",
        "Với đồng 1, 3, 4 và tổng 6, lấy đồng lớn nhất trước dùng ba đồng trong khi 3 + 3 chỉ cần hai. Quy hoạch động đặt d[0] = 0 rồi chọn d[s] nhỏ nhất trong các giá trị 1 + d[s − c] với đồng c hợp lệ và tổng trước đạt được. Với k mệnh giá và tổng S, chi phí là O(kS) thời gian, O(S) bộ nhớ."
      ],
      "exercise": "Truy vết stack và queue trên giấy, dùng bảng băm đếm tần suất rồi cài tìm kiếm nhị phân. Thử mảng rỗng, khóa trùng, khóa vắng, khóa ở hai đầu. Đếm số phép so sánh khi tăng gấp đôi đầu vào.",
      "project": "Tìm đường ít chặng giữa các phòng học. Đọc danh sách cạnh, dựng danh sách kề, lưu đỉnh cha khi chạy BFS rồi in đường đi. Nộp sơ đồ, mã và test cho cùng một phòng, chu trình và đích không tới được.",
      "mastery": "Thiết kế hai cách giải bài xếp lịch hoặc đổi tiền. Tìm phản ví dụ cho một quy tắc chọn nhanh và so với vét cạn trên bộ nhỏ. Đo thời gian, bộ nhớ và nêu kích thước đầu vào phù hợp từng cách.",
      "outcome": "Mô hình hóa bài toán, kiểm thử lời giải và nêu các giả thiết bảo đảm kết quả đúng.",
      "assessment": "Phục dựng đường BFS ngắn nhất trên đồ thị mới, giải thích tập đã thăm và suy ra cận thời gian từ số lượt xét đỉnh, cạnh. Mức nâng cao cần chỉ ra một thay đổi làm mất bảo đảm tối ưu.",
      "teaching": [
        "Slide · Vẽ A–B–D và A–C–E–D, tô từng lớp từ A rồi truy ngược đỉnh cha từ D.",
        "Thực hành đôi · Một người giữ thẻ đỉnh trong hàng đợi, người kia đánh dấu đã thấy. Thêm cạnh B–C và giải thích vì sao không xếp trùng đỉnh.",
        "Quiz · Nếu mỗi cạnh tốn thời gian khác nhau, BFS có tìm đường nhanh nhất? BFS tối thiểu hóa số cạnh. Hai cạnh nhanh có thể mất ít thời gian hơn một cạnh chậm."
      ],
      "resources": [
        [
          "Người mới · Xem tuần giải thuật và cấu trúc dữ liệu của CS50x rồi tự truy vết một phép tìm.",
          "https://cs50.harvard.edu/x/"
        ],
        [
          "Đào sâu · Làm bài tìm kiếm đồ thị và quy hoạch động trong MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) 6.006 trước khi xem lời giải.",
          "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
        ]
      ],
      "stage": 1,
      "deps": [
        2,
        3
      ],
      "hours": [
        48,
        32
      ],
      "level": "Trung bình",
      "label": "Cấu trúc dữ liệu và giải thuật",
      "abbreviations": [
        "BFS · Breadth-First Search — tìm kiếm theo chiều rộng, thăm đồ thị từng lớp",
        "DFS · Depth-First Search — tìm kiếm theo chiều sâu, đi sâu một nhánh trước",
        "MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts"
      ]
    },
    {
      "id": 5,
      "title": "Kiến trúc máy tính và hệ điều hành",
      "objective": "Theo dấu một lệnh máy khi nó cập nhật thanh ghi. Giải thích cách hệ điều hành chia CPU (Central Processing Unit — bộ xử lý trung tâm thực thi lệnh), bảo vệ bộ nhớ và lưu dữ liệu.",
      "topics": [
        "Cổng logic, bộ cộng, ALU (Arithmetic Logic Unit — khối thực hiện phép toán số học và logic), thanh ghi và chu trình lệnh",
        "Tập lệnh, hợp ngữ, mã máy, cache và RAM (Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng)",
        "Kernel, lời gọi hệ thống, tiến trình, luồng và lập lịch",
        "Địa chỉ ảo, phân trang, lỗi trang và bộ nhớ thường trú",
        "Hệ thống tệp, thư mục, bộ đệm và ghi bền",
        "Đồng thời, tranh chấp, mutex và deadlock"
      ],
      "notes": [
        "Cổng logic xử lý bit theo bảng chân trị. ALU tính kết quả từ đầu vào hiện tại, còn thanh ghi giữ giá trị qua nhịp đồng hồ. Bộ đếm chương trình trỏ đến lệnh cần lấy. Bộ điều khiển giải mã, chọn đường dữ liệu rồi CPU cập nhật thanh ghi hoặc bộ nhớ.",
        "Tiến trình có không gian địa chỉ ảo và tài nguyên do kernel quản lý. Các luồng trong cùng tiến trình chia sẻ dữ liệu nhưng có ngăn xếp và trạng thái thực thi riêng. Chương trình dùng lời gọi hệ thống để yêu cầu kernel đọc tệp hoặc tạo tiến trình theo quyền.",
        "Bảng trang ánh xạ trang ảo sang khung nhớ vật lý. Khi thiếu trang, kernel có thể cấp khung hoặc nạp dữ liệu. RSS (Resident Set Size — dung lượng bộ nhớ của tiến trình hiện nằm trong RAM) đo phần đang ở RAM, còn kích thước địa chỉ ảo có thể gồm cả vùng chỉ đặt chỗ. Dữ liệu ghi tệp có thể còn trong bộ đệm. Cam kết lưu bền phụ thuộc bước đồng bộ và hệ thống lưu trữ.",
        "Hai luồng tăng cùng một biến có thể đọc cùng giá trị cũ rồi ghi cùng kết quả, làm mất một lượt tăng. Mutex bảo vệ chuỗi đọc–sửa–ghi. Giữ nhiều khóa theo thứ tự khác nhau có thể gây vòng chờ vô hạn. Thống nhất thứ tự lấy khóa giúp tránh vòng chờ."
      ],
      "exercise": "Trên Linux, chạy sleep 60 ở nền và dùng ps xem PID (Process Identifier — mã tiến trình), PID cha và trạng thái. Đo RSS trước và sau khi chương trình Python cấp phát rồi giữ một bytearray 16 MiB (mebibyte — đơn vị bằng 1.048.576 byte). Tạo tệp, đọc lại sau khi chương trình thoát và vẽ các lớp đã đi qua.",
      "project": "Lập sổ quan sát một tiến trình của bạn, ghi lệnh chạy, cây cha–con, RSS và các tệp mở trong /proc/PID/fd. Vẽ đường đi của một lần ghi tệp và dự đoán dữ liệu còn lại sau khi thoát.",
      "mastery": "Viết hai bộ đếm đa luồng bằng Java hoặc C++, một dùng mutex, một dùng biến nguyên tử. Đối chiếu số lần tăng, đo khi thêm luồng và giải thích tranh chấp. Truy vết đoạn hợp ngữ Hack để nối phép cộng với thanh ghi.",
      "outcome": "Phân biệt CPU bận và áp lực bộ nhớ bằng số đo, vẽ ranh giới ứng dụng/kernel và chỉ rõ dữ liệu chia sẻ giữa các luồng.",
      "assessment": "Dự đoán trạng thái tiến trình đang ngủ, giải thích chênh lệch giữa địa chỉ ảo và RSS, vẽ lịch xen kẽ làm mất cập nhật. Dùng số đo bảo vệ lựa chọn đồng bộ và chỉ ra giới hạn thí nghiệm.",
      "teaching": [
        "Slide · Vẽ LOAD, ADD, STORE cạnh ba ô nhớ. Vẽ hai luồng cùng đọc 4 và khoanh ba bước cần khóa.",
        "Thực hành · Hai người cùng đọc số trên bảng, cộng một trên giấy và ghi lại. Thử lại khi chỉ người cầm thẻ khóa được làm cả ba bước.",
        "Quiz · Hai luồng cùng đọc 4 và cùng ghi 5. Tổng tăng bao nhiêu? Chỉ tăng 1 vì hai lần ghi cùng giá trị."
      ],
      "resources": [
        [
          "Người mới · Dùng CPU Emulator trong dự án 4 của Nand2Tetris để theo dõi thanh ghi qua mỗi lệnh.",
          "https://www.nand2tetris.org/project04"
        ],
        [
          "Đào sâu · Đọc các chương OSTEP (Operating Systems: Three Easy Pieces — giáo trình về hệ điều hành) về tiến trình, không gian địa chỉ, khóa và hệ thống tệp rồi làm bài mô phỏng.",
          "https://pages.cs.wisc.edu/~remzi/OSTEP/"
        ]
      ],
      "stage": 1,
      "deps": [
        1,
        2
      ],
      "hours": [
        40,
        32
      ],
      "level": "Trung bình",
      "label": "Kiến trúc và hệ điều hành",
      "abbreviations": [
        "ALU · Arithmetic Logic Unit — khối thực hiện phép toán số học và logic",
        "CPU · Central Processing Unit — bộ xử lý trung tâm thực thi lệnh",
        "MiB · mebibyte — đơn vị bằng 1.048.576 byte",
        "OSTEP · Operating Systems: Three Easy Pieces — giáo trình về hệ điều hành",
        "PID · Process Identifier — mã tiến trình",
        "RAM · Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng",
        "RSS · Resident Set Size — dung lượng bộ nhớ của tiến trình hiện nằm trong RAM"
      ]
    },
    {
      "id": 6,
      "title": "Mạng máy tính và Internet",
      "objective": "Theo dấu yêu cầu web qua mạng cục bộ đến Internet. Tính địa chỉ mạng và chọn đúng lớp để kiểm tra khi kết nối lỗi.",
      "topics": [
        "Mô hình OSI (Open Systems Interconnection — mô hình tham chiếu bảy lớp mạng), TCP (Transmission Control Protocol — giao thức truyền luồng byte tin cậy theo thứ tự)/IP (Internet Protocol — giao thức địa chỉ và chuyển gói giữa các mạng) và đóng gói",
        "Ethernet, MAC (Media Access Control — trong bài mạng, địa chỉ MAC nhận diện giao diện ở lớp liên kết), ARP (Address Resolution Protocol — giao thức tìm địa chỉ lớp liên kết từ địa chỉ IPv4 trên mạng cục bộ), switch và router",
        "IPv4 (Internet Protocol version 4 — phiên bản IP dùng địa chỉ 32 bit), subnet mask, CIDR (Classless Inter-Domain Routing — cách dùng tiền tố mạng như /26), gateway và DHCP (Dynamic Host Configuration Protocol — giao thức tự cấp cấu hình mạng cho máy)",
        "IP, TCP, UDP (User Datagram Protocol — giao thức gửi gói dữ liệu độc lập), cổng và socket",
        "DNS (Domain Name System — hệ thống tra cứu tên miền, ví dụ tìm địa chỉ máy chủ), HTTP (Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web), HTTPS (Hypertext Transfer Protocol Secure — HTTP qua kết nối được bảo vệ bằng TLS) và TLS (Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu)",
        "Bảo vệ kết nối, kiểm tra chứng chỉ và quyền truy cập dịch vụ"
      ],
      "notes": [
        "Các lớp mạng lần lượt đóng gói dữ liệu. Trong LAN (Local Area Network — mạng cục bộ, ví dụ mạng trong một phòng máy) Ethernet, switch chuyển frame theo địa chỉ MAC. Router chọn chặng kế tiếp theo tiền tố IP đích. Gói thường được đặt vào frame mới sau mỗi router. OSI gọi tên các chức năng, TCP/IP mô tả bộ giao thức thực tế.",
        "Với 192.168.10.0/26, sáu bit cuối tạo 64 địa chỉ. .0 là địa chỉ mạng, .63 là broadcast, .1–.62 dành cho host. Tiền tố giúp host quyết định gửi trực tiếp hay qua gateway. DHCP có thể cấp địa chỉ, tiền tố, gateway và máy chủ DNS.",
        "DNS tra bản ghi theo tên. A và AAAA cung cấp địa chỉ IP. Với HTTPS qua HTTP/1.1 hoặc HTTP/2, máy khách mở TCP rồi dùng TLS để kiểm chứng máy chủ và bảo vệ dữ liệu. HTTP/3 dùng QUIC trên UDP. Mã 404 cho thấy đã nhận được phản hồi ở lớp ứng dụng.",
        "Thời gian yêu cầu gồm phân giải tên, kết nối, truyền và xử lý. Lần sau có thể dùng lại DNS, kết nối hoặc nội dung đệm. Giữ nguyên URL (Uniform Resource Locator — địa chỉ tài nguyên, chẳng hạn địa chỉ một trang web) và điều kiện mạng, ghi trạng thái cache rồi đối chiếu biểu đồ thời gian trong trình duyệt."
      ],
      "exercise": "Chia 192.168.10.0/24 thành bốn mạng /26. Ghi địa chỉ mạng, broadcast và một gateway hợp lệ mỗi mạng. Mở thẻ Network trong trình duyệt, ghi URL, mã trạng thái, giao thức và thời gian chờ.",
      "project": "Dựng hai LAN trong trình mô phỏng với một router và hai switch. Đặt máy khách ở 192.168.10.2/26, máy chủ web ở .66/26, cổng router ở .1 và .65. Đặt gateway cùng subnet cho từng máy, mở trang từ máy khách và lưu kết quả.",
      "mastery": "Đo riêng thời gian DNS, kết nối và chờ byte đầu trên dịch vụ của mình. So ít nhất năm lượt truy cập và ghi điều kiện cache. Chỉ ra địa chỉ hoặc tên mà switch, router, ứng dụng dùng và chọn bước đáng tối ưu.",
      "outcome": "Lập sơ đồ địa chỉ cho LAN nhỏ, kết nối hai subnet và diễn giải kết quả theo từng lớp.",
      "assessment": "Tính đúng dải host của bốn subnet. Nhờ bạn dựng lại LAN theo tài liệu. Nếu IP dùng được nhưng tên miền không phân giải, nêu phép kiểm tra DNS và lý do.",
      "teaching": [
        "Slide · Vẽ laptop – switch – router – switch – server. Ghi IP đích lên gói, MAC chặng kế lên frame rồi vẽ frame mới sau router.",
        "Thực hành · Dùng hai phong bì lồng nhau. Thay nhãn ngoài ở mỗi chặng và giữ nhãn đích bên trong.",
        "Quiz · Khi .2/26 gửi đến .66, ARP tra MAC của ai? MAC của gateway trong LAN của .2 vì .66 thuộc subnet khác."
      ],
      "resources": [
        [
          "Người mới · Đọc bài về cách Internet hoạt động của MDN (Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web) và vẽ đường đi giữa hai mạng.",
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"
        ],
        [
          "Đào sâu · Làm bài subnet tương tác và Wireshark Labs với bản ghi mẫu của Kurose & Ross.",
          "https://gaia.cs.umass.edu/kurose_ross/"
        ]
      ],
      "stage": 1,
      "deps": [
        5
      ],
      "hours": [
        30,
        24
      ],
      "level": "Trung bình",
      "label": "Mạng máy tính và Internet",
      "abbreviations": [
        "ARP · Address Resolution Protocol — giao thức tìm địa chỉ lớp liên kết từ địa chỉ IPv4 trên mạng cục bộ",
        "CIDR · Classless Inter-Domain Routing — cách dùng tiền tố mạng như /26",
        "DHCP · Dynamic Host Configuration Protocol — giao thức tự cấp cấu hình mạng cho máy",
        "DNS · Domain Name System — hệ thống tra cứu tên miền, ví dụ tìm địa chỉ máy chủ",
        "HTTP · Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web",
        "HTTPS · Hypertext Transfer Protocol Secure — HTTP qua kết nối được bảo vệ bằng TLS",
        "IP · Internet Protocol — giao thức địa chỉ và chuyển gói giữa các mạng",
        "IPv4 · Internet Protocol version 4 — phiên bản IP dùng địa chỉ 32 bit",
        "LAN · Local Area Network — mạng cục bộ, ví dụ mạng trong một phòng máy",
        "MAC · Media Access Control — trong bài mạng, địa chỉ MAC nhận diện giao diện ở lớp liên kết",
        "MDN · Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web",
        "OSI · Open Systems Interconnection — mô hình tham chiếu bảy lớp mạng",
        "TCP · Transmission Control Protocol — giao thức truyền luồng byte tin cậy theo thứ tự",
        "TLS · Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu",
        "UDP · User Datagram Protocol — giao thức gửi gói dữ liệu độc lập",
        "URL · Uniform Resource Locator — địa chỉ tài nguyên, chẳng hạn địa chỉ một trang web"
      ]
    },
    {
      "id": 7,
      "title": "Cơ sở dữ liệu và quản lý dữ liệu",
      "objective": "Biến yêu cầu nghiệp vụ thành mô hình dữ liệu, giữ ràng buộc khi cập nhật đồng thời và đọc kế hoạch thực thi truy vấn.",
      "topics": [
        "ERD (Entity–Relationship Diagram — sơ đồ thực thể và mối quan hệ), thực thể, số lượng liên kết, khóa chính và khóa ngoại",
        "SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ), JOIN, GROUP BY, NULL và ràng buộc",
        "Phụ thuộc hàm, chuẩn hóa và bất thường cập nhật",
        "Chỉ mục B-tree, độ chọn lọc và EXPLAIN",
        "Giao dịch, ACID (Atomicity, Consistency, Isolation, Durability — bốn tính chất của giao dịch: nguyên tử, nhất quán, cô lập, bền vững), mức cô lập và phục hồi",
        "NoSQL (Not Only SQL — tên chung cho các hệ dữ liệu như kho tài liệu hoặc khóa–giá trị), mô hình tài liệu, nhúng và tham chiếu"
      ],
      "notes": [
        "Mỗi hàng đăng ký nối người học với lớp. Khóa ghép (learner_id, class_id) ngăn đăng ký trùng. Nếu sao tên sang nhiều hàng thì đổi tên phải sửa nhiều bản. Lưu tên trong bảng người học, dùng khóa ngoại tham chiếu rồi JOIN khi đọc.",
        "Chỉ mục B-tree sắp thứ tự khóa để tìm giá trị và khoảng. Khi cần gần hết hàng, quét tuần tự có thể rẻ hơn tra chỉ mục nhiều lần. Chỉ mục tốn dung lượng và tăng chi phí ghi. So loại scan, số hàng ước lượng và thực tế để giải thích kế hoạch.",
        "Giao dịch gom thay đổi để commit hoặc rollback cùng nhau. Trong ACID, tính nguyên tử áp dụng cả nhóm. Tính nhất quán dựa vào ràng buộc và nghiệp vụ. Mức cô lập kiểm soát tương tác giữa các giao dịch. Tính bền vững bảo vệ dữ liệu đã commit theo cam kết lưu trữ.",
        "Có thể nhúng dữ liệu thường được đọc cùng nhau, như các dòng của đơn hàng. Khi sao thông tin ở nhiều tài liệu, cần chọn nguồn cập nhật và cách đồng bộ. Chọn nhúng hay tham chiếu dựa trên kích thước, tần suất đổi và kiểu truy vấn."
      ],
      "exercise": "Tạo bảng người học, lớp và đăng ký. Dùng LEFT JOIN và đếm khóa người học phía đăng ký để tính sĩ số cả lớp rỗng. Thử đăng ký trùng và khóa ngoại sai.",
      "project": "Thiết kế cơ sở dữ liệu lớp giới hạn chỗ. Nộp ERD, lệnh tạo bảng, dữ liệu mẫu và báo cáo chỗ còn lại. Trong một giao dịch, giảm chỗ bằng UPDATE với điều kiện còn chỗ. Chỉ thêm đăng ký khi cập nhật đúng một hàng. Rollback cả giao dịch nếu thêm thất bại.",
      "mastery": "Mở hai phiên SQL để cùng lấy chỗ cuối. Ghi trình tự rồi kiểm số chỗ và đăng ký. Tạo bộ dữ liệu lớn phân bố lệch, so EXPLAIN ANALYZE của SELECT trước và sau khi thêm chỉ mục. Giải thích vì sao vẫn có thể quét bảng.",
      "outcome": "Tạo schema có ràng buộc, viết báo cáo JOIN, bảo toàn số chỗ và dùng kế hoạch thực thi để đánh giá chỉ mục.",
      "assessment": "Báo cáo phải có lớp rỗng, đăng ký trùng không mất chỗ và chỉ một yêu cầu lấy được chỗ cuối. Mức nâng cao cần giải thích cơ chế giữ bất biến và chi phí ghi của chỉ mục.",
      "teaching": [
        "Slide · Vẽ hai người, hai lớp và thẻ đăng ký nối từng cặp. Xếp thẻ thành bảng có hai cột khóa ngoại.",
        "Thực hành · Phát một vé cho chỗ cuối. Cho hai người cùng đọc “còn một chỗ” rồi ghi đăng ký. Thử lại khi kiểm tra và lấy vé trong cùng một lượt độc quyền.",
        "Quiz · COUNT(enrollment.learner_id) sau LEFT JOIN trả gì với lớp rỗng? Bằng 0 vì COUNT theo cột bỏ qua NULL."
      ],
      "resources": [
        [
          "Người mới · Làm bài về bảng, JOIN, tổng hợp, khóa ngoại và giao dịch trong PostgreSQL Tutorial.",
          "https://www.postgresql.org/docs/current/tutorial.html"
        ],
        [
          "Đào sâu · Sau khi có dự án SQL chạy được, học chỉ mục, lập kế hoạch truy vấn và điều khiển đồng thời trong CMU (Carnegie Mellon University — Đại học Carnegie Mellon) 15-445.",
          "https://15445.courses.cs.cmu.edu/"
        ]
      ],
      "stage": 1,
      "deps": [
        4
      ],
      "hours": [
        32,
        28
      ],
      "level": "Trung bình",
      "label": "Cơ sở dữ liệu",
      "abbreviations": [
        "ACID · Atomicity, Consistency, Isolation, Durability — bốn tính chất của giao dịch: nguyên tử, nhất quán, cô lập, bền vững",
        "CMU · Carnegie Mellon University — Đại học Carnegie Mellon",
        "ERD · Entity–Relationship Diagram — sơ đồ thực thể và mối quan hệ",
        "NoSQL · Not Only SQL — tên chung cho các hệ dữ liệu như kho tài liệu hoặc khóa–giá trị",
        "SQL · Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ"
      ]
    },
    {
      "id": 8,
      "title": "Kỹ nghệ phần mềm",
      "objective": "Chuyển yêu cầu “ai chỉ quản lý việc của người đó” thành hợp đồng API (Application Programming Interface — giao diện để chương trình gọi chức năng của nhau), quy tắc trong mã và kiểm thử chạy lại được.",
      "topics": [
        "OOP (Object-Oriented Programming — lập trình hướng đối tượng), đóng gói và bất biến",
        "SOLID (Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — năm nguyên lý thiết kế: đơn trách nhiệm, đóng–mở, thay thế Liskov, phân tách giao diện, đảo ngược phụ thuộc), tách trách nhiệm và mẫu Strategy",
        "Biểu đồ lớp và tuần tự UML (Unified Modeling Language — ngôn ngữ mô hình hóa, dùng để vẽ sơ đồ lớp và trình tự)",
        "Git, nhánh tính năng, review và tích hợp",
        "REST (Representational State Transfer — kiểu kiến trúc dịch vụ web tổ chức quanh tài nguyên) API, kiểm tra đầu vào, xác thực và phân quyền",
        "Kiểm thử đơn vị, tích hợp và đầu cuối"
      ],
      "notes": [
        "Bắt đầu với một bất biến: việc đã hoàn tất phải có thời điểm hoàn tất. Phương thức complete() có thể cập nhật cả hai trường. Giữ quy tắc trong lớp nghiệp vụ, để HTTP (Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web) handler chuyển JSON (JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu) thành lời gọi. Nhờ đó có thể kiểm thử quy tắc riêng.",
        "Theo yêu cầu sửa việc từ trình duyệt qua xác thực, bộ xử lý, dịch vụ và kho dữ liệu. Phiên cho biết ai đang gửi. Kiểm tra quyền cần xét hành động, mã người dùng và chủ chính bản ghi. Dùng thư viện phiên và hàm băm mật khẩu chuyên dụng.",
        "Áp dụng SOLID khi có lý do thay đổi. Nếu việc thường và khẩn có quy tắc hạn khác nhau, Strategy cho phép thay quy tắc qua một giao diện. Kiểm bằng ví dụ cho cả hai. Một quy tắc ổn định có thể chỉ cần một hàm nhỏ.",
        "Hợp đồng API quy định phương thức, đường dẫn, dữ liệu và kết quả. Với POST /tasks, nêu trường bắt buộc và mã 201 khi tạo thành công. Test đơn vị kiểm trạng thái. Test tích hợp dùng database thử. Test đầu cuối đi qua đăng nhập, tạo việc và tải lại trang."
      ],
      "exercise": "Tạo tài khoản Alex và Ben. Lập bảng quyền xem, sửa, xóa việc của Alex cho khách, Alex và Ben. Viết test cho từng ô. Dùng nhánh Git đổi một quy tắc, chạy lại test và giải thích thay đổi trong commit.",
      "project": "Đưa trình quản lý việc lên web với phiên đăng nhập, thêm và hoàn tất việc, lưu SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ). Bàn giao sơ đồ tuần tự, hợp đồng ba endpoint, dữ liệu mẫu, hướng dẫn chạy và bộ test. Người mới có thể dùng một trang HTML (HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web).",
      "mastery": "Từ API cũ, lần theo yêu cầu qua controller, service và giao dịch. Thiết kế xử lý hai yêu cầu sửa cùng phiên bản, chẳng hạn dùng trường phiên bản và cập nhật có điều kiện. Kiểm bằng hai giao dịch và so với dùng khóa.",
      "outcome": "Người khác có thể lấy mã, chạy test và đăng nhập hai tài khoản để xác nhận mỗi tài khoản chỉ sửa được dữ liệu được phép.",
      "assessment": "Dữ liệu còn sau khi khởi động lại, yêu cầu sai có lỗi rõ, kết quả khớp bảng quyền và nghiệp vụ có test riêng. Mức nâng cao cần chứng minh chỉ một trong hai cập nhật cùng phiên bản thành công và giải thích phản hồi còn lại.",
      "teaching": [
        "Slide · Vẽ Người dùng → API → Cơ sở dữ liệu. Gắn chủ sở hữu lên thẻ việc và tô màu bảng quyền.",
        "Thực hành đôi · Một bạn đóng vai API. Bạn kia đưa phiếu người dùng, hành động và chủ sở hữu. Kiểm quyền trước khi đổi thẻ.",
        "Quiz · Ben đã đăng nhập có được hoàn tất việc của Alex? Không. Phiên xác thực Ben, còn quy tắc chủ sở hữu từ chối thao tác."
      ],
      "resources": [
        [
          "Người mới · Đọc phần lập trình hướng đối tượng trên Dev.java và mô hình hóa một việc bằng lớp.",
          "https://dev.java/learn/"
        ],
        [
          "Người mới · Làm theo Spring REST Guide để trả về một việc ở dạng JSON.",
          "https://spring.io/guides/gs/rest-service/"
        ],
        [
          "Đào sâu · Dùng Testing the Web Layer của Spring để tách test HTTP và test nghiệp vụ.",
          "https://spring.io/guides/gs/testing-web/"
        ],
        [
          "Đào sâu · Đối chiếu bảng quyền với hướng dẫn phân quyền của OWASP (Open Worldwide Application Security Project — dự án mở về bảo mật ứng dụng).",
          "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
        ]
      ],
      "stage": 2,
      "deps": [
        6,
        7
      ],
      "hours": [
        48,
        36
      ],
      "level": "Trung bình",
      "label": "Kỹ nghệ phần mềm",
      "abbreviations": [
        "API · Application Programming Interface — giao diện để chương trình gọi chức năng của nhau",
        "HTML · HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web",
        "HTTP · Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web",
        "JSON · JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu",
        "OOP · Object-Oriented Programming — lập trình hướng đối tượng",
        "OWASP · Open Worldwide Application Security Project — dự án mở về bảo mật ứng dụng",
        "REST · Representational State Transfer — kiểu kiến trúc dịch vụ web tổ chức quanh tài nguyên",
        "SOLID · Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — năm nguyên lý thiết kế: đơn trách nhiệm, đóng–mở, thay thế Liskov, phân tách giao diện, đảo ngược phụ thuộc",
        "SQL · Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ",
        "UML · Unified Modeling Language — ngôn ngữ mô hình hóa, dùng để vẽ sơ đồ lớp và trình tự"
      ]
    },
    {
      "id": 9,
      "title": "Hạ tầng và điện toán đám mây",
      "objective": "Triển khai một phiên bản ứng dụng lên Linux, lần theo yêu cầu, xác định nơi lưu dữ liệu và phục hồi từ bản phát hành đã biết.",
      "topics": [
        "Linux server, tài khoản dịch vụ, quyền tệp và log",
        "Máy ảo, container, image và volume",
        "Dockerfile, Compose và mạng nội bộ",
        "Nginx reverse proxy, TLS (Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu) và kiểm tra sức khỏe",
        "CI (Continuous Integration — tích hợp liên tục, tự động kiểm tra thay đổi mã)/CD (Continuous Delivery — chuyển giao liên tục, giữ phiên bản đã kiểm thử sẵn sàng phát hành), phát hành, sao lưu và phục hồi",
        "Giám sát, độ trễ, tỉ lệ lỗi, AWS (Amazon Web Services — nền tảng điện toán đám mây của Amazon) và Azure"
      ],
      "notes": [
        "Máy ảo có hệ điều hành khách và kernel riêng. Container Linux dùng chung kernel của máy chủ và cách ly tài nguyên mà tiến trình thấy. Image gồm lớp chỉ đọc cùng chỉ dẫn chạy. Container có lớp ghi riêng. Volume giúp dữ liệu tồn tại khi thay container.",
        "Trình duyệt gửi đến Nginx. Proxy chuyển vào API (Application Programming Interface — giao diện để chương trình gọi chức năng của nhau) trên mạng nội bộ. API tra database bằng tên dịch vụ. Cổng công bố trên máy chủ có thể khác cổng trong container. Dùng chung mã yêu cầu trong log để theo dấu từng chặng.",
        "CI chạy test và xây image gắn với commit. Pipeline triển khai đúng image đã thử, chờ ứng dụng sẵn sàng rồi thử đọc, ghi qua proxy. Theo dõi tỉ lệ lỗi và độ trễ p95, mốc mà khoảng 95% yêu cầu hoàn tất trong thời gian bằng hoặc ngắn hơn. Ghi số mẫu và khoảng đo.",
        "Volume vẫn có thể mất cùng ổ đĩa. Sao lưu nhất quán bằng công cụ database, lưu chỗ độc lập rồi phục hồi vào database mới để kiểm. Muốn quay về image cũ, schema phải tương thích. Thêm trường mới trước khi bỏ cột mà bản cũ còn đọc.",
        "Trên AWS hoặc Azure, xác định tài nguyên tính toán, mạng, lưu trữ và danh tính dịch vụ. EC2 (Elastic Compute Cloud — dịch vụ máy chủ ảo của Amazon) hoặc Azure VM (Virtual Machine — máy ảo chạy hệ điều hành khách) có thể chạy ứng dụng. S3 (Simple Storage Service — dịch vụ lưu trữ đối tượng của Amazon) hoặc Blob Storage giữ bản sao. Ghi vùng dữ liệu, quyền và nguồn chi phí lên sơ đồ. Có thể làm toàn bộ lab trên máy ảo cục bộ."
      ],
      "exercise": "Tìm tiến trình và cổng API trên Linux, đọc log một yêu cầu, đóng gói ứng dụng và gắn volume cho database. Tạo một việc, thay cả hai container rồi kiểm dữ liệu. Dừng riêng API và so phản hồi proxy với log.",
      "project": "Dùng Compose triển khai Nginx, API và database trên Linux. Thêm pipeline kiểm thử, xây image theo commit, triển khai môi trường thử và kiểm đọc/ghi. Viết sổ vận hành cho khởi động, kiểm tra sức khỏe, log, quay lui và phục hồi dữ liệu mẫu.",
      "mastery": "Đánh dấu các điểm có thể lỗi trên đường đi yêu cầu. So p50, p95 và tỉ lệ lỗi dưới cùng tải trước/sau một thay đổi. Diễn tập đưa bản lỗi lên, quay lui và khôi phục vào volume mới. Đo thời gian phục hồi và xác định dữ liệu có thể mất từ bản sao gần nhất.",
      "outcome": "Tái tạo môi trường từ cấu hình, tìm lớp gây lỗi qua bằng chứng và bàn giao quy trình phát hành, phục hồi.",
      "assessment": "Nhờ người khác triển khai trên máy sạch theo sổ. Kiểm đọc/ghi và đủ dữ liệu sau phục hồi. Báo cáo tự học cần nêu tải, số mẫu, phân vị độ trễ, thời gian phục hồi và giới hạn phép đo.",
      "teaching": [
        "Slide · Vẽ Trình duyệt → Nginx → API → Database. Đặt thẻ volume cạnh database rồi thay thẻ container.",
        "Lab · Tạo việc “Hẹn học”, ghi mã, thay container và tìm lại. Phục hồi bản sao vào volume trống rồi tìm lại theo mã.",
        "Quiz · Nếu ổ đĩa chứa cả volume và bản sao duy nhất hỏng thì sao? Cần bản sao nhất quán ở nơi độc lập. Kiểm tra bằng một lần phục hồi thử."
      ],
      "resources": [
        [
          "Người mới · Thực hành dòng lệnh, quyền tệp và tiến trình trên Linux Journey.",
          "https://linuxjourney.com/"
        ],
        [
          "Người mới · Học image, container, volume và ứng dụng nhiều dịch vụ với Docker Docs.",
          "https://docs.docker.com/get-started/"
        ],
        [
          "Người mới · Đối chiếu phần tính toán, lưu trữ và mạng của Azure Fundamentals với sơ đồ cục bộ.",
          "https://learn.microsoft.com/training/"
        ],
        [
          "Đào sâu · Dùng bài shell và quản lý phiên bản của MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) Missing Semester để tự động hóa kiểm tra phát hành.",
          "https://missing.csail.mit.edu/"
        ]
      ],
      "stage": 2,
      "deps": [
        5,
        6,
        8
      ],
      "hours": [
        36,
        30
      ],
      "level": "Khá khó",
      "label": "Hạ tầng và đám mây",
      "abbreviations": [
        "API · Application Programming Interface — giao diện để chương trình gọi chức năng của nhau",
        "AWS · Amazon Web Services — nền tảng điện toán đám mây của Amazon",
        "CD · Continuous Delivery — chuyển giao liên tục, giữ phiên bản đã kiểm thử sẵn sàng phát hành",
        "CI · Continuous Integration — tích hợp liên tục, tự động kiểm tra thay đổi mã",
        "EC2 · Elastic Compute Cloud — dịch vụ máy chủ ảo của Amazon",
        "MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts",
        "S3 · Simple Storage Service — dịch vụ lưu trữ đối tượng của Amazon",
        "TLS · Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu",
        "VM · Virtual Machine — máy ảo chạy hệ điều hành khách"
      ]
    },
    {
      "id": 10,
      "title": "Các chủ đề chuyên sâu",
      "objective": "Chọn một câu hỏi kiểm chứng được, xây nguyên mẫu, so với phương án cơ sở và nêu phạm vi áp dụng của kết luận.",
      "topics": [
        "Web và di động: giao diện, trạng thái, ngoại tuyến",
        "Backend và hệ phân tán: hàng đợi, thử lại, nhất quán",
        "Kỹ thuật dữ liệu: ETL (Extract, Transform, Load — trích xuất, biến đổi rồi nạp dữ liệu), chất lượng và chạy lại",
        "Khoa học dữ liệu và máy học: thống kê, chia tập và đánh giá",
        "LLM và RAG: truy xuất, dẫn nguồn và đánh giá",
        "An ninh mạng: mô hình đe dọa và phòng vệ",
        "Nghiên cứu: MILP, LNS và thí nghiệm tái lập"
      ],
      "notes": [
        "Web và di động · Sau phần mềm, xây màn hình việc cần làm. Trên web, thử dùng hoàn toàn bằng bàn phím và đo thời gian hiện danh sách dài. Trên di động, lưu nháp và mở lại khi mất mạng. Nêu cách giải quyết khi hai thiết bị sửa cùng một việc.",
        "Backend và hệ phân tán · Sau mạng, database và hạ tầng, đưa nhắc việc vào hàng đợi. Worker có thể xong việc nhưng dừng trước khi xác nhận, khiến thông điệp được giao lại. Dùng khóa nghiệp vụ ổn định cùng ràng buộc duy nhất. Nạp hai thông điệp cùng khóa rồi đếm kết quả.",
        "Kỹ thuật dữ liệu · Nạp log hoàn tất việc vào bảng sự kiện rồi tổng hợp theo tuần. Chọn khóa để chạy lại một lô vẫn cho cùng số hàng. Theo dõi trùng, trường thiếu và sự kiện đến muộn. Bàn giao đầu vào, truy vấn, số hàng dự kiến và bảng tổng hợp.",
        "Khoa học dữ liệu và máy học · Dự báo việc trễ hạn. Huấn luyện trên dữ liệu cũ và đánh giá ở giai đoạn sau. Chỉ dùng thông tin đã biết tại lúc dự báo. So với quy tắc cảnh báo khi gần hạn. Báo cáo precision, recall và chi phí cảnh báo nhầm.",
        "LLM và RAG · Chia ghi chú thành đoạn có mã nguồn và số trang. Bộ truy xuất chọn đoạn bằng từ khóa hoặc độ tương đồng vector. Mô hình ngôn ngữ nhận câu hỏi cùng các đoạn để trả lời có dẫn chứng. Đánh giá riêng việc tìm đúng đoạn và việc bằng chứng hỗ trợ câu trả lời. Thêm câu hỏi ngoài tài liệu.",
        "An ninh mạng · Vẽ ranh giới tin cậy quanh API và database. Ghi dữ liệu cần bảo vệ, người được đọc và tác động khi lộ. Cấp quyền tối thiểu, giữ bí mật ngoài Git, kiểm quyền từng hành động và kiểm bảng quyền bằng tài khoản mẫu. Nộp sơ đồ cùng kết quả test phòng vệ.",
        "Nghiên cứu · Dùng biến nhị phân xᵢⱼ để giao việc j cho người i. Mỗi việc có một người và tải mỗi người bị giới hạn. Tối thiểu hóa tổng chi phí tuyến tính. LNS giữ một phần nghiệm khả thi, mở lại một nhóm quyết định rồi tìm cách sửa tốt hơn. Dùng bộ kiểm độc lập để phát hiện nghiệm rẻ nhưng vi phạm ràng buộc."
      ],
      "exercise": "Chọn nhánh, ghi câu hỏi, đầu vào, đầu ra và một chỉ số trước khi viết mã. Với RAG, tạo 12 câu hỏi từ năm tài liệu tự viết. Ghi đoạn đáp án cho tám câu và đánh dấu bốn câu thiếu bằng chứng. Đếm số lần truy xuất từ khóa tìm đúng đoạn trong ba kết quả đầu.",
      "project": "Xây một sản phẩm thuộc nhánh đã chọn. Ví dụ, chatbot RAG trả lời câu hỏi tiếng Việt từ tài liệu riêng, kèm mã đoạn và báo khi thiếu bằng chứng. Nộp câu hỏi có nhãn, bảng tách lỗi truy xuất và sinh câu trả lời, bản demo, hướng dẫn chạy lại và ba ví dụ có giải thích.",
      "mastery": "So lời giải tham lam, bộ giải MILP và LNS trên cùng bài toán, máy và thời hạn. Ghi trạng thái, nghiệm khả thi tốt nhất, cận nếu có, thời gian và phân bố qua nhiều seed. Tách dữ liệu chỉnh tham số khỏi dữ liệu đánh giá. Với RAG, thay đúng một yếu tố như độ dài đoạn rồi phân tích các câu đổi kết quả.",
      "outcome": "Có hồ sơ chuyên ngành gồm sản phẩm chạy được, tiêu chí, số đo, phân tích một thất bại và câu hỏi tiếp theo.",
      "assessment": "Người khác phải chạy được với đầu vào mới, tái tạo kết quả cơ sở và tìm thấy chứng cứ. Với RAG, báo cáo số câu có nguồn đúng trong top 3 trên tám câu có đáp án, số câu dẫn nguồn đúng và số lần từ chối đúng trên bốn câu ngoài tài liệu. Với tối ưu, kiểm ràng buộc mọi nghiệm và nêu ngân sách tính, số lượt chạy.",
      "teaching": [
        "Slide · Đặt câu hỏi cạnh ba thẻ ghi chú. Khoanh mã thẻ có bằng chứng và viết câu trả lời ngắn kèm mã.",
        "Lab · Một người chọn thẻ, người kia chỉ trả lời từ thẻ đó. Thay thẻ liên quan bằng thẻ nhiễu và tìm bước xuất hiện lỗi.",
        "Quiz · Truy xuất đúng đoạn nhưng câu trả lời sai. Kiểm gì tiếp? Đối chiếu từng mệnh đề với đoạn đã cấp, rồi xem cách diễn giải và dẫn nguồn."
      ],
      "resources": [
        [
          "Người mới · Học HTML (HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web) ngữ nghĩa, biểu mẫu và khả năng tiếp cận với MDN (Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web) Learn.",
          "https://developer.mozilla.org/en-US/docs/Learn_web_development"
        ],
        [
          "Người mới · Dựng màn hình đầu tiên và học lưu trữ cục bộ trong Android Basics with Compose.",
          "https://developer.android.com/courses/android-basics-compose/course"
        ],
        [
          "Đào sâu · Học sao chép và chịu lỗi ở MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) 6.5840 để phân tích hàng đợi.",
          "https://pdos.csail.mit.edu/6.5840/"
        ],
        [
          "Đào sâu · Đọc Common pitfalls của scikit-learn và thiết kế phép kiểm rò rỉ dữ liệu.",
          "https://scikit-learn.org/stable/common_pitfalls.html"
        ],
        [
          "Đào sâu · Dùng Microsoft Learn để phân biệt bước truy xuất và bước sinh câu trả lời trong RAG.",
          "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"
        ],
        [
          "Đào sâu · Mô hình hóa bài phân công bằng quy hoạch nguyên hỗn hợp với Google OR-Tools.",
          "https://developers.google.com/optimization/mip"
        ]
      ],
      "stage": 3,
      "deps": [
        4
      ],
      "hours": [
        48,
        60
      ],
      "level": "Nâng cao",
      "label": "Chọn hướng chuyên sâu",
      "branchPrep": "Sau M04, chọn một nhánh. Web và di động cần M08. Backend phân tán cần M06–M09. Kỹ thuật dữ liệu dùng M02 và M07. Khoa học dữ liệu và máy học cần M03 và kỹ năng xử lý dữ liệu ở M07. Với LLM (Large Language Model — mô hình ngôn ngữ lớn) và RAG (Retrieval-Augmented Generation — sinh câu trả lời có hỗ trợ truy xuất tài liệu), ôn vector ở M03, truy vấn ở M07 và API (Application Programming Interface — giao diện để chương trình gọi chức năng của nhau) ở M08. An ninh mạng cần M05, M06 và M08. Nghiên cứu MILP (Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp) và LNS (Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có) dùng M03 và M04. Học thêm M09 nếu cần triển khai dịch vụ.",
      "abbreviations": [
        "API · Application Programming Interface — giao diện để chương trình gọi chức năng của nhau",
        "ETL · Extract, Transform, Load — trích xuất, biến đổi rồi nạp dữ liệu",
        "HTML · HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web",
        "LLM · Large Language Model — mô hình ngôn ngữ lớn",
        "LNS · Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có",
        "MDN · Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web",
        "MILP · Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp",
        "MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts",
        "RAG · Retrieval-Augmented Generation — sinh câu trả lời có hỗ trợ truy xuất tài liệu"
      ]
    }
  ]
};
const hardwareLessons = [
  [
    "01-bo-mach-chu",
    "Motherboard",
    "Bo mạch chủ"
  ],
  [
    "02-cpu",
    "Central processing unit (CPU)",
    "Bộ xử lý trung tâm (CPU)"
  ],
  [
    "03-ram",
    "Random access memory (RAM)",
    "Bộ nhớ làm việc (RAM)"
  ],
  [
    "04-ssd",
    "Solid-state drive (SSD)",
    "Ổ lưu trữ thể rắn (SSD)"
  ],
  [
    "05-gpu",
    "Graphics processing unit (GPU)",
    "Bộ xử lý đồ họa (GPU)"
  ],
  [
    "06-bo-nguon",
    "Power supply unit (PSU)",
    "Bộ nguồn (PSU)"
  ]
];
