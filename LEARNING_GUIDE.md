# CS Atlas · Learning Guide

[English](LEARNING_GUIDE.md) · [Tiếng Việt](LEARNING_GUIDE.vi.md)

CS = Computer Science. IT = Information Technology. Module codes M01–M10 identify the ten modules. API = Application Programming Interface, a way for programs to call each other. OSSU = Open Source Society University, an open curriculum.

Open `index.html` to choose a track and keep a record of your progress in this browser.

**Beginner.** Work through M01–M09, then try one specialty in M10. Build a task manager as you go. Start with a command-line program. Add storage, an API, and tests, then deploy the app. By the end, trace one request from the browser across the network to a running process, a database, and the device storing the data.

**Self-study & Mastery.** Try each module's assessment before reading. Use an existing project or a new solution as evidence. If you can reproduce the result, explain your choices, and teach the idea with a different example, select “Mastered” and move on. If one part needs work, select “Needs review” and use the notes and lab for that part. You can use C++, Java, or Python for the analysis. The hours shown are estimates for the full module. Skip work you can already demonstrate.

**How to study a module**

1. **Recall.** Answer the quiz from memory.
2. **Understand.** Draw the model from the Knowledge Notes. Predict what will happen before you run the example.
3. **Implement.** Do the exercise. Save the inputs, the commands you ran, and the outputs.
4. **Explain.** Use your model to explain a surprising result.
5. **Teach.** Use the slides and activity to help a beginner do the task. Check the answer together. Try a different input to see whether they can apply the idea on their own.

After choosing a specialty, find related courses in the [OSSU Computer Science curriculum](https://cs.ossu.dev/).

## Prerequisite map

Each arrow goes from an earlier module to one that uses what you learned there. You can study branches in parallel once you meet their prerequisites. The M10 time estimate covers one specialty.

**Foundation**

- M01 Computers & Information · Start here
- M02 Problem Solving & Programming · M01 Computers & Information
- M03 Math for Computer Science · M02 Problem Solving & Programming

**Core**

- M04 Data Structures & Algorithms · M02 Problem Solving & Programming, M03 Math for Computer Science
- M05 Architecture & Operating Systems · M01 Computers & Information, M02 Problem Solving & Programming
- M06 Networks & the Internet · M05 Architecture & Operating Systems
- M07 Databases · M04 Data Structures & Algorithms

**Applied**

- M08 Software Engineering · M06 Networks & the Internet, M07 Databases
- M09 Infrastructure & Cloud · M05 Architecture & Operating Systems, M06 Networks & the Internet, M08 Software Engineering

**Advanced**

- M10 Choose a Specialty · M04 Data Structures & Algorithms

## M01 · Computer Fundamentals

Foundation · Introductory · Beginner 10 hours · Self-study 4 hours

### Learning Objectives

Trace what happens when you open, edit, and save a photo. Explain how the same bits can represent a number, a letter, or a color.

### Prerequisites

You can start here.

### Topics

- Hardware and software
- The CPU (Central Processing Unit — the processor that runs instructions), RAM (Random Access Memory — working memory for running programs), storage, and input/output devices
- Operating systems and applications
- Bits, bytes, binary, and hexadecimal
- Unicode, UTF-8 (Unicode Transformation Format, 8-bit — a text encoding built from 8-bit units), and RGB (Red, Green, Blue — red, green, and blue light channels) pixels
- Capacity, latency, and data transfer rates

### Knowledge Notes

When you open a photo, the app asks the operating system to read the file from storage. The data moves into memory so the app can decode it. The central processing unit (CPU) runs the instructions, and a graphics processor may help display the image. Saving writes the edited version back to storage. If you close the app while your changes are only in RAM, you may lose them.

Each place in a binary number stands for a power of two. Read 01000001 as an unsigned integer and you get 64 + 1 = 65. Read it as ASCII (American Standard Code for Information Interchange — a character code in which 65 represents A) text and you get the letter A. One byte has eight bits, so it has 256 possible patterns. UTF-8 uses one to four bytes for each Unicode code point. Counting letters on the screen can therefore give a different result from counting bytes in a file.

A pixel is one colored square. A 2 × 2 picture has two rows of two squares, or four pixels. In 8-bit RGB, each pixel stores three numbers from 0 to 255 for red, green, and blue light. A yellow pixel (255, 255, 0) uses one byte for each number, including zero. That is 3 bytes for yellow and 3 + 3 + 3 + 3 = 12 bytes for all four raw pixels. Add one column and you have 3 × 2 = 6 pixels, or 18 bytes.

A 100 × 100 RGB image with eight bits per color channel needs 100 × 100 × 3 = 30,000 bytes for its raw pixels. Compression and file information affect the size on disk. One MB (megabyte — a unit equal to 1,000,000 bytes) is 1,000,000 bytes. One MiB (mebibyte — a unit equal to 1,048,576 bytes) is 1,048,576 bytes. Latency tells you how long you wait for an operation. Bandwidth tells you how much data can move per unit of time.

### Learning Resources

- [Beginner · Watch CS50x Week 0 through the section on how bits represent numbers, letters, and images.](https://cs50.harvard.edu/x/)
- [Go deeper · In Nand2Tetris Project 1, build NOT and AND gates from NAND gates. Test every input combination.](https://www.nand2tetris.org/project01)

### Practical Exercises

Open your system information and record the CPU model, RAM size, and storage capacity. Check memory use before and after opening a large image. Identify the parts in a teardown photo of your model or in a powered-off practice computer. Create two UTF-8 files without a final newline. Put A in one and the single character ế in the other, then compare their byte counts.

### Projects

Create a one-page computer profile with a parts diagram, your measurements, and the path a photo takes through the machine. Compare your predicted raw image size with the actual file size. Give one possible reason for the difference.

**Self-study & Mastery**

Predict the raw size of a 1920 × 1080 RGBA (Red, Green, Blue, Alpha — color channels plus an alpha channel for opacity) image with eight bits per channel. Check it with a short program. Time several reads of the same file and explain how a cache might affect the results. Identify one conclusion the measurements cannot support. Move on if you can explain your steps and back them up with measurements.

### Expected Outcomes

Read a computer's specifications, estimate raw data size, and point to where the data lives at each step.

### Assessment

Convert 13 to binary (1101) and explain the four place values. Show why the RGBA example needs 8,294,400 bytes. On your diagram, point to the step that saves the image to persistent storage. Give one reason the file size can differ from the raw pixel size.

### Teaching Materials

- Slides · Show an SSD (Solid-State Drive — a drive that stores data in solid-state memory), RAM, and a CPU side by side. Draw SSD → RAM ↔ CPU and ask learners to trace a photo as it opens. Add an arrow from RAM to the SSD when the user saves.
- Class activity · Label four cards 8, 4, 2, and 1. Turn cards on or off to show 5, 10, and 13. Read the pattern your partner makes.
- Quiz · How many bytes do the pixels of a 2 × 2 RGB image need at one byte per channel? Answer: 12 bytes, from four pixels with three channels each.

Start with [00 · Meet the parts of a computer](lessons/M01/00-tong-quan-linh-kien.pptx). Follow a sentence from keyboard to screen and storage. Then take the Beginner lessons in order or choose a Mastery lesson to explore one part. Each PowerPoint is in Vietnamese and includes 60 minutes of instruction and 30 minutes of practice.

[Script and worked answers · 00](lessons/M01/00-tong-quan-linh-kien.en.html) · [Download all 13 scripts in both languages](lessons/M01-scripts-en-vi.zip)

| Part | Beginner | Mastery |
|---|---|---|
| Motherboard | [PowerPoint](lessons/M01/beginner/01-bo-mach-chu.pptx) · [Script and worked answers](lessons/M01/beginner/01-bo-mach-chu.en.html) | [PowerPoint](lessons/M01/mastery/01-bo-mach-chu.pptx) · [Script and worked answers](lessons/M01/mastery/01-bo-mach-chu.en.html) |
| Central processing unit (CPU) | [PowerPoint](lessons/M01/beginner/02-cpu.pptx) · [Script and worked answers](lessons/M01/beginner/02-cpu.en.html) | [PowerPoint](lessons/M01/mastery/02-cpu.pptx) · [Script and worked answers](lessons/M01/mastery/02-cpu.en.html) |
| Random access memory (RAM) | [PowerPoint](lessons/M01/beginner/03-ram.pptx) · [Script and worked answers](lessons/M01/beginner/03-ram.en.html) | [PowerPoint](lessons/M01/mastery/03-ram.pptx) · [Script and worked answers](lessons/M01/mastery/03-ram.en.html) |
| Solid-state drive (SSD) | [PowerPoint](lessons/M01/beginner/04-ssd.pptx) · [Script and worked answers](lessons/M01/beginner/04-ssd.en.html) | [PowerPoint](lessons/M01/mastery/04-ssd.pptx) · [Script and worked answers](lessons/M01/mastery/04-ssd.en.html) |
| Graphics processing unit (GPU) | [PowerPoint](lessons/M01/beginner/05-gpu.pptx) · [Script and worked answers](lessons/M01/beginner/05-gpu.en.html) | [PowerPoint](lessons/M01/mastery/05-gpu.pptx) · [Script and worked answers](lessons/M01/mastery/05-gpu.en.html) |
| Power supply unit (PSU) | [PowerPoint](lessons/M01/beginner/06-bo-nguon.pptx) · [Script and worked answers](lessons/M01/beginner/06-bo-nguon.en.html) | [PowerPoint](lessons/M01/mastery/06-bo-nguon.pptx) · [Script and worked answers](lessons/M01/mastery/06-bo-nguon.en.html) |

### Next Steps

M02 Problem Solving & Programming, M05 Architecture & Operating Systems

### Abbreviations in this module

- ASCII · American Standard Code for Information Interchange — a character code in which 65 represents A
- CPU · Central Processing Unit — the processor that runs instructions
- MB · megabyte — a unit equal to 1,000,000 bytes
- MiB · mebibyte — a unit equal to 1,048,576 bytes
- RAM · Random Access Memory — working memory for running programs
- RGB · Red, Green, Blue — red, green, and blue light channels
- RGBA · Red, Green, Blue, Alpha — color channels plus an alpha channel for opacity
- SSD · Solid-State Drive — a drive that stores data in solid-state memory
- UTF-8 · Unicode Transformation Format, 8-bit — a text encoding built from 8-bit units

## M02 · Computational Thinking & Programming

Foundation · Introductory · Beginner 32 hours · Self-study 8 hours

### Learning Objectives

Turn a written request into an algorithm with clear inputs, outputs, and edge cases. Implement it in Python and check the results against answers you worked out by hand.

### Prerequisites

M01 Computers & Information

### Topics

- Breaking a problem into parts and choosing which details matter
- Pseudocode and flowcharts
- Variables, types, conditions, and loops
- Functions and variable scope
- Lists, dictionaries, and strings
- JSON (JavaScript Object Notation — a text format for storing or exchanging data) files, exceptions, debugging, and testing

### Knowledge Notes

Start with a small example you can solve by hand. To list unfinished tasks, take a list where each task has an ID (identifier — a value that identifies an item), a name, and a status. Visit each task and keep it if it is unfinished. After each step, the result should contain exactly the unfinished tasks you have visited. This rule helps you check the loop even when the input is empty.

Act out the loop with three tasks. Task 11 is unfinished, 12 is done, and 13 is unfinished. Start with []. After task 11 the result is [11]. Task 12 is done, so the result stays [11]. Task 13 adds its ID, giving [11, 13]. Return the result after visiting every task. Returning on the first pass would leave out task 13.

Python variables refer to objects. If a is a list and you write b = a, adding an item to b changes the list seen through a as well. A function that builds a new result list can leave the input alone. Give each function one job, such as filtering tasks, reading a file, or showing results. This makes the logic easy to test with a small example.

Decide how to handle three cases before writing the file code. A missing file can mean this is the first run. A valid empty list means there are no tasks yet. If the JSON is damaged, report the error and keep the file so the user can repair it. Save data in one run and open it in another to check that it lasts.

### Learning Resources

- [Beginner · In CS50P, practice functions, conditions, and loops. Use Unit Tests and File I/O (Input/Output — reading input and writing output) for the project.](https://cs50.harvard.edu/python/)
- [Go deeper · Compare your command-line design with Data Structures, Input and Output, and Errors and Exceptions in the Python Tutorial.](https://docs.python.org/3/tutorial/)

### Practical Exercises

Draw a flowchart for completing a task. Trace it with an empty list, a valid ID, and a missing ID. Write a function that filters unfinished tasks. Predict each output, then run the function. Add a test that checks the input is still the same after filtering.

### Projects

Build a command-line task manager that can add tasks, list them, and mark them complete by a stable ID. Save the tasks as JSON between runs. Write an example that lets a classmate create two tasks with the same name, finish just one, and reopen the list.

**Self-study & Mastery**

Use an earlier Python or Java project as your starting test. Separate the task rules from the file operations. Reproduce a state bug with a test and keep that test to catch the bug if it returns. Design a save operation that writes a temporary file and then replaces the original on the same file system. Explain what the user will find if the program stops halfway through. Skip syntax practice if your existing work shows these skills.

### Expected Outcomes

Build a small program that saves data, interpret errors while it runs, and turn a behavior requirement into a repeatable test.

### Assessment

Demonstrate all three commands across two runs. Check an empty list, duplicate names, and a missing ID. Damage a copy of the data file. Verify that the program reports the error and preserves that copy. Explain when the task search loop stops.

### Teaching Materials

- Slides · Write three tasks on cards with different IDs. Draw a decision diamond labeled “Done?” with branches for keeping or skipping a card. Place the result cards beside three lines of loop pseudocode.
- Class activity · One partner plays the computer while the other reads the filtering instructions. Swap roles and try an empty list before running Python.
- Quiz · Two tasks have the same name and different IDs. Which one might a function update if it searches by name? Answer: it depends on the search order. A unique ID lets the caller choose exactly one.

### Next Steps

M03 Math for Computer Science, M04 Data Structures & Algorithms, M05 Architecture & Operating Systems

### Abbreviations in this module

- I/O · Input/Output — reading input and writing output
- ID · identifier — a value that identifies an item
- JSON · JavaScript Object Notation — a text format for storing or exchanging data

## M03 · Mathematics for CS

Foundation · Intermediate · Beginner 40 hours · Self-study 24 hours

### Learning Objectives

Write true-or-false conditions using logic, prove a claim about discrete objects, and use probability or linear algebra to model a small decision.

### Prerequisites

M02 Problem Solving & Programming

### Topics

- Statements, quantifiers, and truth tables
- Sets, relations, and functions
- Counting, induction, and counterexamples
- Graphs and prerequisite relationships
- Conditional probability, independence, and expected value
- Vectors, dot products, and matrix multiplication

### Knowledge Notes

Let P be the set of prerequisites and D the set of completed modules. A module is available if P ⊆ D, meaning every item in P is also in D. If P is empty, any D meets the rule. The opposite of “all prerequisites are complete” is “at least one prerequisite is missing.” Mixing up “all” and “any” could unlock a module after just one requirement is met.

Suppose A takes 2 hours for 3 points, and B takes 3 hours for 4 points. Taking both uses 2 + 3 = 5 hours and earns 3 + 4 = 7 points. That makes the schedule feasible under a five-hour limit. To show it is optimal, compare it with all other feasible schedules. For example, A and C earn 9 points but take 6 hours, so rule that schedule out before comparing scores.

A proof by induction needs a starting case and a step. The empty set has one subset. Add a new item to a set of n items. For each old subset you now have two choices: include the new item or leave it out. The count doubles from 2ⁿ to 2⁽ⁿ⁺¹⁾. Small examples suggest the pattern. The induction step proves it for every nonnegative integer n.

Pick one of four flashcards at random, with each card equally likely. Two are math cards and two are networking cards. Once you know you drew a math card, only two possibilities remain. If you reviewed one math card, the chance you reviewed the card you drew is 1/2. To find expected study time, multiply each possible duration by its probability and add the results. Expected times for several activities add together even when the activities depend on each other.

The vector x = (1, 0, 1) selects the first and third sessions. If their durations are given by h = (2, 3, 4), the dot product h·x is 6 hours. Put several rows into a matrix A and Ax can calculate hours, cost, and other resource use at once. Use the same unit for all terms you add within a row.

### Learning Resources

- [Beginner · In the MIT (Massachusetts Institute of Technology — a university that publishes open course materials) 6.042J open textbook, work through examples on statements, sets, counting, and probability.](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)
- [Go deeper · Study systems of equations and matrix multiplication in MIT 18.06SC Unit I. Explain what each row in your schedule model measures.](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)

### Practical Exercises

Build a truth table for completing both A and B. List all subsets of three sessions and check the count by induction. Make a table of reviewed cards by subject and use it to calculate a conditional probability. Multiply a 2 × 3 matrix by a session selection vector by hand.

### Projects

Plan a review schedule with five hours available. Three sessions take (2, 3, 4) hours and are worth (3, 4, 6) points. List all eight subsets and calculate hours and points for each. Show every feasible schedule and the one with the most points. Check your hand calculations against a Python program.

**Self-study & Mastery**

Model the schedule with binary variables. If session j requires session i, use xⱼ ≤ xᵢ. Check your mixed-integer linear programming (MILP) model by listing every choice for a small example. Then try large neighborhood search (LNS) on a larger example. Record the feasible solution, runtime, random seed, and any bound. Claim an optimum only if the bound proves it or you have checked every choice.

### Expected Outcomes

Express a requirement in symbols, disprove a false claim with a counterexample, and explain the meaning of each coefficient in a decision model.

### Assessment

Prove there are eight subsets of three sessions. Show that the first two sessions earn seven points in five hours. Use your table to prove this is optimal. Write the unlock rule for two prerequisites and give a counterexample to replacing AND with OR. Explain the denominator in your conditional probability calculation.

### Teaching Materials

- Slides · Draw sets for required and completed modules. Lay out cards for sessions of 2, 3, and 4 hours. Use three on/off boxes to select cards and add the hours.
- Class activity · Divide the eight possible schedules among small groups. Record hours and points in one table. Explain how you know every choice is present.
- Quiz · If B requires A, does xB = 0 force xA = 0? Answer: no. The rule xB ≤ xA allows (xA, xB) = (1, 0).

### Next Steps

M04 Data Structures & Algorithms

### Abbreviations in this module

- LNS · Large Neighborhood Search — a search that reconsiders a group of choices at a time
- MILP · Mixed-Integer Linear Programming — linear optimization with integer decisions
- MIT · Massachusetts Institute of Technology — a university that publishes open course materials

## M04 · Data Structures & Algorithms

Core · Intermediate · Beginner 48 hours · Self-study 32 hours

### Learning Objectives

Choose a data structure based on the operations you need. Explain why your algorithm works and predict how its cost changes as the input grows.

### Prerequisites

M02 Problem Solving & Programming, M03 Math for Computer Science

### Topics

- Arrays and linked lists: the cost of reading, inserting, and deleting items
- Stacks, queues, hash tables, collisions, and load factor
- Search trees, heaps, graphs, breadth-first search (BFS), and depth-first search (DFS)
- Sorting, binary search, and loop invariants
- Greedy algorithms, dynamic programming, and counterexamples
- Time and space complexity, worst-case cost, and amortized cost

### Knowledge Notes

An array lets you calculate an item's address from its index. Inserting at the front of a packed array means shifting the remaining items. In a linked list, inserting takes only a few link changes once you have found the position. Finding it can take a walk through the entire list. Include that search when comparing costs.

A stack removes the newest item first, which helps when you need to retrace your steps. A queue removes the oldest item first. BFS uses a queue to visit a graph one layer at a time. With adjacency lists and a visited mark set when each vertex enters the queue, BFS takes O(V + E) time for V vertices and E edges. In an unweighted graph, it finds a path with the fewest edges.

A hash function narrows the search to a bucket. When keys collide, the program must compare keys within that bucket. An expected lookup cost of O(1) depends on a good spread of keys and a suitable load factor. A balanced search tree supports range queries and keeps lookup time at O(log n).

A greedy algorithm makes choices it never takes back. You need a reason each choice is safe. To make 6 with coins worth 1, 3, and 4, taking the largest first uses three coins. Two 3s are enough. Dynamic programming starts with d[0] = 0. For each sum s, try each coin c ≤ s that leaves a reachable sum. Set d[s] to the smallest 1 + d[s − c]. For k coin values and integer target S, this takes O(kS) time and O(S) space.

### Learning Resources

- [Beginner · Watch the Algorithms and Data Structures weeks of CS50x. Trace one search yourself.](https://cs50.harvard.edu/x/)
- [Go deeper · Try the graph search and dynamic programming exercises in MIT (Massachusetts Institute of Technology — a university that publishes open course materials) 6.006 before checking the solutions.](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

### Practical Exercises

Trace a stack and a queue on paper. Use a hash table to count how often items occur. Implement binary search on a sorted list. Test an empty list, repeated keys, a missing key, and keys at both ends. Count comparisons as you double the input size.

### Projects

Build a route finder that uses the fewest hops between classrooms. Read an edge list, build adjacency lists, and record each vertex's parent during BFS. Use the parents to print a route. Submit a map, your code, and tests for a trip to the same room, a cycle, and an unreachable room.

**Self-study & Mastery**

Design two solutions to the same scheduling or coin-change problem. Find an input where a shortcut fails. Compare both solutions with exhaustive search on small examples. Identify inputs for which each approach is worth using. Report time, memory, input sizes, and the limits of your conclusion.

### Expected Outcomes

Turn a problem description into a model, implement and test a solution, and explain which assumptions make it correct.

### Assessment

Recover a shortest path on a new graph using BFS. Explain what the visited set does and derive the time bound by counting vertex and edge visits. For mastery, change one assumption and show why the old solution can lose its guarantee.

### Teaching Materials

- Slides · Draw A–B–D and A–C–E–D. Color the layers starting at A. Follow the parent links back from D to A.
- Pair activity · One person holds vertex cards in a queue. The other records which vertices have been seen. Add edge B–C. Explain why each vertex still enters the queue only once.
- Quiz · If edges have different travel times, does BFS guarantee the fastest trip? Answer: BFS minimizes the number of edges. Two fast edges can take less time than one slow edge.

### Next Steps

M07 Databases, M10 Choose a Specialty

### Abbreviations in this module

- BFS · Breadth-First Search — graph search that visits one layer at a time
- DFS · Depth-First Search — graph search that follows one branch before backtracking
- MIT · Massachusetts Institute of Technology — a university that publishes open course materials

## M05 · Computer Architecture & Operating Systems

Core · Intermediate · Beginner 40 hours · Self-study 32 hours

### Learning Objectives

Trace a machine instruction as it changes a register. Explain how an operating system shares CPU (Central Processing Unit — the processor that runs instructions) time, protects memory, and stores data.

### Prerequisites

M01 Computers & Information, M02 Problem Solving & Programming

### Topics

- Logic gates, adders, the arithmetic logic unit (ALU), registers, and the instruction cycle
- Instruction sets, assembly language, machine code, cache, and RAM (Random Access Memory — working memory for running programs)
- The kernel, system calls, processes, threads, and scheduling
- Virtual addresses, paging, page faults, and resident memory
- File systems, files, directories, buffers, and durable writes
- Concurrency, race conditions, mutexes, and deadlocks

### Knowledge Notes

A logic gate transforms input bits according to a truth table. A circuit such as an ALU computes a result from its current inputs. A register holds a value across clock cycles. In a simple CPU, the program counter points to the instruction to fetch. The control unit decodes it and selects a path for the data. The CPU then updates registers or memory.

A process has its own virtual address space and resources managed by the kernel, the core of the operating system. Threads in one process share data, but each has its own stack and execution state. A system call lets a program ask the kernel to do work, such as reading a file or creating a process, within its permissions.

A page table maps virtual pages to physical memory frames. If a page is missing, a page fault lets the kernel allocate a frame or load the data. Resident set size (RSS) measures memory currently in RAM. Virtual size can include space the process has only reserved. A file write can also sit in a buffer. To promise that saved data will survive a failure, an app must account for how it flushes writes and what the storage system guarantees.

Two threads increasing the same variable can both read the same old value and write back the same result. One increase is lost. A mutex is a lock that can protect the whole read–change–write sequence. Threads that take several locks in different orders can wait for each other forever. Using a consistent order prevents this circular wait.

### Learning Resources

- [Beginner · In Nand2Tetris Project 4, use the CPU Emulator to watch the registers change one instruction at a time.](https://www.nand2tetris.org/project04)
- [Go deeper · Read the OSTEP (Operating Systems: Three Easy Pieces — an operating systems textbook) chapters on processes, address spaces, locks, and file system implementation. Try the chapter simulations.](https://pages.cs.wisc.edu/~remzi/OSTEP/)

### Practical Exercises

On Linux or in a Linux virtual machine, run sleep 60 in the background. Use ps to find its process ID (identifier — a value that identifies an item) (PID (Process Identifier — a process identifier)), parent ID (PPID (Parent Process Identifier — the identifier of the parent process)), and state. In a Python program, compare RSS before and after allocating and keeping a 16 MiB (mebibyte — a unit equal to 1,048,576 bytes) bytearray, then pause the program. Create a file, read it after the writer exits, and draw the layers involved.

### Projects

Create an observation log for a local process. Record the launch command, parent and child processes, RSS, and open files listed in /proc/PID/fd for your process. Draw the path of a file write and predict what will remain after the process exits.

**Self-study & Mastery**

Build a multithreaded counter in Java or C++. Write one version with a mutex and another with an atomic integer. Compare the final counts with the expected number of increases. Measure what happens as you add threads. Explain how competition for shared data can slow the program down. Trace a short Hack assembly program by hand to connect addition with a register update.

### Expected Outcomes

Use measurements to distinguish a busy CPU from memory pressure. Draw the boundary between a user program and the kernel. Identify the data threads share.

### Assessment

Predict the state of a sleeping process, explain the difference between virtual size and RSS, and draw an order of thread operations that loses an update. For mastery, use measurements to defend your choice of synchronization and identify one limit of the experiment.

### Teaching Materials

- Slides · Draw LOAD, ADD, and STORE beside three memory cells. Show two threads reading a cell that holds 4. Circle the three steps the lock must protect.
- Class activity · Two learners act as threads. Both read the number on the board, add one on paper, and take turns writing the result. Repeat with a lock card. Only its holder may do the three steps.
- Quiz · Two threads read 4 and each writes 5. How much did the counter increase? Answer: one. The second write stores the same result as the first.

### Next Steps

M06 Networks & the Internet, M09 Infrastructure & Cloud

### Abbreviations in this module

- ALU · Arithmetic Logic Unit — the unit that computes arithmetic and logical operations
- CPU · Central Processing Unit — the processor that runs instructions
- ID · identifier — a value that identifies an item
- MiB · mebibyte — a unit equal to 1,048,576 bytes
- OSTEP · Operating Systems: Three Easy Pieces — an operating systems textbook
- PID · Process Identifier — a process identifier
- PPID · Parent Process Identifier — the identifier of the parent process
- RAM · Random Access Memory — working memory for running programs
- RSS · Resident Set Size — the amount of a process's memory currently in physical memory

## M06 · Computer Networks & Internet

Core · Intermediate · Beginner 30 hours · Self-study 24 hours

### Learning Objectives

Trace a web request across a local network and the Internet. Calculate network addresses and identify which layer to check when a connection fails.

### Prerequisites

M05 Architecture & Operating Systems

### Topics

- OSI (Open Systems Interconnection — a seven-layer reference model for networking) and TCP (Transmission Control Protocol — a protocol for reliable, ordered byte streams)/IP (Internet Protocol — the protocol for addressing and routing packets) layers and how they wrap data
- Ethernet, MAC (Media Access Control — in networking, a MAC address identifies a link-layer interface) addresses, ARP (Address Resolution Protocol — a protocol for looking up a local link-layer address), switches, and routers
- IPv4 (Internet Protocol version 4 — the version of IP with 32-bit addresses), subnet masks, CIDR (Classless Inter-Domain Routing — addressing and routing using network prefixes such as /26) prefixes, gateways, and DHCP (Dynamic Host Configuration Protocol — a protocol that gives hosts their network settings)
- IP, TCP, UDP (User Datagram Protocol — a protocol for sending individual datagrams), ports, and sockets
- DNS (Domain Name System — the system that looks up records for domain names), HTTP (Hypertext Transfer Protocol — the web request and response protocol), HTTPS (Hypertext Transfer Protocol Secure — HTTP over a connection secured by TLS), and TLS (Transport Layer Security — a protocol for securing a connection)
- Secure connections, certificate checks, and service access controls

### Knowledge Notes

Each network layer wraps the data it receives. On a local Ethernet network, a switch forwards frames using MAC addresses. A router chooses the next hop using the destination IP prefix. A new frame usually carries the packet after each router hop. The OSI model gives names to these functions. TCP/IP describes the protocols you actually use.

In 192.168.10.0/26, the first 26 bits are the network prefix. The remaining six bits allow 64 addresses. Here .0 identifies the network, .63 is the broadcast address, and ordinary hosts can use .1 through .62. The prefix tells a host whether to send directly or use its gateway. When a host joins, DHCP can supply its address, prefix length, gateway, and DNS server.

DNS looks up records for a name. A and AAAA records give IP addresses. For HTTPS over HTTP/1.1 or HTTP/2, the client opens a TCP connection and uses TLS to check the server's certificate and protect the data. HTTP/3 uses QUIC over UDP. An HTTP 404 means the client received an application-level response.

A request takes time to resolve a name, connect, transfer data, and process it. A second visit may reuse a DNS result, an existing connection, or cached content. To investigate the cause, keep the URL (Uniform Resource Locator — the address of a resource such as a web page) and network conditions the same. Record the cache settings and compare the timing charts in your browser's developer tools.

### Learning Resources

- [Beginner · Read MDN (Mozilla Developer Network — the original name of the MDN Web Docs reference)'s How does the Internet work? Draw the route between two networks.](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work)
- [Go deeper · Use Kurose and Ross's online lectures, interactive subnet exercises, and Wireshark labs with sample traces.](https://gaia.cs.umass.edu/kurose_ross/)

### Practical Exercises

Split 192.168.10.0/24 into four /26 subnets. Give the network address, broadcast address, and one valid gateway for each. Open a web page and use the browser's Network panel to record its URL, status code, protocol, and response wait time.

### Projects

Draw and build two local networks in a simulator. Connect them with a router and use one switch per network. Put a client at 192.168.10.2/26 and a web server at 192.168.10.66/26. Assign the router interfaces .1 and .65. Give each machine a gateway in its own subnet. Open the page from the client and save the address table and test results.

**Self-study & Mastery**

On your own service, measure DNS time, connection time, and the wait for the first byte. Compare at least five visits and record the cache conditions. Describe the destination addresses or names used by the switch, router, and application at each step. Use your results to choose where to improve performance.

### Expected Outcomes

Plan addresses for a small network, connect two subnets, and explain test results layer by layer.

### Assessment

Give the correct host ranges for all four subnets. Have a partner rebuild the network from your notes. If the server works by IP but the name fails to resolve, choose a DNS check and explain why you would start there.

### Teaching Materials

- Slides · Draw laptop – switch – router – switch – server. Label the final destination IP on the packet and the next hop's MAC on the frame. Redraw the frame after the router.
- Class activity · Put one envelope inside another. Change the outer recipient at each hop and keep the inner destination label. Match the labels to addresses on your network diagram.
- Quiz · When 192.168.10.2/26 sends to .66, whose MAC address does it look up with ARP? Answer: its local gateway's MAC address, because .66 is on the next subnet.

### Next Steps

M08 Software Engineering, M09 Infrastructure & Cloud

### Abbreviations in this module

- ARP · Address Resolution Protocol — a protocol for looking up a local link-layer address
- CIDR · Classless Inter-Domain Routing — addressing and routing using network prefixes such as /26
- DHCP · Dynamic Host Configuration Protocol — a protocol that gives hosts their network settings
- DNS · Domain Name System — the system that looks up records for domain names
- HTTP · Hypertext Transfer Protocol — the web request and response protocol
- HTTPS · Hypertext Transfer Protocol Secure — HTTP over a connection secured by TLS
- IP · Internet Protocol — the protocol for addressing and routing packets
- IPv4 · Internet Protocol version 4 — the version of IP with 32-bit addresses
- MAC · Media Access Control — in networking, a MAC address identifies a link-layer interface
- MDN · Mozilla Developer Network — the original name of the MDN Web Docs reference
- OSI · Open Systems Interconnection — a seven-layer reference model for networking
- TCP · Transmission Control Protocol — a protocol for reliable, ordered byte streams
- TLS · Transport Layer Security — a protocol for securing a connection
- UDP · User Datagram Protocol — a protocol for sending individual datagrams
- URL · Uniform Resource Locator — the address of a resource such as a web page

## M07 · Database & Data Management

Core · Intermediate · Beginner 32 hours · Self-study 28 hours

### Learning Objectives

Turn business rules into a data model, keep those rules true during simultaneous updates, and read a query execution plan.

### Prerequisites

M04 Data Structures & Algorithms

### Topics

- Entity-relationship diagrams (ERDs (Entity–Relationship Diagram — a diagram of entities and their relationships)), entities, relationship counts, primary keys, and foreign keys
- SQL (Structured Query Language — a language for working with relational data), JOIN, GROUP BY, NULL, and constraints
- Functional dependencies, normalization, and update problems
- B-tree indexes, selectivity, and EXPLAIN
- Transactions, ACID (Atomicity, Consistency, Isolation, Durability — four properties of database transactions), isolation levels, and recovery
- NoSQL (Not Only SQL — a family of data systems including document and key-value stores), document models, embedding, and references

### Knowledge Notes

An enrollment row links a learner to a class. A combined key (learner_id, class_id) prevents duplicate enrollments. Copying the learner's name onto every row would mean updating several copies when it changes. Put the name in a Learner table and refer to it with a foreign key. A JOIN brings the related rows back together.

A B-tree index keeps keys in order, which helps the database find values or ranges. If a query needs most rows, reading the table in order can cost less than many index lookups. An index also uses storage and adds work to writes. Check the scan type, estimated rows, and actual rows to explain a plan.

A transaction groups changes into one unit. It can commit them or roll them back. ACID describes four properties. Atomicity makes the changes take effect together. Consistency relies on constraints and correct business rules. Isolation controls how simultaneous transactions interact. Durability protects committed changes according to the database and storage settings.

A document database can embed data you often read together, such as the lines of an order. When several documents hold the same information, decide which copy to update first and how to keep the others in sync. Use size, update frequency, and common queries to choose between embedding data and storing a reference.

### Learning Resources

- [Beginner · Work through tables, joins, aggregates, foreign keys, and transactions in the PostgreSQL Tutorial.](https://www.postgresql.org/docs/current/tutorial.html)
- [Go deeper · After your SQL project runs, study indexes, query planning, and concurrency control in CMU (Carnegie Mellon University — a university offering the database systems course) 15-445.](https://15445.courses.cs.cmu.edu/)

### Practical Exercises

Create tables for learners, classes, and enrollments. Count learners in every class, including empty classes. Use LEFT JOIN and count the learner key on the enrollment side. Try a duplicate enrollment and an invalid foreign key to test the constraints.

### Projects

Design a class enrollment database with limited seats. Submit an ERD, table definitions, sample data, and a report of remaining seats. In a transaction, reduce the seat count with an UPDATE that requires seats > 0. Insert the enrollment only if exactly one row was updated. Roll back the whole transaction if enrollment fails.

**Self-study & Mastery**

Use two SQL sessions to claim the last seat at the same time. Record a timeline, then check seats and enrollments. Create a large dataset with unevenly distributed values. Compare EXPLAIN ANALYZE for a SELECT before and after adding an index. Explain why the optimizer might still scan the table.

### Expected Outcomes

Create a schema with constraints, write a report with a JOIN, preserve the seat count, and use an execution plan to decide whether an index helps.

### Assessment

Check that the report includes empty classes, a duplicate enrollment never takes a seat, and only one of two simultaneous requests gets the last seat. For mastery, explain what keeps these rules true and what your new index costs on writes.

### Teaching Materials

- Slides · Draw two learners and two classes. Use an enrollment card to link each pair that belongs together. Arrange the cards into a table with two foreign-key columns.
- Class activity · Use one ticket for the last seat. Let two people both read “one seat left” and then record their enrollments. Repeat with one person at a time checking and taking the ticket in a single turn.
- Quiz · After a LEFT JOIN, what does COUNT(enrollment.learner_id) return for a class with no enrollments? Answer: zero. The added row has NULL on the enrollment side, and COUNT of a column skips NULL.

### Next Steps

M08 Software Engineering

### Abbreviations in this module

- ACID · Atomicity, Consistency, Isolation, Durability — four properties of database transactions
- CMU · Carnegie Mellon University — a university offering the database systems course
- ERD · Entity–Relationship Diagram — a diagram of entities and their relationships
- NoSQL · Not Only SQL — a family of data systems including document and key-value stores
- SQL · Structured Query Language — a language for working with relational data

## M08 · Software Engineering

Applied · Intermediate · Beginner 48 hours · Self-study 36 hours

### Learning Objectives

Turn the rule “people can manage only their own tasks” into an API (Application Programming Interface — an interface that lets programs call each other's functions) contract, rules in your code, and tests you can run again.

### Prerequisites

M06 Networks & the Internet, M07 Databases

### Topics

- Object-oriented programming (OOP), encapsulation, and rules an object must always satisfy
- SOLID (Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — five principles for designing objects and their interfaces) principles, separate responsibilities, and the Strategy design pattern
- UML (Unified Modeling Language — a modeling language for class and sequence diagrams) class diagrams and sequence diagrams
- Git, feature branches, code review, and integration
- REST (Representational State Transfer — an architectural style for services built around resources) APIs, input checks, authentication, and authorization
- Unit, integration, and end-to-end tests

### Knowledge Notes

Start with an invariant: a rule that must stay true. For example, a completed task must have a completion time. A complete() method can update the status and time together. Let the task class own this rule. The HTTP (Hypertext Transfer Protocol — the web request and response protocol) handler can translate JSON (JavaScript Object Notation — a text format for storing or exchanging data) into a method call. You can then test the rule without starting a server.

Draw a sequence diagram for editing a task. Follow the request from the browser through authentication, the request handler, and the task service to storage. The login session tells you who is making the request. To check permission, look at the action, the user's ID (identifier — a value that identifies an item), and the owner of the actual record. Use an established session library and a dedicated password hashing function.

Use SOLID principles where you can identify a reason for code to change. Suppose normal and urgent tasks have different deadline rules. The Strategy pattern lets both rules use the same interface, so the caller can select either one. Test each rule with examples. If there is only one stable rule, a small function can express it clearly.

An API contract describes the method, path, data format, and expected result. For POST /tasks, specify the required fields and the 201 response for successful creation. Unit tests check task state changes. Integration tests use a test database to check transactions and how objects map to rows. An end-to-end test logs in, creates a task, and reloads the page.

### Learning Resources

- [Beginner · Read Object-Oriented Programming on Dev.java and model a task as a class.](https://dev.java/learn/)
- [Beginner · Follow the Spring REST service guide to build an endpoint that returns JSON. Replace the greeting with a task.](https://spring.io/guides/gs/rest-service/)
- [Go deeper · Use Spring's Testing the Web Layer guide to separate HTTP tests from tests of business rules.](https://spring.io/guides/gs/testing-web/)
- [Go deeper · Check your permissions table against the access control principles in the OWASP (Open Worldwide Application Security Project — an open project on application security) Authorization Cheat Sheet.](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

### Practical Exercises

Create sample accounts for Alex and Ben. Draw a permissions table for viewing, editing, and deleting Alex's task. Fill in the allowed actions for a guest, Alex, and Ben. Turn each cell into a test. Create a Git branch, change a permission rule, rerun the tests, and explain the change in the commit message.

### Projects

Turn the task manager into a web app. Use a familiar framework to support login sessions, add and complete tasks, and save data in SQL (Structured Query Language — a language for working with relational data). Submit a sequence diagram for completing a task, contracts for three endpoints, sample data, run instructions, and tests. A single HTML (HyperText Markup Language — a markup language for structuring web pages) page is enough for the beginner version.

**Self-study & Mastery**

Start with an API you have built. Trace a request through the controller, service, and database transaction. Design a way to handle two simultaneous edits to one task. For example, store a version number and update only if it still matches. Test with two transactions, record the outcomes, and explain when you would choose a lock.

### Expected Outcomes

A classmate can download the code, run your tests, sign in with two accounts, and verify that each user can edit only the data they are allowed to change.

### Assessment

For the beginner track, show that data survives a restart, invalid requests get clear errors, all permission tests match the table, and the business rules have their own tests. For mastery, send two valid updates based on the same version. Show that just one succeeds and explain the response to the other request.

### Teaching Materials

- Slides · Draw User → API → Database. Label the tasks with owner cards for Alex and Ben. Color each cell of the permissions table.
- Pair activity · One learner plays the API. Another hands over a slip naming the user, action, and owner. The API checks the rule before changing the task card.
- Quiz · Ben signs in successfully. Can he complete Alex's task? Answer: login confirms Ben's identity. The owner-only rule makes the API reject his update.

### Next Steps

M09 Infrastructure & Cloud

### Abbreviations in this module

- API · Application Programming Interface — an interface that lets programs call each other's functions
- HTML · HyperText Markup Language — a markup language for structuring web pages
- HTTP · Hypertext Transfer Protocol — the web request and response protocol
- ID · identifier — a value that identifies an item
- JSON · JavaScript Object Notation — a text format for storing or exchanging data
- OOP · Object-Oriented Programming — programming based on objects
- OWASP · Open Worldwide Application Security Project — an open project on application security
- REST · Representational State Transfer — an architectural style for services built around resources
- SOLID · Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — five principles for designing objects and their interfaces
- SQL · Structured Query Language — a language for working with relational data
- UML · Unified Modeling Language — a modeling language for class and sequence diagrams

## M09 · Infrastructure & Cloud

Applied · Challenging · Beginner 36 hours · Self-study 30 hours

### Learning Objectives

Release a version of your app on Linux. Trace a request through the services, locate the stored data, and restore the service from a known release.

### Prerequisites

M05 Architecture & Operating Systems, M06 Networks & the Internet, M08 Software Engineering

### Topics

- Linux servers, service accounts, file permissions, and logs
- Virtual machines, containers, images, and volumes
- Dockerfiles, Compose, and internal networks
- Nginx as a reverse proxy, TLS (Transport Layer Security — a protocol for securing a connection), and health checks
- Continuous integration and delivery (CI/CD (Continuous Delivery — keeping tested software ready to release)), releases, backups, and recovery
- Monitoring, latency, error rate, AWS (Amazon Web Services — Amazon's cloud platform), and Azure

### Knowledge Notes

A virtual machine runs a guest operating system with its own kernel. Linux containers share the Linux host's kernel while limiting which resources their processes can see. An image contains read-only layers and startup instructions. Each container gets its own writable layer. Store the database in a volume so that you can replace the container and keep the data.

In a three-service setup, the browser sends a request to Nginx. Nginx forwards it to the API (Application Programming Interface — an interface that lets programs call each other's functions) over an internal network. The API looks up the database by its service name. A port published on the host can differ from the port the container listens on. Each hop can fail separately. Put the same request ID (identifier — a value that identifies an item) in the logs at each hop so you can follow a single request.

Continuous integration runs tests for each change and builds an image labeled with the commit ID. The delivery pipeline deploys that tested image, waits until the app is ready, and checks a read and a write through the proxy. Track error rate and p95 latency, the response time at or below which about 95% of requests finish. Record the sample count and time window when comparing releases.

A volume survives container replacement but can still be lost with its disk. Use a database backup tool to make a consistent copy. Store it separately and restore it into a fresh database to check the records. An older app image can run only if it still understands the schema. Add new fields before removing columns that an older version reads.

On AWS or Azure, identify the compute, networking, storage, and service identity resources. An EC2 (Elastic Compute Cloud — Amazon's virtual server service) or Azure virtual machine can run the app. S3 (Simple Storage Service — Amazon's object storage service) or Blob Storage can hold backups. On a deployment diagram, label the data region, each service's permissions, and the resources that cost money. You can do the entire lab in a local virtual machine.

### Learning Resources

- [Beginner · Practice the command line, permissions, and processes with Linux Journey.](https://linuxjourney.com/)
- [Beginner · Learn images, containers, and volumes in Docker Docs. Run an app with several services.](https://docs.docker.com/get-started/)
- [Beginner · Find Azure Fundamentals on Microsoft Learn. Match compute, storage, and networking resources to your local diagram.](https://learn.microsoft.com/training/)
- [Go deeper · Use the shell and version control lessons from MIT (Massachusetts Institute of Technology — a university that publishes open course materials) Missing Semester to automate checks before a release.](https://missing.csail.mit.edu/)

### Practical Exercises

On a local Linux machine, find the API process and port, read the logs for one request, package the app, and attach a database volume. Create a sample task, replace both the app and database containers, and check that the task remains. Stop only the API and compare the proxy response with the logs.

### Projects

Deploy the task manager on Linux with Compose, Nginx, an API, and a database. Add a pipeline that tests the code, builds an image for the commit, deploys to a test environment, and checks a read and a write. Write an operations guide covering startup, health checks, logs, rolling back the image, and restoring sample data.

**Self-study & Mastery**

Trace a request through a deployed release and mark where each service can fail. Measure p50 (median), p95, and error rate under the same load before and after one change. Practice deploying a broken release, rolling back, and restoring a backup into a new volume. Measure recovery time and identify which changes since the last backup could be lost.

### Expected Outcomes

Recreate an environment from saved configuration, use evidence to locate a proxy, app, or database failure, and hand over release and recovery instructions.

### Assessment

Have someone deploy on a fresh machine using your guide. Check that the release passes a read/write test and that the restored backup contains all sample data. For mastery, report the test load, sample size, latency percentiles, and recovery time. Explain one limit of the measurement.

### Teaching Materials

- Slides · Draw Browser → Nginx → API → Database. Place a volume beside the database. Swap out the container card while leaving the volume card in place.
- Lab · Create a task named “Study session” and record its ID. Replace the container and find the task by ID. Restore a backup to an empty volume and look it up again.
- Quiz · What can you restore if the disk holding both the volume and its only backup fails? Answer: recovery needs a consistent copy stored separately from that disk. Test it by performing a restore.

### Next Steps

Use your deployment environment for your M10 project.

### Abbreviations in this module

- API · Application Programming Interface — an interface that lets programs call each other's functions
- AWS · Amazon Web Services — Amazon's cloud platform
- CD · Continuous Delivery — keeping tested software ready to release
- CI · Continuous Integration — regular integration with automated checks
- EC2 · Elastic Compute Cloud — Amazon's virtual server service
- ID · identifier — a value that identifies an item
- MIT · Massachusetts Institute of Technology — a university that publishes open course materials
- S3 · Simple Storage Service — Amazon's object storage service
- TLS · Transport Layer Security — a protocol for securing a connection

## M10 · Advanced Topics

Advanced · Advanced · Beginner 48 hours · Self-study 60 hours

### Learning Objectives

Choose a question you can test, build a prototype, compare it with a simple starting approach (a baseline), and explain how far your results apply.

### Prerequisites

M04 Data Structures & Algorithms

Choose a specialty after M04. For web or mobile, complete M08. For distributed backend systems, complete M06 through M09. Data engineering uses M02 and M07. Data science and machine learning use M03 and data cleaning skills from M07. For LLMs (Large Language Model — a model trained on large amounts of language data) and RAG (Retrieval-Augmented Generation — generating an answer using retrieved source material), review vectors in M03, queries in M07, and APIs (Application Programming Interface — an interface that lets programs call each other's functions) in M08. Cybersecurity builds on M05, M06, and M08. MILP (Mixed-Integer Linear Programming — linear optimization with integer decisions) and LNS (Large Neighborhood Search — a search that reconsiders a group of choices at a time) research uses M03 and M04. Add M09 if you need to deploy a service.

### Topics

- Web and mobile development: interfaces, state, and offline use
- Backend and distributed systems: queues, retries, and consistency
- Data engineering: extract, transform, load (ETL), quality checks, and repeat runs
- Data science and machine learning: statistics, data splits, and evaluation
- Large language models (LLMs) and retrieval-augmented generation (RAG): retrieval, citations, and evaluation
- Cybersecurity: threat modeling and defensive design
- Research: mixed-integer linear programming, large neighborhood search, and repeatable experiments

### Knowledge Notes

Web and mobile development · After software engineering, build a task dashboard. On the web, operate it using only the keyboard, then time how long a large list takes to appear. On mobile, save a draft locally and close and reopen the app offline. Write down how you choose the final version when two devices edit the same task.

Backend and distributed systems · After networking, databases, and infrastructure, move reminders into a queue. A worker can finish a reminder and stop before acknowledging the message, so the queue delivers it again. Give the reminder a stable key and enforce uniqueness when saving the result. Feed in two messages with that key and count the stored results.

Data engineering · After SQL (Structured Query Language — a language for working with relational data) and programming, load task completion logs into an events table and summarize the results by week. Choose an event key so running a batch again keeps the same row count. Track duplicates, missing fields, and late events. Submit the input, queries, expected row counts, and summary table.

Data science and machine learning · After probability, linear algebra, and data handling, try predicting which tasks will be late. Train on earlier data and evaluate on a later period. Use only facts available at prediction time. Compare against a simple rule such as flagging tasks near their deadline. Report precision (how often an alert is right), recall (how many late tasks you catch), and the cost of a false alert.

LLMs and RAG · Split your notes into passages with source IDs (identifier — a value that identifies an item) and page numbers. A retriever selects a few using keywords or vector similarity. A language model receives the question and those passages and produces an answer with citations. Score two things separately: whether retrieval found the right passage, and whether the passage supports the answer. Include questions outside the notes to see whether the system recognizes missing evidence.

Cybersecurity · After networking, operating systems, and software engineering, draw the trust boundaries around the API and database. List the data to protect, who may read it, and the impact of a leak. Give each service only the permissions it needs, keep secrets out of Git, check permission for each action, and verify the permissions table with sample accounts. Submit your diagram and defensive test results.

Research · After discrete math, probability, and algorithms, study task assignment with capacity limits. Let a binary variable xᵢⱼ say whether person i gets task j. Give each task to exactly one person and keep each person's total workload within capacity. Minimize total linear cost. Large neighborhood search (LNS) keeps part of a feasible solution, reopens some choices, and looks for a better way to fill them in. Use an independent constraint checker to catch low-cost solutions that break the rules.

### Learning Resources

- [Beginner · Use MDN (Mozilla Developer Network — the original name of the MDN Web Docs reference) Learn for semantic HTML (HyperText Markup Language — a markup language for structuring web pages), forms, and accessibility in the web branch.](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Beginner · Build your first screen in Android Basics with Compose, then move on to local storage.](https://developer.android.com/courses/android-basics-compose/course)
- [Go deeper · Study replication and fault tolerance in MIT (Massachusetts Institute of Technology — a university that publishes open course materials) 6.5840 to analyze queue behavior.](https://pdos.csail.mit.edu/6.5840/)
- [Go deeper · Read Common pitfalls in scikit-learn and design a check for data leakage.](https://scikit-learn.org/stable/common_pitfalls.html)
- [Go deeper · Use Microsoft Learn to identify the retrieval and generation steps in a RAG system.](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [Go deeper · Model task assignment with mixed-integer programming using Google OR-Tools.](https://developers.google.com/optimization/mip)

### Practical Exercises

Choose a branch from the notes. Before coding, write down the question, inputs, outputs, and one metric. For RAG, create 12 questions about five documents you wrote. Label the answer passage for eight and mark four as outside the documents. Run keyword retrieval and count how often the right passage is in the first three results.

### Projects

Build one product in your chosen branch. For example, make a RAG chatbot that answers Vietnamese-language questions about your own documents. Include a passage ID the reader can check and say when the evidence is missing. Submit labeled questions, a table separating retrieval errors from answer-writing errors, a demo, instructions for repeating the run, and three examples explaining a success or failure.

**Self-study & Mastery**

If you have studied MILP and LNS, compare a greedy solution, a MILP solver, and LNS on the same problems, machine, and time budget. Record solver status, best feasible solution, any bound, runtime, and the spread across random seeds. Keep evaluation data separate from tuning data. For RAG, change one factor such as passage length. Use the same questions and examine every answer whose result changes.

### Expected Outcomes

Build a portfolio for one specialty with a working product, evaluation criteria, measurements, an analysis of one failure, and a next research or engineering question.

### Assessment

Have someone run the prototype on a new input, reproduce your baseline, and find evidence for your conclusion. For RAG, report how many of the eight answerable questions retrieve the right source in the top three, how many answers cite supporting evidence, and how many of the four out-of-scope questions the system correctly declines. For optimization, check every reported solution against the constraints and state the compute budget and number of runs.

### Teaching Materials

- Slides · Put a question on the left and three note cards on the right. Circle the ID of the card that contains evidence. Write a short answer with its source ID.
- Lab · One learner picks a card. A partner answers using only that card. Replace a relevant card with a distracting one and identify the step where the error first appears.
- Quiz · The retriever found the right passage, but the chatbot gave the wrong answer. What should you check next? Answer: compare each claim with the passage supplied to the model, then check how the model interpreted and cited it.

### Next Steps

Finish a project in one specialty. Publish a report that others can reproduce and teach a hands-on session.

### Abbreviations in this module

- API · Application Programming Interface — an interface that lets programs call each other's functions
- ETL · Extract, Transform, Load — a three-step process for moving and preparing data
- HTML · HyperText Markup Language — a markup language for structuring web pages
- ID · identifier — a value that identifies an item
- LLM · Large Language Model — a model trained on large amounts of language data
- LNS · Large Neighborhood Search — a search that reconsiders a group of choices at a time
- MDN · Mozilla Developer Network — the original name of the MDN Web Docs reference
- MILP · Mixed-Integer Linear Programming — linear optimization with integer decisions
- MIT · Massachusetts Institute of Technology — a university that publishes open course materials
- RAG · Retrieval-Augmented Generation — generating an answer using retrieved source material
- SQL · Structured Query Language — a language for working with relational data
