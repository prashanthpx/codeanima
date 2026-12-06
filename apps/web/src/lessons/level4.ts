import type { Lesson } from "./types";

export const LEVEL_4: Lesson[] = [
  {
    id: "generators-pause",
    level: 4,
    title: "Generators pause",
    summary: "`yield` gives a value and freezes the function until the next `next()`.",
    hook: `A function with \`yield\` is a **generator** function. Calling it does not run the body.

Each \`next()\` runs the body until the next \`yield\`. Then the frame **freezes**, and keeps its names, until the next \`next()\`.`,
    code: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

gen = countdown(3)
print(next(gen))
print(next(gen))
`,
    expect: { stdout: "3\n2\n", error: null },
    predict: {
      question: "When does line 2 (`while n > 0`) run for the first time?",
      options: ["On `gen = countdown(3)`", "On the first `next(gen)`", "Never"],
      answer: 1,
      explain: "`countdown(3)` only makes a generator object. The body starts on the first `next()`.",
    },
    goals: ["See that calling a generator function runs nothing", "Watch `yield` give a value and freeze the frame", "Watch `next()` wake the frame where it stopped"],
    glossary: [
      ["Paused book", "a generator object: a function that has not finished"],
      ["Bookmark", "the paused frame of a generator, with its names"],
      ["Pause", "`yield`: give out a value and freeze"],
      ["Read on", "`next()`: run until the next `yield`"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "This function can stop in the middle, and pick up again later. Let's watch it.",
          [1, "Line one defines countdown. Look at line three: the word yield. That one word changes everything about this function."],
          [6, "Line six calls countdown with three. Or does it?"],
        ],
        title: "A function with `yield`",
        body: `\`countdown\` has a \`yield\` on line 3. That makes it a **generator function**.

It counts down from \`n\`, and gives out one number at a time.`,
      },
      {
        after: 6,
        tag: "surprise",
        label: "No frame",
        sayAsk: "Line six has just called countdown with three. What happened? One: the body ran up to the first yield. Two: Python only made a generator object, and nothing in the body ran. Or three: it printed three?",
        sayAnswer: "Nothing in the body ran. Calling a generator function only makes a generator object. It's like a book that no one has opened yet.",
        say: [
          "Look at the stage. There's no countdown frame on the stack. Not one line of the body has run.",
          "Instead, the name gen points to a generator object. It's ready, but it hasn't started.",
          [7, "Line seven is where things begin. Next of gen says: run, until you have a value for me."],
        ],
        title: "The call makes a generator, and runs nothing",
        ask: {
          question: "Line 6 runs `countdown(3)`. What happens?",
          options: ["The body runs to the first `yield`", "Python makes a generator object; the body does not run", "It prints 3"],
          answer: 1,
          explain: "A function with `yield` returns a generator object when you call it. The body starts on the first `next()`.",
        },
        body: `\`countdown(3)\` does **not** run the body. It makes a **generator object**, and \`gen\` points to it.

No frame opens yet. The body waits for the first \`next()\`.`,
        key: "Calling a generator function runs none of its body.",
      },
      {
        after: 7,
        tag: "flow",
        label: "First next",
        say: [
          [1, "Now the frame of countdown opens, with n set to three. The body starts at last."],
          [2, "Line two checks: is three more than zero? Yes."],
          [3, "So we reach line three, the yield. Watch what it does."],
        ],
        title: "`next(gen)` starts the body",
        body: `The first \`next(gen)\` opens the frame of \`countdown\` with \`n = 3\`.

The loop test \`3 > 0\` is True, so the body reaches the \`yield\` on line 3.`,
      },
      {
        after: 3,
        tag: "concept",
        label: "Frozen",
        say: [
          [3, "Yield hands three out to line seven, and the frame freezes. It leaves the stack, but it isn't thrown away. Countdown keeps n, and keeps its place, like a bookmark."],
          [8, "Line seven prints three. Now line eight asks for the next value."],
        ],
        title: "`yield` gives 3 and freezes",
        body: `\`yield n\` sends 3 out to \`next()\`. The frame **pauses**: it leaves the stack, but the generator keeps it, with \`n = 3\` and its place on line 3.

Line 7 prints 3.`,
        key: "`yield` gives a value and pauses. The names and the place are kept.",
        python: "A generator object holds its own frame (`gen.gi_frame`). `yield` suspends that frame; `next(gen)` resumes it.",
      },
      {
        after: 8,
        tag: "flow",
        label: "Wake up",
        sayAsk: "Line eight calls next again. Where does countdown go on? One: from line one, a fresh start. Two: right after the yield, with n still three. Or three: from line two, with n back at the start?",
        sayAnswer: "It goes on right after the yield, with n still three. The bookmark kept its place and its names.",
        say: [
          [3, "The frame comes back to the stack, and n is still three. It wakes up right where it stopped, at the yield."],
          [4, "Line four takes one away from n."],
          [2, "So n is two. Back to the top of the loop: is two more than zero? Yes."],
          [3, "And line three yields again. Out comes two, and the frame freezes once more."],
        ],
        title: "`next(gen)` wakes the frame",
        ask: {
          question: "The second `next(gen)` runs. Where does `countdown` go on?",
          options: ["From line 1, a fresh start", "After the `yield`, with `n = 3`", "From line 2, with a new `n`"],
          answer: 1,
          explain: "The frame was only paused. It goes on right after the `yield`, with all its names.",
        },
        body: `The second \`next(gen)\` brings the frame back, with \`n = 3\`. It goes on **after** the \`yield\`, on line 4.

\`n\` becomes 2, the loop goes around, and \`yield\` gives out 2.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Line eight prints two. And countdown is frozen again, with n at two, ready for the next call.",
          "That's a generator: a function that pauses at each yield, and keeps its place until you ask for more.",
          "It makes values one at a time, only when you ask. So it needs very little memory.",
        ],
        title: "3, then 2, one at a time",
        body: `The program printed 3 and 2. The generator is paused again, with \`n = 2\`. A third \`next()\` would give 1.

A generator makes its values **one at a time**, only when you ask for one.`,
        key: "Each `next()` runs the frame to the next `yield`, then it pauses again.",
      },
    ],
    takeaways: [
      "Calling a generator function only makes a generator object",
      "`yield` gives a value and pauses the frame, with all its names",
      "`next()` wakes the frame right after the `yield` where it stopped",
    ],
    notes: {
      6: "Look: no `countdown` frame opened. `gen` points to a generator object that has not started.",
      3: "`yield` sends `n` out and freezes the frame. The value of `n` is kept for later.",
    },
    tweak: {
      task: "Use a `for` loop over `countdown(3)` to print all the values.",
      goalText: "Prints 3, 2, 1",
      goal: { stdout: "3\n2\n1\n" },
      hint: "`for x in countdown(3): print(x)`. The `for` loop calls `next()` for you.",
      solution: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)
`,
    },
    check: [
      {
        question: "What does `next()` do when the generator has no more values?",
        options: ["Returns None", "Raises StopIteration", "Starts again"],
        answer: 1,
        explain: "A `for` loop catches StopIteration and ends. A direct `next()` call raises it.",
      },
      {
        question: "Why use a generator instead of a list?",
        options: ["It makes the values one at a time, so it uses little memory", "It is always faster", "It can be sorted"],
        answer: 0,
        explain: "A generator holds only its frame, not all the values. It can even be endless.",
      },
    ],
  },
  {
    id: "try-except-finally",
    level: 4,
    title: "try / except / finally",
    summary: "`except` catches an error. `finally` runs on every path, even after `return`.",
    hook: `\`try\` marks code that can fail. \`except\` says what to do if it fails.

\`finally\` runs **always**: after success, after a caught error, and even after a \`return\`. Watch the order of the output.`,
    code: `def parse(text):
    try:
        return int(text)
    except ValueError:
        print("bad:", text)
        return 0
    finally:
        print("done", text)

print(parse("42"))
print(parse("x"))
`,
    expect: { stdout: "done 42\n42\nbad: x\ndone x\n0\n", error: null },
    predict: {
      question: "What are the first two lines of output?",
      options: ["42, then done 42", "done 42, then 42", "only 42"],
      answer: 1,
      explain: "`return int(text)` gets the value 42, but before the function returns, `finally` runs and prints \"done 42\". Then the caller prints 42.",
    },
    goals: ["Watch an error jump to the matching `except`", "See `finally` run on every path", "See a `return` wait for `finally`"],
    glossary: [
      ["Safety net", "`try`: code that may fail"],
      ["Catcher", "`except ValueError`: handles one kind of error"],
      ["Closing step", "`finally`: runs on every way out"],
      ["Error", "an exception, like ValueError, that jumps out of the normal flow"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "This function tries to turn text into a number. Sometimes that works, and sometimes it doesn't.",
          [1, "Line one defines parse. Inside, there's a try block, a catcher for value errors on line four, and a finally block on line seven."],
          [10, "Line ten calls it with good text, forty-two."],
        ],
        title: "A function with a safety net",
        body: `\`parse\` tries to turn text into a whole number. The \`try\` block is the part that can fail.

\`except ValueError\` catches one kind of error. \`finally\` is a closing step that runs on every way out.`,
      },
      {
        after: 10,
        tag: "flow",
        label: "Good text",
        say: [
          [1, "A frame opens for parse, and text is the string forty-two."],
          [2, "Line two enters the try block."],
          [3, "Line three turns the text into the number forty-two, and says: return it."],
        ],
        title: '`parse("42")` enters the `try`',
        body: `The first call gets \`"42"\`. Python enters the \`try\` block, and line 3 turns the text into the number 42.

\`return\` wants to send 42 back. But there is a \`finally\` block.`,
      },
      {
        after: 3,
        tag: "surprise",
        label: "Return waits",
        sayAsk: "Line three wants to return forty-two. What has to run before the function can leave? One: nothing, it returns right away. Two: the finally block on line eight. Or three: the except block?",
        sayAnswer: "The finally block runs first. The return holds the value and waits, while line eight prints done forty-two.",
        say: [
          [8, "Look where we jumped: line eight, in the finally block. The return holds on to forty-two and waits. First, line eight prints done forty-two."],
          [11, "Only now does parse hand back forty-two. Line ten prints it. So done came before the number."],
        ],
        title: "`return` waits for `finally`",
        ask: {
          question: "`return int(text)` has the value 42. What runs before the function leaves?",
          options: ["Nothing, it returns at once", "The `finally` block, line 8", "The `except` block"],
          answer: 1,
          explain: "`finally` runs on every way out of the `try`, even a `return`. The return value waits for it.",
        },
        body: `The \`return\` has its value, 42, but it **waits**. The \`finally\` block runs first and prints "done 42".

Then the function returns 42, and line 10 prints it.`,
        key: "`finally` runs before the function leaves, even after `return`.",
        python: "On `return` inside `try`, Python keeps the return value, runs the `finally` block, and then returns.",
      },
      {
        after: 11,
        tag: "flow",
        label: "Bad text",
        say: [
          [1, "Line eleven calls parse again, this time with the text x."],
          [2, "Into the try block we go."],
          [3, "And line three tries to turn x into a number. Hmm. That can't work."],
        ],
        title: '`parse("x")` tries again',
        body: `The second call gets \`"x"\`. Python enters the \`try\` block, and line 3 tries \`int("x")\`.

"x" is not a number.`,
      },
      {
        after: 3,
        nth: 2,
        tag: "concept",
        label: "The error",
        sayAsk: "Turning x into a number raises a value error. Where does Python go now? One: to line four, the except. Two: to line eight, the finally. Or three: nowhere, the program crashes?",
        sayAnswer: "It goes to line four. Python looks for a catcher that matches the error, and except value error does.",
        say: [
          [3, "There it is: a value error, raised on line three. The return never happens."],
          [4, "The error jumps to line four. Python asks: does this except match a value error? It does."],
          [5, "So the error is caught, and stops here. Line five runs instead."],
          [6, "It prints bad x. Then line six says: return zero."],
        ],
        title: "The error jumps to `except`",
        ask: {
          question: '`int("x")` raises ValueError. Where does Python go?',
          options: ["To line 4, the `except`", "To line 8, the `finally`", "Nowhere: the program crashes"],
          answer: 0,
          explain: "Python looks for a matching `except`. `except ValueError` matches, so the error is caught there.",
        },
        body: `\`int("x")\` raises a **ValueError**. The rest of the \`try\` block is skipped, and the error jumps to the \`except\` lines.

\`except ValueError\` matches, so the error is caught. Line 5 prints "bad: x".`,
        key: "An error skips the rest of the `try` and jumps to the matching `except`.",
        python: "`except ValueError:` catches ValueError and its subclasses. An error with no matching `except` goes up to the caller.",
      },
      {
        after: 6,
        tag: "flow",
        label: "Finally again",
        say: [
          [8, "And again, the return waits. We land in the finally block, and line eight prints done x. The closing step ran on this path too."],
        ],
        title: "`finally` runs on this path too",
        body: `The \`return 0\` in the \`except\` block also waits for \`finally\`. Line 8 prints "done x".

Then the function returns 0.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Line eleven prints zero.",
          "Two calls, two paths. One worked, and one hit an error. But on both paths, finally ran, and it ran before the function returned.",
          "That's why finally is the place to clean up: close a file, or release a lock.",
        ],
        title: "done 42, 42, bad: x, done x, 0",
        body: `The good text took the \`try\` path. The bad text took the \`except\` path. On both paths, \`finally\` ran, before the return.

\`finally\` is the place for clean-up work, for example closing a file.`,
        key: "`finally` runs on every path: success, a caught error, or a `return`.",
      },
    ],
    takeaways: [
      "An error skips the rest of the `try` and jumps to the matching `except`",
      "`finally` runs on every path out of the `try`",
      "A `return` waits until `finally` has run",
    ],
    notes: {
      3: "The `return` waits: `finally` must run first.",
      4: "`int(\"x\")` raised ValueError. This `except` matches, so the error stops here.",
    },
    tweak: {
      task: "Change `parse` so that bad text gives -1 instead of 0.",
      goalText: "The last line prints -1",
      goal: { stdout: "done 42\n42\nbad: x\ndone x\n-1\n" },
      hint: "Change the `return` in the `except` block.",
      solution: `def parse(text):
    try:
        return int(text)
    except ValueError:
        print("bad:", text)
        return -1
    finally:
        print("done", text)

print(parse("42"))
print(parse("x"))
`,
    },
    check: [
      {
        question: "When does the `else` block of a `try` run?",
        options: ["When an error occurs", "When no error occurs", "Always"],
        answer: 1,
        explain: "`else` runs only if the `try` block finished without an error. `finally` runs on every path.",
      },
      {
        question: "Why not write a bare `except:`?",
        options: ["It is slower", "It also catches errors you did not expect, and hides bugs", "It is a syntax error"],
        answer: 1,
        explain: "Catch the specific error that you can handle, for example `except ValueError`.",
      },
    ],
  },
];
