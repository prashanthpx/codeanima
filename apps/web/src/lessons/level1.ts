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
    samples: [
      {
        kind: "pitfall",
        title: "`is` is not `==`",
        intro: "`a is b` reads like \"a equals b\", but it asks a different question: **the same object?** Watch the stage: two lists, with equal values.",
        code: `a = [1, 2]
b = [1, 2]
print(a == b)
if a is b:
    print("same")
else:
    print("different")
`,
        expect: { stdout: "True\ndifferent\n", error: null },
        goals: [
          "See two objects with equal values",
          "Know what `is` asks, and what `==` asks",
          "Use `==` to compare values",
        ],
        glossary: [
          ["Equal values", "`a == b`"],
          ["The same object", "`a is b`: two tags on one object"],
          ["Two objects", "each `[1, 2]` makes a new list"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Two lists that hold the same numbers, one and two. The program wants to know: are they the same?",
              [1, "Line one makes a list, and pins the tag a on it."],
            ],
            title: "Are they the same?",
            body: `\`a\` and \`b\` hold the same numbers. Line 4 tests them with \`is\`.

We expect \`same\`. Count the lists on the stage.`,
          },
          {
            after: 1,
            tag: "concept",
            label: "Two lists",
            say: [
              [2, "On the stage, a points to a list: one, two. Line two writes the same numbers again, for b."],
            ],
            title: "Each `[1, 2]` makes a list",
            body: `Every time Python runs \`[1, 2]\`, it makes a **new** list object.

Line 2 does not reuse the list of line 1.`,
          },
          {
            after: 2,
            tag: "flow",
            label: "Equal values",
            say: [
              "Look at the stage now. Two separate lists, each with its own tag. Same numbers inside, but two objects.",
              [3, "Line three compares them with double equals: do they hold equal values?"],
            ],
            title: "Two objects, equal values",
            body: `\`a\` and \`b\` point to **two** list objects. Their values are equal, so \`a == b\` is \`True\`.`,
            python: "`==` compares values. For lists, it compares the items one by one.",
          },
          {
            after: 3,
            tag: "surprise",
            label: "a is b",
            sayAsk: "The output says True: the values are equal. Now line four asks: a is b. What does the program print? One: same. Two: different. Or three: an error?",
            sayAnswer: "Different. The word is asks: do a and b point to the very same object? There are two lists on the stage, so the answer is no.",
            say: [
              [4, "Line four tests with the word is."],
              [7, "And the highlight goes to the else, line seven. Different."],
            ],
            title: "`is` asks: one object?",
            ask: {
              question: "`a == b` is `True`. What does `if a is b:` print?",
              options: ["`same`", "`different`", "An error"],
              answer: 1,
              explain: "`is` is `True` only when both names point to one object. Here there are two lists.",
            },
            body: `\`a is b\` does not compare the values. It asks: do \`a\` and \`b\` point to the **same object**?

Two lists, two arrows to different places: \`False\`.`,
            key: "`==` asks: equal values? `is` asks: the same object?",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "True, then different. Equal values, but not the same object.",
              "To compare values, use double equals. Keep the word is for one job: checking for None, as in x is None.",
            ],
            title: "True, then different",
            body: `The values are equal, but \`is\` asked about the objects.

- Compare values with \`==\`: \`if a == b:\`.
- Use \`is\` for one object only, mostly \`x is None\`.`,
          },
        ],
        takeaways: [
          "`==` compares values; `is` checks for the same object",
          "Two lists with equal items are still two objects",
          "Use `is` mostly for `x is None`",
        ],
        fix: {
          task: "Change the test on line 4 so that it compares the values. The program then prints `same`.",
          goal: { stdout: "True\nsame\n", error: null },
          goalText: "Prints `True`, then `same`",
          hint: "Which test did line 3 use to compare the values?",
          solution: `a = [1, 2]
b = [1, 2]
print(a == b)
if a == b:
    print("same")
else:
    print("different")
`,
        },
      },
      {
        kind: "deeper",
        title: "Tags in a function call",
        intro: "A function parameter is one more tag on the same object. Watch `add_bonus` move **its own** tag, and leave `score` where it was.",
        code: `def add_bonus(points):
    points = points + 10
    return points

score = 50
same = score
new_score = add_bonus(score)
print(score, same, new_score)
print(same is score)
`,
        expect: { stdout: "50 50 60\nTrue\n", error: null },
        goals: [
          "See a parameter as a tag on the caller's object",
          "Watch an assignment in a function move only the local tag",
          "Use `is` to ask: same object?",
        ],
        glossary: [
          ["Parameter", "`points`: a tag in the frame of the call"],
          ["Local tag", "a name that lives only in one frame"],
          ["Same object?", "`a is b`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A small scoring program. A function adds a bonus, and we watch which tags move.",
              [1, "Line one defines add bonus. It moves its own tag, points, then gives it back."],
              [5, "Line five pins score on fifty."],
              [6, "And line six pins a second tag, same, on that very same fifty."],
            ],
            title: "A score and a bonus",
            body: `\`add_bonus\` takes \`points\`, moves it 10 higher, and returns it. \`score\` and \`same\` are two tags on one 50.

Does the call change \`score\`?`,
          },
          {
            after: 6,
            tag: "concept",
            label: "The call",
            sayAsk: "Inside add bonus, line two moves the tag points onto a new number. What happens to score, out in the global frame? One: score becomes sixty too. Two: nothing, only the points tag moves. Or three: an error?",
            sayAnswer: "Nothing happens to score. Points is a tag in the frame of the call. Moving it never touches the tags in another frame.",
            say: [
              "On the stage, one fifty with two arrows: score and same.",
              [7, "Line seven calls add bonus, with score."],
              [2, "A new frame opens. Its tag, points, sits on the very same fifty. That makes three tags on one object."],
            ],
            title: "`points` is one more tag",
            ask: {
              question: "Line 2 runs `points = points + 10`. What happens to `score`?",
              options: ["`score` becomes 60 too", "Nothing: only the `points` tag moves", "An error"],
              answer: 1,
              explain: "`points` is a tag in the frame of the call. Moving it does not move `score`.",
            },
            body: `The call passes the **object**, not the name. \`points\` is a new tag, in the frame of \`add_bonus\`, on the same 50.

Line 2 makes a new object, 60, and moves \`points\` onto it.`,
            python: "Python passes a reference to the object. A parameter is a local name bound to it.",
          },
          {
            after: 2,
            tag: "surprise",
            label: "Local tag",
            say: [
              "Look at the stage. Points has moved to sixty. But score and same still point to fifty.",
              [3, "Line three gives back the sixty."],
              [8, "The frame closes, and new score is pinned on sixty. Line eight prints all three."],
            ],
            title: "Only the local tag moved",
            body: `\`points\` now points to 60. \`score\` and \`same\` still point to 50: an assignment moves only a tag of its **own** frame.

The function hands 60 back, and \`new_score\` keeps it.`,
            key: "An assignment inside a function moves only the function's own tag.",
          },
          {
            after: 8,
            tag: "flow",
            label: "is",
            say: [
              "Fifty, fifty, sixty.",
              [9, "Line nine asks a sharper question with the word is: do same and score point to the very same object?"],
            ],
            title: "`is` asks: the same object?",
            body: `\`==\` asks: equal values? \`is\` asks: the **same object**?

\`same\` and \`score\` are two tags on one 50, so \`same is score\` is \`True\`.`,
            python: "`a is b` is `True` when both names point to one object.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "True. Two names, one object, all the way through.",
              "The call never changed score. To change it, store what the function gives back: score equals add bonus, with score.",
            ],
            title: "50 50 60, then True",
            body: `The function moved only its own tag. \`score\` kept its 50.

To change \`score\`, assign the result: \`score = add_bonus(score)\`.`,
          },
        ],
        takeaways: [
          "A parameter is one more tag on the caller's object",
          "Assignment inside a function moves only the local tag",
          "`is` checks for the same object; `==` checks for equal values",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The clean-up that does nothing",
        intro: "`name.strip()` on its own line looks like it cleans `name`. It makes a clean string, and then throws it away. Watch the cards on lines 2 and 3.",
        code: `name = "  ada  "
name.strip()
name.title()
print("[" + name + "]")
`,
        expect: { stdout: "[  ada  ]\n", error: null },
        goals: ["See a string method's result get lost", "Know that `name` never changes by itself", "Keep the result with an assignment"],
        glossary: [
          ["Trim the spaces", "`name.strip()`"],
          ["Capital first letter", "`name.title()`"],
          ["Keep the result", "`name = name.strip()`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A name typed by a user, with spaces around it. We want it clean: no spaces, and a capital A.",
              [1, "Line one makes the messy string. Then lines two and three call strip and title on it."],
            ],
            title: "Clean up a name",
            body: `\`name\` has spaces on both sides and a small first letter. Line 2 trims the spaces. Line 3 makes the first letter a capital.

Or does it? The brackets on line 4 will show every space.`,
          },
          {
            after: 1,
            tag: "concept",
            label: "strip()",
            sayAsk: "Line two calls strip on name, on a line of its own. What happens to name? One: its spaces are removed. Two: nothing, strip makes a new string. Or three: an error?",
            sayAnswer: "Nothing happens to name. A string can't change, so strip builds a new string, ada with no spaces, and hands it back. And this line doesn't keep it.",
            say: [
              "On the stage, the name tag points to one card, with spaces around ada.",
              [2, "Line two calls strip, and stores nothing."],
            ],
            title: "`strip()` on its own line",
            ask: {
              question: "Line 2 is `name.strip()`. What happens to `name`?",
              options: ["Its spaces are removed", "Nothing: `strip()` makes a new string", "An error"],
              answer: 1,
              explain: "A string never changes. `strip()` returns a new string. Line 2 does not keep it.",
            },
            body: `\`strip()\` cannot change the string. It builds a **new** string with no spaces, and returns it.

Line 2 has no \`=\`. No tag is pinned on the new string.`,
          },
          {
            after: 2,
            tag: "surprise",
            label: "Lost result",
            say: [
              "Look at the stage. The name tag still points to the old card, spaces and all. The clean ada was made, and lost at once, because no tag held it.",
              [3, "Line three does the same with title."],
            ],
            title: "The clean string is gone",
            body: `\`strip()\` made \`"ada"\`, but no name points to it, so Python removes it. \`name\` still points to \`"  ada  "\`.

Python gives no error and no warning.`,
            key: "A string method that nobody stores does nothing you can see.",
          },
          {
            after: 3,
            tag: "flow",
            label: "title()",
            say: [
              "Title made a new string too: two spaces, then Ada with a capital, then two spaces. And it was lost too.",
              [4, "Line four prints name between two brackets, so we can see the spaces."],
            ],
            title: "`title()` is lost too",
            body: `\`title()\` built \`"  Ada  "\`, and line 3 did not keep it either.

\`name\` is the same card that line 1 made.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The spaces are still there, and the a is still small. Neither call did anything to name.",
              "Keep each result with an assignment: name equals name dot strip. Or do both in one line: name equals name dot strip, dot title.",
            ],
            title: "[  ada  ]",
            body: `The name is as messy as before. Keep each result:
- \`name = name.strip()\`, then \`name = name.title()\`, or
- in one line: \`name = name.strip().title()\`.

The same bug comes from \`s.lower()\`, \`s.replace(...)\` and every other \`str\` method on a line of its own.`,
          },
        ],
        takeaways: [
          "A `str` method returns a new string and never changes the old one",
          "A result with no name is lost at once",
          "Keep it: `name = name.strip()`",
        ],
        fix: {
          task: "Change lines 2 and 3 so that `name` really is clean. Line 4 then prints the name with no spaces and a capital A.",
          goal: { stdout: "[Ada]\n", error: null },
          goalText: "Prints `[Ada]`",
          hint: "Pin the name on each new string: `name = name.strip()`.",
          solution: `name = "  ada  "
name = name.strip()
name = name.title()
print("[" + name + "]")
`,
        },
      },
      {
        kind: "deeper",
        title: "Build a line of text",
        intro: "A loop that grows a string. Each round, `+` makes a **new** string, and `line` moves to it. The old ones are left behind.",
        code: `words = ["py", "is", "fun"]
line = ""
for w in words:
    line = line + w.upper() + " "
line = line.strip()
print(line)
print(len(line))
`,
        expect: { stdout: "PY IS FUN\n9\n", error: null },
        goals: [
          "Watch `+` make a new string each round",
          "See the `line` tag move from string to string",
          "Know the shorter way: `\" \".join(...)`",
        ],
        glossary: [
          ["Join two strings", "`a + b`: a new string"],
          ["Grow a string", "`line = line + ...` in a loop"],
          ["Join a list", "`\" \".join(words)`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three short words, and we want one line of text, all in capitals, with spaces between.",
              [1, "Line one makes the list of words."],
              [2, "Line two starts line as an empty string. The loop will grow it."],
            ],
            title: "Three words, one line",
            body: `\`line\` starts as an empty string. The loop adds one word in capitals, and a space, each round.

But a string never changes. So how does \`line\` grow?`,
          },
          {
            after: 2,
            tag: "concept",
            label: "Round 1",
            say: [
              [3, "Round one. The loop pins w on py."],
              [4, "Line four builds a brand new string: the empty line, plus py in capitals, plus a space. Then it moves the tag line onto it."],
            ],
            title: "A new string each round",
            body: `\`w.upper()\` makes \`"PY"\`. Then \`+\` makes \`"PY "\`: a **new** string. The assignment moves \`line\` onto it.

The empty string did not change. \`line\` just points somewhere else.`,
            python: "`a + b` on two `str` objects returns a new `str`.",
          },
          {
            after: 4,
            tag: "surprise",
            label: "Round 2",
            sayAsk: "Round two. Line four adds is, in capitals, to line. Does it add the letters to the end of the old string, or build a new one? One: it adds them to the old string. Two: it builds a whole new string.",
            sayAnswer: "It builds a whole new string. A string can't grow. Python copies the old letters and the new ones into a fresh string, and moves the tag.",
            say: [
              "On the stage, line points to py in capitals, with a space.",
              [3, "Round two: w is the word is."],
              [4, "Watch line four. A fresh card appears, and the tag line jumps onto it."],
              [3, "Round three: fun."],
              [4, "One more new string, and one more jump."],
            ],
            title: "The tag moves, the strings stay",
            ask: {
              question: "Round 2: `line = line + w.upper() + \" \"`. What happens?",
              options: ["The letters are added to the end of the old string", "Python builds a new string and moves `line`"],
              answer: 1,
              explain: "A string cannot grow. `+` builds a new string, and the assignment moves the tag.",
            },
            body: `Each round builds a new, longer string and moves \`line\` onto it. The old string is left behind with no tag.

After round 3, \`line\` is \`"PY IS FUN "\`, with one space too many at the end.`,
            key: "A string never grows. `+` makes a new one each time.",
          },
          {
            after: 3,
            nth: 4,
            tag: "flow",
            label: "strip()",
            say: [
              [5, "The loop is done. Line five calls strip to cut the last space, and keeps the result in line."],
              [6, "Line six prints it."],
              [7, "And line seven prints its length: nine letters and spaces."],
            ],
            title: "Keep the result of `strip()`",
            body: `\`line.strip()\` returns a new string with no space at the end. Line 5 **keeps** it: \`line = line.strip()\`.

\`len(line)\` counts the letters and the spaces: 9.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "PY IS FUN, and nine.",
              "Every step made a new string, and the tag line moved each time. For a long list, there's a shorter and faster way: join. A space dot join of the words builds the whole line at once.",
            ],
            title: "PY IS FUN",
            body: `Each round made a new string: \`"PY "\`, \`"PY IS "\`, \`"PY IS FUN "\`. Line 5 made one more, with no space at the end. \`line\` moved each time.

For many words, use \`" ".join(words)\`: it builds the line in one step, with no extra space.`,
          },
        ],
        takeaways: [
          "`+` on strings makes a new string; the old one does not change",
          "`line = line + ...` moves the tag to a longer string each round",
          "`\" \".join(words)` builds the whole line in one step",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The `or` that is always true",
        intro: "`answer == \"yes\" or \"y\"` reads like English, but Python does not read it that way. Watch which branch runs when the answer is `\"no\"`.",
        code: `answer = "no"
print("You typed:", answer)
if answer == "yes" or "y":
    print("Saving the file")
else:
    print("Cancelled")
`,
        expect: { stdout: "You typed: no\nSaving the file\n", error: null },
        goals: [
          "See how Python groups `a == b or c`",
          "Know why a non-empty string makes `or` true",
          "Write the test the right way",
        ],
        glossary: [
          ["Compare", "`answer == \"yes\"`: True or False"],
          ["Counts as true", "truthy: like the string `\"y\"`"],
          ["One of these", "`answer in (\"yes\", \"y\")`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A program asks: save the file? The user typed no. So we expect it to cancel.",
              [1, "Line one stores the answer: no."],
            ],
            title: "Save the file?",
            body: `The user typed \`"no"\`. The test on line 3 should accept \`"yes"\` or \`"y"\`, and nothing else.

So the program should print \`Cancelled\`.`,
          },
          {
            after: 1,
            tag: "concept",
            label: "The answer",
            say: [
              [2, "Line two shows what the user typed. On the stage, answer points to the string no."],
            ],
            title: "`answer` is `\"no\"`",
            body: `\`answer\` points to \`"no"\`. It is not \`"yes"\`, and it is not \`"y"\`.

Line 3 is the test.`,
          },
          {
            after: 2,
            tag: "surprise",
            label: "The test",
            sayAsk: "The answer is no. Line three tests: answer equals yes, or y. Which line runs next? One: the print of Cancelled. Two: the print of Saving the file. Or three: an error?",
            sayAnswer: "Saving the file. Python reads the test as two parts: answer equals yes, which is false. Or the string y on its own. And a string that is not empty counts as true.",
            say: [
              "The output says: You typed: no.",
              [3, "Now line three. Watch where the highlight goes next."],
            ],
            title: "`answer == \"yes\" or \"y\"`",
            ask: {
              question: "`answer` is `\"no\"`. Which line runs after line 3?",
              options: ['`print("Cancelled")`', '`print("Saving the file")`', "An error"],
              answer: 1,
              explain: 'Python reads `(answer == "yes") or "y"`. The left side is `False`, so `or` gives back `"y"`, and `"y"` is truthy.',
            },
            body: `Python groups the test like this: \`(answer == "yes") or "y"\`.

The left side is \`False\`. So \`or\` looks at the right side: \`"y"\`, a non-empty string. It is **truthy**, so the whole test is true.`,
            key: "`or` joins two whole tests. It does not share the `answer ==` part.",
          },
          {
            after: 3,
            tag: "flow",
            label: "Wrong branch",
            say: [
              [4, "The highlight jumped into the if block, to line four: Saving the file. The else never runs. And it never would, whatever the user typed."],
            ],
            title: "The `else` can never run",
            body: `The right side is always \`"y"\`, so the test is **always** true. \`no\`, \`maybe\`, an empty answer: all of them save the file.

The bug is on line 3, but nothing crashes.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Saving the file, after the user said no.",
              "Write the whole comparison on both sides of or: answer equals yes, or answer equals y. Or ask one question: is answer in the pair yes and y?",
            ],
            title: "It saved anyway",
            body: `Write one of these instead:
- \`if answer == "yes" or answer == "y":\`, or
- \`if answer in ("yes", "y"):\`.

Each side of \`or\` is its own test. \`x == a or b\` never means "x is a or b".`,
          },
        ],
        takeaways: [
          "`x == a or b` means `(x == a) or b`",
          "A non-empty string on its own counts as true",
          "Test each value, or use `x in (a, b)`",
        ],
        fix: {
          task: "Fix the test on line 3 so that only `\"yes\"` or `\"y\"` saves the file. With `\"no\"`, the program cancels.",
          goal: { stdout: "You typed: no\nCancelled\n", error: null },
          goalText: "Prints `You typed: no`, then `Cancelled`",
          hint: "Each side of `or` must be a full test: `answer == \"y\"`. Or use `in`.",
          solution: `answer = "no"
print("You typed:", answer)
if answer == "yes" or answer == "y":
    print("Saving the file")
else:
    print("Cancelled")
`,
        },
      },
      {
        kind: "deeper",
        title: "A chain of fallbacks",
        intro: "`a or b or c` gives back the **first value that counts as true**. Here it picks the best name to show for each user: a nickname, a name, or `\"guest\"`.",
        code: `def label(user):
    name = user.get("nick") or user.get("name") or "guest"
    return name.title()

people = [{"name": "ada", "nick": ""}, {"name": "linus", "nick": "lin"}, {}]
for p in people:
    print(label(p))
`,
        expect: { stdout: "Ada\nLin\nGuest\n", error: null },
        goals: [
          "Use `or` to pick the first value that counts as true",
          "See `\"\"` and `None` fall through to the next choice",
          "Give a default at the end of the chain",
        ],
        glossary: [
          ["A fallback", "the value after `or`"],
          ["Missing key", "`user.get(\"nick\")` gives `None`"],
          ["The default", "the last value: `\"guest\"`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three users. Some have a nickname, some don't, and one has nothing at all.",
              [1, "Line one defines label. Line two is a chain: the nickname, or the name, or the word guest."],
              [5, "Line five makes the users. Ada's nickname is an empty string. Linus has lin. The last one is empty."],
              [6, "Line six walks through them."],
            ],
            title: "Who do we greet?",
            body: `Each user is a dict. \`user.get("nick")\` gives the nickname, or \`None\` when there is no such key.

Line 2 tries the nickname, then the name, then \`"guest"\`.`,
          },
          {
            after: 6,
            tag: "concept",
            label: "ada",
            say: [
              [7, "First, ada. Line seven calls label."],
              [2, "In line two, the nickname is an empty string. It counts as false, so or moves on, to the name: ada. That counts as true, so or stops there."],
              [3, "Line three gives back Ada, with a capital."],
            ],
            title: "An empty nickname falls through",
            body: `\`""\` is falsy, so \`or\` looks at the next value: \`"ada"\`. It is truthy, so \`or\` **stops** and gives it back. \`"guest"\` is never looked at.`,
            python: "`A or B` returns `A` if `A` is truthy, else `B`.",
          },
          {
            after: 6,
            nth: 2,
            tag: "flow",
            label: "linus",
            say: [
              [7, "Next, linus."],
              [2, "This time the nickname is lin. It counts as true at once, so or stops at the first value. It never even calls get for the name."],
              [3, "Lin, with a capital."],
            ],
            title: "A nickname wins at once",
            body: `\`"lin"\` is truthy, so \`or\` stops at the first value. The right side, \`user.get("name")\`, **never runs**.`,
            key: "`or` stops at the first truthy value.",
          },
          {
            after: 6,
            nth: 3,
            tag: "surprise",
            label: "Nobody",
            sayAsk: "The last user is an empty dict: no nickname, no name. What does label give back? One: Guest. Two: None. Or three: an error?",
            sayAnswer: "Guest. Get gives back None for each missing key, and None counts as false. So the chain falls all the way through to its last value, guest.",
            say: [
              [7, "The last user, with no keys at all."],
              [2, "Both gets give back None. Watch name on the stage."],
              [3, "And line three makes it Guest."],
            ],
            title: "The default at the end",
            ask: {
              question: "The user is `{}`. What does `label` return?",
              options: ['`"Guest"`', "`None`", "An error"],
              answer: 0,
              explain: '`get` returns `None` for a missing key. `None or None or "guest"` is `"guest"`.',
            },
            body: `\`user.get("nick")\` and \`user.get("name")\` both give \`None\`, which is falsy. So the chain ends on its last value: \`"guest"\`.

The last value is the **default**: it is used when nothing before it counts as true.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Ada, Lin, Guest. One line of ors picked the right name every time.",
              "But take care: zero and the empty string count as false too. If zero is a real answer, test for None instead.",
            ],
            title: "Ada, Lin, Guest",
            body: `\`a or b or c\` gives back the first truthy value, or the last value if none is truthy.

Take care: \`0\` and \`""\` are falsy too. When \`0\` is a real value, use \`x if x is not None else default\`.`,
          },
        ],
        takeaways: [
          "`a or b or c` returns the first value that counts as true",
          "`\"\"`, `None` and `0` fall through to the next value",
          "Put a default as the last value of the chain",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The break that stops too little",
        intro: "In a loop inside a loop, `break` leaves **only the inner loop**. Watch the highlight after `break`: the outer loop goes on to the next row.",
        code: `grid = [[1, 2], [3, -1], [5, 6]]
for row in grid:
    for n in row:
        if n < 0:
            break
        print(n)
print("done")
`,
        expect: { stdout: "1\n2\n3\n5\n6\ndone\n", error: null },
        goals: [
          "Follow a loop inside a loop",
          "See which loop `break` leaves",
          "Stop both loops with a flag",
        ],
        glossary: [
          ["Outer loop", "`for row in grid:`"],
          ["Inner loop", "`for n in row:`"],
          ["A flag", "a `True`/`False` name that says: stop now"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A grid of numbers, in three rows. We want to print the numbers, and stop everything at the first negative.",
              [1, "Line one makes the grid. The minus one is in the middle row."],
              [2, "Line two loops over the rows, and line three loops over the numbers in each row."],
            ],
            title: "Stop at the first negative",
            body: `The plan: print each number, row by row. At the first negative number, stop **everything**.

So we expect \`1\`, \`2\`, \`3\`, then \`done\`.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "Two loops",
            say: [
              "On the stage, row points to the first row: one and two.",
              [4, "The inner loop pins n on one. Line four: not negative."],
              [6, "So line six prints it."],
              [4, "Then n is two. Not negative either."],
              [6, "Printed."],
              [2, "The inner loop has run out, so the highlight goes back up to line two, for the next row."],
            ],
            title: "A loop inside a loop",
            body: `The outer loop, line 2, picks a row. The inner loop, line 3, walks through the numbers of that row.

For each row, the inner loop runs from start to end.`,
            python: "A nested loop runs the whole inner loop once for each round of the outer loop.",
          },
          {
            after: 2,
            nth: 2,
            tag: "flow",
            label: "Row 2",
            say: [
              [3, "Row two: three, and minus one."],
              [6, "Three is fine, and it's printed."],
              [4, "Now n is minus one. Line four asks: less than zero? Yes."],
            ],
            title: "Row 2 has the negative",
            body: `\`3\` is printed. Then \`n\` is \`-1\`, and line 4 is true. Line 5 is \`break\`.`,
          },
          {
            after: 4,
            nth: 4,
            tag: "surprise",
            label: "Inner only",
            sayAsk: "Line five is break. Which loop does it leave? One: both loops, so done comes next. Two: only the inner loop, so the next row comes next. Or three: the whole program stops?",
            sayAnswer: "Only the inner loop. Break leaves the nearest loop around it, which is the loop over n. The outer loop over rows carries on.",
            say: [
              [5, "The highlight is on break."],
              [2, "And look where it lands: line two, the outer loop. Not line seven."],
              [6, "Row three, five and six, and they're printed."],
              [4, "Six is checked."],
              [6, "And printed too."],
              [7, "Only now, after every row, does it reach done."],
            ],
            title: "`break` leaves one loop",
            ask: {
              question: "Line 5 runs `break`. Which loop does it leave?",
              options: ["Both loops: `done` comes next", "Only the inner loop: the next row comes next", "The program stops"],
              answer: 1,
              explain: "`break` leaves the nearest loop around it: `for n in row`. The outer loop goes on.",
            },
            body: `\`break\` leaves the **nearest** loop: \`for n in row\`. The outer loop, \`for row in grid\`, does not know about it, and goes on with row 3.

So \`5\` and \`6\` are printed, after the negative.`,
            key: "`break` leaves only the loop it is in.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "One, two, three, five, six, done. The break stopped too little.",
              "To stop both loops, set a flag before the break, say found equals True. Then, in the outer loop, check the flag and break again. Or put the loops in a function, and use return.",
            ],
            title: "It went on after -1",
            body: `\`break\` skipped only the rest of row 2. To stop both loops, use one of these:
- a flag: \`found = True\` before \`break\`, and \`if found: break\` in the outer loop, or
- put the loops in a function, and \`return\` from it.`,
          },
        ],
        takeaways: [
          "`break` leaves only the nearest loop",
          "The outer loop goes on with its next item",
          "Use a flag or `return` to stop both loops",
        ],
        fix: {
          task: "Make the program stop both loops at the first negative number. It prints `1`, `2`, `3`, then `done`.",
          goal: { stdout: "1\n2\n3\ndone\n", error: null },
          goalText: "Prints `1`, `2`, `3`, then `done`",
          hint: "Set `found = True` before the `break`. After the inner loop, add `if found: break` in the outer loop. Start with `found = False`.",
          solution: `grid = [[1, 2], [3, -1], [5, 6]]
found = False
for row in grid:
    for n in row:
        if n < 0:
            found = True
            break
        print(n)
    if found:
        break
print("done")
`,
        },
      },
      {
        kind: "deeper",
        title: "Read a settings list",
        intro: "A real reader of settings uses both words: `continue` skips the comments and the blank lines, and `break` stops at the `END` mark.",
        code: `lines = ["# config", "size=3", "", "color=red", "END", "debug=on"]
settings = []
for line in lines:
    if line == "END":
        break
    if not line or line.startswith("#"):
        continue
    settings.append(line)
print(settings)
`,
        expect: { stdout: "['size=3', 'color=red']\n", error: null },
        goals: [
          "Use `continue` to skip the lines you do not need",
          "Use `break` to stop at an end mark",
          "Put the checks first, and the real work last",
        ],
        glossary: [
          ["Skip this line", "`continue`"],
          ["Stop reading", "`break` at `\"END\"`"],
          ["Blank line", "`\"\"`: falsy, so `not line` is true"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A list of setting lines, like a small config file. Some are comments, one is blank, and there's an end mark.",
              [1, "Line one makes the list. Look at the last item: debug on comes after END, so it must not be read."],
              [2, "Line two starts an empty list for the settings we keep."],
            ],
            title: "Lines of a config file",
            body: `A comment starts with \`#\`. A blank line is \`""\`. \`END\` means: stop here.

The loop keeps only the real settings.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "Skip, keep",
            say: [
              [4, "The first line is the comment. Line four: is it END? No."],
              [7, "Line six saw a hash sign at the start, so line seven, continue, skips the rest of the round."],
              [3, "Back to line three, for the next line: size equals three."],
              [8, "Not END, not blank, not a comment, so it reaches line eight, and is kept."],
            ],
            title: "Checks first, work last",
            body: `Each round runs the checks first. \`continue\` jumps back to line 3, so the comment never reaches line 8.

\`"size=3"\` passes both checks and is appended.`,
            python: "`continue` skips the rest of the body and starts the next round.",
          },
          {
            after: 8,
            tag: "surprise",
            label: "Blank line",
            sayAsk: "The next line is an empty string. Line six asks: not line, or it starts with a hash sign. Does it skip the blank line? One: yes, it's skipped. Two: no, it's appended. Or three: an error?",
            sayAnswer: "Yes, it's skipped. An empty string counts as false, so not line is true. And or stops right there: startswith never even runs.",
            say: [
              [4, "The third item is empty. Line four: not END."],
              [6, "Line six tests it."],
              [7, "And continue: the blank line is skipped."],
            ],
            title: "`not line` catches the blank",
            ask: {
              question: "`line` is `\"\"`. What does line 6 do?",
              options: ["The blank line is skipped", "It is appended", "An error"],
              answer: 0,
              explain: "`\"\"` is falsy, so `not line` is `True`, and `continue` runs. `or` stops early: `startswith` never runs.",
            },
            body: `\`""\` counts as false, so \`not line\` is \`True\`. \`or\` stops early, and \`continue\` runs.

The order of the checks matters: \`not line\` comes first, so a blank line never reaches the rest.`,
          },
          {
            after: 7,
            nth: 2,
            tag: "flow",
            label: "END",
            say: [
              [3, "Next, color equals red."],
              [8, "It passes the checks and is kept."],
              [4, "Then END. Line four is true at last."],
              [5, "Break."],
              [9, "And the highlight leaves the loop, to line nine. Debug on is never read."],
            ],
            title: "`break` at the end mark",
            body: `\`"color=red"\` is kept. Then \`line\` is \`"END"\`, and \`break\` leaves the loop.

\`"debug=on"\` is still in the list, but no round reaches it.`,
            key: "`continue` skips one item. `break` skips all the rest.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Two settings: size equals three, and color equals red.",
              "Continue threw out the comment and the blank line. Break stopped at END. That's the shape of many real readers: checks at the top, the real work at the bottom.",
            ],
            title: "Two settings",
            body: `\`settings\` holds only the two real lines.

This shape is common: guard checks with \`continue\` or \`break\` at the top of the loop, and the real work at the bottom.`,
          },
        ],
        takeaways: [
          "`continue` skips one item and goes on with the loop",
          "`break` stops the loop for all the items left",
          "Checks at the top of the body keep the real work simple",
        ],
      },
    ],
  },
  {
    id: "loop-patterns",
    level: 1,
    title: "Loop patterns: count, total, largest",
    summary: "One loop can keep a count, a running total and the largest item so far.",
    hook: `You have a list of numbers. How many are there? What do they add up to? Which one is the biggest?

One loop can answer all three. Before the loop, set up a variable for each answer. Inside the loop, update each one a little. After the loop, the answers are ready.

These three are the classic **loop patterns**: count, total, and largest so far.`,
    code: `nums = [4, 9, 2, 7]
count = 0
total = 0
largest = None
for n in nums:
    count = count + 1
    total = total + n
    if largest is None or n > largest:
        largest = n
print(count, total, largest)
print(total / count)
`,
    expect: { stdout: "4 22 9\n5.5\n", error: null },
    predict: {
      question: "What does line 10, `print(count, total, largest)`, print?",
      options: ["`4 22 9`", "`4 22 7`", "`3 22 9`"],
      answer: 0,
      explain: "There are 4 numbers, they add up to 22, and the biggest is 9. The last number, 7, is not the largest.",
    },
    minutes: 8,
    goals: [
      "Count items and add them up in one loop",
      "Keep the largest item so far, starting from `None`",
      "Use the count and the total to get the average",
    ],
    glossary: [
      ["Counter", "`count = count + 1`"],
      ["Running total", "`total = total + n`"],
      ["Largest so far", "`largest`, which starts as `None`"],
      ["No value yet", "`None`"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Four numbers in a list. We want to know how many there are, their total, and the biggest one.",
          [1, "Line one makes the list: 4, 9, 2 and 7."],
          [2, "Line two starts the count at zero. No numbers seen yet."],
          [4, "Line three starts the total at zero, and line four sets largest to None. None means: no value yet."],
        ],
        title: "Three answers, ready to grow",
        body: `Before the loop, each answer gets a start value:
- \`count\` starts at \`0\`: we have seen no numbers yet.
- \`total\` starts at \`0\`: the sum of nothing is zero.
- \`largest\` starts at \`None\`: we have no biggest number yet.`,
        key: "Set up each answer before the loop starts.",
      },
      {
        after: 4,
        tag: "concept",
        label: "First pass",
        say: [
          "Now the loop. Each pass takes one number and updates all three answers.",
          [5, "Line five takes the first number, 4, and calls it n."],
          [6, "Line six adds one to count. One number seen."],
          [7, "Line seven adds 4 to the total."],
        ],
        title: "Count up, add on",
        body: `Each pass of the loop does a little work:
- \`count = count + 1\` adds one, whatever the number is.
- \`total = total + n\` adds the number itself.

The names stay the same. Only their values grow.`,
        python: "`count += 1` and `total += n` are short ways to write the same thing.",
      },
      {
        after: 7,
        tag: "surprise",
        label: "The None test",
        sayAsk: "On the first pass, largest is None. What does line eight do with the number 4? One: largest becomes 4. Two: largest stays None. Or three: Python stops with an error?",
        sayAnswer: "Largest becomes 4. The test first asks: is largest None? It is, so the whole test is true, and line nine stores 4. The first number is always the largest so far.",
        say: [
          "Line eight decides if n is the new largest. But on the first pass, there is no largest yet.",
          [8, "So the test has two parts: largest is None, or n is bigger than largest."],
          [9, "Line nine runs. Largest is now 4."],
        ],
        title: "The first number wins",
        ask: {
          question: "On the first pass, `largest` is `None`. What does line 8 do with `n = 4`?",
          options: ["`largest` becomes 4", "`largest` stays `None`", "Python stops with an error"],
          answer: 0,
          explain: "`largest is None` is true, so the whole `or` is true. Python does not even check `n > largest`.",
        },
        body: `\`largest is None or n > largest\` has two parts.

On the first pass, \`largest is None\` is true. Then \`or\` is already true, and Python **skips** the second part. That is good: \`4 > None\` would be an error.`,
        key: "Start largest at `None`, and the first item always becomes the largest so far.",
      },
      {
        after: 5,
        nth: 2,
        tag: "flow",
        label: "More passes",
        say: [
          [6, "Second pass: n is 9. Count goes to two."],
          [7, "The total is now 13."],
          [8, "Is 9 bigger than 4? Yes."],
          [9, "So largest becomes 9."],
          [5, "Third pass: n is 2."],
          [8, "Count is three, and the total is 15. Is 2 bigger than 9? No. Largest stays 9."],
          [5, "Last pass: n is 7."],
          [7, "Count four, total 22."],
          [8, "7 is not bigger than 9, so largest stays 9."],
        ],
        title: "Each pass updates all three",
        body: `After each pass:
- \`n = 4\`: count 1, total 4, largest 4
- \`n = 9\`: count 2, total 13, largest 9
- \`n = 2\`: count 3, total 15, largest 9
- \`n = 7\`: count 4, total 22, largest 9

\`largest\` changes only when a number beats it.`,
      },
      {
        after: 5,
        nth: 5,
        tag: "flow",
        label: "Average",
        say: [
          "The list is empty now, so the loop ends. The three answers are ready.",
          [10, "Line ten prints them: 4, 22 and 9."],
          [11, "Line eleven divides the total by the count: the average."],
        ],
        title: "Answers after the loop",
        body: `After the loop, \`count\`, \`total\` and \`largest\` hold the answers.

The **average** needs no loop of its own: it is \`total / count\`.`,
        key: "Average = total / count. Two loop patterns make a third answer.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Four numbers, a total of 22, the largest is 9, and the average is five point five.",
          "One loop, three answers. Next, the pitfall tab shows what goes wrong when largest starts at zero.",
        ],
        title: "One loop, three answers",
        body: `\`4 22 9\` and then \`5.5\`.

Open **The pitfall** above to see why \`largest\` starts at \`None\` and not at \`0\`.`,
      },
    ],
    takeaways: [
      "A counter starts at 0 and adds 1 on each pass",
      "A running total starts at 0 and adds each item",
      "Largest so far starts at `None`; the test is `largest is None or n > largest`",
    ],
    tweak: {
      task: "Add a **smallest so far**, the same way as `largest`, and print it at the end of line 10.",
      goal: { stdout: "4 22 9 2\n5.5\n", error: null },
      goalText: "Prints `4 22 9 2`, then `5.5`",
      hint: "Start `smallest = None` before the loop. In the loop, test `smallest is None or n < smallest`.",
      solution: `nums = [4, 9, 2, 7]
count = 0
total = 0
largest = None
smallest = None
for n in nums:
    count = count + 1
    total = total + n
    if largest is None or n > largest:
        largest = n
    if smallest is None or n < smallest:
        smallest = n
print(count, total, largest, smallest)
print(total / count)
`,
    },
    check: [
      {
        question: "What should `total` be set to before the loop?",
        options: ["`0`", "`None`", "The first number"],
        answer: 0,
        explain: "The sum of no numbers is 0. Each pass then adds one number.",
      },
      {
        question: "Why does `largest` start at `None` and not at `0`?",
        options: [
          "If all the numbers are below 0, a start of 0 would win",
          "`None` is faster than `0`",
          "Python does not allow `0` here",
        ],
        answer: 0,
        explain: "With `0`, a list like `[-5, -2]` would report `0`, a number that is not in the list.",
      },
      {
        question: "After the loop, how do you get the average?",
        options: ["`total / count`", "`count / total`", "`largest / count`"],
        answer: 0,
        explain: "The average is the sum of the items divided by how many there are.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The largest that is not there",
        intro: "`largest = 0` looks like a safe start. With numbers below zero, it gives a wrong answer and no error.",
        code: `temps = [-5, -2, -8]
largest = 0
for t in temps:
    if t > largest:
        largest = t
print(largest)
`,
        expect: { stdout: "0\n", error: null },
        goals: ["See why a start of 0 can beat every item", "Spot a wrong answer that gives no error", "Start the largest at `None` instead"],
        glossary: [
          ["Start value", "`largest = 0`"],
          ["No value yet", "`None`"],
          ["Wrong answer", "a result that is not in the list"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three winter temperatures, all below zero. We want the warmest one.",
              [1, "Line one makes the list: minus 5, minus 2 and minus 8."],
              [2, "Line two starts largest at zero. That looks harmless."],
            ],
            title: "A cold week",
            body: `The warmest temperature is \`-2\`. Let's see if the program finds it.

Watch the value of \`largest\`.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "First pass",
            sayAsk: "The first temperature is minus 5, and largest is zero. Is minus 5 bigger than zero? One: yes. Two: no. Or three: Python cannot compare them?",
            sayAnswer: "No. Minus 5 is smaller than zero, so line five does not run, and largest stays zero.",
            say: [
              [3, "The loop takes the first temperature, minus 5."],
              [4, "Line four asks: is it bigger than largest?"],
            ],
            title: "Is -5 bigger than 0?",
            ask: {
              question: "`t` is `-5` and `largest` is `0`. Is `t > largest` true?",
              options: ["Yes", "No", "Python cannot compare them"],
              answer: 1,
              explain: "`-5` is smaller than `0`, so the test is false and `largest` stays `0`.",
            },
            body: `\`-5 > 0\` is \`False\`. Line 5 does not run.

\`largest\` is still \`0\`, a number that is not in the list.`,
          },
          {
            after: 4,
            tag: "surprise",
            label: "Never true",
            say: [
              [3, "Next, minus 2."],
              [4, "Minus 2 is the warmest day, but it is still below zero. The test is false again."],
              [3, "Last, minus 8."],
              [4, "False again. Line five never runs at all."],
              [6, "Line six prints largest."],
            ],
            title: "Zero beats them all",
            body: `Every temperature is below \`0\`, so \`t > largest\` is never true.

\`largest\` never changes. The start value wins.`,
            key: "A start value of 0 beats every number below zero.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "It prints zero. No error, just a wrong answer. Zero is not even in the list.",
              "The fix: start largest at None, and let the first temperature win the first pass.",
            ],
            title: "0, a number that is not in the list",
            body: `The program prints \`0\`. The right answer is \`-2\`.

Start with \`largest = None\`, and test \`largest is None or t > largest\`. Then the first item always becomes the largest so far.`,
          },
        ],
        takeaways: [
          "A start value of `0` is wrong when all the items can be below zero",
          "The bug gives a wrong answer, not an error",
          "Start at `None`, and let the first item win",
        ],
        fix: {
          task: "Change lines 2 and 4 so that the program prints the warmest temperature, `-2`.",
          goal: { stdout: "-2\n", error: null },
          goalText: "Prints `-2`",
          hint: "Start with `largest = None`. In the test, check `largest is None` first, with `or`.",
          solution: `temps = [-5, -2, -8]
largest = None
for t in temps:
    if largest is None or t > largest:
        largest = t
print(largest)
`,
        },
      },
      {
        kind: "deeper",
        title: "A week of steps",
        intro: "A step tracker for one week: count the days over the goal, add up all the steps, and find the best day with its name. `zip()` walks two lists side by side.",
        code: `days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
steps = [6200, 9800, 4300, 11200, 8100]
goal = 8000
over = 0
total = 0
best = None
best_day = None
for day, s in zip(days, steps):
    total = total + s
    if s > goal:
        over = over + 1
    if best is None or s > best:
        best = s
        best_day = day
print("Days over goal:", over)
print("Total steps:", total)
print("Best day:", best_day, best)
`,
        expect: { stdout: "Days over goal: 3\nTotal steps: 39600\nBest day: Thu 11200\n", error: null },
        goals: [
          "Count only the items that pass a test",
          "Keep a second value next to the largest so far",
          "Walk two lists together with `zip()`",
        ],
        glossary: [
          ["Count if", "`if s > goal: over = over + 1`"],
          ["Pairs", "`zip(days, steps)`"],
          ["Best and its name", "`best` and `best_day`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Five days of steps. Each day has a name in one list, and a step count in the other.",
              [1, "Line one makes the day names."],
              [2, "Line two makes the step counts, in the same order."],
              [3, "Line three sets the goal: 8000 steps a day."],
              [6, "Then the answers start: over at zero, total at zero, and best at None."],
              [7, "Line seven adds best day, also None. It will hold the name of the best day."],
            ],
            title: "Two lists, one week",
            body: `\`days\` and \`steps\` line up: \`Mon\` goes with \`6200\`, \`Tue\` with \`9800\`, and so on.

Four answers start before the loop: \`over\`, \`total\`, \`best\` and \`best_day\`.`,
          },
          {
            after: 7,
            tag: "concept",
            label: "Monday",
            say: [
              [8, "Line eight uses zip. It pairs the two lists: first Mon with 6200."],
              [9, "Line nine adds 6200 to the total."],
              [10, "Is 6200 over the goal? No. So over stays zero."],
              [12, "Best is None, so Monday is the best day so far."],
              [14, "Best is 6200, and best day is Mon."],
            ],
            title: "`zip` gives a pair each pass",
            body: `\`zip(days, steps)\` gives one pair on each pass: \`("Mon", 6200)\`, then \`("Tue", 9800)\`, and so on. The \`for\` unpacks the pair into \`day\` and \`s\`.

When \`best\` changes, \`best_day\` changes with it.`,
            python: "`zip()` stops at the end of the shorter list. Here both lists have 5 items.",
          },
          {
            after: 8,
            nth: 2,
            tag: "surprise",
            label: "Tuesday",
            sayAsk: "Tuesday has 9800 steps. Which answers change on this pass? One: total, over, and best. Two: only total. Or three: total and over, but not best?",
            sayAnswer: "All three change. 9800 is over the goal, so over goes up. And 9800 beats 6200, so Tuesday becomes the best day.",
            say: [
              [9, "Tuesday: 9800 steps. The total grows."],
              [10, "Is 9800 over 8000?"],
              [11, "Yes, so over goes to one."],
              [12, "Is 9800 bigger than the best, 6200?"],
              [13, "Yes. Best is now 9800."],
              [14, "And best day is Tue."],
            ],
            title: "A good day",
            ask: {
              question: "Tuesday has 9800 steps. Which answers change?",
              options: ["`total`, `over` and `best`", "Only `total`", "`total` and `over`, not `best`"],
              answer: 0,
              explain: "9800 is over 8000, and it beats the best so far, 6200. So all three change.",
            },
            body: `\`total\` grows on **every** pass. \`over\` grows only when the test \`s > goal\` is true. \`best\` changes only when a day beats it.

That is a **count if**: a counter inside an \`if\`.`,
            key: "Put a counter inside an `if` to count only the items that pass.",
          },
          {
            after: 8,
            nth: 3,
            tag: "flow",
            label: "The rest",
            say: [
              [10, "Wednesday: only 4300 steps. Not over the goal."],
              [12, "And not the best. Nothing changes but the total."],
              [8, "Thursday: 11200 steps."],
              [11, "Over the goal: two days now."],
              [14, "And a new best. Best day is Thu."],
              [8, "Friday: 8100 steps."],
              [11, "Just over the goal: three days."],
              [12, "But 8100 does not beat 11200, so Thursday stays the best."],
              [15, "The loop ends, and the program prints the answers."],
              [17, "Last, the best day and its steps."],
            ],
            title: "Wednesday to Friday",
            body: `After each pass:
- \`Wed\`, 4300: over 1, total 20300, best \`Tue\` 9800
- \`Thu\`, 11200: over 2, total 31500, best \`Thu\` 11200
- \`Fri\`, 8100: over 3, total 39600, best \`Thu\` 11200`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Three days over the goal, 39600 steps in total, and the best day was Thursday, with 11200.",
              "One loop did it all: a count if, a running total, and a largest so far that keeps its name.",
            ],
            title: "One loop, a full report",
            body: `\`Days over goal: 3\`, \`Total steps: 39600\`, \`Best day: Thu 11200\`.

The same patterns work for any data: prices, scores, temperatures.`,
          },
        ],
        takeaways: [
          "A counter inside an `if` counts only the items that pass the test",
          "Keep a name next to the largest, and update both together",
          "`zip()` walks two lists side by side",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "One step too far",
        intro: "A loop that counts its own index often goes one step too far. Read the error, `IndexError: list index out of range`, then look at the value of `i` on the stage: it tells you why.",
        code: `nums = [4, 7, 9]
total = 0
for i in range(1, len(nums) + 1):
    total += nums[i]
print(total)
`,
        expect: { stdout: "", error: "IndexError" },
        goals: [
          "Read `IndexError: list index out of range`",
          "Use the value of `i` at the error line to find the cause",
          "Loop over the items, not over counted indexes",
        ],
        glossary: [
          ["A position", "an index: `nums[0]` is the first item"],
          ["Past the end", "`IndexError: list index out of range`"],
          ["Each item", "`for n in nums:`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three numbers to add up: four, seven and nine. That makes twenty.",
              [1, "Line one makes the list."],
              [2, "Line two starts the total at zero. Line three counts the positions from one up to the length, the way people count."],
            ],
            title: "Add three numbers",
            body: `The loop counts \`i\` from 1 to \`len(nums)\`, and adds \`nums[i]\` to \`total\`.

We expect \`20\`. Watch the value of \`i\` on the stage.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "Round 1",
            say: [
              [3, "Round one. Range starts at one, so i is one."],
              [4, "Line four adds nums at one. But that's seven, the second item. The four, at index zero, is skipped, and nobody notices."],
            ],
            title: "Index 0 is skipped",
            body: `A list counts its positions from **0**. \`nums[0]\` is 4, and \`nums[1]\` is 7.

\`range(1, ...)\` starts at 1, so the first item is never added. No error tells you.`,
            python: "Indexes of a list with `n` items go from `0` to `n - 1`.",
          },
          {
            after: 4,
            tag: "surprise",
            label: "Last round",
            sayAsk: "The list has three items, at index zero, one and two. On the last round, i will be three. What does nums at three give? One: nine, the last item. Two: an index error. Or three: zero?",
            sayAnswer: "An index error. Index three would be a fourth item, and there is none. The largest index of a list with three items is two.",
            say: [
              [3, "Round two: i is two."],
              [4, "Nine is added. Total is sixteen."],
              [3, "Round three. Range stops just before the length plus one, so i is three."],
              [4, "Line four asks for nums at three."],
            ],
            title: "`i` reaches 3",
            ask: {
              question: "`nums` has 3 items. What does `nums[3]` give?",
              options: ["`9`, the last item", "`IndexError`", "`0`"],
              answer: 1,
              explain: "The indexes are 0, 1 and 2. Index 3 is past the end of the list.",
            },
            body: `\`range(1, len(nums) + 1)\` gives 1, 2, 3. But the indexes of \`nums\` are 0, 1, 2.

So the last round asks for a slot that does not exist.`,
          },
          {
            after: 4,
            nth: 3,
            tag: "flow",
            label: "The error",
            say: [
              [4, "There it is: an index error, list index out of range, on line four. Now look at the stage. I is three, and the list has three items. That's your clue: the index is one too big."],
            ],
            title: "Read the error, then the names",
            body: `\`IndexError: list index out of range\` says: an index was past the end. The line, 4, says where: \`nums[i]\`.

The stage says why: \`i\` is 3, and \`len(nums)\` is 3. The loop went **one step too far**.`,
            key: "At the error line, look at the values of the names. They show the cause.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The program stops, and total is never printed. And even before the crash, the four was skipped.",
              "The simplest fix: don't count at all. Write for n in nums, and add n. If you really need the index, use range of the length, which starts at zero.",
            ],
            title: "IndexError on the last round",
            body: `Two bugs from one line: index 0 was skipped, and index 3 does not exist.

Write one of these instead:
- \`for n in nums:\` and \`total += n\`: no index at all, or
- \`for i in range(len(nums)):\`: 0 up to 2.`,
          },
        ],
        takeaways: [
          "`IndexError: list index out of range` means an index past the end",
          "At the error line, the values of the names show the cause",
          "`for n in nums:` walks the items with no index to get wrong",
        ],
        fix: {
          task: "Fix the loop so that it adds every number, and line 5 prints the total.",
          goal: { stdout: "20\n", error: null },
          goalText: "Prints `20`",
          hint: "Loop over the items: `for n in nums:`, then `total += n`. Or use `range(len(nums))`, which starts at 0.",
          solution: `nums = [4, 7, 9]
total = 0
for n in nums:
    total += n
print(total)
`,
        },
      },
      {
        kind: "deeper",
        title: "Catch an error, and go on",
        intro: "An error travels back through the frames, looking for code that can handle it. Here a `try` in the loop **catches** it, so one bad value does not stop the program.",
        code: `def parse_age(text):
    return int(text)

ages = []
for text in ["31", "x7", "45"]:
    try:
        ages.append(parse_age(text))
    except ValueError as err:
        print("skip:", err)
print(ages)
`,
        expect: { stdout: "skip: invalid literal for int() with base 10: 'x7'\n[31, 45]\n", error: null },
        goals: [
          "Watch an error leave a function frame",
          "Catch it by its type with `try` and `except`",
          "Read the message of the error in your own code",
        ],
        glossary: [
          ["Try this", "`try:`"],
          ["If this alarm goes off", "`except ValueError as err:`"],
          ["The message", "`err`: the text of the error"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Ages typed by users. Most are numbers, but one is a typo: x7.",
              [1, "Line one defines parse age. It turns text into a whole number with int."],
              [4, "Line four starts an empty list of ages."],
              [5, "And line five walks through the three texts."],
            ],
            title: "Ages, with a typo",
            body: `\`int("31")\` gives 31. But \`int("x7")\` cannot work: it raises \`ValueError\`.

Lines 6 to 9 are ready for that: a \`try\` with an \`except\`.`,
          },
          {
            after: 5,
            tag: "concept",
            label: "A good one",
            say: [
              [6, "The first text is 31. Line six opens the try block."],
              [7, "Line seven calls parse age."],
              [2, "In the new frame, int turns 31 into a number."],
              [5, "The frame closes, the 31 is appended, and the loop goes on."],
            ],
            title: "`try` runs the normal path",
            body: `With no error, the \`try\` block runs as usual, and the \`except\` block is skipped.

\`ages\` is now \`[31]\`.`,
            python: "`try:` runs its block. An `except` block runs only if an error of its type happens.",
          },
          {
            after: 5,
            nth: 2,
            tag: "surprise",
            label: "The typo",
            sayAsk: "Now the text is x7. In line two, int can't read it, and raises a value error. Where does the program go next? One: it stops, with a traceback. Two: to the except on line eight. Or three: it skips x7, and says nothing?",
            sayAnswer: "To the except on line eight. The error leaves the frame of parse age, and comes back to line seven. That line is inside a try, and its except names value error, so it catches it.",
            say: [
              [7, "The next text is x7. Line seven calls parse age again."],
              [2, "Line two tries to turn x7 into a number."],
            ],
            title: "`int(\"x7\")` raises",
            ask: {
              question: "`int(\"x7\")` raises `ValueError` in line 2. Where does the program go?",
              options: ["It stops with a traceback", "To the `except` on line 8", "It skips `x7` and says nothing"],
              answer: 1,
              explain: "The error leaves `parse_age` and comes back to line 7. Line 7 is in a `try` whose `except` names `ValueError`, so it catches it.",
            },
            body: `\`int("x7")\` raises \`ValueError\` inside the frame of \`parse_age\`. No code there catches it, so the frame closes and the error goes back to the caller, line 7.

Line 7 is inside a \`try\`.`,
          },
          {
            after: 2,
            nth: 4,
            tag: "flow",
            label: "Caught",
            say: [
              [7, "The error is back on line seven. Nothing was appended."],
              [9, "The except on line eight matches, and names the error err. Line nine prints its message."],
              [7, "The loop goes on: 45 is parsed and appended."],
              [10, "Line ten prints the ages."],
            ],
            title: "`except` catches it by type",
            body: `\`except ValueError as err\` matches the type of the error. \`err\` is the error object, and printing it shows its message.

Then the loop goes on with \`"45"\`, as if nothing had happened.`,
            key: "An `except` catches an error on its way back through the frames.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "One skip line, with the message from int, then the list: 31 and 45.",
              "The error took the same path as before, out of the frame, back to the caller. This time a try was waiting there.",
              "Catch only the type you expect. A bare except would hide real bugs too.",
            ],
            title: "Skipped one, kept two",
            body: `The message tells you what and why: \`invalid literal for int() with base 10: 'x7'\`.

Catch only the error you expect, like \`ValueError\` here. A bare \`except:\` would hide every other bug too.`,
          },
        ],
        takeaways: [
          "An error leaves each frame until a `try` catches it",
          "`except ValueError as err` catches one type, and `err` holds the message",
          "Catch only the errors you expect",
        ],
      },
    ],
  },
];
