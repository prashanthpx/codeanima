import type { Lesson } from "./types";

export const LEVEL_1: Lesson[] = [
  {
    id: "names-and-objects",
    level: 1,
    title: "Names and objects",
    summary: "A name is a tag on an object, not a box that holds a value.",
    hook: `Many books say "a variable is a box". In Python that picture fails.

A Python **name** is a tag. The tag points to an **object**. Two tags can point to the same object.`,
    code: `x = 5
y = x
x = 6
print(x, y)
`,
    cards: true,
    expect: { stdout: "6 5\n", error: null },
    predict: {
      question: "What does `print(x, y)` show?",
      options: ["6 6", "6 5", "5 6", "An error"],
      answer: 1,
      explain:
        "`y = x` makes `y` point to the object that `x` points to: the 5. Then `x = 6` moves only the `x` tag to a new object. `y` still points to 5.",
    },
    goals: ["See a name as a tag on an object", "Watch `y = x` share one object", "See that `x = 6` moves only one tag"],
    glossary: [
      ["Name tag", "a variable name"],
      ["Object", "a value in memory, like the int 5"],
      ["Arrow", "a reference: the name points to the object"],
      ["Pin a tag", "assignment: `x = 5`"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Let's start with four tiny lines. They look almost too simple, but they hide the most important idea in Python.",
          [1, "Look at line one: x equals five. Most people picture a box called x with a five inside. Let's see if that picture holds up."],
        ],
        title: "Four lines, one big idea",
        body: `This program makes two names, \`x\` and \`y\`, and then changes \`x\`.

The question is simple: after \`x\` changes, what does \`y\` show?`,
        key: "A Python name is a tag on an object. It is not a box.",
      },
      {
        after: 1,
        tag: "concept",
        label: "A tag",
        sayAsk: "Line two says y equals x. What does that really do? One: it copies the five into a new box for y. Two: it pins a second tag on the very same five. Or three: it ties y to x, so y follows x forever?",
        sayAnswer: "It pins a second tag on the same five. Nothing is copied, and y isn't tied to x. Y simply points to whatever x pointed to at that moment.",
        say: [
          [2, "Up on the stage, look at the two sides. On the left, in the frame, there's the name x. On the right, there's an object, the number five. And an arrow joins them. That arrow is the whole story: x isn't a box, it's a tag pointing at five."],
        ],
        title: "`x` is a tag on the object 5",
        ask: {
          question: "Line 2 is `y = x`. What does it do?",
          options: ["Copies the 5 into a new box for `y`", "Points `y` to the same object 5", "Links `y` to `x` for ever"],
          answer: 1,
          explain: "Assignment never copies. `y = x` makes `y` point to the object that `x` points to right now.",
        },
        body: `Line 1 makes the object \`5\` and pins the name \`x\` on it. The name lives in the frame on the left. The object lives on the right.

The arrow is the link: \`x\` **points to** 5.`,
        python: "`x = 5` binds the name `x` to an int object. A name is a reference, not a container.",
      },
      {
        after: 2,
        tag: "flow",
        label: "y = x",
        sayAsk: "Next, line three says x equals six. What happens to the five? One: the five turns into a six. Two: nothing; the x tag moves to a new object, six. Or three: the five is deleted, and y breaks?",
        sayAnswer: "Nothing happens to the five. Python makes a new object, six, and moves only the x tag onto it. The five stays just as it was.",
        say: [
          [3, "Now count the objects on the stage. There's still only one five, with two arrows on it: one from x, and one from y. Line two copied nothing. And now line three is about to move a tag."],
        ],
        title: "Two tags, one object",
        ask: {
          question: "Line 3 is `x = 6`. What happens to the object 5?",
          options: ["It changes into 6", "Nothing: `x` moves to a new object 6", "It is deleted, and `y` breaks"],
          answer: 1,
          explain: "Assignment moves a tag. The object 5 does not change, and `y` still points to it.",
        },
        body: `\`y = x\` puts a second tag on the **same** object. There is still only one 5.

\`y\` is not linked to \`x\`. It points to the object, not to the other name.`,
        key: "Assignment never copies. It only pins a name on an object.",
      },
      {
        after: 3,
        tag: "surprise",
        label: "x = 6",
        say: [
          [4, "Watch the stage. A new object appears, the number six, and the arrow from x jumps over to it. But look at y. Its arrow didn't move at all. It's still pointing at the five. Line four is about to print them both."],
        ],
        title: "Only the `x` tag moves",
        body: `\`x = 6\` makes a new object, 6, and moves the \`x\` tag onto it.

The object 5 did not change. The \`y\` tag still points to it.`,
        python: "Rebinding a name never changes the object it pointed to. Ints are immutable: a 5 is always a 5.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "And there's the answer: six, five.",
          "If names were boxes, you might expect six, six. But a name is a tag. Moving one tag never moves the other.",
          "Keep this picture in mind. Every lesson after this one builds on it.",
        ],
        title: "6 5",
        body: `\`print(x, y)\` follows each arrow: \`x\` finds 6, and \`y\` finds 5.

Two names can share one object, but moving one tag never moves the other.`,
        key: "`=` moves a tag. It never changes the object.",
      },
    ],
    takeaways: [
      "A name is a tag that points to an object",
      "`y = x` adds a second tag to the same object: nothing is copied",
      "`x = 6` moves only the `x` tag; `y` still points to 5",
    ],
    notes: {
      2: "No value is copied. `y` now points to the same object as `x`.",
      3: "Only the `x` tag moves. The object 5 does not change, and `y` still points to it.",
    },
    tweak: {
      task: "Add one line so that `y` also shows 6. Do not type the number 6 again.",
      goalText: "Prints 6 6",
      goal: { stdout: "6 6\n" },
      hint: "Point `y` to the object that `x` points to, after `x` moves.",
      solution: `x = 5
y = x
x = 6
y = x
print(x, y)
`,
    },
    check: [
      {
        question: "After `a = 'hi'` and `b = a`, how many `str` objects are there?",
        options: ["1", "2", "0"],
        answer: 0,
        explain: "`b = a` adds a second tag. It does not make a new string.",
      },
      {
        question: "What does `x = 6` do to the object 5 that `x` pointed to before?",
        options: ["It changes the 5 into a 6", "Nothing: `x` now points to a different object", "It deletes it at once"],
        answer: 1,
        explain:
          "Assignment moves the tag. Objects like 5 never change. Python removes an object later, when no name points to it.",
      },
    ],
  },
  {
    id: "strings-never-change",
    level: 1,
    title: "Strings never change",
    summary: "String methods make a NEW string. The old one stays the same.",
    hook: `\`s.upper()\` looks like it changes \`s\`. It does not.

A \`str\` is **immutable**: Python cannot change it after it is made. Watch for the new card.`,
    code: `s = "hello"
t = s
s = s.upper()
print(s)
print(t)
`,
    cards: true,
    expect: { stdout: "HELLO\nhello\n", error: null },
    predict: {
      question: "What does `print(t)` show?",
      options: ["hello", "HELLO", "An error"],
      answer: 0,
      explain:
        "`s.upper()` makes a new string \"HELLO\". The assignment moves `s` to it. `t` still points to the old \"hello\", which did not change.",
    },
    goals: ["See that a string cannot change", "Watch `upper()` make a new string", "Know why you must keep the result"],
    glossary: [
      ["Card", "a string object"],
      ["Name tag", "a variable name"],
      ["Can't change", "immutable"],
      ["A fresh card", "the new string that a method returns"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Here's a word, hello, and two names for it. Then we shout it in capitals.",
          [1, "Line one makes the string. Line two gives it a second name, t. Line three calls upper on s. The question is: does upper change the string, or make a new one?"],
        ],
        title: "One word, two names",
        body: `Line 1 makes a string. Line 2 gives it a second name. Line 3 calls \`upper()\`.

Watch the cards on the stage. Does the old card change, or does a new card appear?`,
      },
      {
        after: 1,
        tag: "concept",
        label: "A string",
        say: [
          [2, "Up on the stage, a card appears on the right, with the word hello. On the left, the name s points to it. Now line two is about to pin a second tag on that same card."],
        ],
        title: "`s` points to a string",
        body: `Line 1 makes a string object, \`"hello"\`, and the name \`s\` points to it.

A string is a row of letters. Once Python makes it, those letters are fixed.`,
        python: '`"hello"` is a `str` object. A `str` is **immutable**: no method can change it.',
      },
      {
        after: 2,
        tag: "flow",
        label: "t = s",
        sayAsk: "Line three calls upper on s. What does upper do? One: it changes the letters of hello into capitals, right there on the card. Two: it makes a brand new string, in capitals. Or three: it raises an error?",
        sayAnswer: "It makes a brand new string. A string can never change, so upper builds a fresh one, hello in capital letters, and hands it back.",
        say: [
          [3, "Now s and t both point to the same hello card. Look at line three. It reads s equals s dot upper. Python works out the right side first, then moves the tag s."],
        ],
        title: "Two tags on one card",
        ask: {
          question: "Line 3 calls `s.upper()`. What does `upper()` do?",
          options: ["Changes the letters of the card to capitals", "Makes a new string in capitals", "Raises an error"],
          answer: 1,
          explain: "A string never changes. `upper()` returns a new string, and the old one stays the same.",
        },
        body: `\`t = s\` copies nothing. Both names point to the **same** \`"hello"\` card.

Line 3 has two parts: first \`s.upper()\` on the right, then \`s = …\` on the left.`,
      },
      {
        after: 3,
        tag: "surprise",
        label: "A new card",
        say: [
          [4, "Look at the stage. A second card appeared: hello, in capital letters. The tag s has moved over to it. But the old hello card is still there, unchanged, and t still points to it. Line four prints s."],
        ],
        title: "`upper()` made a new card",
        body: `\`s.upper()\` built a **new** string, \`"HELLO"\`. The assignment moved the \`s\` tag onto it.

The old \`"hello"\` did not change. The \`t\` tag still points to it.`,
        key: "A string method never changes the string. It returns a new one.",
        python: "Every `str` method, like `upper`, `strip` or `replace`, returns a new `str`.",
      },
      {
        after: 4,
        tag: "flow",
        label: "Print s",
        say: [
          [5, "The output shows hello in capitals, because s now points to the new card. And line five prints t. Which card will t find?"],
        ],
        title: "`s` finds the new card",
        body: `\`print(s)\` follows the \`s\` arrow to the new card and shows \`HELLO\`.

Now line 5 prints \`t\`.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "There it is: t still says hello, in small letters.",
          "Upper didn't touch the old string. It couldn't. Strings never change.",
          "So when you use a string method, keep the result. Write s equals s dot upper, or the new string is lost.",
        ],
        title: "HELLO, then hello",
        body: `\`t\` still points to the old card, so it shows \`hello\`.

If you only write \`s.upper()\` with no assignment, the new string is made and then lost.`,
        key: "To keep the new string, assign it: `s = s.upper()`.",
      },
    ],
    takeaways: [
      "A string is immutable: no method can change it",
      "`s.upper()` returns a new string and leaves the old one alone",
      "Keep the result with an assignment, like `s = s.upper()`",
    ],
    notes: {
      3: "`upper()` made a NEW string. Look for the new card: the old \"hello\" card is still there for `t`.",
    },
    tweak: {
      task: "Strings cannot change, so `s[0] = \"J\"` fails. Try it. Then make the text \"Jello\" from `s` with a slice, and print it.",
      goalText: "Prints Jello",
      goal: { contains: "Jello", error: null },
      hint: "`s[1:]` is everything after the first letter. Use `+` to join two strings.",
      solution: `s = "hello"
j = "J" + s[1:]
print(j)
`,
    },
    check: [
      {
        question: "What does `name.strip()` do to `name`?",
        options: ["Removes the spaces from `name`", "Nothing: it returns a new string", "Raises an error"],
        answer: 1,
        explain: "Every `str` method returns a new string. Assign the result if you want to keep it: `name = name.strip()`.",
      },
      {
        question: "What does `s = 'cat'; s[0] = 'b'` do?",
        options: ["`s` becomes 'bat'", "TypeError", "It makes a copy"],
        answer: 1,
        explain: "`str` does not support item assignment: TypeError: 'str' object does not support item assignment.",
      },
    ],
  },
  {
    id: "and-or-stop-early",
    level: 1,
    title: "and / or stop early",
    summary: "Python skips the right side when the left side decides the result.",
    hook: `\`and\` and \`or\` do not always look at both sides.

If the left side already decides the answer, Python **does not run** the right side. This is called short-circuit. Watch which calls happen.`,
    code: `def loud(name, value):
    print("checking", name)
    return value

result = loud("a", 0) and loud("b", 1)
print("result:", result)
`,
    expect: { stdout: "checking a\nresult: 0\n", error: null },
    predict: {
      question: "Which lines does the program print before `result:`?",
      options: ["checking a", "checking a, then checking b", "Nothing"],
      answer: 0,
      explain:
        "`0` is falsy, so `0 and anything` is already false. Python does not call `loud(\"b\", 1)`. The result of `and` is the left value, 0.",
    },
    goals: ["See which values count as false", "Watch `and` skip its right side", "Learn what `and` gives back"],
    glossary: [
      ["A loud helper", "a function that prints when it is called"],
      ["Counts as false", "falsy: 0, '', [], None"],
      ["Stop early", "short-circuit"],
      ["The deciding value", "the value that `and` / `or` returns"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Here's a helper that can't keep quiet. Every time it's called, it announces itself.",
          [1, "Lines one to three define it: loud prints checking, and the name, then gives back its value. Line five calls it twice, joined by and. Or does it? Let's listen for how many times it speaks."],
        ],
        title: "A function that tells on itself",
        body: `\`loud\` prints a line each time it runs, then returns its \`value\`. So the output shows every call.

Line 5 joins two calls with \`and\`. Will both calls run?`,
      },
      {
        after: 1,
        tag: "concept",
        label: "Falsy",
        sayAsk: "The first call on line five will give back zero. To Python, does zero count as true or false? One: true. Two: false. Or three: neither, it's an error?",
        sayAnswer: "Zero counts as false. Python calls values like zero, an empty string, an empty list, and None falsy. Everything else is truthy.",
        say: [
          [5, "Python has read the function. Up on the stage, the name loud points to it. Now the highlight sits on line five, the line with the and."],
        ],
        title: "Zero counts as false",
        ask: {
          question: "`loud(\"a\", 0)` returns 0. Does `0` count as true or false?",
          options: ["True", "False", "An error"],
          answer: 1,
          explain: "`0` is **falsy**. So are `''`, `[]`, `None` and `False`. Other values are truthy.",
        },
        body: `\`and\` and \`or\` work with any value, not only \`True\` and \`False\`. Some values **count as false**: \`0\`, \`''\`, \`[]\`, \`None\`.

\`A and B\` is true only when both sides are true.`,
        python: "Truth testing: `bool(0)` is `False`. Zero, empty containers and `None` are falsy.",
      },
      {
        after: 5,
        tag: "flow",
        label: "Left side",
        say: [
          "Python starts on the left side of the and. It calls loud, with a and zero.",
          [2, "Look at the stage: a new frame for loud, with name set to a and value set to zero. Line two is about to print."],
        ],
        title: "The left side runs first",
        body: `Python always runs the left side of \`and\` first. It calls \`loud("a", 0)\`, and a frame opens for it.`,
      },
      {
        after: 2,
        tag: "flow",
        label: "checking a",
        say: [
          [3, "There's the first line of output: checking a. Line three hands back the value, zero."],
        ],
        title: "checking a",
        body: `Line 2 prints \`checking a\`. Line 3 returns \`value\`, which is \`0\`.`,
      },
      {
        after: 3,
        tag: "surprise",
        label: "Stop early",
        sayAsk: "The left side gave back zero. Will Python call loud with b now? One: yes, and always looks at both sides. Two: no, because zero already decides the answer. Or three: only if the result gets printed?",
        sayAnswer: "No. Zero is false, and false and anything is false. The answer is already decided, so Python never runs the right side.",
        say: [
          "The frame for loud closes and hands back zero.",
          [6, "And now, look where the highlight jumped: straight to line six. No second frame, no checking b. The right side never ran. And result got the zero itself."],
        ],
        title: "Python skips the right side",
        ask: {
          question: "The left side returned `0`. Does Python call `loud(\"b\", 1)`?",
          options: ["Yes, it always runs both sides", "No: `0` already decides the answer", "Only if `result` is printed"],
          answer: 1,
          explain: "`0 and anything` is falsy whatever the right side is, so Python stops early.",
        },
        body: `The left side is falsy, so \`and\` is already false. Python **does not run** the right side: \`loud("b", 1)\` never happens.

\`and\` returns the value that decided it: the \`0\` itself, not \`False\`.`,
        key: "`and` stops at the first falsy value. `or` stops at the first truthy value.",
        python: "Short-circuit: `A and B` returns `A` if `A` is falsy, else `B`.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "The output: checking a, then result zero. Loud spoke only once.",
          "And stops at the first value that counts as false. Or does the opposite: it stops at the first value that counts as true.",
          "Try it in the next step. Swap and for or, and see who gets to speak.",
        ],
        title: "Only one call",
        body: `Only \`checking a\` printed. The result is \`0\`, the left value.

Use this on purpose: \`x and x.name\` only reads \`.name\` when \`x\` is not \`None\`.`,
        key: "The right side of `and` / `or` runs only when the left side does not decide.",
      },
    ],
    takeaways: [
      "`0`, `''`, `[]` and `None` count as false",
      "`and` skips its right side when the left side is falsy",
      "`and` and `or` return one of the values, not always `True` or `False`",
    ],
    notes: {
      5: "Count the calls: only one frame for `loud` opened on this line.",
    },
    tweak: {
      task: "Change `and` to `or`. Predict the output first, then run it.",
      goalText: "Prints checking a, checking b, result: 1",
      goal: { stdout: "checking a\nchecking b\nresult: 1\n" },
      hint: "With `or`, a falsy left side does not decide the answer, so Python must look at the right side.",
      solution: `def loud(name, value):
    print("checking", name)
    return value

result = loud("a", 0) or loud("b", 1)
print("result:", result)
`,
    },
    check: [
      {
        question: "What is the value of `[] or 'empty'`?",
        options: ["[]", "'empty'", "True"],
        answer: 1,
        explain: "An empty list is falsy, so `or` returns the right side. `and` and `or` return one of the values, not always True or False.",
      },
      {
        question: "Which values are falsy?",
        options: ["0, '', [], None", "0 and None only", "'False' and '0'"],
        answer: 0,
        explain: "Zero, empty containers, empty strings, None and False are falsy. The strings 'False' and '0' are not empty, so they are truthy.",
      },
    ],
  },
  {
    id: "loops-break-continue",
    level: 1,
    title: "Loops: break and continue",
    summary: "`break` leaves the loop. `continue` jumps to the next item.",
    hook: `A \`for\` loop runs its body one time for each item.

Two words change the path: \`break\` stops the whole loop, and \`continue\` skips the rest of the body for this item only. Watch the highlighted line jump.`,
    code: `total = 0
for n in [3, 8, -1, 5]:
    if n < 0:
        break
    total += n
print(total)
`,
    expect: { stdout: "11\n", error: null },
    predict: {
      question: "What does the program print?",
      options: ["15", "11", "16", "3"],
      answer: 1,
      explain: "3 + 8 = 11. At -1, `break` stops the loop, so Python never adds 5.",
    },
    goals: ["Follow a `for` loop item by item", "Watch `break` leave the loop", "Know the difference between `break` and `continue`"],
    glossary: [
      ["A round", "one run of the loop body"],
      ["The next item", "the value that `for` puts in `n`"],
      ["Stop the loop", "`break`"],
      ["Skip to the next round", "`continue`"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "We're going to add up a list of numbers. But there's a rule: the moment we see a negative number, we stop.",
          [1, "Line one starts a running total at zero. Line two walks through the list, three, eight, minus one, five. And line three is the guard that watches for a negative."],
        ],
        title: "Add until a negative",
        body: `The loop adds each number to \`total\`. But if a number is negative, \`break\` stops the loop.

Watch the highlighted line. It will jump.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "The loop",
        say: [
          [2, "On the stage, total points to zero. Now line two is the for loop. Each round, it takes the next item from the list, and pins the name n on it."],
        ],
        title: "A loop, one item per round",
        body: `\`total\` starts at 0. Line 2 is a \`for\` loop: each round, it puts the next item of the list in \`n\` and runs the body.

The body is lines 3 to 5, the indented lines.`,
        python: "`for n in [...]:` binds `n` to each item in turn and runs the indented body once per item.",
      },
      {
        after: 2,
        tag: "flow",
        label: "Round 1",
        say: [
          [3, "Round one. On the stage, n is three. Line three asks: is three less than zero?"],
          [5, "No, it isn't. So Python skips the break, and goes to line five, which adds three to the total."],
          [2, "Total is now three. And the highlight goes back up to line two, for the next item."],
        ],
        title: "Round 1: add 3",
        body: `\`n\` is 3. \`3 < 0\` is false, so Python skips \`break\` and runs line 5: \`total\` becomes 3.

Then the loop goes back to line 2 for the next item.`,
      },
      {
        after: 2,
        nth: 2,
        tag: "flow",
        label: "Round 2",
        say: [
          [3, "Round two. Now n is eight. Not negative either."],
          [5, "So line five runs again, and adds eight."],
          [2, "Three plus eight: total is now eleven. Back to line two."],
        ],
        title: "Round 2: add 8",
        body: `\`n\` is 8. It is not negative, so line 5 adds it: \`total\` is now 11.`,
      },
      {
        after: 2,
        nth: 3,
        tag: "surprise",
        label: "break",
        sayAsk: "Round three, and n is minus one. Line three checks for a negative. What happens next? One: Python skips minus one, and goes on to the five. Two: Python leaves the loop for good, and the five is never added. Or three: Python adds minus one to the total?",
        sayAnswer: "Python leaves the loop for good. Break doesn't skip one item. It stops the whole loop, so the five never even gets looked at.",
        say: [
          [3, "Here's n equals minus one. Line three asks the question again."],
          [4, "And this time, yes, minus one is less than zero. The highlight drops into the if block, onto break."],
          [6, "Watch it jump: straight out of the loop, to line six. The five is still in the list, but no round ever reaches it."],
        ],
        title: "`break` leaves the loop",
        ask: {
          question: "`n` is -1, and line 3 checks `n < 0`. What happens next?",
          options: ["Python skips -1 and goes on to 5", "Python leaves the loop: 5 is never added", "Python adds -1 to `total`"],
          answer: 1,
          explain: "`break` stops the whole loop. The next line to run is the first line after the loop.",
        },
        body: `\`-1 < 0\` is true, so line 4 runs: \`break\`. The loop stops **at once**. Python goes on at line 6, the first line after the loop.

The 5 is never used.`,
        key: "`break` stops the whole loop. `continue` skips only the rest of this round.",
        python: "`break` exits the nearest enclosing loop. `continue` jumps to the next iteration.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "The program prints eleven. Three plus eight, and nothing more.",
          "Break stopped the whole loop. If we wanted to skip just the negative number and keep going, we'd use a different word: continue.",
          "That's your next step. Change one word, and get sixteen.",
        ],
        title: "11",
        body: `\`total\` is 3 + 8 = 11. The 5 after the \`break\` was never added.

With \`continue\` in place of \`break\`, Python would skip only the -1 and still add the 5.`,
        key: "`break` leaves the loop. `continue` goes to the next item.",
      },
    ],
    takeaways: [
      "A `for` loop runs its body once per item, with `n` pinned on each item in turn",
      "`break` leaves the loop at once; Python goes on after the loop",
      "`continue` skips the rest of this round and goes to the next item",
    ],
    notes: {
      4: "`break`: the next line to run is after the loop. The 5 is never used.",
    },
    tweak: {
      task: "Change one word so that the loop skips negative numbers but still adds the 5.",
      goalText: "Prints 16",
      goal: { stdout: "16\n" },
      hint: "Which word goes to the next item instead of leaving the loop?",
      solution: `total = 0
for n in [3, 8, -1, 5]:
    if n < 0:
        continue
    total += n
print(total)
`,
    },
    check: [
      {
        question: "In `for n in items:`, what does `continue` do?",
        options: ["Stops the loop", "Goes to the next item", "Runs the body again with the same item"],
        answer: 1,
        explain: "`continue` skips the rest of the body for this item. The loop goes on with the next item.",
      },
      {
        question: "How many times does `while x < 3: x += 1` run its body if `x` starts at 0?",
        options: ["2", "3", "4"],
        answer: 1,
        explain: "x is 0, 1, 2 at the check: 3 times. When x is 3, the condition is false and the loop stops.",
      },
    ],
  },
  {
    id: "reading-errors",
    level: 1,
    title: "Read an error",
    summary: "An error message names the error, the line, and the frames that were open.",
    hook: `Errors are not a failure. They are Python telling you **what** went wrong and **where**.

Read the last line first: the error type and the message. Then look at the line number.`,
    code: `def average(nums):
    return sum(nums) / len(nums)

scores = []
print(average(scores))
`,
    expect: { stdout: "", error: "ZeroDivisionError" },
    predict: {
      question: "What happens when the program runs?",
      options: ["It prints 0", "ZeroDivisionError", "TypeError", "IndexError"],
      answer: 1,
      explain: "`sum([])` is 0 and `len([])` is 0. `0 / 0` raises ZeroDivisionError on line 2, inside `average`.",
    },
    goals: ["Watch an error start inside a function", "See the error travel back through the frames", "Read the last line of a traceback first"],
    glossary: [
      ["An alarm", "an exception"],
      ["The kind of alarm", "the error type, like `ZeroDivisionError`"],
      ["The trail back", "the traceback"],
      ["A frame", "the space of one running function call"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "This program is going to crash. That's the plan. We want to watch exactly how an error happens, and where it goes.",
          [1, "Line one defines average: the sum of the numbers, divided by how many there are. Then line four makes an empty list, and line five asks for its average."],
        ],
        title: "A program that will fail",
        body: `\`average\` divides the sum of the numbers by how many numbers there are. Line 5 calls it with an **empty** list.

An error is not the end of the story. It is Python telling you what went wrong, and where.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "An empty list",
        say: [
          [4, "Python has read the function, and the name average points to it on the stage. Line four makes scores."],
          [5, "There it is: scores points to an empty list, with nothing inside. Line five passes that empty list to average."],
        ],
        title: "`scores` is an empty list",
        body: `Line 1 makes the function \`average\`. Line 4 makes an empty list, and \`scores\` points to it.

Nothing is wrong yet. The problem waits until the division runs.`,
      },
      {
        after: 5,
        tag: "flow",
        label: "The call",
        sayAsk: "Line two will divide the sum of nums by the length of nums. The sum of an empty list is zero. What is its length? One: zero. Two: one. Or three: None?",
        sayAnswer: "Its length is zero. So line two is about to divide zero by zero, and no number can do that.",
        say: [
          [2, "A new frame opens for average, and inside it, nums points to the very same empty list. Line two is about to divide."],
        ],
        title: "`average` gets the empty list",
        ask: {
          question: "`sum([])` is 0. What is `len([])`?",
          options: ["0", "1", "None"],
          answer: 0,
          explain: "An empty list has no items, so its length is 0. Line 2 will try `0 / 0`.",
        },
        body: `A frame opens for \`average\`. Its parameter \`nums\` points to the same empty list as \`scores\`.

Line 2 will compute \`sum(nums) / len(nums)\`: that is \`0 / 0\`.`,
      },
      {
        after: 2,
        tag: "surprise",
        label: "The error",
        say: [
          [2, "Boom. Python can't divide by zero, so it raises an error, right on line two, inside average. Its kind is zero division error, and its message says: division by zero."],
        ],
        title: "ZeroDivisionError on line 2",
        body: `\`0 / 0\` has no answer, so Python **raises** an exception: \`ZeroDivisionError: division by zero\`.

The error has a type, a message, and a place: line 2, in the \`average\` frame.`,
        key: "An error message tells you what went wrong (the type and message) and where (the line).",
        python: "Raising an exception stops the normal flow at once. Python looks for a `try` that can catch it.",
      },
      {
        after: 2,
        nth: 2,
        tag: "flow",
        label: "Frames close",
        sayAsk: "Nothing inside average catches the error. Where does it go next? One: Python skips line two, and carries on. Two: it goes back to line five, the line that made the call. Or three: the program starts again?",
        sayAnswer: "It goes back to line five, the line that made the call. The error climbs back out through each frame, looking for code that can handle it.",
        say: [
          [2, "Look at the stage. Nothing in average deals with the error, so its frame closes."],
          [5, "And the error lands back on line five, in the global frame, where the call came from. Nothing here catches it either."],
        ],
        title: "The error goes back to the caller",
        ask: {
          question: "Nothing in `average` catches the error. Where does it go?",
          options: ["Python skips line 2 and goes on", "Back to line 5, which made the call", "The program starts again"],
          answer: 1,
          explain: "The frame of `average` closes, and the error goes to the caller: line 5 in the global frame.",
        },
        body: `No code in \`average\` catches the error, so its frame closes. The error goes back to the caller, line 5.

This path, from the error back through each call, is what a **traceback** shows.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Nothing caught the error, so the program stops, and Python prints the traceback.",
          "Here's the trick for reading it: start at the bottom. The last line says what went wrong: zero division error. The lines above it show where: line five called average, and line two failed.",
          "Next, you'll fix average, so an empty list gives back zero.",
        ],
        title: "The program stops",
        body: `No code caught the error, so the program stops and prints a traceback.

Read the **last line** first: the type and the message. Then read up: the lines above show each call, from line 5 down to line 2.`,
        key: "Read a traceback from the bottom: what went wrong, then where.",
      },
    ],
    takeaways: [
      "An error has a type, a message, and a line",
      "An uncaught error closes each frame and goes back to the caller",
      "Read a traceback from the last line up",
    ],
    notes: {
      2: "The error starts here, inside the `average` frame. Python then closes the frames one by one, because no code catches it.",
    },
    tweak: {
      task: "Change `average` so that it returns 0 for an empty list.",
      goalText: "Prints 0",
      goal: { stdout: "0\n", error: null },
      hint: "An empty list is falsy: `if not nums:` is true for `[]`.",
      solution: `def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

scores = []
print(average(scores))
`,
    },
    check: [
      {
        question: "Which part of a traceback do you read first?",
        options: ["The first line", "The last line: the error type and the message", "The middle"],
        answer: 1,
        explain: "The last line says what went wrong. The lines above it show the path of calls that led there.",
      },
      {
        question: "`int('abc')` raises which error?",
        options: ["TypeError", "ValueError", "NameError"],
        answer: 1,
        explain: "The type (str) is correct, but the value cannot become an int: ValueError.",
      },
    ],
  },
];
