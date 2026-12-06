import type { Lesson } from "./types";

export const LEVEL_3: Lesson[] = [
  {
    id: "calling-a-function",
    level: 3,
    title: "Calling a function",
    summary: "Each call gets a new frame. The frame goes away when the call returns.",
    hook: `When you call a function, Python opens a new **frame**: a private space for the names of that call.

When the function returns, the frame closes. Only the **return value** comes back.`,
    code: `def greet(name):
    message = "Hi " + name
    return message

text = greet("Ada")
print(text)
`,
    expect: { stdout: "Hi Ada\n", error: null },
    predict: {
      question: "After `greet` returns, does the name `message` still exist?",
      options: ["Yes, in the module", "No: it was in greet's frame, and that frame closed", "Yes, but only inside `text`"],
      answer: 1,
      explain:
        "`message` was a local name of the `greet` frame. The frame closed at the return. The string object lives on, because `text` now points to it.",
    },
    goals: ["See a call open a new frame", "Watch the frame close at `return`", "Follow the return value back to the caller"],
    glossary: [
      ["Recipe card", "a function object, made by `def`"],
      ["Private room", "a frame: the local names of one call"],
      ["Hand back", "`return`: the value goes to the caller"],
      ["Caller", "the line that called the function"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Let's watch a function do its job, from the call to the return.",
          [1, "Look at line one. The def line says: here's a recipe called greet. It takes one ingredient, a name."],
        ],
        title: "A recipe called `greet`",
        body: `Line 1 starts a \`def\`. It describes a function called \`greet\` that takes one argument, \`name\`.

Lines 2 and 3 are the body. They are the steps of the recipe.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "def",
        say: [
          "Python has read the recipe. Up on the stage, the name greet now points to a function.",
          "But nothing inside it has run. Lines two and three are just waiting. A recipe on the shelf doesn't cook itself.",
          [5, "Now line five calls greet, with the name Ada."],
        ],
        title: "`def` makes the function, and waits",
        body: `\`def\` makes a **function object** and points the name \`greet\` to it.

The body does not run yet. It runs only when a line calls \`greet\`.`,
        python: "`def greet(name):` makes a function object and binds the name `greet` to it in the global frame.",
      },
      {
        after: 5,
        tag: "flow",
        label: "New frame",
        sayAsk: "Line five calls greet with Ada. Inside the function, there's a name called name. Where does that name live? One: in the global frame. Two: in a brand new frame for this call. Or three: in both?",
        sayAnswer: "It lives in a brand new frame, just for this call. The global frame never sees it.",
        say: [
          [1, "There it is. A new frame lands on the stack, just for this call of greet. Inside it, name points to Ada."],
          [2, "Now the body runs. Line two glues Hi and the name together."],
          [3, "And see the new name, message, in the greet frame? It points to Hi Ada. Line three is about to hand it back."],
        ],
        title: "The call opens a new frame",
        ask: {
          question: '`greet("Ada")` runs. Where does the name `name` live?',
          options: ["In the global frame", "In a new frame for this call", "In both frames"],
          answer: 1,
          explain: "Every call gets a new frame for its local names. The global frame does not see `name` or `message`.",
        },
        body: `Line 5 calls \`greet("Ada")\`. Python opens a new **frame** on the stack, and binds \`name\` to "Ada" in it.

Line 2 makes a second local name, \`message\`. Both names live only in this frame.`,
        key: "Each call gets its own frame. Its names are private to that call.",
      },
      {
        after: 3,
        tag: "surprise",
        label: "Return",
        sayAsk: "Line three says return message. What travels back to line five? One: the whole greet frame. Two: the string Hi Ada. Or three: the name message?",
        sayAnswer: "Only the value comes back: the string Hi Ada. The frame and its names stay behind, and disappear.",
        say: [
          [3, "Line three returns. Watch the greet frame: it leaves the stack, and takes the names name and message with it."],
          [6, "Back in the global frame, line five gets the value, and pins the name text onto it. The string survived, because text points to it now."],
        ],
        title: "The frame closes, the value comes back",
        ask: {
          question: "`return message` runs. What comes back to line 5?",
          options: ["The whole `greet` frame", 'The string "Hi Ada"', "The name `message`"],
          answer: 1,
          explain: "`return` sends back only the value. The frame closes, and its names are gone. `text` now points to the same string.",
        },
        body: `\`return\` hands the **value** "Hi Ada" back to the caller. Then the \`greet\` frame closes, and its names \`name\` and \`message\` are gone.

The string object lives on, because line 5 points \`text\` to it.`,
        python: "A frame is removed from the call stack when the function returns. Its local names go with it; objects live on while some name points to them.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "And line six prints Hi Ada.",
          "So that's the life of a call. Open a frame, run the body, hand back one value, and close the frame.",
          "Every call of every function works just like this. Remember it, because recursion is built on it.",
        ],
        title: "Hi Ada",
        body: `Line 6 prints the value that came back. The \`greet\` frame is gone, but its answer lives on in \`text\`.`,
        key: "Only the return value leaves the frame. The local names do not.",
      },
    ],
    takeaways: [
      "`def` makes a function object; the body runs only when you call it",
      "Each call opens a new frame with its own local names",
      "`return` sends back one value and closes the frame",
    ],
    notes: {
      1: "`def` makes a function object and points `greet` to it. The body does not run yet.",
      3: "The return value goes back to the caller. Watch the `greet` frame close.",
    },
    tweak: {
      task: "Call `greet` two times, with \"Ada\" and with \"Bo\", and print both results.",
      goalText: "Prints Hi Ada, then Hi Bo",
      goal: { stdout: "Hi Ada\nHi Bo\n" },
      hint: "Each call opens its own frame with its own `name`.",
      solution: `def greet(name):
    message = "Hi " + name
    return message

print(greet("Ada"))
print(greet("Bo"))
`,
    },
    check: [
      {
        question: "What does a function return if it has no `return` line?",
        options: ["0", "None", "An error"],
        answer: 1,
        explain: "A function without `return` returns None.",
      },
      {
        question: "Two calls of the same function: do they share their local names?",
        options: ["Yes", "No, each call has its own frame"],
        answer: 1,
        explain: "Every call makes a new frame. This is what makes recursion work.",
      },
    ],
  },
  {
    id: "mutable-default-trap",
    level: 3,
    title: "The mutable default trap",
    summary: "A default value is made ONE time, when `def` runs, and shared by every call.",
    hook: `This function looks like it starts with an empty bag on every call.

It does not. Python makes the default list **one time**, when the \`def\` line runs. Every call that uses the default gets the **same** list.`,
    code: `def add_item(item, bag=[]):
    bag.append(item)
    return bag

print(add_item("pen"))
print(add_item("cup"))
`,
    expect: { stdout: "['pen']\n['pen', 'cup']\n", error: null },
    predict: {
      question: "What does the second call print?",
      options: ["['cup']", "['pen', 'cup']", "An error"],
      answer: 1,
      explain: "Both calls use the one default list that was made at `def` time. The first call left \"pen\" in it.",
    },
    goals: ["See when a default value is made", "Watch two calls share one default list", "Learn the safe `None` pattern"],
    glossary: [
      ["Shared bag", "a mutable default value, like `bag=[]`"],
      ["Function card", "the function object, which keeps its defaults"],
      ["Made one time", "defaults are made when `def` runs, not on each call"],
      ["Safe default", "`bag=None`, then a new list inside the function"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "This one looks innocent. Let's find the trap.",
          [1, "Look at line one. The function add item takes an item, and a bag. And if you don't give it a bag, it uses an empty list. Or so it seems."],
        ],
        title: "A function with a default bag",
        body: `\`add_item\` puts an item in a bag and returns the bag. If you give no bag, it uses the default: \`bag=[]\`.

It looks like every call starts with a new, empty bag. Watch closely.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "Made once",
        sayAsk: "The def line has just run. No one has called add item yet. Does the default list exist already? One: yes, it was made when the def line ran. Two: no, it's made fresh on each call. Or three: no, only when append runs?",
        sayAnswer: "It exists already. Python made that empty list once, right when the def line ran, and tucked it into the function.",
        say: [
          "Here's the key moment. The def line has run, and Python built the function.",
          "And it also built the default list, right now, just once. That one list is stored with the function, and every call that needs a default bag will get this very same list.",
          [5, "Now line five calls add item, with a pen."],
        ],
        title: "The default list is made now, one time",
        ask: {
          question: "Line 1 has run, but no call yet. Does the default list exist?",
          options: ["Yes, it was made when `def` ran", "No, it is made on each call", "No, only when `append` runs"],
          answer: 0,
          explain: "Python works out the default values one time, when `def` runs, and keeps them in the function object.",
        },
        body: `When \`def\` runs, Python works out the default values. It makes **one** empty list and keeps it in the function.

Every call that does not pass a bag will get **this** list. Not a copy, and not a new one.`,
        key: "A default value is made one time, when `def` runs.",
        python: "Defaults are evaluated once, at definition time, and stored on the function in `add_item.__defaults__`.",
      },
      {
        after: 5,
        tag: "flow",
        label: "First call",
        say: [
          [1, "A new frame opens for add item. Item is pen. And bag points to the default list, still empty."],
          [2, "Line two puts the pen into the bag."],
          [3, "So the bag now holds pen. Line three hands that list back."],
          [6, "Line five prints it: a list with just pen. So far, nothing looks wrong."],
        ],
        title: "The first call adds a pen",
        body: `The first call gets no bag, so \`bag\` points to the default list. Line 2 appends "pen" to it.

The output is \`['pen']\`, just as you expect. But the pen is now **in the default list**.`,
      },
      {
        after: 6,
        tag: "surprise",
        label: "Second call",
        sayAsk: "Line six calls add item with a cup, and again gives no bag. What does bag point to? One: a new, empty list. Two: the same list as before, with the pen still in it. Or three: nothing at all?",
        sayAnswer: "It's the same list, and the pen is still inside. There's only one default list, and the first call left the pen in it.",
        say: [
          [1, "Look at the new frame. Item is cup. And bag? It already holds a pen. On the stage, the arrow goes to the very same list as before."],
          [2, "Line two drops the cup into that same old list."],
          [3, "Now the bag holds pen and cup. Line three hands it back. That's the trap."],
        ],
        title: "The second call gets the same list",
        ask: {
          question: 'The second call passes no bag. What does `bag` point to?',
          options: ["A new, empty list", 'The same list, with "pen" in it', "None"],
          answer: 1,
          explain: "Both calls use the one default list from the function. The first call left \"pen\" in it.",
        },
        body: `The second call also gets no bag, so \`bag\` points to the **same** default list. The pen from the first call is still there.

Line 2 adds "cup" to it. One list, shared by every call.`,
        key: "A mutable default is shared by every call that uses it.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "And line six prints pen and cup. Not just cup.",
          "The default list was made once, and every call shared it.",
          "The fix is simple. Use None as the default, and make a fresh list inside the function. You'll try it in a moment.",
        ],
        title: "['pen', 'cup']: the bag remembers",
        body: `The second call prints \`['pen', 'cup']\`. The default bag kept the pen from the first call.

The safe way: \`bag=None\`, and inside the function, \`if bag is None: bag = []\`.`,
        key: "Use `None` as the default, and make the list inside the function.",
      },
    ],
    takeaways: [
      "A default value is made one time, when `def` runs",
      "A mutable default (list, dict, set) is shared by every call",
      "Use `bag=None` and make a new list inside the function",
    ],
    notes: {
      1: "Look at the function card: the default list is already there, made one time.",
      2: "This is the default list from the function card, not a new list.",
    },
    tweak: {
      task: "Fix it: use `bag=None` and make a new list inside the function.",
      goalText: "Prints ['pen'], then ['cup']",
      goal: { stdout: "['pen']\n['cup']\n" },
      hint: "`if bag is None: bag = []`",
      solution: `def add_item(item, bag=None):
    if bag is None:
        bag = []
    bag.append(item)
    return bag

print(add_item("pen"))
print(add_item("cup"))
`,
    },
    check: [
      {
        question: "When does Python make the value of a default argument?",
        options: ["On every call", "One time, when `def` runs", "When the program ends"],
        answer: 1,
        explain: "Defaults are made one time. A mutable default (list, dict, set) is shared by all calls.",
      },
      {
        question: "Which default is safe?",
        options: ["`items=[]`", "`items=None`", "`items={}`"],
        answer: 1,
        explain: "None is immutable. Make the list inside the function when the argument is None.",
      },
    ],
  },
  {
    id: "recursion",
    level: 3,
    title: "Recursion and the call stack",
    summary: "A function that calls itself. Frames stack up, then close one by one.",
    hook: `A recursive function calls itself with a smaller problem.

Each call waits for the call below it. The frames **stack up** until the base case. Then the answers come back up, one frame at a time.`,
    code: `def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(4))
`,
    expect: { stdout: "24\n", error: null },
    predict: {
      question: "What is the largest number of `fact` frames open at the same time?",
      options: ["1", "4", "24"],
      answer: 1,
      explain: "fact(4) calls fact(3), which calls fact(2), which calls fact(1). That is 4 frames. fact(1) is the base case and returns without a new call.",
    },
    minutes: 8,
    goals: ["See a function call itself", "Watch frames stack up and close", "Find the base case that stops it"],
    glossary: [
      ["Frame", "the private space of one call, with its own `n`"],
      ["Stack", "the call stack: frames on top of each other"],
      ["Waiting frame", "a frame paused at a call, until that call returns"],
      ["Base case", "the input where the function stops calling itself"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Here's a function that calls itself.",
          [1, "Line one defines fact. Fact of four is four times fact of three: a smaller copy of the very same problem."],
          "Keep your eye on the frames. Every call gets a frame of its own, with its own n.",
        ],
        title: "A function that calls itself",
        body: `\`fact(n)\` gives n × (n − 1) × … × 1. It uses a smaller copy of the same problem: \`fact(4)\` is \`4 * fact(3)\`.

Watch the frames. Each call gets its own frame and its own \`n\`.`,
        key: "A recursive function needs a base case: a value where it stops calling itself.",
      },
      {
        after: 1,
        tag: "concept",
        label: "def",
        say: [
          "Python has read the def. Up on the stage, the name fact now points to a function.",
          "But the body, lines two to four, hasn't run at all. It waits until someone calls fact.",
          [6, "And line six is about to do just that."],
        ],
        title: "`def` only makes the function",
        body: `The body on lines 2 to 4 does not run yet. \`def\` makes a function object and binds the name \`fact\` to it.

The body runs only when something calls \`fact\`.`,
        python: "`def fact(n):` binds the name `fact` to a function object. Inside the body, `fact(n - 1)` is an ordinary call: Python looks up `fact` when the line runs and finds this same function.",
      },
      {
        after: 6,
        tag: "flow",
        label: "First call",
        sayAsk: "Line four needs fact of three before it can multiply. So what does fact of four do in the meantime? One: it waits, paused on line four. Two: it finishes and returns four. Or three: it's thrown away?",
        sayAnswer: "It waits. Its frame stays on the stack, paused right on line four, with n still four, until fact of three hands back an answer.",
        ask: {
          question: "Line 4 needs `fact(3)` first. What does `fact(4)` do meanwhile?",
          options: ["It waits, paused on line 4", "It returns 4", "Its frame is thrown away"],
          answer: 0,
          explain: "The frame of `fact(4)` stays on the stack with `n = 4`. It goes on with the multiply when `fact(3)` returns.",
        },
        say: [
          [1, "Line six calls fact of four. A new frame lands on the stack, and in it, n is four."],
          [2, "Line two asks: is four at most one? No, not even close."],
          [4, "So we reach line four: four times fact of three. But Python can't multiply yet. It needs fact of three first."],
        ],
        title: "`fact(4)` opens a frame",
        body: `Line 6 calls \`fact(4)\`. Python puts a new frame on the stack with \`n = 4\`.

\`4 <= 1\` is False, so line 4 needs the value of \`fact(3)\` before it can multiply.`,
      },
      {
        after: 4,
        tag: "flow",
        label: "Going down",
        say: [
          [1, "So fact of four pauses, and calls fact of three. A second frame goes on the stack."],
          [4, "Three isn't at most one either, so line four calls again."],
          [1, "Fact of two. That's frame number three."],
          [4, "Still not small enough. One more call."],
          [1, "Fact of one. Count them: four frames, stacked up, each one waiting for the frame above it."],
          [2, "Only the top frame runs. So, will this one call again?"],
        ],
        title: "Each call waits for the next",
        body: `\`fact(4)\` pauses on line 4 and calls \`fact(3)\`. That call calls \`fact(2)\`, and \`fact(2)\` calls \`fact(1)\`.

Each frame waits on the stack with its own \`n\`. Count the frames as they appear.`,
        key: "The frames stack up. Only the top frame runs. The frames below it wait.",
      },
      {
        after: 2,
        nth: 4,
        tag: "surprise",
        label: "Base case",
        say: [
          "This time the test is true. One is at most one.",
          [3, "So line three simply returns one. No new call. This is the base case, the floor of the stack."],
          "Four frames open at once. This is as deep as we go.",
        ],
        title: "The base case stops the calls",
        body: `In \`fact(1)\`, the test \`1 <= 1\` is True. This frame does not call \`fact\` again.

This is the deepest point: four \`fact\` frames are open at the same time.`,
      },
      {
        after: 3,
        tag: "flow",
        label: "Coming back",
        sayAsk: "Fact of one is about to return one. Which frame gets that one? One: fact of two, the frame just below it. Two: fact of four, the very first frame. Or three: the global frame?",
        sayAnswer: "Fact of two gets it. A return always goes to the caller, and the caller of fact of one is fact of two, waiting just below.",
        ask: {
          question: "`fact(1)` returns 1. Which frame gets the 1?",
          options: ["`fact(2)`, the frame below it", "`fact(4)`, the first frame", "The global frame"],
          answer: 0,
          explain: "A return value goes to the caller. `fact(1)` was called by `fact(2)`, which waits on line 4.",
        },
        say: [
          [3, "Fact of one hands back one, and its frame leaves the stack."],
          [4, "Now fact of two wakes up on line four, and can finally multiply. Two times one is two."],
          "Then fact of three gets its turn: three times two, six.",
          "Watch the stack shrink, frame by frame, as each answer drops down to the frame below.",
        ],
        title: "The answers come back up",
        body: `\`fact(1)\` returns 1, and its frame leaves the stack. Now \`fact(2)\` can do its multiply: 2 × 1 = 2.

Each frame gives its answer to the frame below it: 2, then 6, then 24.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Fact of four gets its six, and returns four times six: twenty-four. Line six prints it.",
          "The stack grew to four frames, then shrank back to one. Every recursive call works this way.",
          "And the base case is what makes it stop. Without one, the stack grows until Python gives up with a recursion error.",
        ],
        title: "24, one frame at a time",
        body: `The last frame, \`fact(4)\`, returns 4 × 6 = 24, and line 6 prints it.

The stack grew to four frames and then went back to one. Every recursive call works this way.`,
        key: "Without a base case, the stack grows until Python stops it with a RecursionError.",
      },
    ],
    takeaways: [
      "Each recursive call gets its own frame and its own `n`",
      "The frames stack up to the base case, then return one by one",
      "A return goes to the caller: the frame just below on the stack",
    ],
    notes: {
      3: "The base case. No new call: this frame returns 1 and the stack starts to get smaller.",
    },
    tweak: {
      task: "Write a recursive `sum_to(n)` that gives 1 + 2 + ... + n. Print `sum_to(4)`.",
      goalText: "Prints 10",
      goal: { stdout: "10\n" },
      hint: "Base case: `sum_to(0)` is 0. Otherwise `n + sum_to(n - 1)`.",
      solution: `def sum_to(n):
    if n == 0:
        return 0
    return n + sum_to(n - 1)

print(sum_to(4))
`,
    },
    check: [
      {
        question: "What happens if a recursive function has no base case?",
        options: ["It returns None", "RecursionError: the stack gets too deep", "It loops forever without error"],
        answer: 1,
        explain: "Python limits the depth of the stack (about 1000 frames by default) and raises RecursionError.",
      },
      {
        question: "In `return n * fact(n - 1)`, when does the multiply happen?",
        options: ["Before the inner call", "After the inner call returns"],
        answer: 1,
        explain: "Python needs the value of `fact(n - 1)` first. The frame waits for it.",
      },
    ],
  },
  {
    id: "closures",
    level: 3,
    title: "Closures remember",
    summary: "An inner function keeps the names of the function that made it.",
    hook: `\`make_counter\` returns, so its frame closes. But the inner function still uses \`count\`.

The inner function carries the names it needs with it. This is a **closure**. Look at the function card.`,
    code: `def make_counter():
    count = 0
    def step():
        nonlocal count
        count += 1
        return count
    return step

tick = make_counter()
tick()
print(tick())
`,
    expect: { stdout: "2\n", error: null },
    predict: {
      question: "What does `print(tick())` show?",
      options: ["1", "2", "An error: `count` is gone"],
      answer: 1,
      explain: "`step` keeps `count` alive in its closure. The first call made it 1; the second call makes it 2.",
    },
    goals: ["See a function build and return another function", "Watch `count` outlive the frame that made it", "Find out what `nonlocal` does"],
    glossary: [
      ["Factory", "an outer function that builds and returns a function"],
      ["Backpack", "a closure: the outer names that a function carries with it"],
      ["`nonlocal`", "use the name of the outer function; do not make a new local one"],
      ["Frame", "the private space of one call"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Here's a function that builds another function. Let's see what the new one remembers.",
          [1, "Line one defines make counter. Look inside it: on line three, there's a second def. A function inside a function."],
          [9, "Python skips past the body for now. Line nine is the first call."],
        ],
        title: "A function that makes a function",
        body: `\`make_counter\` is a **factory**. When it runs, it makes a local name \`count\` and an inner function \`step\`, and returns \`step\`.

Line 9 calls the factory and keeps what it returns in \`tick\`.`,
      },
      {
        after: 9,
        tag: "flow",
        label: "The factory",
        say: [
          [1, "Line nine calls make counter. A new frame goes on the stack."],
          [2, "Line two sets count to zero, in this frame."],
          [3, "Line three builds the inner function, step. And step uses count, so it takes note: I'll need that count later."],
          [7, "Now step lives in the make counter frame too. Line seven is about to return it."],
        ],
        title: "`make_counter()` builds `step`",
        body: `Line 9 calls \`make_counter\`. Its frame gets \`count = 0\`, and then the inner function \`step\`.

\`step\` uses \`count\`, a name of the outer frame. Python notes this when it builds \`step\`.`,
      },
      {
        after: 7,
        tag: "surprise",
        label: "Frame closes",
        sayAsk: "Line seven returns step, and the make counter frame closes. What happens to count? One: it's gone with the frame. Two: it lives on, carried by step. Or three: it moves to the global frame?",
        sayAnswer: "It lives on. Step carries count with it, like a backpack. The frame is gone, but count isn't.",
        say: [
          [7, "Line seven returns step. Watch the make counter frame leave the stack."],
          [10, "Line nine pins the name tick on step. The frame that made count is gone. But look at the function card: step still carries count, at zero. That's a closure."],
        ],
        title: "The frame closes, `count` lives on",
        ask: {
          question: "`make_counter` returns and its frame closes. What happens to `count`?",
          options: ["It is gone with the frame", "It lives on, kept by `step`", "It moves to the global frame"],
          answer: 1,
          explain: "`step` needs `count`, so it keeps it in its closure. The frame is gone, but `count` is not.",
        },
        body: `\`make_counter\` returns \`step\`, and its frame leaves the stack. Line 9 points \`tick\` to \`step\`.

But \`step\` still needs \`count\`. It carries it in a **closure**: a backpack of outer names.`,
        key: "A closure keeps the outer names that the inner function uses.",
        python: "The inner function keeps `count` in a cell. You can see it as `tick.__closure__`.",
      },
      {
        after: 10,
        tag: "concept",
        label: "First tick",
        say: [
          [3, "Line ten calls tick, which is step. A new frame opens. It has no local names, but it can see count, zero, in its backpack."],
          [5, "Line four, nonlocal count, says: don't make a new count here. Use the one in the backpack. So line five adds one to it."],
          [6, "Count is now one. Line six returns it."],
          [11, "Line ten throws that one away. It's line eleven that we care about."],
        ],
        title: "`tick()` changes the `count` in the backpack",
        body: `\`tick()\` runs \`step\`. Line 4 says \`nonlocal count\`: use the outer \`count\`, not a new local one.

Line 5 adds 1. The \`count\` in the closure is now 1, and it stays 1 after the call.`,
        python: "Without `nonlocal`, `count += 1` would make `count` a local name of `step`, and fail with UnboundLocalError.",
      },
      {
        after: 11,
        tag: "flow",
        label: "Second tick",
        sayAsk: "Line eleven calls tick again. When the new step frame opens, what count does it see? One: zero. Two: one. Or three: nothing, because count is gone?",
        sayAnswer: "It sees one. The backpack kept the change from the first call.",
        say: [
          [3, "A fresh frame for step. And in the backpack, count is one, just as the first call left it."],
          [5, "Line five adds one again."],
          [6, "Count is two. Line six hands it back to line eleven."],
        ],
        title: "The second call sees `count = 1`",
        ask: {
          question: "Line 11 calls `tick()` again. What `count` does the new frame see?",
          options: ["0", "1", "Nothing: `count` is gone"],
          answer: 1,
          explain: "The closure keeps `count` between calls. The first call left it at 1.",
        },
        body: `Each call of \`step\` gets a new frame, but the backpack is the same. The new frame sees \`count = 1\`.

Line 5 makes it 2.`,
        key: "The frames of `step` come and go. The closure stays.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Line eleven prints two.",
          "The frame of make counter closed long ago. But step carried count in its backpack, and every tick changed that same count.",
          "That's a closure: a function, plus the outer names it remembers.",
        ],
        title: "2: the counter remembers",
        body: `\`tick\` counted to 2, even though the frame of \`make_counter\` closed before the first tick.

A closure is a function plus the outer names that it keeps.`,
        key: "A closure is a function plus the names it carries from where it was made.",
      },
    ],
    takeaways: [
      "An inner function can use the names of the outer function",
      "It keeps those names in a closure, even after the outer frame closes",
      "`nonlocal` lets the inner function change an outer name",
    ],
    notes: {
      7: "The `make_counter` frame closes, but the `step` function keeps `count` in its closure.",
    },
    tweak: {
      task: "Make two counters, `a` and `b`. Call each one time and print both results.",
      goalText: "Prints 1 1",
      goal: { stdout: "1 1\n" },
      hint: "Each call of `make_counter` makes a new `count`.",
      solution: `def make_counter():
    count = 0
    def step():
        nonlocal count
        count += 1
        return count
    return step

a = make_counter()
b = make_counter()
print(a(), b())
`,
    },
    check: [
      {
        question: "Why does `step` need `nonlocal count`?",
        options: [
          "Without it, `count += 1` makes a new local name and fails",
          "To make it faster",
          "To print the count",
        ],
        answer: 0,
        explain: "Assignment makes a local name. `nonlocal` says: use the name of the outer function.",
      },
      {
        question: "Do two counters from `make_counter()` share one `count`?",
        options: ["Yes", "No"],
        answer: 1,
        explain: "Each call of `make_counter` has its own frame, so each closure has its own `count`.",
      },
    ],
  },
];
