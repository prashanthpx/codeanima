import type { Lesson } from "./types";

export const LEVEL_2: Lesson[] = [
  {
    id: "lists-and-indexes",
    level: 2,
    title: "Lists and indexes",
    summary: "A list is a row of slots. Index 0 is the first; -1 is the last.",
    hook: `A \`list\` is a row of numbered slots. Each slot points to an object.

The first slot is index **0**. Negative indexes count from the right: **-1** is the last slot.`,
    code: `letters = ["a", "b", "c", "d"]
first = letters[0]
last = letters[-1]
letters[1] = "B"
letters.append("e")
print(first, last, letters)
`,
    expect: { stdout: "a d ['a', 'B', 'c', 'd', 'e']\n", error: null },
    predict: {
      question: "What is `letters[-1]` on line 3?",
      options: ['"a"', '"d"', "An IndexError"],
      answer: 1,
      explain: "-1 means the last slot. At line 3 the list is a, b, c, d, so `letters[-1]` is \"d\".",
    },
    minutes: 6,
    goals: ["Read a slot by its index, starting at 0", "Count from the right with -1", "Change a slot and grow the list in place"],
    glossary: [
      ["Slot", "one item place in a list"],
      ["Index", "the number of a slot: 0, 1, 2 …"],
      ["Name tag", "a variable name"],
      ["Arrow", "a reference from a name or a slot to an object"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Let's look at a row of slots. Because that's all a list really is.",
          [1, "Line one builds a list of four letters, a, b, c and d, and pins the name letters on it. Then we'll read from the front, read from the back, and change it."],
        ],
        title: "A row of four slots",
        body: `Line 1 makes a list with four slots. Then the program reads a slot from the front and a slot from the back, changes one slot and adds one more.

Keep an eye on the slots on the stage.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "Slot numbers",
        sayAsk: "Line two reads letters at zero. Which letter does it get? One: the letter a. Two: the letter b. Or three: an error, because there's no slot zero?",
        sayAnswer: "It gets the letter a. Python counts slots from zero, so slot zero is the very first one.",
        say: [
          "Up on the stage, the list sits on the right with four slots. Each slot has an arrow to its letter.",
          "Every slot has a number, called its index. And here's the thing to remember: the numbers start at zero, not at one.",
          [2, "Line two reads slot zero, and pins the name first on what it finds."],
        ],
        title: "Slots are numbered from 0",
        ask: {
          question: "Line 2 reads `letters[0]`. Which letter does it get?",
          options: ['"a"', '"b"', "IndexError: there is no slot 0"],
          answer: 0,
          explain: "Python counts slots from 0. Slot 0 is the first slot, so `letters[0]` is \"a\".",
        },
        body: `A list keeps its items in order, in numbered slots. The number of a slot is its **index**, and it starts at **0**.

So the four slots are 0, 1, 2 and 3. There is no slot 4.`,
        key: "The first slot is index 0. In a list of four, the last slot is index 3.",
        python: "`letters[0]` is an index. Indexes of a `list` go from `0` to `len(letters) - 1`.",
      },
      {
        after: 2,
        tag: "flow",
        label: "Index zero",
        say: [
          "See the new name first, on the left? Its arrow goes to the letter a. That's the same object that slot zero points to.",
          [3, "Now line three uses minus one. A negative index counts from the right end of the list."],
        ],
        title: "`first` points to \"a\"",
        body: `\`letters[0]\` followed the arrow of slot 0 and found \`"a"\`. Now the name \`first\` points to it too.

Line 3 uses a negative index.`,
      },
      {
        after: 3,
        tag: "surprise",
        label: "From the right",
        sayAsk: "Line four puts a capital B into slot one. What happens to the list? One: the same list changes one slot. Two: Python builds a new list. Or three: an error, because you can't change a list?",
        sayAnswer: "The same list changes one slot. A list is mutable, so Python just points slot one at the new letter. The name letters stays on the same list.",
        say: [
          "The name last now points to d. Minus one is always the last slot, however long the list is. Minus two would be the one before it.",
          [4, "Line four does something new. Instead of reading a slot, it writes into slot one."],
        ],
        title: "`-1` is the last slot",
        ask: {
          question: 'Line 4 runs `letters[1] = "B"`. What happens to the list?',
          options: ["The same list changes one slot", "Python makes a new list", "TypeError: a list cannot change"],
          answer: 0,
          explain: "A list is mutable. Slot 1 now points to \"B\", and `letters` still points to the same list.",
        },
        body: `A negative index counts from the right: \`-1\` is the last slot, \`-2\` the one before it.

\`last\` now points to \`"d"\`.`,
        key: "`-1` is always the last slot, for a list of any length.",
      },
      {
        after: 4,
        tag: "concept",
        label: "Change a slot",
        say: [
          "Look at slot one. Its arrow now goes to a capital B. The little b lost its arrow.",
          "But the list itself didn't move. The arrow from letters still goes to the same list. Only one slot changed.",
          [5, "Line five calls letters dot append, with the letter e."],
        ],
        title: "One slot changed",
        body: `Slot 1 now points to \`"B"\`. The list is the **same** object as before: only one slot changed.

A list is **mutable**: you can change it in place.`,
        python: '`letters[1] = "B"` is item assignment. It changes the list in place, so `id(letters)` stays the same.',
      },
      {
        after: 5,
        tag: "flow",
        label: "Append",
        say: [
          "A fifth slot appears at the end of the list, with an arrow to e. Same list, just one slot longer.",
          [6, "Line six prints first, last, and the whole list. What do you expect to see?"],
        ],
        title: "`append` adds a slot",
        body: `\`letters.append("e")\` adds a new slot at the end. The list now has five slots, 0 to 4.

It is still the same list object.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "There it is: a, d, and then the list, with a capital B and an e at the end.",
          "Notice that last still says d, even though d isn't the last slot any more. The name points to the letter, not to the slot.",
          "Count from zero at the front, and from minus one at the back.",
        ],
        title: "a d ['a', 'B', 'c', 'd', 'e']",
        body: `\`first\` and \`last\` point to the letters that they got on lines 2 and 3. The list changed after that, but those names did not.

The list itself grew and changed in place.`,
        key: "A name points to an object, not to a slot of a list.",
      },
    ],
    takeaways: [
      "`letters[0]` is the first slot and `letters[-1]` is the last",
      '`letters[1] = "B"` changes one slot of the same list',
      "`append` adds a slot at the end; the list is still the same object",
    ],
    notes: {
      4: "`letters[1] = \"B\"` puts a new object in slot 1. The list is the same object; only one slot changed.",
      5: "`append` adds a slot at the end. The list object is still the same.",
    },
    tweak: {
      task: "Print the middle part of the final list, \"B\" and \"c\", with a slice: `letters[start:stop]`.",
      goalText: "Prints ['B', 'c']",
      goal: { contains: "['B', 'c']", error: null },
      hint: "A slice stops BEFORE the stop index. \"B\" is at index 1 and \"c\" is at index 2.",
      solution: `letters = ["a", "b", "c", "d"]
letters[1] = "B"
letters.append("e")
print(letters[1:3])
`,
    },
    check: [
      {
        question: "For `nums = [10, 20, 30]`, what is `nums[3]`?",
        options: ["30", "IndexError", "None"],
        answer: 1,
        explain: "The indexes are 0, 1 and 2. Index 3 does not exist: IndexError: list index out of range.",
      },
      {
        question: "What does `nums[1:]` give for `[10, 20, 30]`?",
        options: ["[20, 30]", "[10]", "[10, 20]"],
        answer: 0,
        explain: "From index 1 to the end. A slice is a NEW list.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The slice stops early",
        intro: "The program wants the first three letters and writes `letters[0:2]`. It runs with no error, and it gets only two. Watch where the slice stops.",
        code: `letters = ["a", "b", "c", "d", "e"]
first = letters[0:2]
print(first)
first.append("!")
print(letters)
`,
        expect: { stdout: "['a', 'b']\n['a', 'b', 'c', 'd', 'e']\n", error: null },
        goals: [
          "See that a slice stops before its end index",
          "See that a slice makes a new list",
          "Take the first n items with `letters[:n]`",
        ],
        glossary: [
          ["Slice", "`letters[start:stop]`: a new list of some slots"],
          ["Start", "the first index that is in the slice"],
          ["Stop", "the first index that is NOT in the slice"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Five letters. The program wants the first three: a, b and c.",
              [1, "Line one makes the list, a to e. Slot zero is a, slot two is c."],
            ],
            title: "Take the first three letters",
            body: `The first three letters are in slots 0, 1 and 2. So the programmer writes the slice \`letters[0:2]\`: from 0 to 2.

It looks right. Count what comes out.`,
          },
          {
            after: 1,
            tag: "concept",
            label: "The slice",
            sayAsk: "Line two takes letters from zero to two. Which letters does it get? One: a, b and c. Two: a and b. Or three: b and c?",
            sayAnswer: "Just a and b. A slice starts at the start index, and stops before the end index. Slot two is the stop, so it is left out.",
            say: [
              "On the stage, the list has five slots, numbered zero to four.",
              [2, "Line two takes a slice, from zero to two, and calls it first."],
            ],
            title: "`letters[0:2]`",
            ask: {
              question: "Line 2 runs `letters[0:2]`. Which letters does it get?",
              options: ["a, b and c", "a and b", "b and c"],
              answer: 1,
              explain: "A slice goes from the start index up to, but not including, the stop index: slots 0 and 1.",
            },
            body: `A slice \`[start:stop]\` goes **from** the start index **up to, but not including,** the stop index.

So \`[0:2]\` is slots 0 and 1. Slot 2 is where it stops.`,
            python: "`letters[0:2]` has `2 - 0` items. The number of items is always stop minus start.",
          },
          {
            after: 2,
            tag: "surprise",
            label: "Only two",
            say: [
              "Look at the stage. A new, short list appears, with the name first. It holds a and b. No c.",
              "And there's no error. Python did exactly what the slice said, so this bug is easy to miss.",
              [3, "Line three prints first."],
            ],
            title: "Two letters, no error",
            body: `\`first\` is \`['a', 'b']\`. The slice stopped **before** slot 2.

There is no error and no warning: the program just has one letter too few.`,
            key: "The stop index is not included. `[0:2]` has 2 items, not 3.",
          },
          {
            after: 3,
            tag: "flow",
            label: "A new list",
            say: [
              "The slice is not a window into letters. It's a brand new list, with its own slots.",
              [4, "Line four appends an exclamation mark to first."],
              [5, "Line five prints letters. Did the mark get in there too?"],
            ],
            title: "A slice is a new list",
            body: `\`first\` is a **new** list. \`first.append("!")\` changes only that list.

\`letters\` still has its five letters.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "First was a and b, and letters is still a to e. The slice was a new list, and it was one letter short.",
              "For the first three letters, write letters from the start to three. Or zero to three. The stop is the count you want.",
            ],
            title: "One letter short",
            body: `The slice stopped one letter early. For the first three letters, write:
- \`letters[:3]\`, or
- \`letters[0:3]\`.

To read a slice, think: start at \`start\`, take \`stop - start\` items.`,
          },
        ],
        takeaways: [
          "`[start:stop]` goes up to, but not including, `stop`",
          "`letters[:n]` is the first n items",
          "A slice is a new list: changing it does not change the original",
        ],
        fix: {
          task: "Change line 2 so that `first` holds the first three letters.",
          goal: { stdout: "['a', 'b', 'c']\n['a', 'b', 'c', 'd', 'e']\n", error: null },
          goalText: "Prints `['a', 'b', 'c']` first",
          hint: "The stop index is not included. For three letters, stop at 3: `letters[:3]`.",
          solution: `letters = ["a", "b", "c", "d", "e"]
first = letters[:3]
print(first)
first.append("!")
print(letters)
`,
        },
      },
      {
        kind: "deeper",
        title: "Recent pages",
        intro: "A browser keeps your last three pages, so the **Back** button works. `append` adds at the end, `pop(0)` drops the oldest, and negative indexes read from the newest end.",
        code: `history = []
for page in ["home", "news", "sport", "mail", "news"]:
    history.append(page)
    if len(history) > 3:
        history.pop(0)
print("now:", history[-1])
print("back:", history[-2])
print(history)
`,
        expect: { stdout: "now: news\nback: mail\n['sport', 'mail', 'news']\n", error: null },
        goals: [
          "Grow a list at the end with `append`",
          "Drop the first slot with `pop(0)`",
          "Read from the newest end with `-1` and `-2`",
        ],
        glossary: [
          ["History", "a list, oldest page first"],
          ["Drop the oldest", "`history.pop(0)`: removes slot 0"],
          ["Newest page", "`history[-1]`"],
          ["Page before", "`history[-2]`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "You visit five pages, one after the other. The browser keeps only the last three.",
              [1, "Line one starts with an empty history."],
              [2, "Line two loops over the pages you visit. The first one is home."],
              [3, "Line three appends it at the end of the history."],
            ],
            title: "Keep the last three pages",
            body: `The loop visits five pages. Each new page goes at the **end** of \`history\`.

When there are more than three pages, the oldest one, in slot 0, goes away.`,
          },
          {
            after: 4,
            tag: "flow",
            label: "Growing",
            say: [
              "Home is in slot zero. One page is not more than three, so nothing is removed.",
              [2, "Next page: news."],
              [3, "Append puts it in slot one, after home."],
              [2, "Then sport."],
              [4, "Sport goes in slot two. Three pages now, but not more than three, so line five still doesn't run."],
            ],
            title: "Each page goes at the end",
            body: `\`append\` adds a slot at the end, so the oldest page is always in slot 0 and the newest page is always last.

\`history\` is now \`["home", "news", "sport"]\`.`,
          },
          {
            after: 4,
            nth: 3,
            tag: "concept",
            label: "pop(0)",
            sayAsk: "The fourth page, mail, goes in. Now there are four pages, and line five calls pop, with zero. Which page leaves? One: home. Two: mail. Or three: sport?",
            sayAnswer: "Home leaves. Pop with zero removes slot zero, the oldest page. The other slots all move up by one.",
            say: [
              [2, "The fourth page comes: mail."],
              [3, "It goes at the end, in slot three."],
              [4, "Now there are four pages. That's more than three."],
              [5, "So line five calls pop, with zero."],
            ],
            title: "Too many pages",
            ask: {
              question: "Line 5 runs `history.pop(0)` on `[\"home\", \"news\", \"sport\", \"mail\"]`. Which page leaves?",
              options: ['"home"', '"mail"', '"sport"'],
              answer: 0,
              explain: "`pop(0)` removes slot 0: the oldest page. The other slots move up by one, so \"news\" is now in slot 0.",
            },
            body: `\`pop(0)\` removes slot 0 and gives back what was in it. The other slots move up: slot 1 becomes slot 0.

\`pop()\` with no number removes the **last** slot instead.`,
            python: "`list.pop(i)` removes and returns the item at index `i`. With no `i`, it removes the last item.",
          },
          {
            after: 5,
            tag: "flow",
            label: "From the end",
            say: [
              "Home is gone. The history is news, sport, mail.",
              [2, "The last page is news again."],
              [3, "It goes at the end. Four pages once more."],
              [5, "So pop zero removes the oldest, which is the first news."],
              [6, "The loop is done. Line six reads history at minus one, the newest page."],
              [7, "Line seven reads minus two, the page the back button would open."],
              [8, "And line eight prints the whole history."],
            ],
            title: "Read from the newest end",
            body: `\`history[-1]\` is the newest page and \`history[-2]\` is the one before it, for a history of any length.

You never need to know how long the list is.`,
            key: "Negative indexes read from the end: `-1` is the newest, `-2` the one before.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Now news, back mail, and the history: sport, mail, news.",
              "New pages go in at the end, the oldest leaves from slot zero, and minus one is always the newest page.",
            ],
            title: "Three pages, newest last",
            body: `The history holds the last three pages. \`append\` added at the end, \`pop(0)\` dropped the front, and \`-1\` and \`-2\` read the newest pages.

For long lists, \`collections.deque\` drops from the front faster.`,
          },
        ],
        takeaways: [
          "`append` adds at the end; `pop(0)` removes slot 0 and moves the others up",
          "`-1` and `-2` read from the end, however long the list is",
          "A list in order of time keeps the oldest item first",
        ],
      },
    ],
  },
  {
    id: "two-names-one-list",
    level: 2,
    title: "Two names, one list",
    summary: "`b = a` does not copy a list. Both names see every change.",
    hook: `This is the most common surprise in Python.

\`b = a\` does **not** copy the list. It adds a second tag to the **same** list. A change through \`b\` is a change you also see through \`a\`.`,
    code: `a = [1, 2]
b = a
b.append(3)
print(a)
`,
    expect: { stdout: "[1, 2, 3]\n", error: null },
    predict: {
      question: "What does `print(a)` show?",
      options: ["[1, 2]", "[1, 2, 3]", "An error"],
      answer: 1,
      explain: "`a` and `b` point to one list. `b.append(3)` changes that list, so `a` shows the 3 too.",
    },
    minutes: 6,
    goals: ["See what `b = a` really does", "Watch one list change through two names", "Learn when you need a copy"],
    glossary: [
      ["Name tag", "a variable name"],
      ["Arrow", "a reference from a name to an object"],
      ["Second tag", "`b = a`: one more name for the same object"],
      ["Copy", "a new object with the same items: `a.copy()`"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Here's a little puzzle. One list, and two names for it.",
          [1, "Line one makes the list. Line two gives it a second name. Then we change it through one name, and print the other."],
          "Hold on to your guess. The picture will tell you if you're right.",
        ],
        title: "Two names, one question",
        body: `This program makes one list and gives it two names. Then it changes the list through one name and prints the other name.

Keep your prediction in mind. The picture will show you if it was correct.`,
        key: "In Python, a name is a tag on an object. A name is not a box that holds its own copy.",
      },
      {
        after: 1,
        tag: "concept",
        label: "A list",
        sayAsk: "Line two says b gets a. What does that do? One: it makes a copy of the list for b. Two: it pins the name b on the same list. Or three: it moves the name a over to b?",
        sayAnswer: "It pins the name b on the same list. Assignment never copies. Now the one list has two names.",
        ask: {
          question: "Line 2 is `b = a`. What does it do?",
          options: ["It makes a copy of the list for `b`", "It points `b` to the same list", "It moves the name `a` to `b`"],
          answer: 1,
          explain: "Assignment never copies. `b = a` makes `b` point to the object that `a` points to. `a` keeps its arrow.",
        },
        python: "`a = [1, 2]` makes a `list` object and binds the name `a` to it. A name is a reference, not a box.",
        say: [
          "Up on the stage, a list appears on the right, holding one and two.",
          "On the left, in the frame, lives the name a. See the arrow between them? A name is just a tag pinned to an object.",
          [2, "Now look at line two. What do you think b equals a really does?"],
        ],
        title: "A name points to a list",
        body: `Line 1 makes a list object with two slots, and the name \`a\` points to it.

The name lives in the frame on the left. The list lives with the objects on the right. The arrow joins them.`,
      },
      {
        after: 2,
        tag: "surprise",
        label: "b = a",
        say: [
          "Watch the stage. A second arrow appears, from b, to the very same list.",
          "Count the lists on the right. Still just one. Nothing was copied.",
          "Assignment never copies. It only pins one more tag on the same object.",
          [3, "So what happens when line three changes the list through b?"],
        ],
        title: "`b = a` copies nothing",
        body: `Line 2 does not make a new list. It adds a second arrow to the **same** list.

Count the lists on the right: there is still only one.`,
        key: "Assignment never copies an object. It only binds a name to an object.",
      },
      {
        after: 3,
        tag: "flow",
        label: "Append",
        say: [
          "b dot append three. Python follows the arrow from b, and adds a three to the end of that list.",
          "Now look at the arrows. Neither one moved. The list changed in place, right under both names.",
          [4, "Line four prints a. So what will a find?"],
        ],
        title: "A change through `b`",
        body: `\`b.append(3)\` adds a slot to the list that \`b\` points to. \`a\` points to that same list.

The list changes in place. Neither arrow moves.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "There it is: one, two, three. The name a sees the three too.",
          "Two names on one list share every change, because there's only one list to change.",
          "Want two separate lists? Make a copy, with a dot copy. You'll try that next.",
        ],
        title: "`a` sees the 3",
        body: `\`print(a)\` follows the arrow from \`a\` and finds \`[1, 2, 3]\`.

For two separate lists, make a copy: \`b = a.copy()\`. You will try that in the next step.`,
        key: "Two names that point to one mutable object see each other's changes.",
      },
    ],
    takeaways: [
      "`b = a` copies nothing: it adds a second name to the same object",
      "A change through one name shows through every name of that object",
      "For a separate list, make a copy: `a.copy()`, `list(a)` or `a[:]`",
    ],
    notes: {
      2: "Two arrows, one list. Nothing was copied.",
      3: "The list changed in place. Both arrows still point to it.",
    },
    tweak: {
      task: "Change line 2 so that `b` is a COPY. Then `a` must stay [1, 2].",
      goalText: "Prints [1, 2]",
      goal: { stdout: "[1, 2]\n" },
      hint: "Lists have a `.copy()` method. `list(a)` and `a[:]` also make a copy.",
      solution: `a = [1, 2]
b = a.copy()
b.append(3)
print(a)
`,
    },
    check: [
      {
        question: "After `b = a`, what does `a is b` give?",
        options: ["True", "False"],
        answer: 0,
        explain: "`is` checks if two names point to the same object. They do.",
      },
      {
        question: "A function does `items.append(1)` on a list that you passed in. Does your list change?",
        options: ["Yes", "No, the function gets a copy"],
        answer: 0,
        explain: "Python passes the object, not a copy. The parameter is one more tag on your list.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The function that changes your list",
        intro: "`add_bonus` only wants to compute a total. But it appends to its parameter, and the parameter is **your** list. Watch `mine` while the function runs.",
        code: `def add_bonus(marks):
    marks.append(10)
    return sum(marks)

mine = [70, 80]
total = add_bonus(mine)
print(total, mine)
`,
        expect: { stdout: "160 [70, 80, 10]\n", error: null },
        goals: [
          "See that a parameter is one more name for the caller's object",
          "Find the line that changes the caller's list",
          "Know how to work on a new list instead",
        ],
        glossary: [
          ["Parameter", "`marks`: the name the function uses"],
          ["Argument", "`mine`: the object the caller passes in"],
          ["Side effect", "a change that the caller can see after the call"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A small helper adds a bonus of ten marks, and gives back the total. The caller only wants the total.",
              [1, "Line one defines add bonus. Its body does not run yet."],
              [5, "Line five makes the list mine, with seventy and eighty."],
            ],
            title: "A helper that adds a bonus",
            body: `\`add_bonus\` should give back the total with a bonus of 10. The caller wants the total, and wants \`mine\` to stay \`[70, 80]\`.

Watch the list \`mine\` during the call.`,
          },
          {
            after: 5,
            tag: "concept",
            label: "Passing in",
            sayAsk: "Line six passes mine to add bonus. Inside the function, what is marks? One: a copy of mine. Two: the very same list as mine. Or three: a new empty list?",
            sayAnswer: "The very same list. Python passes the object itself, not a copy. Marks is just one more name pinned on it.",
            say: [
              "On the stage, the name mine points to a list, with seventy and eighty.",
              [6, "Line six calls add bonus, and passes mine in."],
              [2, "Now we're inside the function. Look at the new frame. Its name marks has an arrow to the same list as mine."],
            ],
            title: "`marks` is `mine`",
            ask: {
              question: "Line 6 passes `mine` to `add_bonus`. Inside, what is `marks`?",
              options: ["A copy of `mine`", "The same list as `mine`", "A new empty list"],
              answer: 1,
              explain: "Python passes the object, not a copy. `marks` is one more name for the list that `mine` points to.",
            },
            body: `A call works like \`marks = mine\`: the parameter gets an arrow to the **same** object.

Two names, in two frames, on one list.`,
            python: "Arguments are passed by reference to the object. `marks is mine` is True inside the call.",
          },
          {
            after: 2,
            tag: "surprise",
            label: "The leak",
            say: [
              "Marks dot append ten. Python follows the arrow from marks, and adds ten to the end of that list.",
              "But that list is mine. The caller's list just grew, and the caller never asked for it.",
              [3, "Line three returns the sum: one hundred and sixty."],
            ],
            title: "`append` changes the caller's list",
            body: `\`marks.append(10)\` changes the list in place. That list is \`mine\`, so \`mine\` is now \`[70, 80, 10]\`.

The total is right. The side effect is the bug.`,
            key: "A function that changes its parameter in place changes the caller's object.",
          },
          {
            after: 3,
            nth: 2,
            tag: "flow",
            label: "Back home",
            say: [
              "The function is done, and its frame is gone. But the change it made stays, because it was made to the list itself.",
              [7, "Line seven prints total and mine."],
            ],
            title: "The frame goes, the change stays",
            body: `The frame of \`add_bonus\` and the name \`marks\` are gone. The extra slot in the list is not.

\`total\` is 160, and \`mine\` still holds the 10.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "One hundred and sixty, and then seventy, eighty, ten. The bonus leaked into mine.",
              "The fix: don't change the list you were given. Build a new one, with marks plus a list holding ten. Or just add ten to the sum.",
            ],
            title: "160 [70, 80, 10]",
            body: `The total is right, but \`mine\` changed. Inside a function, work on a **new** list:
- \`marks = marks + [10]\` makes a new list, or
- \`return sum(marks) + 10\` changes nothing.

\`+\` makes a new list. \`append\` and \`+=\` change the old one.`,
          },
        ],
        takeaways: [
          "A parameter is one more name for the caller's object, not a copy",
          "`append` inside a function changes the caller's list",
          "`marks = marks + [10]` makes a new list and leaves the caller's list alone",
        ],
        fix: {
          task: "Change line 2 so that the function does not change `mine`. The total must still be 160.",
          goal: { stdout: "160 [70, 80]\n", error: null },
          goalText: "Prints `160 [70, 80]`",
          hint: "`marks + [10]` builds a new list. Give that new list the name `marks`.",
          solution: `def add_bonus(marks):
    marks = marks + [10]
    return sum(marks)

mine = [70, 80]
total = add_bonus(mine)
print(total, mine)
`,
        },
      },
      {
        kind: "deeper",
        title: "A shared shopping list",
        intro: "Sometimes you **want** two names on one list. Ana and bo share one shopping list: each record points to it, so each change shows for both. A copy makes a private list.",
        code: `shared = ["milk"]
ana = {"name": "ana", "list": shared}
bo = {"name": "bo", "list": shared}
ana["list"].append("eggs")
bo["list"].append("bread")
mine = shared.copy()
mine.append("cake")
print(shared)
print(mine)
`,
        expect: { stdout: "['milk', 'eggs', 'bread']\n['milk', 'eggs', 'bread', 'cake']\n", error: null },
        goals: [
          "Share one list between two records on purpose",
          "See a change through one record show in the other",
          "Make a private copy with `copy()`",
        ],
        glossary: [
          ["Record", "a dict for one person"],
          ["Shared list", "one list that two records point to"],
          ["Private copy", "`shared.copy()`: a new list with the same items"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Ana and bo shop for the same home, so they share one shopping list.",
              [1, "Line one makes the list, with milk."],
              [2, "Line two makes a record for ana. Its list key points to the shared list."],
            ],
            title: "One list for two people",
            body: `Each person is a dict. The value of \`"list"\` is not a new list: it is an arrow to \`shared\`.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "Two records",
            say: [
              "Look at the stage. Ana's record has an arrow from its list row to the list with milk.",
              [3, "Line three makes bo's record, and its list row points to the very same list."],
              [4, "Line four adds eggs through ana's record."],
            ],
            title: "Two records, one list",
            body: `\`ana["list"]\` and \`bo["list"]\` point to the **same** list as \`shared\`. Three arrows, one list.

\`ana["list"].append("eggs")\` follows ana's arrow and changes that list.`,
            python: '`ana["list"] is bo["list"]` is True: the dict values are references to one list.',
          },
          {
            after: 4,
            tag: "surprise",
            label: "Shared change",
            sayAsk: "Line five adds bread through bo's record. After that, what does ana's list hold? One: milk, eggs and bread. Two: milk and eggs. Or three: milk and bread?",
            sayAnswer: "Milk, eggs and bread. There's only one list, so ana sees bo's bread, and bo sees ana's eggs.",
            say: [
              "Eggs are on the list now. You can reach them through ana, through bo, or through shared.",
              [5, "Line five adds bread, this time through bo."],
            ],
            title: "Every change is for both",
            ask: {
              question: "Line 5 adds bread through `bo`. What does `ana[\"list\"]` hold after it?",
              options: ['["milk", "eggs", "bread"]', '["milk", "eggs"]', '["milk", "bread"]'],
              answer: 0,
              explain: "Both records point to one list. A change through `bo` is a change to the list that `ana` sees too.",
            },
            body: `A shared list is what you want here: what one person adds, the other one sees.

The aliasing bug of the lesson is the **same** mechanism, used on purpose.`,
            key: "Two names on one list share every change. Sometimes that is a bug, sometimes the goal.",
          },
          {
            after: 5,
            tag: "flow",
            label: "A copy",
            say: [
              "Now someone wants a private list, to plan a party without the others seeing it.",
              [6, "Line six makes a copy of the shared list, called mine. A second list appears on the stage."],
              [7, "Line seven adds cake to mine only."],
              [8, "Line eight prints shared."],
              [9, "And line nine prints mine."],
            ],
            title: "`copy()` makes a private list",
            body: `\`shared.copy()\` makes a **new** list with the same three items. \`mine.append("cake")\` changes only that new list.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The shared list has milk, eggs and bread. Mine has those, plus cake. The cake stayed private.",
              "Share a list when everybody should see every change. Copy it when one name needs its own.",
            ],
            title: "Shared on purpose, copied when private",
            body: `Both records saw every change to \`shared\`. The copy \`mine\` got the cake, and \`shared\` did not.

Ask yourself for each list: should the other names see this change?`,
          },
        ],
        takeaways: [
          "Several names, or several dict values, can point to one list",
          "Sharing is useful when every change must show for everyone",
          "`copy()` gives one name a list of its own",
        ],
      },
    ],
  },
  {
    id: "sort-and-sorted",
    level: 2,
    title: "sort() and sorted()",
    summary: "`sorted()` makes a new sorted list. `.sort()` changes the list itself and gives back None.",
    hook: `Python has two ways to sort a list, and they look almost the same:

- \`sorted(scores)\` makes a **new** list and leaves \`scores\` as it was.
- \`scores.sort()\` changes **the same** list, and gives back nothing.

Mixing them up is one of the most common bugs in Python. Watch both, then see the bug, then a real ranking.`,
    code: `scores = [70, 95, 82]
ranked = sorted(scores)
print(ranked)
print(scores)
scores.sort()
print(scores)
`,
    expect: { stdout: "[70, 82, 95]\n[70, 95, 82]\n[70, 82, 95]\n", error: null },
    predict: {
      question: "What does line 4, `print(scores)`, print?",
      options: ["`[70, 95, 82]`", "`[70, 82, 95]`", "`None`"],
      answer: 0,
      explain: "`sorted(scores)` made a new list for `ranked`. It did not touch `scores`, so line 4 prints the old order.",
    },
    minutes: 8,
    goals: [
      "Use `sorted()` to get a new sorted list and keep the original",
      "Use `.sort()` to sort a list in place",
      "Know which one gives back `None`",
    ],
    glossary: [
      ["New list", "`sorted(scores)`: a copy in order"],
      ["Sort in place", "`scores.sort()`: the same list changes"],
      ["Nothing back", "`None`: what `.sort()` returns"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Three test scores, in the order they came in. We want them from low to high.",
          [1, "Line one makes the list: 70, 95 and 82. Python has two tools to sort it, and this program uses both."],
        ],
        title: "Three scores, two ways to sort",
        body: `Line 1 makes a list of three scores. Line 2 sorts with \`sorted()\`, and line 5 sorts with \`.sort()\`.

Watch the stage: count the lists after each one.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "sorted()",
        sayAsk: "Line two calls sorted, with scores. What happens to the list scores? One: it stays the same, and sorted makes a new list. Two: scores gets sorted too. Or three: scores becomes None?",
        sayAnswer: "It stays the same. Sorted reads the list, builds a brand new list in order, and gives that back. The old list is not touched.",
        say: [
          "On the stage there is one list, with the name scores.",
          [2, "Line two passes it to sorted, and gives the answer the name ranked."],
        ],
        title: "`sorted()` builds a new list",
        ask: {
          question: "Line 2 runs `ranked = sorted(scores)`. What happens to `scores`?",
          options: ["It stays the same; `sorted` makes a new list", "It gets sorted too", "It becomes `None`"],
          answer: 0,
          explain: "`sorted()` reads the list and builds a new one in order. The original list does not change.",
        },
        body: `\`sorted()\` takes any sequence, makes a **new list** with the same items in order, and gives it back.

Here the new list gets the name \`ranked\`.`,
        python: "`sorted(iterable)` is a built-in function. It returns a new `list` and never changes its argument.",
      },
      {
        after: 2,
        tag: "flow",
        label: "Two lists",
        say: [
          "Now there are two lists on the stage. Ranked points to the new one, in order. Scores still points to the old one.",
          [3, "Line three prints ranked: 70, 82, 95."],
          [4, "And line four prints scores. It's still 70, 95, 82. The original order is safe."],
        ],
        title: "Two lists, two orders",
        body: `\`ranked\` is \`[70, 82, 95]\`. \`scores\` is still \`[70, 95, 82]\`.

Use \`sorted()\` when you need the sorted list **and** the original order.`,
        key: "`sorted()` gives you a new list. The original stays as it was.",
      },
      {
        after: 4,
        tag: "surprise",
        label: ".sort()",
        sayAsk: "Line five calls scores dot sort. What does it do? One: it sorts the same list, in place. Two: it makes a third list. Or three: nothing, because the answer is not stored?",
        sayAnswer: "It sorts the same list, in place. Sort is a method of the list. It moves the items around inside the list, and makes no new list.",
        say: [
          "Now the other tool. Sort is a method that belongs to the list itself.",
          [5, "Line five calls it on scores, and does not store any answer."],
        ],
        title: "`.sort()` changes the list itself",
        ask: {
          question: "Line 5 runs `scores.sort()`. What does it do?",
          options: ["It sorts the same list, in place", "It makes a third list", "Nothing, because the result is not stored"],
          answer: 0,
          explain: "`.sort()` is a method of the list. It moves the items inside the list. No new list is made.",
        },
        body: `\`.sort()\` is a **method** of the list. It changes the order of the items **inside** the list.

There is no result to store: the list itself is the result.`,
      },
      {
        after: 5,
        tag: "concept",
        label: "In place",
        say: [
          "Look at the stage. Still two lists, not three. The list of scores is now in order: 70, 82, 95.",
          "Sort changed the list in place. It gave back None, and the program did not keep it. That's the right way to use it.",
          [6, "Line six prints scores, now sorted."],
        ],
        title: "Same list, new order",
        body: `\`scores\` points to the **same** list as before, but its items are now in order. No third list appeared.

\`.sort()\` gives back \`None\`. That is fine here, because line 5 does not store the result.`,
        python: "`list.sort()` sorts in place and returns `None`. Only lists have it: a tuple or a string has no `.sort()`.",
        key: "`.sort()` changes the list and returns `None`.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Three lines of output. Ranked, a new sorted list. Scores, untouched. Then scores again, after it sorted itself.",
          "So: sorted gives you a new list. Sort changes the list you have. Next, the pitfall tab shows what goes wrong when you mix them up.",
        ],
        title: "Two tools, two results",
        body: `\`sorted(scores)\` gave a new list. \`scores.sort()\` changed the list in place.

Open **The pitfall** above to see the most common mistake with \`.sort()\`.`,
      },
    ],
    takeaways: [
      "`sorted(x)` returns a new list and keeps `x` as it was",
      "`x.sort()` sorts the list in place and returns `None`",
      "Both take `reverse=True` for high to low",
    ],
    tweak: {
      task: "Change line 2 so that `ranked` goes from **high to low**. Keep `scores` as it was on line 4.",
      goal: { stdout: "[95, 82, 70]\n[70, 95, 82]\n[70, 82, 95]\n", error: null },
      goalText: "Line 3 prints `[95, 82, 70]`",
      hint: "`sorted()` takes a second argument: `reverse=True`.",
      solution: `scores = [70, 95, 82]
ranked = sorted(scores, reverse=True)
print(ranked)
print(scores)
scores.sort()
print(scores)
`,
    },
    check: [
      {
        question: "What does `nums.sort()` return?",
        options: ["The sorted list", "`None`", "A sorted copy"],
        answer: 1,
        explain: "`.sort()` changes the list in place and returns `None`.",
      },
      {
        question: "You need a sorted list, and you must keep the original order too. What do you use?",
        options: ["`sorted(nums)`", "`nums.sort()`", "`nums = nums.sort()`"],
        answer: 0,
        explain: "`sorted()` makes a new list. The original list does not change.",
      },
      {
        question: "`sorted(words, key=len)`. What does `key=len` do?",
        options: [
          "Python calls `len` on each word and sorts by the results",
          "It sorts the lengths instead of the words",
          "It removes the short words",
        ],
        answer: 0,
        explain: "The key function gives a value for each item. Python sorts the items by those values. The result still holds the words.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The list that disappears",
        intro: "`scores = scores.sort()` looks right, but it throws the list away. Watch where the name `scores` points after line 2.",
        code: `scores = [70, 95, 82]
scores = scores.sort()
print(scores)
print(scores[0])
`,
        expect: { stdout: "None\n", error: "TypeError" },
        goals: ["See why `x = x.sort()` loses the list", "Read the error that it causes later", "Know the two correct forms"],
        glossary: [
          ["Nothing back", "`None`: what `.sort()` returns"],
          ["Lost object", "an object that no name points to"],
          ["Not subscriptable", "`None[0]`: None has no slots"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "The same three scores. This time, the program wants to sort them and keep the result.",
              [1, "Line one makes the list, and the name scores points to it."],
            ],
            title: "Sort, and keep the result",
            body: `The programmer wants \`scores\` to be sorted. Line 2 looks like the way to do it.

It is a bug. Find out where the list goes.`,
          },
          {
            after: 1,
            tag: "concept",
            label: "The bug line",
            sayAsk: "Line two sorts the list, then stores the result back in scores. After this line, what does scores point to? One: the sorted list. Two: None. Or three: the old list, not sorted?",
            sayAnswer: "Scores points to None. Sort did sort the list, but sort gives back None, and line two pins the name scores on that None.",
            say: [
              "Line two looks natural. Many people write it exactly like this.",
              [2, "Watch the arrow from scores when it runs."],
            ],
            title: "`scores = scores.sort()`",
            ask: {
              question: "After line 2, what does `scores` point to?",
              options: ["The sorted list `[70, 82, 95]`", "`None`", "The old list, not sorted"],
              answer: 1,
              explain: "`.sort()` sorts the list and returns `None`. Line 2 then gives the name `scores` to that `None`.",
            },
            body: `Python runs the right side first: \`scores.sort()\` sorts the list **in place**, and returns \`None\`.

Then the \`=\` gives the name \`scores\` to the result: to \`None\`.`,
          },
          {
            after: 2,
            tag: "surprise",
            label: "List lost",
            say: [
              "There it is. The arrow from scores now goes to None.",
              "And the list? It was sorted, 70, 82, 95. But no name points to it any more. The program can never reach it again, and Python will throw it away.",
              [3, "Line three prints scores."],
            ],
            title: "The sorted list has no name",
            body: `\`scores\` now points to \`None\`. The list **was** sorted, but no name points to it, so the program cannot reach it. Python removes it.

There is no error yet. The bug waits.`,
            key: "`x = x.sort()` sorts the list and then throws it away.",
          },
          {
            after: 3,
            tag: "flow",
            label: "Error later",
            say: [
              "It prints None. Still no error, so the bug is easy to miss.",
              [4, "Line four asks for the first score, scores at zero. But None has no slots."],
            ],
            title: "The error comes later",
            body: `Line 3 prints \`None\`. Line 4 asks for \`scores[0]\`, but \`None\` has no slots.

The error shows on line 4, but the bug is on line 2.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Type error: None type object is not subscriptable. In plain words: you asked for a slot of None.",
              "When you see this error, look for a line that stored the result of sort, append, or another method that changes a list.",
              "Two correct forms: call scores dot sort on its own line. Or write scores equals sorted, with scores.",
            ],
            title: "TypeError at line 4, bug at line 2",
            body: `\`TypeError: 'NoneType' object is not subscriptable\`: the program asked for a slot of \`None\`.

Write one of these instead:
- \`scores.sort()\` on its own line, or
- \`scores = sorted(scores)\`.

The same bug comes from \`x = x.append(4)\`, \`x = x.reverse()\` and \`x = x.extend(...)\`: each one returns \`None\`.`,
          },
        ],
        takeaways: [
          "`x = x.sort()` makes `x` point to `None`, and the sorted list is lost",
          "The error shows up later, on the line that uses `x`",
          "`append`, `extend`, `reverse` and `sort` all return `None`",
        ],
        fix: {
          task: "Change line 2 so that `scores` is the sorted list. Then line 3 prints the list, and line 4 prints the lowest score.",
          goal: { stdout: "[70, 82, 95]\n70\n", error: null },
          goalText: "Prints `[70, 82, 95]`, then `70`",
          hint: "`.sort()` returns `None`. Call it on its own line, or use `sorted()` and store its result.",
          solution: `scores = [70, 95, 82]
scores.sort()
print(scores)
print(scores[0])
`,
        },
      },
      {
        kind: "deeper",
        title: "A ranking table",
        intro: "A real ranking: sort players by score from high to low, and by name when two scores are equal. A **key function** tells `sorted()` what to compare.",
        code: `players = [("cy", 82), ("ben", 95), ("ana", 82), ("dee", 70)]

def rank(player):
    name, score = player
    return (-score, name)

table = sorted(players, key=rank)
for place, (name, score) in enumerate(table, start=1):
    print(place, name, score)
`,
        expect: { stdout: "1 ben 95\n2 ana 82\n3 cy 82\n4 dee 70\n", error: null },
        goals: [
          "Sort with a key function: `sorted(items, key=rank)`",
          "Sort high to low with a minus sign in the key",
          "Break a tie with a second value in a tuple",
        ],
        glossary: [
          ["Sort key", "`key=rank`: the value that Python compares"],
          ["Tie-break", "a second item in the key tuple"],
          ["Place number", "`enumerate(table, start=1)`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Four players, each a tuple of a name and a score. We want a ranking table.",
              [1, "Line one makes the list of players. Cy and ana both have 82, so we need a rule for a tie."],
              [3, "Line three defines rank. It will tell Python what to compare for each player."],
              [7, "Line seven calls sorted, and passes rank as the key."],
            ],
            title: "Four players, one ranking",
            body: `Each player is a tuple: \`(name, score)\`. The rules: the highest score first; for the same score, the names in A to Z order.

\`rank\` turns these rules into a value that Python can compare.`,
          },
          {
            after: 7,
            tag: "concept",
            label: "Key calls",
            say: [
              "Sorted calls rank one time for each player: four calls. It keeps the four keys, and then it compares only the keys.",
              [4, "The first call gets cy, with 82. Line four unpacks the tuple into name and score."],
              [5, "Line five gives back the key: minus 82, then cy. The minus turns a high score into a small number, so high scores come first."],
              [4, "Next, ben, with 95."],
              [5, "His key is minus 95, ben. The smallest number so far."],
              [4, "Then ana, with 82."],
              [5, "Minus 82, ana. The same number as cy, so the name will decide."],
              [4, "And dee, with 70."],
              [5, "Minus 70, dee."],
            ],
            title: "`sorted` calls `rank` for each player",
            body: `\`sorted()\` calls \`rank\` **one time for each player**, then compares only the keys. Watch the stack: \`rank\` gets one player, and returns a tuple \`(-score, name)\`.

Python sorts from small to large. \`-95\` is smaller than \`-82\`, so the highest score comes first.`,
            python: "`key=rank` passes the function itself, with no `()`. `sorted()` calls it for each item.",
          },
          {
            after: 5,
            nth: 8,
            tag: "surprise",
            label: "The tie",
            sayAsk: "Ana and cy both have 82. In the table, who comes first? One: cy, because cy was first in the list. Two: ana, because the name decides. Or three: it changes from run to run?",
            sayAnswer: "Ana comes first. Python compares tuples one item at a time. Both start with minus 82, so it compares the next item, the names, and ana comes before cy.",
            say: [
              "Now sorted has four keys, and it compares them. Tuples compare item by item, from the left.",
              [8, "Line eight walks through the table, with a place number from enumerate."],
              [9, "First place: ben, with 95."],
            ],
            title: "Tuples compare item by item",
            ask: {
              question: "`ana` and `cy` both have 82. Who comes first?",
              options: ["`cy`: it was first in the list", "`ana`: the name decides", "It changes from run to run"],
              answer: 1,
              explain: "The keys are `(-82, 'ana')` and `(-82, 'cy')`. The first items are equal, so Python compares the names.",
            },
            body: `The keys are \`(-95, 'ben')\`, \`(-82, 'ana')\`, \`(-82, 'cy')\` and \`(-70, 'dee')\`.

Python compares the first items. When they are equal, it compares the second items: the names.`,
            key: "A tuple key sorts by its first item, then by the next one for a tie.",
          },
          {
            after: 9,
            tag: "flow",
            label: "The table",
            say: [
              [8, "Enumerate gives place two, and the next tuple, which unpacks into name and score."],
              [9, "Place two: ana, 82."],
              [8, "Place three comes next."],
              [9, "Cy, also 82, after ana."],
              [8, "And the last place."],
              [9, "Dee, with 70."],
            ],
            title: "Place, name, score",
            body: `\`enumerate(table, start=1)\` gives a place number with each tuple. \`(name, score)\` unpacks the tuple in the same line.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The ranking table: ben, ana, cy, dee.",
              "One key function did all the work. Minus score for high to low, and the name to break the tie. And players, the original list, never changed.",
            ],
            title: "One key, a full ranking",
            body: `\`sorted(players, key=rank)\` gave a new list in ranking order. \`players\` did not change.

The same key works with \`players.sort(key=rank)\` to sort in place.`,
          },
        ],
        takeaways: [
          "`key=f` makes Python call `f` one time for each item and sort by the results",
          "A minus sign in the key sorts numbers from high to low",
          "A tuple key breaks a tie with its next item",
        ],
      },
    ],
  },
  {
    id: "shallow-and-deep-copy",
    level: 2,
    title: "Shallow and deep copy",
    summary: "`copy()` copies the outer list only. The inner lists stay shared.",
    hook: `You made a copy, so you are safe. Are you?

\`copy()\` makes a new **outer** list. Its slots still point to the **same** inner lists. Follow the arrows.`,
    code: `grid = [[0, 0], [0, 0]]
dup = grid.copy()
dup[0][0] = 9
print(grid)
`,
    expect: { stdout: "[[9, 0], [0, 0]]\n", error: null },
    predict: {
      question: "What does `print(grid)` show?",
      options: ["[[0, 0], [0, 0]]", "[[9, 0], [0, 0]]", "An error"],
      answer: 1,
      explain: "`dup` is a new outer list, but `dup[0]` and `grid[0]` are the same inner list. Changing it shows through both.",
    },
    minutes: 7,
    goals: ["See how a list of lists is built", "Find out what `copy()` copies", "Learn when you need `deepcopy`"],
    glossary: [
      ["Outer list", "the list `grid` itself"],
      ["Row", "an inner list, like `grid[0]`"],
      ["Arrow", "a reference in a slot"],
      ["Shallow copy", "`copy()`: a new outer list, the same rows"],
      ["Deep copy", "`copy.deepcopy()`: new rows too"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "You made a copy, so you're safe. Or are you?",
          [1, "Line one builds a grid, a list of two rows. Line two copies it, line three changes the copy, and line four prints the original."],
          "If the copy were complete, the grid would never change. Let's find out.",
        ],
        title: "A copy that is not safe",
        body: `This program makes a grid: a list of two rows. It copies the grid with \`copy()\`, changes the copy and prints the original.

If the copy were complete, \`grid\` would not change.`,
        key: "A list holds arrows to objects. It does not hold the objects themselves.",
      },
      {
        after: 1,
        tag: "concept",
        label: "Nested lists",
        sayAsk: "Line two calls grid dot copy. What does it copy? One: only the outer list. Two: all three lists. Or three: nothing, dup is just a second name?",
        sayAnswer: "Only the outer list. Copy makes a new outer list, but its slots get the same arrows, to the same two rows.",
        ask: {
          question: "Line 2 calls `grid.copy()`. What does it copy?",
          options: ["Only the outer list", "All three lists", "Nothing: `dup` is a second name"],
          answer: 0,
          explain: "`copy()` makes a new outer list. Its slots are copies of the old slots, so they point to the same two rows.",
        },
        python: "`[[0, 0], [0, 0]]` is a list whose items are lists. `grid[0]` is the first inner list.",
        say: [
          "Look at the stage. Line one made not one list, but three: an outer list, and two inner rows.",
          "Follow the two arrows that leave the outer list. Each slot holds an arrow to a row, not the row itself.",
          [2, "Now line two calls copy. But what exactly gets copied?"],
        ],
        title: "A list of lists",
        body: `Line 1 makes three lists: one outer list and two inner rows. Each slot of the outer list points to a row.

Follow the two arrows that leave the outer list.`,
      },
      {
        after: 2,
        tag: "surprise",
        label: "copy()",
        say: [
          "A new outer list appears, with the name dup. But look closely at its slots.",
          "Its arrows go to the very same two rows as the arrows of grid. Two outer lists, and still only two rows.",
          "A shallow copy copies the arrows, not the things at the end of them.",
          [3, "So what happens when line three changes a row through dup?"],
        ],
        title: "`copy()` copies one level",
        body: `\`grid.copy()\` makes a **new outer list**. Its slots are copies of the old slots, so they point to the **same** two rows.

There are now two outer lists, but still only two rows.`,
        key: "A shallow copy copies the arrows. It does not copy the objects at the end of the arrows.",
        python: "`grid.copy()`, `grid[:]` and `list(grid)` are shallow: `dup is grid` is False, but `dup[0] is grid[0]` is True.",
      },
      {
        after: 3,
        tag: "flow",
        label: "Change",
        say: [
          "Python follows the first arrow of dup to the first row. And that row is shared.",
          "So the nine lands in the row that grid points to as well. Neither outer list changed at all.",
          [4, "Line four prints grid. Can you guess what it shows?"],
        ],
        title: "`dup[0][0] = 9`",
        body: `Python follows \`dup[0]\` to the first row. That row is shared, so the 9 goes into the row that \`grid[0]\` also points to.

The outer lists did not change. Only the shared row changed.`,
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "And there it is: nine, zero, then zero, zero. The grid changed too.",
          "The copy didn't protect the rows, because the rows were never copied.",
          "For a copy that goes all the way down, use deepcopy from the copy module. Each copy then gets rows of its own. You'll try it in the next step.",
        ],
        title: "`grid` changed too",
        body: `\`print(grid)\` shows \`[[9, 0], [0, 0]]\`. The copy did not protect the rows.

\`copy.deepcopy(grid)\` copies every level, so the copy gets its own rows. You will try it in the next step.`,
      },
    ],
    takeaways: [
      "A list of lists holds arrows to its rows, not the rows themselves",
      "`copy()` makes a new outer list whose slots point to the same rows",
      "`copy.deepcopy()` copies every level, so nothing is shared",
    ],
    notes: {
      2: "Two outer lists now. Look at their slots: the arrows go to the SAME two inner lists.",
    },
    tweak: {
      task: "Use `copy.deepcopy` so that `grid` does not change. Add `import copy` at the top.",
      goalText: "Prints [[0, 0], [0, 0]]",
      goal: { stdout: "[[0, 0], [0, 0]]\n" },
      hint: "`dup = copy.deepcopy(grid)` copies the inner lists too.",
      solution: `import copy

grid = [[0, 0], [0, 0]]
dup = copy.deepcopy(grid)
dup[0][0] = 9
print(grid)
`,
    },
    check: [
      {
        question: "`rows = [[0] * 2] * 2` and then `rows[0][0] = 1`. What is `rows`?",
        options: ["[[1, 0], [0, 0]]", "[[1, 0], [1, 0]]", "An error"],
        answer: 1,
        explain: "`* 2` on the outer list repeats the same inner list two times. Use `[[0] * 2 for _ in range(2)]` for two different rows.",
      },
      {
        question: "Which call copies the inner lists too?",
        options: ["`grid.copy()`", "`grid[:]`", "`copy.deepcopy(grid)`"],
        answer: 2,
        explain: "`copy()` and `[:]` are shallow. `deepcopy` copies every level.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "One row, three times",
        intro: "`[[\".\"] * 3] * 3` looks like a 3 by 3 board. But `* 3` on the outer list copies the **arrow** to one row three times. Put one X on it and see.",
        code: `board = [["."] * 3] * 3
board[0][0] = "X"
print(board[0])
print(board[1])
print(board[2])
`,
        expect: { stdout: "['X', '.', '.']\n['X', '.', '.']\n['X', '.', '.']\n", error: null },
        goals: [
          "See what `* 3` repeats in a list of lists",
          "Find the shared row on the stage",
          "Build a board with a new list for each row",
        ],
        glossary: [
          ["Board", "a list of three rows"],
          ["Row", "an inner list, like `board[0]`"],
          ["Repeat", "`* 3`: three copies of each arrow, not of the objects"],
          ["Shared row", "one row that several slots point to"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A tic tac toe board: three rows of three dots. One short line seems to build it.",
              [1, "Line one makes a row of three dots, then repeats it three times."],
            ],
            title: "A board in one line",
            body: `Line 1 builds a row with \`["."] * 3\`, then the outer list with \`* 3\`.

The goal: three separate rows. Count the rows on the stage.`,
          },
          {
            after: 1,
            tag: "concept",
            label: "Count rows",
            sayAsk: "Line two puts an X in row zero, slot zero. Which rows get the X? One: only row zero. Two: all three rows. Or three: an error?",
            sayAnswer: "All three rows. Look at the stage: there is only one row list. The outer list has three arrows to it.",
            say: [
              "Look at the stage carefully. The outer list has three slots. Follow their arrows.",
              "All three arrows land on the same row. There is one row, not three.",
              [2, "Line two writes an X into row zero, slot zero."],
            ],
            title: "Three arrows, one row",
            ask: {
              question: "Line 2 runs `board[0][0] = \"X\"`. Which rows get the X?",
              options: ["Only row 0", "All three rows", "An error"],
              answer: 1,
              explain: "There is only one row object. All three slots of `board` point to it, so every row shows the X.",
            },
            body: `\`* 3\` on the outer list repeats the **arrow** in its slot. It does not build new rows.

So \`board[0]\`, \`board[1]\` and \`board[2]\` are one list.`,
            python: "`[row] * 3` makes `[row, row, row]`: three references to the same object. `board[0] is board[1]` is True.",
          },
          {
            after: 2,
            tag: "surprise",
            label: "X everywhere",
            say: [
              "The X went into the one row. And since every slot points to that row, every row now starts with an X.",
              [3, "Line three prints row zero."],
            ],
            title: "One X, three rows",
            body: `Python followed \`board[0]\` to the row and changed slot 0. That row is also \`board[1]\` and \`board[2]\`.

It is the shallow copy problem again, made by \`*\`.`,
            key: "`[[...]] * n` repeats one inner list n times. A change to it shows in every row.",
          },
          {
            after: 3,
            tag: "flow",
            label: "Print rows",
            say: [
              "X, dot, dot. That's what we wanted for row zero.",
              [4, "Line four prints row one. Also X, dot, dot."],
              [5, "And line five prints row two. The same again."],
            ],
            title: "Every row has the X",
            body: `Each \`print\` follows a different slot, but every slot leads to the same row.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Three rows, each with an X in the corner. One move, and the whole board changed.",
              "The inner times three was fine, because dots are strings, and nobody changes a string in place. The outer times three was the bug.",
              "The fix: make a new row for each slot, with a loop or a list comprehension, like a row of dots for each row in range three.",
            ],
            title: "The X is in every row",
            body: `Build a new row for each slot:
- \`[["."] * 3 for row in range(3)]\`, or
- a loop that appends \`["."] * 3\` three times.

\`["."] * 3\` itself is fine: it repeats a string, and strings never change in place.`,
          },
        ],
        takeaways: [
          "`* n` on a list repeats its arrows, not the objects",
          "`[[0] * 3] * 3` is one row, shared three times",
          "Build each row on its own: `[[0] * 3 for row in range(3)]`",
        ],
        fix: {
          task: "Change line 1 so that the board has three separate rows. Then only row 0 gets the X.",
          goal: { stdout: "['X', '.', '.']\n['.', '.', '.']\n['.', '.', '.']\n", error: null },
          goalText: "Only the first row shows the X",
          hint: "Make a new row each time: `[[\".\"] * 3 for row in range(3)]`.",
          solution: `board = [["."] * 3 for row in range(3)]
board[0][0] = "X"
print(board[0])
print(board[1])
print(board[2])
`,
        },
      },
      {
        kind: "deeper",
        title: "Settings with defaults",
        intro: "An app has default settings, and each user starts from a copy. A shallow `copy()` shares the inner list and dict, so a user's change leaks into the defaults. `copy.deepcopy` does not.",
        code: `import copy

default = {"theme": "dark", "langs": ["en"], "sound": {"on": True}}
quick = default.copy()
quick["langs"].append("fr")
safe = copy.deepcopy(default)
safe["langs"].append("de")
safe["sound"]["on"] = False
print(default)
print(safe)
`,
        expect: {
          stdout: "{'theme': 'dark', 'langs': ['en', 'fr'], 'sound': {'on': True}}\n{'theme': 'dark', 'langs': ['en', 'fr', 'de'], 'sound': {'on': False}}\n",
          error: null,
        },
        goals: [
          "See a shallow copy of a dict share its inner list",
          "Use `copy.deepcopy` for nested settings",
          "Know which changes are safe after each kind of copy",
        ],
        glossary: [
          ["Defaults", "the settings that every user starts from"],
          ["Shallow copy", "`default.copy()`: a new dict, the same inner objects"],
          ["Deep copy", "`copy.deepcopy(default)`: new inner objects too"],
          ["Nested", "a list or dict inside a dict"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "An app keeps default settings. Each new user should get a copy, and change it without touching the defaults.",
              [1, "Line one imports the copy module."],
              [3, "Line three makes the defaults: a theme, a list of languages, and a dict for the sound."],
              [4, "Line four gives user quick a copy, with default dot copy."],
            ],
            title: "Defaults, and a copy per user",
            body: `\`default\` holds a string, a **list** and a **dict**. The list and the dict are objects of their own, with arrows from the settings.

Two users start from a copy: one shallow, one deep.`,
          },
          {
            after: 4,
            tag: "concept",
            label: "Shallow",
            sayAsk: "Line five adds French to the languages of quick. Do the default languages change too? One: yes. Two: no, quick has its own copy. Or three: an error?",
            sayAnswer: "Yes. Copy made a new outer dict, but its langs row points to the same list as the defaults. So French lands in the default list too.",
            say: [
              "Look at the stage. Quick is a new dict. But follow its langs arrow: it goes to the same list as the langs of default.",
              [5, "Line five appends French through quick."],
            ],
            title: "`copy()` shares the inner list",
            ask: {
              question: 'Line 5 runs `quick["langs"].append("fr")`. Does `default["langs"]` change?',
              options: ["Yes", "No: `quick` has its own list", "An error"],
              answer: 0,
              explain: "`default.copy()` is shallow. Both dicts point to one list, so the append shows in both.",
            },
            body: `\`default.copy()\` makes a **new dict**, but its values are the same arrows. \`quick["langs"]\` and \`default["langs"]\` are one list.`,
            python: "`dict.copy()` is shallow, like `list.copy()`. `quick[\"langs\"] is default[\"langs\"]` is True.",
          },
          {
            after: 5,
            tag: "surprise",
            label: "deepcopy",
            say: [
              "There it is. The default languages are now English and French. Every new user would start with French.",
              [6, "Line six uses deepcopy instead. Watch the stage: a new dict, a new list, and a new sound dict."],
              [7, "Line seven adds German to safe."],
              [8, "Line eight turns the sound off for safe."],
            ],
            title: "`deepcopy` copies every level",
            body: `\`copy.deepcopy(default)\` copies the dict, **and** the list and the dict inside it. \`safe\` shares nothing that can change.

So the German and the sound switch stay in \`safe\`.`,
            key: "For nested settings, `copy.deepcopy` gives each user objects of their own.",
          },
          {
            after: 8,
            tag: "flow",
            label: "Compare",
            say: [
              "Two settings dicts are left to compare.",
              [9, "Line nine prints the defaults."],
              [10, "Line ten prints the settings of safe."],
            ],
            title: "Print both",
            body: `\`default\` got the French from \`quick\`, but none of the changes of \`safe\`.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The defaults now have English and French, and the sound is still on. The French leaked in through the shallow copy.",
              "Safe has German and the sound off, and none of it touched the defaults.",
              "When the settings hold lists or dicts, copy them with deepcopy.",
            ],
            title: "The shallow copy leaked",
            body: `The shallow copy let \`"fr"\` leak into the defaults. The deep copy kept every change of \`safe\` to itself.

Note that \`safe\` was copied after the leak, so it has \`"fr"\` too.`,
          },
        ],
        takeaways: [
          "`dict.copy()` is shallow: inner lists and dicts stay shared",
          "A change inside a shared inner object shows in the original",
          "`copy.deepcopy` copies every level, so nothing is shared",
        ],
      },
    ],
  },
  {
    id: "tuple-that-changes",
    level: 2,
    title: "A tuple that changes?",
    summary: "A tuple cannot change its slots, but an object in a slot can change.",
    hook: `A \`tuple\` is immutable. So how can this tuple print a different value?

The tuple's **slots** cannot change. But a slot can point to a **mutable** object, like a list.`,
    code: `t = (1, [2, 3])
t[1].append(4)
print(t)
`,
    expect: { stdout: "(1, [2, 3, 4])\n", error: null },
    predict: {
      question: "What happens on line 2?",
      options: ["TypeError: a tuple cannot change", "The list inside changes: (1, [2, 3, 4])", "Nothing changes"],
      answer: 1,
      explain: "`t[1]` reads the slot; it does not write it. Then `.append` changes the list. The tuple still points to the same list.",
    },
    minutes: 5,
    goals: ["Tell a slot apart from the object in it", "Find out what immutable means for a tuple"],
    glossary: [
      ["Locked slots", "a `tuple`: its slots cannot change"],
      ["Slot", "one item place in a tuple or a list"],
      ["Arrow", "a reference to an object"],
      ["Changeable object", "a mutable object, like a `list`"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Tuples can't change. Everybody says so. So let's try to change one.",
          [1, "Line one makes a tuple with two slots. Slot zero holds the number one. Slot one holds a list, with two and three."],
        ],
        title: "A tuple that holds a list",
        body: `Line 1 makes a tuple with two slots: the number 1 and a list.

A tuple is **immutable**. Then how can line 3 print something new?`,
        key: "A tuple is immutable: its slots always point to the same objects.",
      },
      {
        after: 1,
        tag: "concept",
        label: "Locked slots",
        sayAsk: "Line two starts with t at one. What does that give? One: a copy of the list. Two: the very list in slot one. Or three: an error, because t is a tuple?",
        sayAnswer: "It's the very list in slot one. Reading a slot is always fine, and Python copies nothing. It just follows the arrow.",
        say: [
          "On the stage, the tuple has two slots. The first points to the number one, the second to a list.",
          "The slots of a tuple are locked. Each one points to the same object, forever. But a lock on the slot is not a lock on the list.",
          [2, "Line two follows slot one to the list, and calls append, with four."],
        ],
        title: "The slots are locked, the list is not",
        ask: {
          question: "Line 2 starts with `t[1]`. What does that give?",
          options: ["A copy of the list", "The list in slot 1 itself", "TypeError, because `t` is a tuple"],
          answer: 1,
          explain: "`t[1]` only reads the slot, and reading a tuple is fine. It gives the list object itself, not a copy.",
        },
        body: `The tuple has two slots. You cannot point a slot at a different object.

But slot 1 points to a **list**, and a list is mutable. Line 2 reads the slot and changes the list.`,
        python: "A `tuple` is immutable: `t[1] = …` raises `TypeError`. A `list` is mutable: `append` changes it in place.",
      },
      {
        after: 2,
        tag: "surprise",
        label: "List grows",
        say: [
          "Look at the list. It now holds two, three and four.",
          "Now look at the tuple. Its slot still points to the same list. No arrow moved, so the tuple didn't change at all.",
          [3, "Line three prints t. What will it show?"],
        ],
        title: "The list grew, the tuple did not change",
        body: `\`append\` added a 4 to the list. The tuple's slot still points to the **same** list: no arrow moved.

So the tuple did not change. The object in its slot did.`,
        key: "Immutable means that the slots cannot change. The objects in them still can.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "One, and then the list two, three, four. The tuple looks different, but it never changed.",
          "Its slots kept their arrows. Only the list at the end of one arrow grew.",
          "Try to point a slot at something new, and Python stops you with a type error. You'll try that next.",
        ],
        title: "(1, [2, 3, 4])",
        body: `The tuple prints differently, but its slots point to the same two objects as before.

To write a slot, \`t[1] = [9]\`, is not allowed. You will see the error in the next step.`,
      },
    ],
    takeaways: [
      "A tuple's slots cannot change: `t[1] = …` is a TypeError",
      "`t[1]` reads a slot and gives the object itself, not a copy",
      "A mutable object in a tuple, like a list, can still change",
    ],
    notes: {
      2: "The tuple card did not change: its slot points to the same list. Only the list grew.",
    },
    tweak: {
      task: "Now try to WRITE a slot of the tuple: `t[1] = [9]`. Read the error.",
      goalText: "Raises TypeError",
      goal: { error: "TypeError" },
      hint: "Replace line 2 with `t[1] = [9]`.",
      solution: `t = (1, [2, 3])
t[1] = [9]
print(t)
`,
    },
    check: [
      {
        question: "Which of these can be a dict key?",
        options: ["`(1, 2)`", "`(1, [2])`", "`[1, 2]`"],
        answer: 0,
        explain: "A key must be hashable. A tuple is hashable only if all its items are hashable. A list is not.",
      },
      {
        question: "Why use a tuple instead of a list?",
        options: ["It is faster to append to", "It shows that the slots must not change", "It can hold more items"],
        answer: 1,
        explain: "A tuple is a fixed record, for example a point `(x, y)`. It also can be a dict key or a set item.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "An error, and a change",
        intro: "`team[1] += [\"cy\"]` looks like a short way to add a player. It raises a TypeError, **and** it adds the player. Watch the list when the error comes.",
        code: `team = ("red", ["ana", "bo"])
print(team[1])
team[1] += ["cy"]
print(team)
`,
        expect: { stdout: "['ana', 'bo']\n", error: "TypeError" },
        goals: [
          "See the two steps inside `t[1] += [x]`",
          "Find out which step fails, and which one already happened",
          "Change a list in a tuple the safe way",
        ],
        glossary: [
          ["Locked slots", "a `tuple`: its slots cannot change"],
          ["Grow in place", "`list += other`: the same list gets longer"],
          ["Write back", "the hidden `team[1] = …` at the end of `+=`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A team is a tuple: its colour, and a list of players. We want to add a player called cy.",
              [1, "Line one makes the tuple. Slot zero is red, and slot one points to a list with ana and bo."],
            ],
            title: "A team with a list of players",
            body: `The tuple has two slots: a name and a list. The list can grow; the slots cannot change.

Line 3 tries to add a player with \`+=\`.`,
          },
          {
            after: 1,
            tag: "flow",
            label: "The players",
            say: [
              "On the stage, the tuple has two locked slots. Slot one has an arrow to the list of players.",
              [2, "Line two prints team at one: the list, ana and bo."],
            ],
            title: "Two players so far",
            body: `\`team[1]\` reads slot 1 and gives the list itself. Reading a slot of a tuple is always fine.`,
          },
          {
            after: 2,
            tag: "surprise",
            label: "Plus equals",
            sayAsk: "Line three runs team at one, plus equals a list with cy. What happens? One: the list grows, with no error. Two: a type error, and the list stays the same. Or three: a type error, but the list grows anyway?",
            sayAnswer: "A type error, but the list grows anyway. Plus equals first grows the list in place, and that works. Then it tries to write the list back into slot one of the tuple, and that fails.",
            say: [
              "Plus equals on a slot does two things, one after the other. First it grows the list. Then it writes the result back into the slot.",
              [3, "Watch the list of players when line three runs."],
            ],
            title: "`+=` is two steps",
            ask: {
              question: 'Line 3 runs `team[1] += ["cy"]`. What happens?',
              options: ["The list grows, no error", "TypeError, and the list stays the same", "TypeError, but the list grows anyway"],
              answer: 2,
              explain: "Step 1, `list += [\"cy\"]`, grows the list in place. Step 2, `team[1] = the list`, writes a slot of the tuple: TypeError.",
            },
            body: `\`team[1] += ["cy"]\` is like two lines:
1. \`players = team[1]\`, then \`players += ["cy"]\`: the list grows **in place**.
2. \`team[1] = players\`: write slot 1 of the tuple.`,
          },
          {
            after: 3,
            tag: "concept",
            label: "Half done",
            say: [
              "Look at the list on the stage. It holds ana, bo, and cy. The first step worked.",
              "Then Python tried to write slot one of the tuple. Tuple slots are locked, so that step failed, and Python stopped with an error.",
            ],
            title: "The list grew, then the error came",
            body: `The list now holds \`"cy"\`: step 1 already happened. Step 2 wrote a tuple slot and raised \`TypeError\`.

The error does not undo step 1.`,
            key: "`t[i] += x` changes a list in place, then fails to write the slot back.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Type error: tuple object does not support item assignment. And yet cy is on the team.",
              "An error that leaves a change behind is a nasty surprise.",
              "To grow a list inside a tuple, call a method on it: team at one dot append cy, or dot extend. No slot gets written, so there's no error.",
            ],
            title: "TypeError, and cy joined anyway",
            body: `\`TypeError: 'tuple' object does not support item assignment\`, but the list holds \`"cy"\`.

To grow a list inside a tuple, call a method. It writes no slot:
- \`team[1].append("cy")\`, or
- \`team[1].extend(["cy"])\`.`,
          },
        ],
        takeaways: [
          "`t[i] += x` grows the list in place, then writes the slot back",
          "The write back to a tuple slot raises TypeError, after the list has already changed",
          "`t[i].append(x)` and `t[i].extend(xs)` change the list and write no slot",
        ],
        fix: {
          task: "Change line 3 so that cy joins the team with no error. Then line 4 prints the whole team.",
          goal: { stdout: "['ana', 'bo']\n('red', ['ana', 'bo', 'cy'])\n", error: null },
          goalText: "Prints `('red', ['ana', 'bo', 'cy'])`, no error",
          hint: "Call a method of the list: `team[1].append(\"cy\")` or `team[1].extend([\"cy\"])`.",
          solution: `team = ("red", ["ana", "bo"])
print(team[1])
team[1].extend(["cy"])
print(team)
`,
        },
      },
      {
        kind: "deeper",
        title: "A course record",
        intro: "A course is a fixed record, `(title, roster)`. The title never changes, but students join the roster. A function unpacks the tuple and grows its list.",
        code: `def enroll(course, student):
    title, roster = course
    roster.append(student)
    print(student, "joins", title)

python = ("Python 101", [])
enroll(python, "ana")
enroll(python, "bo")
title, roster = python
print(title, roster)
`,
        expect: { stdout: "ana joins Python 101\nbo joins Python 101\nPython 101 ['ana', 'bo']\n", error: null },
        goals: [
          "Use a tuple as a fixed record with a list inside",
          "Unpack a tuple into names",
          "Grow the list of a tuple from inside a function",
        ],
        glossary: [
          ["Record", "a tuple with a fixed shape: `(title, roster)`"],
          ["Roster", "the list of students, which can grow"],
          ["Unpacking", "`title, roster = course`: one name for each slot"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A course has a title and a list of students. The title is fixed. The list grows when students join.",
              [1, "Line one defines enroll. It doesn't run yet."],
              [6, "Line six makes the course: a tuple with the title, and an empty list."],
            ],
            title: "A record that can still grow",
            body: `\`python\` is a tuple: the title in slot 0, the roster list in slot 1.

The slots stay the same. The roster gets new students.`,
          },
          {
            after: 6,
            tag: "concept",
            label: "Unpacking",
            say: [
              [7, "Line seven calls enroll, with the course and ana."],
              [2, "Inside, line two unpacks the tuple: title gets slot zero, roster gets slot one. Follow the arrow from roster. It's the list inside the tuple, not a copy."],
              [3, "Line three appends ana to that list."],
              [4, "Line four prints who joined."],
            ],
            title: "Unpack, then change the list",
            body: `\`title, roster = course\` gives one name to each slot. \`roster\` points to the **same** list as slot 1 of the tuple.

So \`roster.append(student)\` grows the list inside the tuple.`,
            python: "`title, roster = course` unpacks a tuple. The names get the objects in the slots, not copies.",
          },
          {
            after: 4,
            nth: 2,
            tag: "surprise",
            label: "Locked, yet",
            sayAsk: "Line eight enrolls bo. A tuple is immutable. Can bo still join? One: yes, the list inside grows. Two: no, a type error. Or three: no, enroll only changes a copy?",
            sayAnswer: "Yes. Enroll never writes a slot of the tuple. It only appends to the list that slot one points to, and a list can change.",
            say: [
              "The call is done. Look at the tuple on the stage: its slot one still points to the same list, and now ana is in it.",
              [8, "Line eight enrolls bo."],
              [3, "Again, roster is the list inside the tuple, and append adds bo."],
              [4, "Bo joins."],
            ],
            title: "The tuple holds a growing list",
            ask: {
              question: "Line 8 enrolls bo. The tuple is immutable. Can bo join?",
              options: ["Yes: the list inside grows", "No: TypeError", "No: `enroll` changes only a copy"],
              answer: 0,
              explain: "`enroll` never writes a slot of the tuple. It appends to the list that slot 1 points to.",
            },
            body: `The tuple's slots never change: slot 1 points to the same list the whole time.

The list in that slot gets one more student with each call.`,
            key: "A tuple fixes which objects it holds, not what is inside them.",
          },
          {
            after: 9,
            tag: "flow",
            label: "Read back",
            say: [
              "Line nine unpacked the course again, outside the function.",
              [10, "Line ten prints the title and the roster."],
            ],
            title: "Unpack the record again",
            body: `\`title, roster = python\` reads both slots. \`roster\` is still the one list, now with two students.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Python 101, with ana and bo. Two students joined a course that is a tuple.",
              "The tuple keeps its shape: a title and a roster. The roster is a list, so it can grow.",
            ],
            title: "Python 101 ['ana', 'bo']",
            body: `The record kept its two slots. The roster list grew from \`[]\` to \`['ana', 'bo']\`.

To rename the course, you would make a **new** tuple: \`python = ("Python 102", roster)\`.`,
          },
        ],
        takeaways: [
          "A tuple is a good fixed record; a list inside it can still grow",
          "Unpacking gives names to the objects in the slots, not to copies",
          "To change a slot of a tuple, build a new tuple",
        ],
      },
    ],
  },
  {
    id: "swap-with-unpacking",
    level: 2,
    title: "Swap with unpacking",
    summary: "`a, b = b, a` reads the right side first, then assigns.",
    hook: `In many languages a swap needs a temporary name.

In Python, \`a, b = b, a\` does it in one line. Python reads **all** of the right side first. Then it assigns the names, left to right.`,
    code: `a = 1
b = 2
a, b = b, a
print(a, b)
`,
    cards: true,
    expect: { stdout: "2 1\n", error: null },
    predict: {
      question: "What does `print(a, b)` show?",
      options: ["2 1", "2 2", "1 1"],
      answer: 0,
      explain: "Python makes the pair (2, 1) from the right side first. Then `a` gets 2 and `b` gets 1.",
    },
    minutes: 5,
    goals: ["See that Python reads the right side first", "Watch two name tags move in one step"],
    glossary: [
      ["Name tag", "a variable name"],
      ["Pair", "a tuple, made by `b, a` on the right side"],
      ["Unpacking", "`a, b = …`: one name for each item of the pair"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Swapping two values sounds easy. In many languages, you need a third, temporary name. Let's see how Python does it.",
          [1, "Line one pins the name a on the number one."],
        ],
        title: "A swap in one line",
        body: `Two names, two numbers. Line 3 swaps them in one line, with no temporary name.

How can that work?`,
      },
      {
        after: 1,
        tag: "flow",
        label: "Two tags",
        say: [
          "On the stage, the name a has an arrow to one.",
          [2, "Line two pins b on the number two. So now we have two names and two numbers."],
        ],
        title: "Two names, two numbers",
        body: `\`a\` points to 1. Line 2 makes \`b\` point to 2.`,
      },
      {
        after: 2,
        tag: "concept",
        label: "Right first",
        sayAsk: "Line three says a, b gets b, a. Which side does Python work out first? One: the left side. Two: the right side. Or three: one name at a time, a first?",
        sayAnswer: "The right side, all of it. Python reads b and a, and makes the pair two, one, before any name moves. That's why nothing gets lost.",
        say: [
          "Now a points to one, and b points to two.",
          "Line three looks like it does two things at once. Here's the trick. Python works out the whole right side first. It reads b, then a, and makes a pair: two, one.",
          [3, "Only then does it unpack the pair, left to right. a gets two, and b gets one."],
        ],
        title: "The right side comes first",
        ask: {
          question: "Line 3 is `a, b = b, a`. Which side does Python work out first?",
          options: ["The left side", "The right side", "One name at a time, `a` first"],
          answer: 1,
          explain: "Python reads the whole right side first and makes the pair (2, 1). Only then does it assign the names.",
        },
        body: `Python reads **all** of the right side first: \`b, a\` makes the pair \`(2, 1)\`.

Then it unpacks the pair into the names on the left: \`a\` gets 2, \`b\` gets 1.`,
        python: "`b, a` on the right builds the tuple `(2, 1)`. `a, b = …` unpacks it: one name for each item.",
      },
      {
        after: 3,
        tag: "surprise",
        label: "The swap",
        say: [
          "Look at the stage. Both arrows moved in one step. Now a points to two, and b points to one.",
          "No number changed. Only the tags moved.",
          [4, "Line four prints a and b."],
        ],
        title: "Both tags moved",
        body: `\`a\` now points to 2 and \`b\` points to 1. The numbers did not change: only the name tags moved.`,
        key: "The right side is built first, so the old values are safe while the names move.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Two, one. Swapped, in one line, with no temporary name.",
          "The right side is built first, so the old values wait safely in the pair while the names move.",
          "And the same trick works for three names or more. You'll try that next.",
        ],
        title: "2 1",
        body: `\`a, b = b, a\` swapped the names. The pair on the right held the old values while the names moved.`,
      },
    ],
    takeaways: [
      "Python works out the whole right side first",
      "`a, b = pair` unpacks: one name for each item",
      "A swap moves name tags; the objects do not change",
    ],
    notes: {
      3: "Both arrows moved in one step. No object changed; only the tags moved.",
    },
    tweak: {
      task: "Rotate three names: start with `x, y, z = 1, 2, 3` and make them 2, 3, 1 in one line.",
      goalText: "Prints 2 3 1",
      goal: { stdout: "2 3 1\n" },
      hint: "`x, y, z = y, z, x`",
      solution: `x, y, z = 1, 2, 3
x, y, z = y, z, x
print(x, y, z)
`,
    },
    check: [
      {
        question: "What does `first, *rest = [1, 2, 3]` give for `rest`?",
        options: ["[2, 3]", "(2, 3)", "3"],
        answer: 0,
        explain: "The starred name collects the remaining items into a list.",
      },
      {
        question: "What does `a, b = [1, 2, 3]` do?",
        options: ["a=1, b=2", "a=1, b=[2, 3]", "ValueError: too many values to unpack"],
        answer: 2,
        explain: "The counts must match, unless you use a starred name.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The swap that copies",
        intro: "A swap in two lines, `left = right` then `right = left`, looks fine. But the first line moves a tag, and the old value has no name any more.",
        code: `left = "cat"
right = "dog"
left = right
right = left
print(left, right)
`,
        expect: { stdout: "dog dog\n", error: null },
        goals: [
          "See why a swap in two lines loses a value",
          "Watch the old value lose its last name",
          "Swap the Python way, in one line",
        ],
        glossary: [
          ["Name tag", "a variable name"],
          ["Lost value", "an object that no name points to"],
          ["Swap", "`left, right = right, left`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Two names, two animals. We want to swap them, so that left is dog and right is cat.",
              [1, "Line one pins left on cat."],
              [2, "Line two pins right on dog."],
            ],
            title: "Swap in two lines?",
            body: `The plan: give \`left\` the value of \`right\`, then give \`right\` the value of \`left\`.

Watch the arrow to \`"cat"\`.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "Line by line",
            say: [
              "On the stage, left points to cat, and right points to dog.",
              "Each line runs on its own, one after the other. Nothing waits for the line below.",
              [3, "Line three makes left point to whatever right points to: dog."],
            ],
            title: "One line at a time",
            body: `Line 3 runs **fully** before line 4 starts. It moves the tag \`left\` to \`"dog"\`.`,
          },
          {
            after: 3,
            tag: "surprise",
            label: "Cat is gone",
            sayAsk: "Line four says right gets left. Where does right point after it? One: to cat. Two: to dog. Or three: an error?",
            sayAnswer: "To dog. Left already points to dog, so right gets dog too. Cat lost its last name on line three, and nothing can reach it any more.",
            say: [
              "Look at the stage. Both names point to dog now. And cat? No arrow goes to it. Its last name moved away on line three.",
              [4, "Line four runs anyway."],
            ],
            title: "Nobody points to \"cat\"",
            ask: {
              question: "Line 4 runs `right = left`. Where does `right` point after it?",
              options: ['"cat"', '"dog"', "An error"],
              answer: 1,
              explain: "`left` already points to \"dog\" after line 3, so `right` gets \"dog\" too. Nothing points to \"cat\" any more.",
            },
            body: `After line 3, \`left\` and \`right\` both point to \`"dog"\`. No name points to \`"cat"\`, so the program cannot get it back.

Line 4 copies \`"dog"\` onto \`"dog"\`.`,
            key: "A name is a tag. Move the last tag off a value, and the value is lost.",
          },
          {
            after: 4,
            tag: "flow",
            label: "No swap",
            say: [
              "Right points to dog, as it already did. Line four changed nothing at all.",
              [5, "Line five prints both names."],
            ],
            title: "Line 4 changes nothing",
            body: `\`right = left\` made \`right\` point to \`"dog"\`, where it already pointed.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Dog, dog. The swap became a copy, and cat is lost.",
              "In many languages, you keep the old value under a third name first, called a temp.",
              "In Python, swap in one line: left, right gets right, left. The right side is built first, so nothing gets lost.",
            ],
            title: "dog dog",
            body: `The two lines copied \`"dog"\` instead of swapping. Write one of these instead:
- \`left, right = right, left\`, the Python way, or
- \`temp = left\`, \`left = right\`, \`right = temp\`.`,
          },
        ],
        takeaways: [
          "Each line runs fully before the next one starts",
          "`a = b` then `b = a` makes both names point to the old value of `b`",
          "`a, b = b, a` builds the pair first, so no value is lost",
        ],
        fix: {
          task: "Change lines 3 and 4 so that the names really swap.",
          goal: { stdout: "dog cat\n", error: null },
          goalText: "Prints `dog cat`",
          hint: "Swap in one line, with a pair on each side: `left, right = right, left`.",
          solution: `left = "cat"
right = "dog"
left, right = right, left
print(left, right)
`,
        },
      },
      {
        kind: "deeper",
        title: "Fibonacci in a loop",
        intro: "Each Fibonacci number is the sum of the two before it. `a, b = b, a + b` moves both names forward in one step, and it works only because the right side is built first.",
        code: `a, b = 0, 1
fib = []
for step in range(6):
    fib.append(a)
    a, b = b, a + b
first, *rest = fib
print(fib)
print(first, rest)
`,
        expect: { stdout: "[0, 1, 1, 2, 3, 5]\n0 [1, 1, 2, 3, 5]\n", error: null },
        goals: [
          "Move two names forward with `a, b = b, a + b`",
          "See why the two lines `a = b` and `b = a + b` would be wrong",
          "Unpack a list with a starred name",
        ],
        glossary: [
          ["Pair", "the tuple that the right side builds: `(b, a + b)`"],
          ["Step forward", "`a, b = b, a + b`"],
          ["The rest", "`first, *rest = fib`: the starred name takes the others"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Fibonacci numbers: start with zero and one, and each new number is the sum of the two before it.",
              [1, "Line one starts a at zero, and b at one, in one unpacking."],
              [2, "Line two makes an empty list for the numbers."],
            ],
            title: "Two names walk along the numbers",
            body: `\`a\` is the current number and \`b\` is the next one. Each round, both move one place forward.`,
          },
          {
            after: 2,
            tag: "flow",
            label: "First rounds",
            say: [
              [3, "Line three starts the loop, six rounds."],
              [4, "Line four stores a, which is zero."],
              [5, "Line five builds the pair b, a plus b: one and one. Then a gets one, and b gets one."],
              [3, "Round two."],
              [4, "Store a: one."],
              [5, "The pair is one, and one plus one: two. So a is one, and b is two."],
            ],
            title: "Both names move forward",
            body: `Line 5 builds the pair \`(b, a + b)\` from the **old** values. Then it unpacks it: \`a\` gets the old \`b\`, \`b\` gets the sum.`,
            python: "`a, b = b, a + b` evaluates the tuple `(b, a + b)` first, then assigns `a` and `b`.",
          },
          {
            after: 5,
            nth: 2,
            tag: "concept",
            label: "Right first",
            sayAsk: "Now a is one and b is two. Line five runs a, b gets b, a plus b. What is b after it? One: three. Two: four. Or three: two?",
            sayAnswer: "Three. The right side uses the old values: b is two, and a plus b is one plus two, three. Only then do the names move.",
            say: [
              "On the stage, a points to one, and b points to two.",
              [3, "Round three."],
              [4, "Line four stores a, one."],
              [5, "Line five builds the pair from the old values, and unpacks it."],
            ],
            title: "Old values, new names",
            ask: {
              question: "`a` is 1 and `b` is 2. After `a, b = b, a + b`, what is `b`?",
              options: ["3", "4", "2"],
              answer: 0,
              explain: "The right side uses the old values: `a + b` is 1 + 2 = 3. In two lines, `a = b` first would give 2 + 2 = 4.",
            },
            body: `The pair is \`(2, 1 + 2)\`: \`(2, 3)\`. The sum uses the **old** \`a\`.

Two lines, \`a = b\` then \`b = a + b\`, would use the new \`a\` and give 4: the bug of the pitfall.`,
            key: "The right side is built from the old values before any name moves.",
          },
          {
            after: 5,
            nth: 3,
            tag: "flow",
            label: "The rest",
            say: [
              "Now a is two and b is three.",
              [3, "Round four."],
              [5, "Two goes in, and the pair moves on to three and five."],
              [3, "Round five."],
              [5, "Three goes in. Five and eight."],
              [3, "The last round."],
              [5, "Five goes in."],
              [3, "Six rounds are done, so the loop ends."],
              [6, "Line six unpacks the list: first gets the first number, and the starred name rest takes all the others, as a list."],
              [7, "Line seven prints the list."],
              [8, "Line eight prints first, and the rest."],
            ],
            title: "Six numbers, then unpack",
            body: `The loop stores six numbers. Then \`first, *rest = fib\` unpacks the list: \`first\` gets item 0, and \`*rest\` gets a list of the others.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Zero, one, one, two, three, five. Then zero, and the rest.",
              "One line moved two names forward each round, because the right side was built before any name moved.",
            ],
            title: "[0, 1, 1, 2, 3, 5]",
            body: `\`a, b = b, a + b\` did the work of a temporary name in every round.

\`first, *rest = fib\` is unpacking too: the starred name takes what is left.`,
          },
        ],
        takeaways: [
          "`a, b = b, a + b` moves two names forward with the old values",
          "Two separate lines would use a new value too early",
          "`first, *rest = items` takes the first item and a list of the rest",
        ],
      },
    ],
  },
  {
    id: "dictionaries",
    level: 2,
    title: "Dictionaries",
    summary: "A dict maps keys to values. Look up by key, not by position.",
    hook: `A \`dict\` is a table of **key → value** rows. You find a value by its key.

\`d[key]\` fails if the key is missing. \`d.get(key, default)\` gives the default instead.`,
    code: `ages = {"ana": 31, "bo": 25}
ages["cy"] = 40
ages["bo"] += 1
print(ages.get("dee", 0))
print(ages)
`,
    expect: { stdout: "0\n{'ana': 31, 'bo': 26, 'cy': 40}\n", error: null },
    predict: {
      question: "What does `ages.get(\"dee\", 0)` give?",
      options: ["0", "KeyError", "None"],
      answer: 0,
      explain: "\"dee\" is not a key, so `get` returns the default that you gave: 0. `ages[\"dee\"]` would raise KeyError.",
    },
    minutes: 6,
    goals: ["Add and change the rows of a dict by key", "Look up a missing key safely with `get`"],
    glossary: [
      ["Table", "a `dict`"],
      ["Row", "one key and its value"],
      ["Key", "the name that you look a value up by"],
      ["Default", "what `get` gives back when the key is missing"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "A list finds things by position. A dictionary finds them by name. Let's build a little table of ages.",
          [1, "Line one makes a dictionary with two rows. Ana is thirty one, and bo is twenty five."],
        ],
        title: "A table of ages",
        body: `Line 1 makes a dict with two rows. The program adds a row, changes a row, and looks up a name that is not there.`,
      },
      {
        after: 1,
        tag: "concept",
        label: "Key and value",
        say: [
          "On the stage, the dictionary has two rows. Each row is a key, with an arrow to its value.",
          "There are no slot numbers here. You find a value by its key.",
          [2, "Line two uses a key that isn't there yet: cy, with forty."],
        ],
        title: "Rows of key and value",
        body: `A dict is a table of rows. Each row has a **key** and a **value**. You find a value by its key, not by a position.`,
        python: '`{"ana": 31, "bo": 25}` is a `dict`. `ages["cy"] = 40` sets the value of a key, and adds the key if it is new.',
      },
      {
        after: 2,
        tag: "flow",
        label: "New row",
        sayAsk: "Line three adds one to the value of bo. What happens? One: the row bo becomes twenty six. Two: a second row for bo is added. Or three: a key error?",
        sayAnswer: "The row bo becomes twenty six. Bo is already a key, so Python reads twenty five, makes twenty six, and puts it back in the same row. A key appears only once.",
        say: [
          "A new row appears at the bottom: cy, forty. Writing to a new key simply adds a row.",
          [3, "Line three adds one to the age of bo."],
        ],
        title: "A new key adds a row",
        ask: {
          question: 'Line 3 runs `ages["bo"] += 1`. What happens?',
          options: ["The row of bo becomes 26", "A second row for bo is added", "KeyError"],
          answer: 0,
          explain: "\"bo\" is already a key. `+=` reads 25, makes 26 and puts it in the same row. A dict never has two rows with the same key.",
        },
        body: `\`ages["cy"] = 40\` wrote to a key that was not there, so the dict got a new row at the end.

It is still the same dict object.`,
      },
      {
        after: 3,
        tag: "flow",
        label: "Same row",
        say: [
          "Look at the row of bo. It now points to twenty six. The row didn't move. It's still in the middle.",
          [4, "Line four asks for dee. But there's no dee in the table."],
        ],
        title: "An old key gets a new value",
        body: `\`+=\` read 25, made 26 and put it in the row of \`"bo"\`. The row kept its place.`,
        key: "Each key appears once. Writing to a key that exists replaces its value.",
      },
      {
        after: 4,
        tag: "surprise",
        label: "Missing key",
        say: [
          "Look at the output. A zero, and no error.",
          "Get looks for the key. If it isn't there, get hands back the default that you gave it. With square brackets, the same lookup would crash with a key error.",
          [5, "Line five prints the whole table."],
        ],
        title: "`get` gives the default",
        body: `\`"dee"\` is not a key, so \`ages.get("dee", 0)\` gives the default: \`0\`.

\`ages["dee"]\` would stop the program with a \`KeyError\`.`,
        key: "Use `get` when a key may be missing.",
        python: '`ages.get("dee", 0)` returns `0` for a missing key. `ages["dee"]` raises `KeyError`.',
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Ana thirty one, bo twenty six, cy forty. In the order they were added.",
          "A dictionary is a table of keys. You write by key, you read by key, and get keeps you safe when a key is missing.",
        ],
        title: "Three rows, in order",
        body: `The dict keeps its rows in the order that they were added. Changing the value of \`"bo"\` did not move its row.`,
      },
    ],
    takeaways: [
      "`d[key] = value` adds a row, or replaces the value of an old key",
      "`d[key]` raises KeyError for a missing key; `d.get(key, default)` does not",
      "A dict keeps its keys in the order that you added them",
    ],
    notes: {
      2: "A new key adds a new row. The dict is still the same object.",
      3: "`+=` reads the old value 25, makes 26, and puts it in the same row.",
    },
    tweak: {
      task: "Count the letters in \"banana\" with a dict: one row for each letter. Print the dict.",
      goalText: "Prints {'b': 1, 'a': 3, 'n': 2}",
      goal: { stdout: "{'b': 1, 'a': 3, 'n': 2}\n" },
      hint: "For each letter: `counts[ch] = counts.get(ch, 0) + 1`.",
      solution: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
`,
    },
    check: [
      {
        question: "In which order does a dict keep its keys (Python 3.7 and later)?",
        options: ["Sorted order", "The order you added them", "No fixed order"],
        answer: 1,
        explain: "A dict keeps insertion order. Changing a value does not move its key.",
      },
      {
        question: "What does `\"ana\" in ages` check?",
        options: ["If \"ana\" is a key", "If \"ana\" is a value", "Both"],
        answer: 0,
        explain: "`in` on a dict checks the keys. Use `in ages.values()` for the values.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "Delete while you loop",
        intro: "Remove the fruits that are sold out: loop over the dict and `del` the empty rows. It looks simple, but Python stops the loop with an error.",
        code: `stock = {"apple": 3, "pear": 0, "plum": 0, "fig": 5}
for fruit in stock:
    if stock[fruit] == 0:
        del stock[fruit]
print(stock)
`,
        expect: { stdout: "", error: "RuntimeError" },
        goals: [
          "See why a dict must not change size while you loop over it",
          "Read the RuntimeError",
          "Loop over a copy of the keys instead",
        ],
        glossary: [
          ["Table", "a `dict`"],
          ["Remove a row", "`del stock[fruit]`"],
          ["Copy of the keys", "`list(stock)`: a new list of the keys"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A shop keeps its stock in a dictionary. Pear and plum are sold out, and we want to remove their rows.",
              [1, "Line one makes the table: apple three, pear zero, plum zero, fig five."],
              [2, "Line two loops over the dictionary. Looping over a dictionary gives its keys. The first key is apple."],
            ],
            title: "Remove the empty rows",
            body: `The loop walks over the keys of \`stock\`. When a fruit has 0 left, line 4 removes its row.

Watch the table when line 4 runs.`,
          },
          {
            after: 2,
            tag: "flow",
            label: "Walk the keys",
            say: [
              [3, "Line three asks: does apple have zero? No, it has three. Keep it."],
              [2, "The loop moves on to the next key: pear."],
              [3, "Pear has zero. So line four will run."],
            ],
            title: "The loop walks the rows",
            body: `\`for fruit in stock\` gives the keys one by one, in order. The loop keeps its place in the table as it goes.`,
            python: "Looping over a `dict` gives its keys. `stock[fruit]` reads the value of each key.",
          },
          {
            after: 3,
            nth: 2,
            tag: "surprise",
            label: "del",
            sayAsk: "Line four deletes the row of pear, while the loop is still walking the table. What happens next? One: the loop goes on to plum. Two: a runtime error. Or three: pear and plum are both removed?",
            sayAnswer: "A runtime error. The table got smaller while the loop was walking it, so the loop lost its place. Python stops rather than guess.",
            say: [
              "The loop is in the middle of the table. It has seen apple and pear.",
              [4, "Line four deletes the row of pear. Watch the table on the stage."],
            ],
            title: "The table shrinks under the loop",
            ask: {
              question: "Line 4 deletes `\"pear\"` while the loop runs. What happens next?",
              options: ["The loop goes on to plum", "RuntimeError", "Pear and plum are both removed"],
              answer: 1,
              explain: "A dict must not change size while you loop over it. When the loop asks for the next key, Python raises RuntimeError.",
            },
            body: `\`del stock["pear"]\` removes a row. The table now has three rows, but the loop started with four.

The loop keeps a place in the table. That place is no longer safe.`,
          },
          {
            after: 4,
            tag: "concept",
            label: "Next key?",
            say: [
              "The row of pear is gone. Now the loop goes back to line two, to ask for the next key.",
              [2, "And here Python notices that the table changed size during the loop."],
            ],
            title: "The loop asks for the next key",
            body: `The error comes on line 2, when the loop asks for the next key. Python checks that the dict still has the same size, and it does not.`,
            key: "Never add or delete keys of a dict while you loop over it.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Runtime error: dictionary changed size during iteration. And plum was never checked.",
              "The fix: loop over a copy of the keys. List of stock makes a new list of the keys, so you can delete from the table safely.",
              "Or build a new dictionary with only the fruits you keep.",
            ],
            title: "RuntimeError: dictionary changed size",
            body: `\`RuntimeError: dictionary changed size during iteration\`. Write one of these instead:
- \`for fruit in list(stock):\`, which loops over a copy of the keys, or
- build a new dict: \`{f: n for f, n in stock.items() if n > 0}\`.

Changing the **value** of a key during the loop is fine. Adding or removing keys is not.`,
          },
        ],
        takeaways: [
          "A dict must not change size while a loop walks over it",
          "`for key in list(d):` loops over a copy of the keys, so `del` is safe",
          "Changing a value during the loop is fine; adding or removing keys is not",
        ],
        fix: {
          task: "Change line 2 so that the loop walks over a copy of the keys. Then the empty rows go away, with no error.",
          goal: { stdout: "{'apple': 3, 'fig': 5}\n", error: null },
          goalText: "Prints `{'apple': 3, 'fig': 5}`",
          hint: "`list(stock)` makes a new list of the keys. Loop over that list.",
          solution: `stock = {"apple": 3, "pear": 0, "plum": 0, "fig": 5}
for fruit in list(stock):
    if stock[fruit] == 0:
        del stock[fruit]
print(stock)
`,
        },
      },
      {
        kind: "deeper",
        title: "Group words by letter",
        intro: "A dict can hold a **list** in each row. This program groups words by their first letter: a new letter gets an empty list, then the word goes into the list of its letter.",
        code: `words = ["apple", "bean", "avocado", "corn", "banana"]
groups = {}
for w in words:
    first = w[0]
    if first not in groups:
        groups[first] = []
    groups[first].append(w)
for letter, items in groups.items():
    print(letter, items)
`,
        expect: { stdout: "a ['apple', 'avocado']\nb ['bean', 'banana']\nc ['corn']\n", error: null },
        goals: [
          "Check for a key with `in` before you use it",
          "Keep a list in each row of a dict",
          "Loop over the rows with `items()`",
        ],
        glossary: [
          ["Group", "a row: a letter and its list of words"],
          ["Key check", "`first not in groups`: is there a row yet?"],
          ["Rows", "`groups.items()`: each key with its value"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Five words, in no order. We want them grouped by their first letter.",
              [1, "Line one makes the list of words."],
              [2, "Line two starts an empty dictionary for the groups."],
            ],
            title: "Five words, grouped by letter",
            body: `Each row of \`groups\` will be a letter and a **list** of the words that start with it.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "New letter",
            say: [
              [3, "The loop takes the first word, apple."],
              [4, "Line four reads its first letter, a."],
              [5, "Line five asks: is a not yet a key in groups? Right, the table is empty."],
              [6, "So line six adds a row: a, with an empty list."],
              [7, "And line seven appends apple to the list of a."],
              [3, "Next word: bean."],
              [5, "Its letter is b. No row for b yet."],
              [6, "So b gets a new empty list."],
              [7, "And bean goes in."],
            ],
            title: "A new letter gets an empty list",
            body: `For a letter that is not a key yet, line 6 adds a row with an **empty list**. Then line 7 appends the word to the list of its letter.

\`groups[first]\` gives the list itself, so \`append\` changes the list inside the dict.`,
            python: "`key not in d` checks the keys. `d[key].append(x)` changes the list stored at that key.",
          },
          {
            after: 7,
            nth: 2,
            tag: "surprise",
            label: "Old letter",
            sayAsk: "The next word is avocado. Its letter, a, is already a key. What happens to it? One: it joins apple in the list of a. Two: a gets a new empty list, and apple is lost. Or three: a key error?",
            sayAnswer: "It joins apple. Line five sees that a is already a key, so line six is skipped. Line seven appends avocado to the list that's already there.",
            say: [
              [3, "The next word is avocado."],
              [4, "Its first letter is a."],
              [5, "Is a not in groups? It is in groups, so line six is skipped."],
              [7, "Line seven appends avocado to the list of a."],
              [3, "Next comes corn."],
              [6, "C is new, so it gets an empty list."],
              [7, "And corn goes in."],
              [3, "The last word, banana."],
              [7, "B is already there, so banana joins bean."],
            ],
            title: "An old letter keeps its list",
            ask: {
              question: "Next is `\"avocado\"`. Its letter `\"a\"` is already a key. What happens?",
              options: ["It joins apple in the list of a", "a gets a new empty list; apple is lost", "KeyError"],
              answer: 0,
              explain: "Line 5 sees that \"a\" is a key, so line 6 is skipped. Line 7 appends to the list that is already there.",
            },
            body: `The \`if\` on line 5 protects the old list. Without it, line 6 would give \`"a"\` a **new** empty list, and apple would be lost.

\`groups.setdefault(first, []).append(w)\` does lines 5 to 7 in one line.`,
            key: "Check the key first; then add to the list that is already there.",
          },
          {
            after: 3,
            nth: 6,
            tag: "flow",
            label: "Print rows",
            say: [
              [8, "The words are done. Line eight loops over the rows with items. Each row gives a letter and its list."],
              [9, "Letter a: apple and avocado."],
              [8, "Next row."],
              [9, "Letter b: bean and banana."],
              [8, "And the last row."],
              [9, "Letter c: corn."],
            ],
            title: "Loop over the rows",
            body: `\`groups.items()\` gives each row as a pair: a key and its value. \`letter, items\` unpacks the pair.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Three groups: a, b and c, each with its words, in the order they first came.",
              "A dictionary of lists is a very common shape. Check the key, give a new key an empty list, then append.",
            ],
            title: "Three groups",
            body: `\`groups\` is \`{'a': ['apple', 'avocado'], 'b': ['bean', 'banana'], 'c': ['corn']}\`.

\`collections.defaultdict(list)\` makes the empty list for you.`,
          },
        ],
        takeaways: [
          "A dict can hold a list as the value of each key",
          "Check `key not in d` before you give a new key an empty list",
          "`d.items()` gives each row as a key and its value",
        ],
      },
    ],
  },
  {
    id: "counting-with-a-dict",
    level: 2,
    title: "Counting with a dict",
    summary: "`counts[w] = counts.get(w, 0) + 1` counts how many times each thing appears.",
    hook: `How many times does each word appear in a sentence? A \`dict\` answers it in one line:

- the **key** is the word,
- the **value** is how many times you have seen it so far.

The trick is \`counts.get(w, 0)\`: it gives the count so far, or \`0\` for a word you have not seen yet. Watch the counts grow, then find the winner.`,
    code: `text = "red blue red green blue red"
counts = {}
for w in text.split():
    counts[w] = counts.get(w, 0) + 1
print(counts)
best = None
for w in counts:
    if best is None or counts[w] > counts[best]:
        best = w
print(best, counts[best])
`,
    expect: { stdout: "{'red': 3, 'blue': 2, 'green': 1}\nred 3\n", error: null },
    predict: {
      question: "What does line 5, `print(counts)`, print?",
      options: [
        "`{'red': 3, 'blue': 2, 'green': 1}`",
        "`{'red': 1, 'blue': 1, 'green': 1}`",
        "`['red', 'blue', 'green']`",
      ],
      answer: 0,
      explain: "Each word adds 1 to its own count. `red` appears three times, `blue` two times and `green` one time.",
    },
    minutes: 8,
    goals: [
      "Count things with `counts[w] = counts.get(w, 0) + 1`",
      "Know why `get` with a default of `0` works for a new key",
      "Loop over a dict to find the key with the biggest value",
    ],
    glossary: [
      ["Counter dict", "`counts`: word → how many times"],
      ["Safe look-up", "`counts.get(w, 0)`: the value, or 0"],
      ["Best so far", "`best`: the key with the top count yet"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "A short sentence with six words. Some words come more than one time. We want to know how many times each one appears.",
          [1, "Line one stores the sentence in text."],
          [2, "Line two makes an empty dict, counts. It will hold one row for each word."],
          [3, "Line three splits the sentence into words, and walks through them one by one."],
        ],
        title: "Six words, one empty dict",
        body: `\`text.split()\` cuts the sentence at the spaces and gives a list of six words.
\`counts\` starts empty: no word has been seen yet.`,
      },
      {
        after: 3,
        tag: "concept",
        label: "get with 0",
        sayAsk: "The first word is red, and counts is still empty. Line four calls get, with red and zero. What does it give back? One: zero. Two: a key error. Or three: None?",
        sayAnswer: "It gives zero. Get looks for the key red, does not find it, and gives back the default, zero. Then plus one makes one.",
        say: [
          [4, "Line four is the counter line. It reads the old count, adds one, and stores the new count under the same word."],
          [3, "Now the next word: blue."],
          [4, "Blue is new too, so get gives zero, and blue gets a count of one."],
          [3, "The third word is red again."],
          [4, "This time get finds red, with one. One plus one is two."],
        ],
        title: "`get` gives 0 for a new word",
        ask: {
          question: "`counts` is empty. What does `counts.get('red', 0)` give?",
          options: ["`0`", "A `KeyError`", "`None`"],
          answer: 0,
          explain: "`get` does not fail for a missing key. It gives back the default, the second argument: `0`.",
        },
        body: `\`counts.get(w, 0)\` gives the value of \`w\` if the key is there, and \`0\` if it is not.

So one line works for a new word **and** for a word you have seen before.`,
        python: "`dict.get(key, default)` returns `default` when `key` is missing. It never raises `KeyError`.",
      },
      {
        after: 4,
        nth: 3,
        tag: "flow",
        label: "Counts grow",
        say: [
          [3, "The loop goes on with the fourth word."],
          [4, "Green. A new key, with a count of one."],
          [3, "Then blue again."],
          [4, "Blue goes from one to two."],
          [3, "And the last word, red."],
          [4, "Red goes up to three."],
          [5, "The loop is done. Line five prints the whole dict."],
        ],
        title: "One row for each word",
        body: `Watch the dict on the stage. A new word adds a row with \`1\`. A word seen before adds \`1\` to its own row.

The keys keep the order in which each word was first seen.`,
        key: "`counts[w] = counts.get(w, 0) + 1` counts anything: new keys start at 0.",
      },
      {
        after: 5,
        tag: "concept",
        label: "Find the max",
        say: [
          "Red three, blue two, green one. Now, which word wins? The program walks the dict and keeps the best word so far.",
          [6, "Line six sets best to None. No word has been checked yet."],
          [7, "Line seven loops over the dict. A loop over a dict gives its keys."],
          [8, "The first key is red. Best is None, so the test is true."],
          [9, "Line nine makes red the best word so far."],
        ],
        title: "Keep the best key so far",
        body: `A loop over a dict gives its **keys**: \`red\`, \`blue\`, \`green\`.

\`best\` starts as \`None\`. The first key always wins the test, because \`best is None\`.`,
      },
      {
        after: 9,
        tag: "surprise",
        label: "Bigger only",
        sayAsk: "The next key is blue, with a count of two. Best is red, with three. Does best change? One: no, two is not bigger than three. Two: yes, the last key always wins. Or three: yes, because blue is a new key?",
        sayAnswer: "No. Line eight compares the count of blue with the count of red. Two is not bigger than three, so best stays red.",
        say: [
          [7, "The loop goes to the next key."],
          [8, "Blue has two. Is two bigger than three?"],
          [7, "No, so best stays red. Now the last key, green."],
          [8, "Green has one. Not bigger either."],
          [10, "The loop is done. Line ten prints the best word and its count."],
        ],
        title: "Only a bigger count wins",
        ask: {
          question: "`blue` has 2 and `best` is `red` with 3. Does `best` change?",
          options: ["No: 2 is not bigger than 3", "Yes: the last key always wins", "Yes: `blue` is a new key"],
          answer: 0,
          explain: "Line 8 changes `best` only when the count is bigger than the count of `best`.",
        },
        body: `Line 8 compares \`counts[w]\` with \`counts[best]\`. Only a **bigger** count changes \`best\`.

For a tie, the first word stays, because \`>\` is not true for equal counts.`,
        python: "`max(counts, key=counts.get)` does the same search in one line.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Two lines of output. The dict with every count, and then the winner: red, with three.",
          "So: get with a default of zero lets one line count new words and old words. Next, the pitfall tab shows what goes wrong without get.",
        ],
        title: "Every count, and the winner",
        body: `The dict holds every count. The second loop found the key with the biggest value.

Open **The pitfall** above to see what happens when you skip \`get\`.`,
      },
    ],
    takeaways: [
      "`counts[w] = counts.get(w, 0) + 1` counts each item, new or old",
      "`get(key, 0)` gives 0 for a missing key, with no error",
      "A loop over a dict gives its keys; keep the best one so far",
    ],
    tweak: {
      task: "Change the sentence on line 1 to `\"up down up down down\"`.",
      goal: { stdout: "{'up': 2, 'down': 3}\ndown 3\n", error: null },
      goalText: "Prints `{'up': 2, 'down': 3}`, then `down 3`",
      hint: "Only line 1 changes. The counter line works for any words.",
      solution: `text = "up down up down down"
counts = {}
for w in text.split():
    counts[w] = counts.get(w, 0) + 1
print(counts)
best = None
for w in counts:
    if best is None or counts[w] > counts[best]:
        best = w
print(best, counts[best])
`,
    },
    check: [
      {
        question: "`d = {}`. What does `d.get('x', 0)` give?",
        options: ["`0`", "A `KeyError`", "`'x'`"],
        answer: 0,
        explain: "The key is missing, so `get` gives back the default, `0`.",
      },
      {
        question: "`counts = {'a': 2}`. After `counts['a'] = counts.get('a', 0) + 1`, what is `counts`?",
        options: ["`{'a': 3}`", "`{'a': 1}`", "`{'a': 2, 'a': 1}`"],
        answer: 0,
        explain: "`get` finds `2`, adds 1, and stores `3` under the same key. A key appears only one time in a dict.",
      },
      {
        question: "`for k in counts:` loops over what?",
        options: ["The keys", "The values", "The `(key, value)` pairs"],
        answer: 0,
        explain: "A loop over a dict gives its keys. Use `counts.items()` for the pairs.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The count that was never there",
        intro: "`counts[w] += 1` looks shorter, but it reads `counts[w]` first. For a word that is not in the dict yet, there is nothing to read.",
        code: `text = "red blue red"
counts = {}
for w in text.split():
    counts[w] += 1
print(counts)
`,
        expect: { stdout: "", error: "KeyError" },
        goals: [
          "See why `counts[w] += 1` fails on a new key",
          "Read a `KeyError` and find the missing key",
          "Fix it with `get(w, 0)`",
        ],
        glossary: [
          ["Add to", "`counts[w] += 1`: read, add 1, store"],
          ["Missing key", "`KeyError: 'red'`"],
          ["Safe look-up", "`counts.get(w, 0)`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three words this time. The program wants to count them, with a shorter line.",
              [1, "Line one stores the sentence."],
              [2, "Line two makes an empty dict for the counts."],
              [3, "Line three gets the first word: red."],
            ],
            title: "A shorter counter line",
            body: `Line 4 uses \`+=\` to add 1 to the count of the word.

It looks fine. But \`counts\` is empty.`,
          },
          {
            after: 3,
            tag: "concept",
            label: "The bug line",
            sayAsk: "Line four adds one to the count of red. But counts is empty. What happens? One: red gets a count of one. Two: a key error. Or three: red gets a count of zero?",
            sayAnswer: "A key error. Plus equals must first read the old count of red, and there is no key red in the dict.",
            say: [
              [4, "Line four looks like it adds one to red. But first, it must read the count that is there now."],
            ],
            title: "`+=` reads before it writes",
            ask: {
              question: "`counts` is empty. What does `counts['red'] += 1` do?",
              options: ["`red` gets the count 1", "It raises a `KeyError`", "`red` gets the count 0"],
              answer: 1,
              explain: "`counts['red'] += 1` means `counts['red'] = counts['red'] + 1`. The right side reads `counts['red']`, and the key is not there.",
            },
            body: `\`counts[w] += 1\` is short for \`counts[w] = counts[w] + 1\`.

Python runs the right side first, so it must **read** \`counts['red']\` before it can store anything.`,
          },
          {
            after: 4,
            tag: "surprise",
            label: "KeyError",
            say: [
              [4, "There it is. The look-up for red fails, on the very first word."],
            ],
            title: "The first word stops the program",
            body: `The dict has no key \`'red'\`, so the read fails. The loop never gets to the second word, and line 5 never runs.`,
            key: "`d[k] += 1` needs the key to be there already.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Key error, red. In plain words: you asked the dict for red, and it has no row for red.",
              "The fix: read the old count with get, and a default of zero. Then a new word starts at zero, and plus one makes one.",
            ],
            title: "KeyError: 'red'",
            body: `\`KeyError: 'red'\`: the program asked for a key that is not in the dict.

Write \`counts[w] = counts.get(w, 0) + 1\` instead. You can also check first with \`if w not in counts:\`, or use \`collections.Counter\`.`,
          },
        ],
        takeaways: [
          "`d[k] += 1` reads `d[k]` first, so a new key raises `KeyError`",
          "`d.get(k, 0) + 1` works for a new key and for an old one",
          "The error names the missing key: `KeyError: 'red'`",
        ],
        fix: {
          task: "Change line 4 so that each word is counted, new or not.",
          goal: { stdout: "{'red': 2, 'blue': 1}\n", error: null },
          goalText: "Prints `{'red': 2, 'blue': 1}`",
          hint: "Read the old count with `counts.get(w, 0)`, then add 1.",
          solution: `text = "red blue red"
counts = {}
for w in text.split():
    counts[w] = counts.get(w, 0) + 1
print(counts)
`,
        },
      },
      {
        kind: "deeper",
        title: "Log levels",
        intro: "A real job: count the levels in a small server log, then print them from the most common to the least. The counter line is the same; `sorted()` with a **key** puts the rows in order.",
        code: `log = [
    "INFO server started",
    "WARN disk almost full",
    "INFO user ana logged in",
    "ERROR disk full",
    "INFO user ben logged in",
    "WARN slow reply",
]
counts = {}
for entry in log:
    level = entry.split()[0]
    counts[level] = counts.get(level, 0) + 1

def by_count(pair):
    return pair[1]

for level, n in sorted(counts.items(), key=by_count, reverse=True):
    print(level, n)
`,
        expect: { stdout: "INFO 3\nWARN 2\nERROR 1\n", error: null },
        goals: [
          "Count a field of each line with the counter pattern",
          "Sort the rows of a dict by value with `sorted(counts.items(), key=...)`",
          "Print from the most common to the least with `reverse=True`",
        ],
        glossary: [
          ["First word", "`entry.split()[0]`: the level"],
          ["Rows", "`counts.items()`: (key, value) pairs"],
          ["Sort key", "`key=by_count`: sort by the count"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Six lines from a server log. Each line starts with its level: info, warn or error.",
              [1, "Lines one to eight make the list of log lines."],
              [9, "Line nine makes an empty dict for the counts."],
              [10, "Line ten walks through the log, one entry at a time."],
            ],
            title: "Six log lines",
            body: `Each entry starts with a level: \`INFO\`, \`WARN\` or \`ERROR\`. We want to know how many of each, with the most common first.`,
          },
          {
            after: 10,
            tag: "flow",
            label: "Count levels",
            say: [
              [11, "Line eleven splits the entry into words and takes the first one: info."],
              [12, "Line twelve is the counter line. Info is new, so it starts at one."],
              [10, "The next entry."],
              [12, "Warn, a new key, with one."],
              [11, "The third entry is info again."],
              [12, "Info goes up to two."],
              [11, "Then error."],
              [12, "Error starts at one. The last two entries add one more info and one more warn."],
              [14, "The loop is done. Line fourteen defines by count, a small function for the sort."],
            ],
            title: "The same counter line",
            body: `\`entry.split()[0]\` is the first word of the line: the level.

Then \`counts[level] = counts.get(level, 0) + 1\`, the same line as in the lesson. Only the thing we count is different.`,
          },
          {
            after: 14,
            tag: "concept",
            label: "Sort by count",
            sayAsk: "Sorted gets the rows of the dict, with by count as the key, and reverse true. Which level comes first? One: info, the biggest count. Two: error, because E comes first in A to Z order. Or three: info, because it was first in the dict?",
            sayAnswer: "Info, because it has the biggest count. The key makes sorted compare the counts, not the names, and reverse puts the biggest first.",
            say: [
              [17, "Line seventeen sorts the rows of the dict. Each row is a pair: a level and its count."],
              [15, "Sorted calls by count for the first pair, info and three. It gives back three."],
              [14, "Then it calls by count for warn."],
              [15, "That gives two."],
              [14, "And for error."],
              [15, "That gives one. Now sorted compares only these counts."],
            ],
            title: "Sort the rows by their count",
            ask: {
              question: "With `key=by_count, reverse=True`, which level comes first?",
              options: ["`INFO`: the biggest count", "`ERROR`: E comes first from A to Z", "`INFO`: it was first in the dict"],
              answer: 0,
              explain: "`by_count` gives the count of each pair, so `sorted()` compares counts. `reverse=True` puts the biggest first.",
            },
            body: `\`counts.items()\` gives the rows as pairs: \`('INFO', 3)\`, \`('WARN', 2)\`, \`('ERROR', 1)\`.

\`by_count\` returns \`pair[1]\`, the count. Without a key, \`sorted()\` would compare the names.`,
            python: "`sorted(d.items(), key=lambda kv: kv[1], reverse=True)` is the common one-line form.",
          },
          {
            after: 15,
            nth: 6,
            tag: "flow",
            label: "Print rows",
            say: [
              [18, "The loop unpacks each pair into level and n. First: info, three."],
              [17, "The next pair."],
              [18, "Warn, two."],
              [17, "And the last pair."],
              [18, "Error, one."],
            ],
            title: "Most common first",
            body: `The loop unpacks each pair into \`level\` and \`n\`, and prints one row for each level.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Info three, warn two, error one. The most common level comes first.",
              "Count with get, then sort the rows by their count. Python also has a shortcut for this job: Counter, in the collections module.",
            ],
            title: "A count report",
            body: `Count with the counter line, then sort \`counts.items()\` by the count.

The shortcut: \`collections.Counter(levels).most_common()\` counts and sorts in one call. Now you know what it does inside.`,
          },
        ],
        takeaways: [
          "The counter line works for any field you pull out of a line",
          "`sorted(d.items(), key=..., reverse=True)` lists the rows from the biggest value",
          "`collections.Counter` is the shortcut for the same job",
        ],
      },
    ],
  },
  {
    id: "list-comprehensions",
    level: 2,
    title: "List comprehensions",
    summary: "One line that loops, filters and builds a new list.",
    hook: `A list comprehension is a short way to write a common loop: start empty, loop, filter, append.

The first part of this program is the long loop. Watch it build the list. The last line does the same work in one expression.`,
    code: `nums = [1, 2, 3, 4, 5, 6]
evens = []
for n in nums:
    if n % 2 == 0:
        evens.append(n * n)

short = [n * n for n in nums if n % 2 == 0]
print(evens, short)
`,
    expect: { stdout: "[4, 16, 36] [4, 16, 36]\n", error: null },
    predict: {
      question: "What does the comprehension on line 7 make?",
      options: ["[4, 16, 36]", "[1, 9, 25]", "[2, 4, 6]"],
      answer: 0,
      explain: "It keeps the even numbers (2, 4, 6) and squares them: 4, 16, 36. It is the same as the loop above it.",
    },
    minutes: 8,
    goals: ["Watch a loop build a list, item by item", "Read the three parts of a comprehension", "See that a comprehension makes a new list"],
    glossary: [
      ["Basket", "an empty list that the loop fills: `evens = []`"],
      ["Filter", "the `if` part: which items go in"],
      ["Recipe", "the first part, `n * n`: what goes in"],
      ["One-liner", "a list comprehension"],
    ],
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Here's a job that comes up all the time. Go through a list, keep some of the items, and change them on the way.",
          [1, "Line one makes the numbers one to six. First, we'll do the job the long way, with a loop. Then line seven does it in one line."],
        ],
        title: "The same job, two ways",
        body: `Lines 2 to 5 keep the even numbers and square them, with a loop. Line 7 does the same job in one expression.`,
      },
      {
        after: 2,
        tag: "concept",
        label: "The long way",
        say: [
          "On the stage, nums points to six numbers, and evens points to an empty list. That's our basket.",
          [3, "Line three starts the loop. The name n takes the first number, one."],
          [4, "Line four asks: is one even? The remainder after dividing by two is one, so no. The body is skipped."],
          [3, "Back to line three. Now n is two."],
          [4, "Is two even? Yes, this time."],
          [5, "So line five runs. Two times two is four, and four goes into the basket."],
        ],
        title: "Start empty, loop, test, append",
        body: `\`evens\` starts as an empty list. For each number, line 4 tests if it is even. Only then does line 5 append its square.`,
        python: "`n % 2 == 0` is `True` for an even number. `evens.append(n * n)` adds the square at the end of the list.",
      },
      {
        after: 5,
        tag: "flow",
        label: "Filter",
        sayAsk: "Next, n becomes three. What does the loop do with it? One: it adds nine. Two: it skips line five. Or three: it stops the loop?",
        sayAnswer: "It skips line five. Three is odd, so the if test is false, and the loop simply moves on to four.",
        say: [
          "Look at evens. It holds a four now.",
          [3, "Line three gives n the next number, three."],
          [4, "Three is odd, so line four skips the body."],
          [3, "Then n becomes four."],
          [4, "Four is even."],
          [5, "So line five adds four times four, sixteen."],
        ],
        title: "The `if` is a filter",
        ask: {
          question: "Next, `n` is 3. What does the loop do with it?",
          options: ["Appends 9", "Skips line 5", "Stops the loop"],
          answer: 1,
          explain: "`3 % 2` is 1, so the `if` test is False. Line 5 does not run, and the loop goes on with 4.",
        },
        body: `Odd numbers fail the test on line 4, so line 5 does not run for them. The \`if\` decides **which** items go in.`,
        key: "The `if` decides which items go in. `n * n` decides what goes in.",
      },
      {
        after: 5,
        nth: 2,
        tag: "flow",
        label: "Last rounds",
        say: [
          "Sixteen is in the basket.",
          [3, "Now n is five."],
          [4, "Odd, so skip."],
          [3, "And n is six, the last number."],
          [5, "Six is even. Line five adds thirty six."],
          [3, "Back on line three, there are no numbers left, so the loop ends. Evens holds four, sixteen and thirty six."],
        ],
        title: "The loop ends",
        body: `5 is skipped and 6 goes in as 36. When \`nums\` has no more items, the loop ends.

\`evens\` is \`[4, 16, 36]\`.`,
      },
      {
        after: 3,
        nth: 7,
        tag: "concept",
        label: "One line",
        sayAsk: "When line seven is done, what is short? One: the very same list as evens. Two: a new list with the same items. Or three: the even numbers two, four and six?",
        sayAnswer: "A new list with the same items. A comprehension always builds a fresh list. It just happens to hold four, sixteen and thirty six, like evens.",
        say: [
          "Now look at line seven. It does the whole job in one expression. Read it in three parts.",
          "First, what goes in: n times n. Then the loop: for n in nums. And last, the filter: if n is even.",
          [7, "Python runs that loop inside this one line. So the highlight stays on line seven while it works through the numbers."],
        ],
        title: "The loop in one line",
        ask: {
          question: "When line 7 is done, what is `short`?",
          options: ["The same list as `evens`", "A new list with the same items", "The even numbers 2, 4, 6"],
          answer: 1,
          explain: "A comprehension always builds a NEW list. It has the same items as `evens`, but it is a different object.",
        },
        body: `\`[n * n for n in nums if n % 2 == 0]\` has three parts: **what** goes in (\`n * n\`), the **loop** (\`for n in nums\`) and the **filter** (\`if n % 2 == 0\`).

It is the loop of lines 2 to 5, in one expression.`,
        python: "A list comprehension: `[expression for name in items if test]`.",
      },
      {
        after: 7,
        nth: 3,
        tag: "surprise",
        label: "A new list",
        say: [
          "Still on line seven, still looping, one number at a time.",
          [8, "And now the line is done. A new arrow appears, from short to a brand new list: four, sixteen, thirty six. Two lists on the stage, with the same items."],
        ],
        title: "`short` is a new list",
        body: `When line 7 ends, \`short\` points to a **new** list. It has the same items as \`evens\`, but it is a different object.`,
        key: "A comprehension always makes a new list.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Line eight prints both lists, and they match: four, sixteen, thirty six, twice.",
          "Four lines of loop, or one line of comprehension. Same job, same answer.",
          "Read it like a sentence: n times n, for each n in nums, if n is even.",
        ],
        title: "Same job, same answer",
        body: `Both lists are \`[4, 16, 36]\`. The loop and the comprehension do the same work. The comprehension is shorter and makes the new list in one step.`,
      },
    ],
    takeaways: [
      "A comprehension is the loop: start empty, loop, test, append",
      "`[what for n in items if test]`: the `if` filters, the first part builds",
      "A comprehension always makes a new list",
    ],
    notes: {
      5: "One more item in `evens`. The loop body runs only for even numbers.",
      7: "The whole loop runs inside this one line, so the step stays on line 7. When the line ends, `short` points to a NEW list.",
    },
    tweak: {
      task: "Write one comprehension that makes the lengths of the words in `[\"hi\", \"hello\", \"hey\"]`.",
      goalText: "Prints [2, 5, 3]",
      goal: { stdout: "[2, 5, 3]\n" },
      hint: "`[len(w) for w in words]`",
      solution: `words = ["hi", "hello", "hey"]
print([len(w) for w in words])
`,
    },
    check: [
      {
        question: "In `[f(x) for x in xs if g(x)]`, which part filters?",
        options: ["`f(x)`", "`if g(x)`", "`for x in xs`"],
        answer: 1,
        explain: "The `if` part decides which items go in. The first part decides what goes in.",
      },
      {
        question: "What does `{w: len(w) for w in [\"a\", \"bb\"]}` make?",
        options: ["A set", "A dict {'a': 1, 'bb': 2}", "A list of pairs"],
        answer: 1,
        explain: "With `key: value` in braces, it is a dict comprehension.",
      },
    ],
    samples: [
      {
        kind: "pitfall",
        title: "The loop that changes nothing",
        intro: "To double every price, the loop sets `p = p * 2`. It runs three times, and the list does not change at all. Watch the name `p`.",
        code: `prices = [10, 20, 30]
for p in prices:
    p = p * 2
print(prices)
`,
        expect: { stdout: "[10, 20, 30]\n", error: null },
        goals: [
          "See that the loop name is not a slot of the list",
          "Watch `p = p * 2` move a name, not change a slot",
          "Build the new list with a comprehension",
        ],
        glossary: [
          ["Loop name", "`p`: a name for one item at a time"],
          ["Slot", "one item place in the list"],
          ["One-liner", "a list comprehension: `[p * 2 for p in prices]`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Prices go up: every price should double. A loop over the list looks like the obvious way.",
              [1, "Line one makes the prices: ten, twenty, thirty."],
              [2, "Line two starts the loop. The name p gets the first price, ten."],
            ],
            title: "Double every price",
            body: `The loop gives \`p\` each price in turn, and line 3 doubles \`p\`.

The goal: \`prices\` becomes \`[20, 40, 60]\`. Watch the list.`,
          },
          {
            after: 2,
            tag: "concept",
            label: "p = p * 2",
            sayAsk: "Line three runs p gets p times two. What changes? One: only the name p, the list stays the same. Two: slot zero of prices becomes twenty. Or three: both?",
            sayAnswer: "Only the name p. Times two makes a new number, twenty, and the equals sign moves the tag p onto it. The slot of the list still points to ten.",
            say: [
              "On the stage, p and slot zero of the list both point to ten. The loop just pinned the name p on the item.",
              [3, "Line three doubles p."],
            ],
            title: "A name, not a slot",
            ask: {
              question: "Line 3 runs `p = p * 2`. What changes?",
              options: ["Only the name `p`", "Slot 0 of `prices` becomes 20", "Both"],
              answer: 0,
              explain: "`p * 2` makes a new number, 20. `p = ...` moves the name `p` to it. Slot 0 still points to 10.",
            },
            body: `\`p\` is a **name** for the item, like any other name. It is not the slot of the list.

\`p = p * 2\` makes a new number and moves the tag \`p\` to it.`,
          },
          {
            after: 3,
            tag: "surprise",
            label: "List the same",
            say: [
              "Look: p points to twenty, but slot zero still points to ten. Numbers never change in place, and nobody wrote to the slot.",
              [2, "The loop gives p the next price, twenty."],
              [3, "Line three makes forty, and moves p onto it. The list doesn't notice."],
              [2, "Then thirty."],
              [3, "Sixty, for p only."],
            ],
            title: "`p` moves, the list stays",
            body: `Each round, \`p\` gets the next item and then moves to a new, doubled number. No line writes to a slot of \`prices\`.`,
            key: "Assigning to the loop name never changes the list.",
          },
          {
            after: 2,
            nth: 4,
            tag: "flow",
            label: "Loop ends",
            say: [
              "No prices left, so the loop ends. The last doubled number, sixty, is only on the name p.",
              [4, "Line four prints prices."],
            ],
            title: "Three rounds, no change",
            body: `The loop ran three times. \`prices\` is still \`[10, 20, 30]\`.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Ten, twenty, thirty. Not one price changed.",
              "The fix: build a new list, with a comprehension. Prices gets a list of p times two, for p in prices.",
              "Or write to the slots by index, with enumerate. But the comprehension is the clear one.",
            ],
            title: "[10, 20, 30]: nothing changed",
            body: `To change the prices, build a **new** list:
- \`prices = [p * 2 for p in prices]\`, or
- write each slot: \`for i, p in enumerate(prices): prices[i] = p * 2\`.`,
          },
        ],
        takeaways: [
          "The loop name points to an item; it is not a slot of the list",
          "`p = p * 2` moves the name `p` and leaves the list alone",
          "`[p * 2 for p in prices]` builds the changed list in one line",
        ],
        fix: {
          task: "Make `prices` the doubled prices. Replace the loop with one list comprehension.",
          goal: { stdout: "[20, 40, 60]\n", error: null },
          goalText: "Prints `[20, 40, 60]`",
          hint: "`prices = [p * 2 for p in prices]`",
          solution: `prices = [10, 20, 30]
prices = [p * 2 for p in prices]
print(prices)
`,
        },
      },
      {
        kind: "deeper",
        title: "A class report",
        intro: "Real data often comes as pairs. A comprehension can **unpack** each pair, filter it, and even build a dict: `{key: value for ...}`.",
        code: `results = [("ana", 82), ("bo", 45), ("cy", 91), ("dee", 58)]

def label(score):
    return "pass" if score >= 50 else "retry"

passed = [name for name, score in results if score >= 50]
report = {name: label(score) for name, score in results}
print(passed)
print(report)
`,
        expect: {
          stdout: "['ana', 'cy', 'dee']\n{'ana': 'pass', 'bo': 'retry', 'cy': 'pass', 'dee': 'pass'}\n",
          error: null,
        },
        goals: [
          "Unpack pairs in the loop part of a comprehension",
          "Keep only some items with the `if` part",
          "Build a dict with a dict comprehension",
        ],
        glossary: [
          ["Pair", "a tuple: `(name, score)`"],
          ["Filter", "the `if` part: which items go in"],
          ["Dict one-liner", "a dict comprehension: `{key: value for ...}`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Four students and their scores, as pairs. We want two things: the names that passed, and a report for everyone.",
              [1, "Line one makes the list of pairs."],
              [3, "Line three defines label. It turns a score into pass or retry."],
              [6, "Line six is the first comprehension."],
            ],
            title: "Scores as pairs",
            body: `Each item of \`results\` is a pair: \`(name, score)\`. A pass is 50 or more.`,
          },
          {
            after: 6,
            tag: "concept",
            label: "Unpack, filter",
            say: [
              [6, "Read it in parts. For name, score in results: each pair unpacks into two names. If score is at least fifty: the filter. And name, in front: what goes in. The highlight stays on line six while it walks the pairs."],
            ],
            title: "Unpack and filter in one line",
            body: `\`[name for name, score in results if score >= 50]\`:
- the loop part unpacks each pair into \`name\` and \`score\`,
- the \`if\` keeps the pairs with 50 or more,
- \`name\` in front: only the name goes in.`,
            python: "The loop part of a comprehension can unpack, like a `for` loop: `for name, score in results`.",
          },
          {
            after: 6,
            nth: 5,
            tag: "surprise",
            label: "Dict too",
            sayAsk: "Line seven uses curly braces, with name, colon, label of score. What does it build? One: a set of names. Two: a dictionary from each name to its label. Or three: a list of pairs?",
            sayAnswer: "A dictionary. With a key, a colon and a value in curly braces, it's a dict comprehension. Each name becomes a key, and its label becomes the value.",
            say: [
              "Passed is done: ana, cy and dee. Bo was filtered out.",
              [7, "Line seven builds the report. It calls label for each student, with no filter this time."],
              [4, "The first call gets ana's score, eighty two. That's at least fifty, so label gives back pass."],
              [7, "Back in the comprehension, the row ana, pass goes in."],
              [4, "Now bo, with forty five. Not enough, so the label is retry."],
            ],
            title: "A dict comprehension",
            ask: {
              question: "Line 7 is `{name: label(score) for name, score in results}`. What does it build?",
              options: ["A set of names", "A dict from each name to its label", "A list of pairs"],
              answer: 1,
              explain: "`key: value` in braces makes a dict comprehension. Each name is a key; its label is the value.",
            },
            body: `With \`key: value\` in braces, a comprehension builds a **dict**. The value part can call a function: \`label(score)\`.

Watch the stack: \`label\` runs one time for each student.`,
            key: "`[x for ...]` builds a list; `{k: v for ...}` builds a dict.",
          },
          {
            after: 4,
            nth: 4,
            tag: "flow",
            label: "The report",
            say: [
              [7, "Bo's row goes in, with retry."],
              [4, "Cy has ninety one: pass."],
              [7, "Then dee."],
              [4, "Fifty eight is at least fifty, so dee passes too."],
              [7, "The last row goes in, and the dictionary is done."],
              [8, "Line eight prints the names that passed."],
              [9, "And line nine prints the report."],
            ],
            title: "One row for each student",
            body: `The dict comprehension has no \`if\`, so every student gets a row. The filter of line 6 left bo out of \`passed\` only.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Passed: ana, cy and dee. The report: everyone, with pass or retry.",
              "One line to filter the names, one line to build a dictionary. Unpacking, filtering and building, all in comprehensions.",
            ],
            title: "A list and a dict, two lines",
            body: `\`passed\` is a filtered list of names. \`report\` is a dict with a row for every student.

Each comprehension replaced a loop of three or four lines.`,
          },
        ],
        takeaways: [
          "The loop part of a comprehension can unpack pairs: `for name, score in results`",
          "The `if` part filters; the front part decides what goes in",
          "`{key: value for ...}` builds a dict",
        ],
      },
    ],
  },
];
