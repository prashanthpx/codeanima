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
  },
];
