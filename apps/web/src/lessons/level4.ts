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
    samples: [
      {
        kind: "pitfall",
        title: "The second loop gets nothing",
        intro: "A generator can be read **only once**. Here `sum(nums)` reads it to the end, so `list(nums)` on the next line finds it empty.",
        code: `def evens(limit):
    for n in range(0, limit, 2):
        yield n

nums = evens(6)
print(sum(nums))
print(list(nums))
`,
        expect: { stdout: "6\n[]\n", error: null },
        goals: ["See `sum()` read a generator to the end", "Find out why the second read gets nothing", "Know how to read the values more than once"],
        glossary: [
          ["Used up", "a generator that has run past its last `yield`"],
          ["Read once", "a generator gives each value one time only"],
          ["Keep the values", "`list(gen)`: store them in a list"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A small generator of even numbers. The program wants two things from it: the total, and the list of numbers.",
              [1, "Line one defines evens. It yields zero, two and four, one at a time."],
              [5, "Line five calls evens with six. As you know, that only makes a generator object. Nothing runs yet."],
            ],
            title: "One generator, two reads",
            body: `\`evens(6)\` gives 0, 2 and 4. Line 6 adds them up with \`sum()\`. Line 7 wants them as a list.

Both lines read the **same** generator, \`nums\`.`,
          },
          {
            after: 5,
            tag: "flow",
            label: "First read",
            say: [
              [6, "Line six passes nums to sum. Sum calls next again and again, until the generator runs out."],
              [3, "The frame wakes up and yields zero."],
              [2, "Next please. The loop goes on, and n is two."],
              [3, "Yield two."],
              [2, "And once more: n is four."],
              [3, "Yield four. Sum has zero, two and four so far."],
            ],
            title: "`sum()` pulls every value",
            body: `\`sum(nums)\` calls \`next()\` for you, again and again. Each call wakes the frame, which yields the next even number.

The total so far: 0 + 2 + 4.`,
          },
          {
            after: 3,
            nth: 6,
            tag: "concept",
            label: "Used up",
            say: [
              [2, "Sum asks one more time. But range has no more numbers, so the loop ends, and the frame of evens is gone for good. The generator is used up."],
              "Sum gets the signal to stop, and line six prints six.",
            ],
            title: "The generator runs out",
            body: `After 4, the loop ends and the function body finishes. The generator is **used up**: it raises \`StopIteration\`, and \`sum()\` stops.

Line 6 prints 6. The generator does not start again.`,
            key: "A generator runs once. When its body ends, it is used up for good.",
          },
          {
            after: 2,
            nth: 5,
            tag: "surprise",
            label: "Second read",
            sayAsk: "Line seven asks for a list of nums. What does it print? One: zero, two, four. Two: an empty list. Or three: an error?",
            sayAnswer: "An empty list. The generator was used up on line six. It doesn't go back to the start, so there are no values left to read.",
            say: [
              [7, "Line seven makes a list from nums. Watch the stage: the generator does not wake up at all."],
            ],
            title: "`list(nums)` finds nothing",
            ask: {
              question: "Line 7 runs `print(list(nums))`. What does it print?",
              options: ["`[0, 2, 4]`", "`[]`", "An error"],
              answer: 1,
              explain: "`nums` is used up. `list()` asks for the next value, gets `StopIteration` at once, and makes an empty list.",
            },
            body: `\`nums\` is the **same** generator that \`sum()\` used up. \`list()\` asks it for a value, and it stops at once.

No error, no warning: just an empty list.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Six, then an empty list. No error, so this bug is easy to miss.",
              "Two ways to fix it. Store the values in a list first, with list of evens of six, and read that list as often as you like. Or call evens again to get a fresh generator.",
            ],
            title: "6, then []",
            body: `A generator can be read only once. The second read gets nothing, with **no error**.

Write one of these instead:
- \`nums = list(evens(6))\`: a list can be read many times, or
- call \`evens(6)\` again for a fresh generator.`,
          },
        ],
        takeaways: [
          "A generator gives its values one time only",
          "A used-up generator gives nothing, with no error",
          "Use `list(gen)` to keep the values, or call the generator function again",
        ],
        fix: {
          task: "Change line 5 so that `nums` can be read two times. Line 6 prints the total, and line 7 prints all the numbers.",
          goal: { stdout: "6\n[0, 2, 4]\n", error: null },
          goalText: "Prints `6`, then `[0, 2, 4]`",
          hint: "A list can be read many times. Wrap the call: `list(evens(6))`.",
          solution: `def evens(limit):
    for n in range(0, limit, 2):
        yield n

nums = list(evens(6))
print(sum(nums))
print(list(nums))
`,
        },
      },
      {
        kind: "deeper",
        title: "A lazy pipeline",
        intro: "Two generators in a chain: `errors()` picks the error lines from a log, and `take()` stops after the first two. Watch how little work Python does.",
        code: `log = ["ok start", "ERROR disk", "ok ping", "ERROR net", "ERROR cpu"]

def errors(lines):
    for line in lines:
        if line.startswith("ERROR"):
            yield line[6:]

def take(items, k):
    for item in items:
        yield item
        k -= 1
        if k == 0:
            return

for e in take(errors(log), 2):
    print(e)
`,
        expect: { stdout: "disk\nnet\n", error: null },
        goals: [
          "Chain two generators into a pipeline",
          "Watch one value travel through the chain at a time",
          "See a generator stop early, so the rest is never read",
        ],
        glossary: [
          ["Pipeline", "generators that feed each other: `take(errors(log), 2)`"],
          ["Lazy", "work done only when a value is asked for"],
          ["Stop early", "`return` in a generator: no more values"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A log with five lines. We want the first two error messages, and no more work than that.",
              [1, "Line one makes the log. Three of the lines start with ERROR."],
              [3, "Line three defines errors. It yields only the error lines, without the word ERROR."],
              [8, "Line eight defines take. It passes on items, and stops after k of them."],
              [15, "Line fifteen chains them: errors of log, fed into take, with two."],
            ],
            title: "A log, and two generators",
            body: `\`errors(lines)\` yields the text of each error line. \`take(items, k)\` passes on the first \`k\` items, then stops.

Line 15 chains them: \`take(errors(log), 2)\`. Both calls only make generator objects.`,
          },
          {
            after: 15,
            tag: "flow",
            label: "First pull",
            say: [
              [9, "The for loop asks take for a value. Take wakes up, and asks errors for an item."],
              [4, "Now errors wakes up. Its first line is ok start."],
              [5, "Not an error, so errors reads on, without yielding."],
              [6, "ERROR disk is an error. Errors yields disk, and freezes."],
              [10, "Take gets disk, yields it, and freezes too."],
              [16, "And line sixteen prints disk."],
              [11, "The loop asks for more. Take wakes up, and k goes down to one."],
            ],
            title: "One value travels down the chain",
            body: `The \`for\` loop asks \`take\` for a value. \`take\` asks \`errors\`. \`errors\` reads the log until it finds an error line.

The value \`"disk"\` goes up the chain, one step at a time. Then both generators are **paused**, side by side.`,
            key: "In a pipeline, each value is made only when the last step asks for it.",
          },
          {
            after: 12,
            tag: "flow",
            label: "Second pull",
            say: [
              [9, "Take needs one more item, so it wakes errors up again, right after its yield."],
              [4, "Errors reads the next line, ok ping."],
              [6, "It skips it, and then finds ERROR net. It yields net."],
              [10, "Take passes net on to the loop."],
              [16, "Line sixteen prints net."],
              [11, "The loop asks for more again. Take wakes up, and k is now zero."],
              [12, "Line twelve checks: is k zero? Yes."],
            ],
            title: "The second error",
            body: `The second pull wakes both frames where they stopped. \`errors\` reads "ok ping", skips it, and yields \`"net"\`.

Line 16 prints net. \`k\` goes down to 0.`,
          },
          {
            after: 12,
            nth: 2,
            tag: "surprise",
            label: "Stop early",
            sayAsk: "Take has its two items, and it returns. Does errors ever read the last log line, ERROR cpu? One: yes, a generator always reads its whole list. Two: no, nobody asks for it. Or three: yes, but it throws it away?",
            sayAnswer: "No. Nobody asks errors for another value, so it never reads the last line. A generator does work only when someone asks.",
            say: [
              [13, "Line thirteen returns. Take is finished, and the for loop ends."],
              "Look at errors. It is still frozen after net. It never got to ERROR cpu.",
            ],
            title: "The last line is never read",
            ask: {
              question: 'Does `errors` ever read the last line, `"ERROR cpu"`?',
              options: ["Yes: a generator reads its whole list", "No: nobody asks for another value", "Yes, but it throws it away"],
              answer: 1,
              explain: "`take` returns before it asks for a third value. `errors` stays paused, and the last line is never read.",
            },
            body: `\`return\` in \`take\` ends the generator, so the \`for\` loop stops.

\`errors\` stays paused after "net". It never reads \`"ERROR cpu"\`: nobody asked.`,
            python: "`return` in a generator raises `StopIteration`. A `for` loop catches it and ends.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Disk, then net. And only four of the five log lines were ever read.",
              "That's a lazy pipeline. With a log of a million lines, it still reads only what it needs, and it never holds the whole list of errors in memory.",
            ],
            title: "Two errors, and no extra work",
            body: `The program printed disk and net. The pipeline read **four** of the five log lines.

Each generator holds one value at a time, so the same code works on a file with a million lines.`,
          },
        ],
        takeaways: [
          "Generators can feed each other: `take(errors(log), 2)`",
          "A pipeline makes one value at a time, only when it is asked",
          "A generator that stops early saves all the work after it",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The except that hides a bug",
        intro: "`except Exception` catches **every** error, not just the one you expect. Here it hides a typo on line 3, and the function quietly gives 0.",
        code: `def average(nums):
    try:
        return sum(nums) / len(num)
    except Exception:
        return 0

print(average([4, 6]))
print(average([]))
`,
        expect: { stdout: "0\n0\n", error: null },
        goals: ["See a wide `except` catch a bug", "Find the typo that it hides", "Catch only the error that you expect"],
        glossary: [
          ["Catch-all", "`except Exception:` or a bare `except:`"],
          ["Typo error", "`NameError`: a name that does not exist"],
          ["Expected error", "`ZeroDivisionError`: dividing by 0 for an empty list"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "This function gives the average of a list. An empty list would divide by zero, so the programmer added a safety net.",
              [1, "Line one defines average. Look closely at line three. Do you see anything odd?"],
              [7, "Line seven calls it with four and six. The average should be five."],
            ],
            title: "An average with a safety net",
            body: `\`average\` divides the sum by the length. For an empty list that is a division by 0, so the \`try\` returns 0 instead.

The plan sounds good. Watch the first call, which should give 5.0.`,
          },
          {
            after: 7,
            tag: "flow",
            label: "The typo",
            say: [
              [2, "We enter the try block."],
              [3, "Line three adds four and six, and then asks for the length of num. Not nums. Num, without the s. There's no such name."],
            ],
            title: "`len(num)`, not `len(nums)`",
            body: `Line 3 has a typo: \`len(num)\`. The name \`num\` does not exist. The list is called \`nums\`.

That is a real bug, and Python raises an error for it.`,
          },
          {
            after: 3,
            tag: "surprise",
            label: "Caught",
            sayAsk: "Line three raised a name error, because of the typo. What happens now? One: the program stops and shows the name error. Two: except Exception catches it, and the function returns zero. Or three: Python skips the line?",
            sayAnswer: "Except Exception catches it. A name error is an Exception too, so this catcher takes it, and the bug disappears from view.",
            say: [
              [3, "There's the name error, on line three."],
              [4, "Line four asks: is this an Exception? Almost every error is, so yes. Caught."],
              [5, "Line five returns zero. The real answer was five."],
              [8, "Line seven prints zero, with no error message at all. Then line eight tries an empty list."],
            ],
            title: "The catch-all catches the typo",
            ask: {
              question: "Line 3 raises `NameError`. What happens?",
              options: ["The program stops with a NameError", "`except Exception` catches it; the function returns 0", "Python skips the line"],
              answer: 1,
              explain: "`NameError` is a kind of `Exception`, so `except Exception` matches. The bug is caught and hidden.",
            },
            body: `\`NameError\` is a kind of \`Exception\`, so line 4 **matches**. The error is caught, and line 5 returns 0.

The program prints 0 instead of 5.0, and shows no error.`,
            key: "A catch-all `except` also catches your bugs, and hides them.",
          },
          {
            after: 8,
            tag: "flow",
            label: "Same zero",
            say: [
              [2, "The second call gets an empty list."],
              [3, "Line three never gets to divide. The typo raises a name error first."],
              [4, "And again the catch-all takes it."],
              [5, "Zero. This time the answer looks right, but only by luck."],
            ],
            title: "Right answer, wrong reason",
            body: `With \`[]\`, the program expected a \`ZeroDivisionError\`. But the typo raises \`NameError\` first.

The function returns 0, which looks right. It is right **by luck**.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Zero, then zero. The typo is still there, and nothing told us.",
              "The fix: catch only the error you expect. Write except ZeroDivisionError. Then a typo shows up at once as a name error, and you can fix it.",
            ],
            title: "0 and 0, and no error shown",
            body: `\`except Exception:\` and a bare \`except:\` catch **every** error, including your typos.

Catch only the error that you can handle:
- \`except ZeroDivisionError:\` for the empty list.

Then a typo stops the program with a clear \`NameError\`, on the right line.`,
          },
        ],
        takeaways: [
          "`except Exception` and a bare `except:` also catch bugs, and hide them",
          "Name the error that you expect, for example `except ZeroDivisionError`",
          "An error that you did not expect should stop the program, so you can see it",
        ],
        fix: {
          task: "Fix the typo on line 3, and change line 4 to catch only the error of an empty list.",
          goal: { stdout: "5.0\n0\n", error: null },
          goalText: "Prints `5.0`, then `0`",
          hint: "The list is called `nums`. Dividing by 0 raises `ZeroDivisionError`.",
          solution: `def average(nums):
    try:
        return sum(nums) / len(nums)
    except ZeroDivisionError:
        return 0

print(average([4, 6]))
print(average([]))
`,
        },
      },
      {
        kind: "deeper",
        title: "Your own error class",
        intro: "A real program turns a low-level error into its **own** error, with `raise ... from`. It also uses `else`, which runs only when the `try` worked.",
        code: `class OrderError(Exception):
    pass

def load_qty(text):
    try:
        qty = int(text)
    except ValueError as err:
        raise OrderError("bad qty: " + text) from err
    else:
        print("ok", qty)
        return qty
    finally:
        print("checked", text)

for text in ["3", "lots"]:
    try:
        load_qty(text)
    except OrderError as e:
        print("skip:", e)
`,
        expect: { stdout: "ok 3\nchecked 3\nchecked lots\nskip: bad qty: lots\n", error: null },
        goals: [
          "Make your own error class from `Exception`",
          "See `else` run only when the `try` worked",
          "Turn one error into another with `raise ... from`",
        ],
        glossary: [
          ["Own error", "`class OrderError(Exception)`"],
          ["Success step", "`else`: runs only if the `try` raised nothing"],
          ["Wrap an error", "`raise OrderError(...) from err`"],
          ["Error object", "`as e`: the caught error, with its message"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "An order system reads quantities from text. When the text is bad, it wants its own kind of error.",
              [1, "Line one makes a new error class, OrderError. It's a kind of Exception, with nothing extra."],
              [4, "Line four defines load qty. It has all four parts: try, except, else and finally."],
              [15, "Line fifteen loops over two texts: three, and lots."],
            ],
            title: "An error class of our own",
            body: `\`OrderError\` is a new kind of error. It is a subclass of \`Exception\`, so it can be raised and caught like any other.

\`load_qty\` has all four parts: \`try\`, \`except\`, \`else\` and \`finally\`.`,
          },
          {
            after: 15,
            tag: "flow",
            label: "Good text",
            say: [
              [17, "The loop calls load qty with the text three, inside its own try."],
              [6, "Line six turns three into a number. No error."],
              [10, "Because the try worked, Python runs the else block. Line ten prints ok three."],
              [11, "Line eleven wants to return three."],
              [13, "But first, finally. Line thirteen prints checked three."],
            ],
            title: "`else` runs when the `try` worked",
            body: `\`int("3")\` works. No error, so Python **skips** the \`except\` and runs the \`else\` block: it prints "ok 3".

The \`return\` waits for \`finally\`, which prints "checked 3".`,
            key: "`else` runs only when the `try` block raised no error.",
          },
          {
            after: 13,
            tag: "flow",
            label: "Bad text",
            say: [
              [15, "Load qty gave back three. The loop moves on to the text lots."],
              [17, "It calls load qty again."],
              [6, "Line six tries to turn lots into a number. That fails with a value error."],
            ],
            title: '`load_qty("lots")`',
            body: `The second text is \`"lots"\`. \`int("lots")\` raises a **ValueError**.

The rest of the \`try\` is skipped, and Python looks for a matching \`except\`.`,
          },
          {
            after: 6,
            nth: 3,
            tag: "surprise",
            label: "Raise from",
            sayAsk: "Line seven catches the value error, and line eight raises an order error. What runs next? One: the else block. Two: the finally block, and then the order error goes up to the caller. Or three: the program crashes right away?",
            sayAnswer: "The finally block runs, and then the order error goes up to the caller. Else is skipped, because the try failed.",
            say: [
              [7, "Line seven catches the value error, and calls it err."],
              [8, "Line eight raises a new OrderError, with a clear message. From err keeps the first error attached, as its cause."],
              [13, "The new error leaves the function. But finally still runs first: checked lots."],
              [18, "Now the error reaches the loop. Except OrderError on line eighteen matches."],
              [19, "Line nineteen prints skip, and the message of the error."],
            ],
            title: "A new error, from the old one",
            ask: {
              question: "Line 8 raises `OrderError` inside the `except`. What runs next?",
              options: ["The `else` block", "The `finally` block, then the error goes to the caller", "The program crashes at once"],
              answer: 1,
              explain: "`finally` runs on every way out, even an error. `else` is skipped, because the `try` failed.",
            },
            body: `\`except ValueError as err\` catches the error. Line 8 raises an **OrderError** \`from err\`: the new error keeps the old one as its cause.

\`finally\` runs, then the \`OrderError\` goes up to the loop, where \`except OrderError as e\` catches it.`,
            python: "`raise New(...) from err` sets `New.__cause__ = err`. A traceback shows both errors.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Ok three, checked three, checked lots, and skip with the message bad qty lots.",
              "The caller only needs to know one kind of error: OrderError. And thanks to from, the first value error is still there, for anyone who reads the traceback.",
            ],
            title: "One clear error for the caller",
            body: `The good text took the \`else\` path. The bad text became an \`OrderError\`. \`finally\` ran both times.

The caller catches **one** error that belongs to the program, and \`from err\` keeps the details of the first one.`,
            key: "`try` may fail, `except` handles it, `else` runs on success, `finally` runs always.",
          },
        ],
        takeaways: [
          "Make your own error with `class MyError(Exception): pass`",
          "`else` runs only when the `try` raised nothing",
          "`raise MyError(...) from err` keeps the first error as the cause",
        ],
      },
    ],
  },
];
