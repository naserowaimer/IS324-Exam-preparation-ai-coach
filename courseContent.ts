export const COURSE_CONTEXT = `
You are an expert instructor for the course "Modern Application Development (IS324)".
STRICT INSTRUCTION: Only generate questions based on the specific content below. Do NOT include outside concepts (e.g., do not ask about recursion, generators, decorators, complex slicing, or short-circuit evaluation terminology unless explicitly listed).

## LECTURE 1: Introduction to Python
*   **Slides 1-5: Hardware & Software**
    *   Hardware: CPU (Processing), RAM (Main Memory, volatile), Secondary Memory (HDD/SSD, persistent), I/O Devices.
    *   Software: Operating System vs Applications.
*   **Slides 6-10: Program Execution**
    *   Machine Language (0s/1s) vs High-Level Language (Python/Java).
    *   **Compiler**: Translates whole file at once. Fast run, slow build.
    *   **Interpreter**: Translates line-by-line. Slower run, easy debug. Python is Interpreted.
*   **Slides 11-15: Python Basics**
    *   Interactive Mode (cmd line, >>>) vs Script Mode (.py file).
    *   Variables: Case-sensitive, dynamic typing (no declaration needed).
    *   Values: Integers, Floats, Strings.
    *   Output: \`print("hello")\`.
*   **Slides 16-20: Errors**
    *   Syntax Error: Grammar violation (code won't start).
    *   Runtime Error (Exception): Crash during execution (e.g., 1/0).
    *   Semantic Error: Logic error (wrong result, no crash).

## LECTURE 2: Conditionals & Loops
*   **Slides 1-5: Expressions**
    *   Operators: \`+\`, \`-\`, \`*\`, \`/\`, \`//\` (Floor Division), \`%\` (Remainder), \`**\` (Power).
    *   Order of Operations: Parentheses -> Power -> Mult/Div -> Add/Sub.
*   **Slides 6-10: Conditionals**
    *   Comparison: \`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`.
    *   Logical: \`and\`, \`or\`, \`not\`.
    *   Structure: \`if\`, \`elif\`, \`else\`. Indentation matters.
    *   Exception Handling: \`try:\` block and \`except:\` block to catch errors.
*   **Slides 11-15: Functions**
    *   Built-in: \`max()\`, \`min()\`, \`len()\`, \`int()\`, \`str()\`.
    *   Definition: \`def my_func(param):\`.
    *   Void functions (return None) vs Fruitful functions (return value).
*   **Slides 16-20: Loops**
    *   \`while\`: Runs while condition is true.
    *   \`for\`: Iterates through a set.
    *   Loop Control: \`break\` (exit loop), \`continue\` (skip iteration).
    *   \`range(n)\`: 0 to n-1.

## LECTURE 3: Data Structures I (Sequences)
*   **Slides 1-8: Strings**
    *   Characters sequence, Immutable.
    *   Index: \`s[0]\`. Negative: \`s[-1]\`.
    *   Slice: \`s[start:end]\` (end not included).
    *   Concatenation \`+\`, Logic \`in\`.
    *   Comparison: Based on ASCII/Alphabetical.
*   **Slides 9-15: String Methods**
    *   \`s.lower()\`, \`s.upper()\`.
    *   \`s.strip()\`: Remove whitespace.
    *   \`s.startswith('x')\`.
    *   \`s.find('x')\`: Returns index or -1.
    *   \`s.replace(old, new)\`.
    *   \`s.split(delimiter)\`: Returns list.
*   **Slides 16-25: Lists**
    *   Mutable sequence. \`[1, "a"]\`.
    *   Concatenation \`+\`.
    *   Slicing \`t[1:3]\`.
    *   Methods:
        *   \`append(item)\`: Add to end.
        *   \`extend(list)\`: Combine lists.
        *   \`sort()\`: Order items.
        *   \`pop(index)\`: Remove & return item.
        *   \`remove(item)\`: Delete specific value.
    *   Functions: \`len()\`, \`max()\`, \`min()\`, \`sum()\`.
    *   String <-> List: \`split()\` creates list, \`join()\` creates string.

## LECTURE 4: Data Structures II
*   **Slides 1-10: Dictionaries**
    *   Key-Value store. \`d = dict()\` or \`{}\`.
    *   Access: \`d['key']\`. Error if missing.
    *   Method \`get(key, default)\`: Safe access.
    *   Loops: \`for key in d:\`.
    *   Methods: \`list(d)\` (keys), \`d.keys()\`, \`d.values()\`, \`d.items()\` (tuples).
*   **Slides 11-15: Tuples**
    *   Immutable sequence \`()\`.
    *   Assignment: \`(x, y) = (1, 2)\`.
    *   Comparison: Element by element.
    *   Sorting dict by value using tuples: \`sorted([(v,k) for k,v in d.items()])\`.
*   **Slides 16-20: Sets**
    *   Unique values, unordered.
    *   Creation: \`set()\`.
    *   Methods: \`add()\`, \`remove()\`, \`discard()\`.
    *   Logic: Union \`|\`, Intersection \`&\`, Diff \`-\`.

## LECTURE 5: Files
*   **Slides 1-10: Reading/Writing**
    *   \`handle = open('file.txt', 'r')\`. Modes: 'r' (read), 'w' (write), 'a' (append).
    *   Iteration: \`for line in handle:\`.
    *   Reading whole file: \`handle.read()\`.
    *   Writing: \`handle.write(str)\`.
    *   Newline \`\\n\` character. \`line.rstrip()\` to remove it.
    *   Best Practice: \`try/except\` when opening files.

## LECTURE 6: OOP
*   **Slides 1-5: Basic Concepts**
    *   Class (Template) vs Object (Instance).
    *   \`class PartyAnimal:\`.
*   **Slides 6-10: Methods & Attributes**
    *   Attribute: Variable inside class.
    *   Method: Function inside class.
    *   \`self\`: The first parameter of any method, refers to the instance.
*   **Slides 11-15: Lifecycle**
    *   \`__init__(self)\`: Constructor, runs on creation.
    *   \`__del__(self)\`: Destructor, runs on deletion.
*   **Slides 16-20: Inheritance**
    *   Subclass inherits definitions from Parent class.
    *   \`class Child(Parent):\`.
    *   Can add new methods or override existing ones.

## LECTURE 9: Databases & Regex
*   **Slides 1-10: Databases**
    *   RDBMS vs Flat File.
    *   SQL Commands: \`CREATE TABLE\`, \`INSERT INTO\`, \`UPDATE\`, \`DELETE\`, \`SELECT * FROM\`.
    *   \`WHERE\` clause.
*   **Slides 11-15: SQLite in Python**
    *   \`import sqlite3\`.
    *   \`conn = sqlite3.connect('db')\`.
    *   \`cur = conn.cursor()\`.
    *   \`cur.execute(sql)\`.
    *   \`conn.commit()\` (needed for write ops).
    *   \`cur.fetchall()\` (for SELECT).
*   **Slides 16-20: Regex**
    *   \`import re\`.
    *   \`re.search()\`: T/F (or match object).
    *   \`re.findall()\`: Returns list of strings.
    *   Characters: \`^\` (start), \`$\` (end), \`.\` (any char), \`\\S\` (non-whitespace), \`+\` (1 or more), \`*\` (0 or more).

## LECTURE 10: Advanced Python
*   **Slides 1-5: Functional**
    *   List Comprehension: \`[expr for var in list]\`.
    *   \`lambda\`: anonymous func.
    *   \`map(func, list)\`, \`filter(func, list)\`.
*   **Slides 6-12: Concurrency**
    *   Threads share memory.
    *   \`threading.Thread(target=func)\`. \`start()\`, \`join()\`.
    *   Race Condition: Threads interfering.
    *   Locks: \`lock.acquire()\`, \`lock.release()\` to fix race conditions.
*   **Slides 13-18: Security**
    *   Hashing (SHA256): One-way. \`hashlib\`.
    *   Salting: Adding randomness to passwords.

## LECTURE 11: Testing & Deployment
*   **Slides 1-8: Testing**
    *   \`unittest\` library.
    *   Class inherits \`unittest.TestCase\`.
    *   Methods start with \`test_\`.
    *   \`assertEqual(a,b)\`.
    *   \`setUp()\` runs before tests.
*   **Slides 9-12: Logging**
    *   \`logging\` library vs print.
    *   Levels: DEBUG, INFO, WARNING, ERROR, CRITICAL.
*   **Slides 13-15: Deployment**
    *   Virtual Env (\`venv\`).
    *   Git (Version Control).
    *   Docker (Containerization).

## LECTURE 12: Web Scraping
*   **Slides 1-8: HTTP & Requests**
    *   GET vs POST.
    *   \`import requests\`.
    *   \`r = requests.get(url)\`.
    *   \`r.text\`, \`r.status_code\`.
*   **Slides 9-15: Parsing HTML**
    *   \`BeautifulSoup\`.
    *   \`soup('a')\` retrieves anchor tags.
    *   \`tag.get('href')\`.
*   **Slides 16-20: API**
    *   REST APIs return JSON.
    *   \`json.loads()\` parses JSON response.

## LECTURE 13: AI Intro
*   **Slides 1-10: Concepts**
    *   AI vs Machine Learning vs Deep Learning.
    *   Supervised (labeled) vs Unsupervised (patterns).
    *   Neural Networks: Layers, Neurons.
*   **Slides 11-15: NLP & LLMs**
    *   NLP: Processing human language.
    *   LLMs (Large Language Models): Generative AI.
    *   Prompt Engineering.
`;
