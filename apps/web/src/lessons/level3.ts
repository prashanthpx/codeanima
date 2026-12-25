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
    samples: [
      {
        kind: "pitfall",
        title: "Print is not return",
        intro: "`area` shows the right numbers on the screen, so it looks done. But it **prints** its result instead of **returning** it. Watch what each call hands back to line 5.",
        code: `def area(w, h):
    result = w * h
    print(result)

total = area(3, 4) + area(2, 5)
print(total)
`,
        expect: { stdout: "12\n10\n", error: "TypeError" },
        goals: ["See the difference between `print` and `return`", "Find out what a function with no `return` hands back", "Read the error that it causes on the caller's line"],
        glossary: [
          ["Show on screen", "`print(result)`: text for the person, not a value for the code"],
          ["Hand back", "`return result`: the value goes to the caller"],
          ["Nothing back", "`None`: what a function without `return` gives"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A small function to work out the area of a rectangle. We want to add two areas together.",
              [1, "Line one defines area. It takes a width and a height. Look at its last line: it prints the result."],
            ],
            title: "Two areas, one total",
            body: `\`area\` multiplies \`w\` by \`h\` and prints the result. Line 5 calls it two times and adds the two answers.

The function has no \`return\` line. Keep that in mind.`,
          },
          {
            after: 1,
            tag: "flow",
            label: "First call",
            say: [
              [5, "Line five calls area with three and four. Python must run that call before it can add anything."],
              [1, "A new frame opens. W is three, and h is four."],
              [2, "Line two multiplies them. Result is twelve."],
              [3, "And line three prints twelve on the screen. It looks like it worked."],
            ],
            title: "12 on the screen",
            body: `The first call opens a frame with \`w = 3\` and \`h = 4\`. Line 2 makes \`result = 12\`, and line 3 prints it.

Printing shows the value to **you**. It does not give it to the code that called.`,
          },
          {
            after: 3,
            tag: "surprise",
            label: "Back to line 5",
            sayAsk: "The body of area is done, and there's no return line. What does this call hand back to line five? One: twelve. Two: None. Or three: the text twelve, as it was printed?",
            sayAnswer: "It hands back None. A function that ends without a return gives None. The twelve was only printed, and it stayed on the screen.",
            say: [
              [3, "The frame closes, and the name result goes with it. What reaches line five is None."],
              [1, "Now the second call: width two, height five."],
              [2, "Result is ten."],
              [3, "Line three prints ten. And again, the call will hand back None."],
            ],
            title: "The call hands back `None`",
            ask: {
              question: "`area(3, 4)` ends with no `return`. What does it hand back to line 5?",
              options: ["`12`", "`None`", "The text \"12\""],
              answer: 1,
              explain: "A function that ends without `return` returns `None`. `print` showed 12, but did not hand it back.",
            },
            body: `The body ends with no \`return\`, so the call returns \`None\`. The 12 went to the screen, not to line 5.

The second call does the same: it prints 10 and returns \`None\`.`,
            key: "A function without `return` hands back `None`, whatever it printed.",
          },
          {
            after: 3,
            nth: 4,
            tag: "concept",
            label: "The crash",
            say: [
              [5, "Back on line five, Python has two answers to add: None, and None. It can't add those, so it stops with an error."],
            ],
            title: "`None + None`",
            body: `Line 5 now runs \`None + None\`. Python cannot add two \`None\` values, and raises a **TypeError**.

The error shows on line 5, but the bug is on line 3.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Type error: unsupported operand types for plus, None type and None type. Line six never runs.",
              "When you see None where you expected a value, look at the function. Does it print the answer instead of returning it?",
              "The right form: return result. Then the caller gets the value, and can print it, add it, or keep it.",
            ],
            title: "TypeError at line 5, bug at line 3",
            body: `\`TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'\`.

Write \`return result\` instead of \`print(result)\`. Let the **caller** decide whether to print the value.`,
            key: "`print` shows a value. `return` hands it back.",
          },
        ],
        takeaways: [
          "`print` shows a value on the screen; only `return` hands it back to the caller",
          "A function with no `return` returns `None`",
          "The error shows up on the caller's line, but the bug is in the function",
        ],
        fix: {
          task: "Change line 3 so that `area` hands its result back. Then line 6 prints the total.",
          goal: { stdout: "22\n", error: null },
          goalText: "Prints `22`",
          hint: "Use `return result` instead of `print(result)`.",
          solution: `def area(w, h):
    result = w * h
    return result

total = area(3, 4) + area(2, 5)
print(total)
`,
        },
      },
      {
        kind: "deeper",
        title: "A receipt: calls inside calls",
        intro: "A real program splits its work into small functions that call each other. Watch the stack grow to **three frames**, and see a default value and a keyword argument at work.",
        code: `def with_tax(price, rate=0.2):
    return price + price * rate

def receipt(items):
    total = 0
    for name, price in items:
        total += with_tax(price)
    return total

cart = [("tea", 5), ("cake", 10)]
print(receipt(cart))
print(with_tax(10, rate=0.1))
`,
        expect: { stdout: "18.0\n11.0\n", error: null },
        goals: [
          "Watch one function call another, with both frames on the stack",
          "See a default value fill in a missing argument",
          "Pass an argument by name: `rate=0.1`",
        ],
        glossary: [
          ["Helper", "a small function that another function calls"],
          ["Default value", "`rate=0.2`: used when the caller gives no rate"],
          ["Keyword argument", "`rate=0.1`: an argument passed by its name"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A tiny shop. Two functions work together to make a receipt.",
              [1, "Line one defines with tax. It takes a price, and a rate. If you give no rate, it uses 0.2, that's twenty percent."],
              [4, "Line four defines receipt. It walks through the items, and asks with tax for each price."],
              [10, "Line ten makes the cart: tea for five, and cake for ten."],
            ],
            title: "Two functions, one receipt",
            body: `\`with_tax\` adds tax to one price. \`receipt\` adds up the taxed prices of a cart.

\`rate=0.2\` is a **default value**: the call can leave the rate out.`,
          },
          {
            after: 10,
            tag: "flow",
            label: "Call in call",
            sayAsk: "Receipt is running, and on line seven it calls with tax. How many frames are on the stack at that moment? One: one frame, because receipt is replaced. Two: two frames. Or three: three frames, the global one, receipt, and with tax?",
            sayAnswer: "Three frames. Receipt does not go away. It waits on line seven, while with tax runs on top of it.",
            say: [
              [11, "Line eleven calls receipt with the cart."],
              [4, "A frame for receipt lands on the stack. Items points to the cart."],
              [5, "Total starts at zero."],
              [6, "The loop takes the first item, and unpacks it: name is tea, price is five."],
              [7, "Line seven calls with tax with the price. Receipt has to wait for the answer."],
              [1, "Look at the stack: a third frame. Price is five, and rate is 0.2, the default, because the call gave no rate."],
              [2, "Five plus five times 0.2. That's six point oh."],
            ],
            title: "Three frames at once",
            ask: {
              question: "On line 7, `receipt` calls `with_tax`. How many frames are on the stack?",
              options: ["One: `receipt` is replaced", "Two", "Three: global, `receipt` and `with_tax`"],
              answer: 2,
              explain: "The caller waits under the new frame. The global frame, `receipt` and `with_tax` are all on the stack.",
            },
            body: `\`receipt\` pauses on line 7 and calls \`with_tax(price)\`. A new frame goes **on top** of it.

The call gives no rate, so \`rate\` gets its default, \`0.2\`.`,
            key: "The caller's frame waits under the frame of the function it called.",
          },
          {
            after: 2,
            tag: "concept",
            label: "Answers back",
            say: [
              [2, "With tax returns six point oh, and its frame closes."],
              [6, "Receipt wakes up on line seven, adds six to total, and the loop takes the cake."],
              [7, "Another call to with tax, this time with ten."],
              [1, "A fresh frame, with its own price, ten. The old price, five, is long gone."],
              [8, "Twelve comes back, total is eighteen, and line eight returns it."],
              [12, "Line eleven prints eighteen point oh. Now line twelve calls with tax on its own."],
            ],
            title: "Each answer goes to its caller",
            body: `Each \`return\` goes to the frame just below: \`with_tax\` hands 6.0 and then 12.0 to \`receipt\`, and \`receipt\` hands 18.0 to line 11.

Every call of \`with_tax\` gets a **new** frame with its own \`price\`.`,
            python: "`price * rate` is a `float`, so the total is `18.0`, not `18`.",
          },
          {
            after: 12,
            tag: "flow",
            label: "By name",
            say: [
              [1, "This call passes rate by its name: rate is 0.1. So the default is not used. The frame shows price ten, rate 0.1."],
              [2, "Ten plus one. Eleven point oh."],
            ],
            title: "A keyword argument",
            body: `\`with_tax(10, rate=0.1)\` passes \`rate\` **by name**. The value from the call wins over the default.

The global frame calls \`with_tax\` directly here, so the stack has only two frames.`,
            python: "Arguments can be passed by position (`10`) or by keyword (`rate=0.1`). A default is used only when the argument is missing.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Two lines: eighteen point oh for the cart, and eleven point oh for one price with a lower tax.",
              "The stack grew to three frames, and every answer went back to the frame that asked for it. That's how bigger programs are built: small functions, calling each other.",
            ],
            title: "18.0 and 11.0",
            body: `\`receipt\` used \`with_tax\` as a helper, and the stack grew to three frames.

The default \`rate=0.2\` filled in the missing argument, and \`rate=0.1\` replaced it.`,
          },
        ],
        takeaways: [
          "When a function calls another, the caller's frame waits under the new one",
          "A default value fills in an argument that the call leaves out",
          "A keyword argument like `rate=0.1` passes a value by its name",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The fix that drops your list",
        intro: "A popular short fix for the trap is `bag = bag or []`. It works for a full bag, but an **empty** list from the caller gets lost. Watch which list the cup goes into.",
        code: `def add_item(item, bag=None):
    bag = bag or []
    bag.append(item)
    return bag

box = ["key"]
add_item("pen", box)
print(box)
mine = []
add_item("cup", mine)
print(mine)
`,
        expect: { stdout: "['key', 'pen']\n[]\n", error: null },
        goals: [
          "See why `bag or []` replaces an empty list",
          "Know which values Python treats as false",
          "Use `if bag is None` to test for a missing argument",
        ],
        glossary: [
          ["Falsy", "a value that counts as false: `None`, `0`, `\"\"`, `[]`"],
          ["Or-default", "`bag or []`: the right side when the left is falsy"],
          ["Missing argument", "`bag is None`: the caller gave no bag"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "This function already uses the safe default, None. But look closely at how it makes the new list.",
              [1, "Line one: add item takes an item, and a bag. If you give no bag, bag is None."],
              [6, "Line six makes a box that holds a key."],
            ],
            title: "A short fix for the trap",
            body: `The default is \`None\`, so the trap of the shared list is gone. Line 2 makes a new list when there is no bag: \`bag = bag or []\`.

It is short. Does it do the same as \`if bag is None\`?`,
          },
          {
            after: 6,
            tag: "flow",
            label: "A full box",
            say: [
              [7, "Line seven adds a pen to the box."],
              [1, "In the new frame, item is pen, and bag points to the box, the very same list."],
              [2, "Line two: bag or a new list. The box holds a key, so it counts as true, and bag keeps pointing to the box."],
              [3, "Line three puts the pen into the box."],
              [8, "Line eight prints the box: key and pen. It works."],
              [9, "Now line nine makes another list, mine. This one is empty."],
            ],
            title: "With a full list, it works",
            body: `\`box\` holds "key", so \`bag or []\` gives \`bag\`: the box itself. The pen goes into the caller's list.

The output is \`['key', 'pen']\`, as expected.`,
          },
          {
            after: 9,
            tag: "surprise",
            label: "An empty box",
            sayAsk: "Line ten passes mine, an empty list. On line two, bag or a new list runs. What does bag point to after it? One: mine, the caller's list. Two: a brand new empty list. Or three: None?",
            sayAnswer: "A brand new empty list. An empty list counts as false, so or skips it and takes the new list on the right. The caller's list is dropped.",
            say: [
              [10, "Line ten adds a cup to mine."],
              [1, "The frame opens. Bag points to mine, the empty list the caller gave."],
              [2, "And now line two runs: bag or a new list."],
            ],
            title: "An empty list counts as false",
            ask: {
              question: "Line 10 passes `mine`, which is `[]`. After line 2, what does `bag` point to?",
              options: ["`mine`, the caller's list", "A new empty list", "`None`"],
              answer: 1,
              explain: "`[]` is falsy, so `bag or []` gives the right side: a new list. `bag` no longer points to `mine`.",
            },
            body: `\`or\` gives the left side when it is **true**, else the right side. An empty list counts as **false**, just like \`None\`.

So \`bag or []\` throws away the caller's empty list and makes a new one.`,
            key: "`x or default` replaces every falsy value, not only `None`.",
          },
          {
            after: 2,
            nth: 2,
            tag: "concept",
            label: "Wrong list",
            say: [
              [3, "Look at the stage: there are two empty lists now. Line three puts the cup into the new one, not into mine."],
              [4, "Line four hands the new list back. But line ten does not keep it, so the cup is lost."],
              [11, "Line eleven prints mine."],
            ],
            title: "The cup goes into the wrong list",
            body: `The cup goes into the **new** list. Line 10 does not store the return value, so that list and the cup are lost.

\`mine\` is still empty.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "An empty list. The cup never reached mine.",
              "Or can't tell a missing bag from an empty bag. Both count as false.",
              "The right test asks exactly one question: is bag None? Write: if bag is None, then bag gets a new empty list.",
            ],
            title: "`[]`: the cup is not in `mine`",
            body: `\`bag or []\` treats an empty list like a missing one. The same goes for \`0\`, \`""\` and \`{}\`.

Test for the missing argument only: \`if bag is None:\`, then \`bag = []\` on the next line.`,
          },
        ],
        takeaways: [
          "`x or default` replaces every falsy value: `None`, `0`, `\"\"`, `[]` and `{}`",
          "An empty list from the caller is a real list: keep it",
          "`if bag is None:` tests for the missing argument and nothing else",
        ],
        fix: {
          task: "Change line 2 so that only a missing bag (`None`) gets a new list. Then the cup goes into `mine`.",
          goal: { stdout: "['key', 'pen']\n['cup']\n", error: null },
          goalText: "Prints `['key', 'pen']`, then `['cup']`",
          hint: "Use `if bag is None:` and make the new list on the next line.",
          solution: `def add_item(item, bag=None):
    if bag is None:
        bag = []
    bag.append(item)
    return bag

box = ["key"]
add_item("pen", box)
print(box)
mine = []
add_item("cup", mine)
print(mine)
`,
        },
      },
      {
        kind: "deeper",
        title: "A shared default on purpose",
        intro: "The rule \"made one time, shared by every call\" can also be used **on purpose**: a dict default that remembers answers between calls. Watch the dict on the function card fill up.",
        code: `def lookup(word, cache={}):
    if word in cache:
        return cache[word] + " (cached)"
    print("working on", word)
    cache[word] = word.upper()
    return cache[word]

print(lookup("tea"))
print(lookup("cake"))
print(lookup("tea"))
print(lookup.__defaults__[0])
`,
        expect: {
          stdout: "working on tea\nTEA\nworking on cake\nCAKE\nTEA (cached)\n{'tea': 'TEA', 'cake': 'CAKE'}\n",
          error: null,
        },
        goals: [
          "Use the shared default as a memory between calls",
          "See where Python keeps the default: `__defaults__`",
          "Know the clearer tools for a cache",
        ],
        glossary: [
          ["Cache", "a dict of answers that were worked out before"],
          ["Function card", "the function object; it keeps `cache` in `__defaults__`"],
          ["Cache hit", "the answer is already in the cache: no work"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Same rule as the lesson: a default is made once. This time, we want that.",
              [1, "Line one defines lookup. Its default cache is an empty dict, made right now, once, and kept on the function card."],
            ],
            title: "A dict that lives on the function",
            body: `\`lookup\` does some work for a word: here, it makes the word upper case. It keeps each answer in \`cache\`.

\`cache={}\` is made **one time**, when \`def\` runs. Every call shares it.`,
          },
          {
            after: 1,
            tag: "flow",
            label: "First word",
            say: [
              [8, "Line eight asks for tea."],
              [1, "A frame opens, and cache points to the dict on the function card. It's empty."],
              [2, "Is tea in the cache? Not yet."],
              [4, "So the function does the work, and says so on line four."],
              [5, "Line five stores the answer in the cache: tea becomes TEA."],
              [6, "And line six hands it back."],
            ],
            title: "The work is done, and kept",
            body: `The cache is empty, so the function does the work. Line 5 puts the answer in the **shared** dict.

The frame closes, but the dict is on the function card, so the answer stays.`,
          },
          {
            after: 6,
            nth: 2,
            tag: "flow",
            label: "Second word",
            say: [
              [9, "Line nine asks for cake."],
              [1, "A new frame, but the same cache. It holds tea already."],
              [2, "Cake is not in it."],
              [5, "So, the work again, and cake goes into the cache too."],
              [6, "Two answers are now kept on the function card."],
            ],
            title: "The cache grows",
            body: `\`cake\` is new, so the function does the work and stores the answer.

The cache now holds two answers: \`'tea'\` and \`'cake'\`.`,
          },
          {
            after: 10,
            tag: "surprise",
            label: "Tea again",
            sayAsk: "Line ten asks for tea again. What happens? One: the function does the work again, and prints working on tea. Two: it finds tea in the cache, and skips the work. Or three: the cache is empty, because it's a new call?",
            sayAnswer: "It finds tea in the cache. Every call shares the one dict, and the first call left TEA in it.",
            say: [
              [1, "The frame opens. Cache is the same dict, with tea and cake."],
              [2, "Is tea in the cache? Yes."],
              [3, "So line three hands back the kept answer, with a note: cached. Line four never runs this time."],
              [11, "Line eleven looks at the function card itself."],
            ],
            title: "A cache hit",
            ask: {
              question: "Line 10 asks for \"tea\" again. What happens?",
              options: ["It does the work again", "It finds \"tea\" in the cache and skips the work", "The cache is empty in a new call"],
              answer: 1,
              explain: "Every call shares the one default dict. The first call left `'tea'` in it.",
            },
            body: `The shared dict remembered the first call. Line 3 returns the kept answer, and **no work** is done.

This is the trap of the lesson, used on purpose.`,
            key: "A mutable default keeps its changes between calls. Here that is the goal.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The last line prints the default dict, straight from the function card: tea and cake, with their answers.",
              "So the shared default can be a memory. But it's hidden in the def line, and easy to misread.",
              "In real code, say it out loud. Use a cache from functools, or pass the cache in by name.",
            ],
            title: "The memory is on the function",
            body: `\`lookup.__defaults__[0]\` is the dict that every call shared: \`{'tea': 'TEA', 'cake': 'CAKE'}\`.

It works, but a reader can miss it. Clearer ways: \`@functools.cache\` on the function, or a dict that the caller passes in.`,
            python: "`func.__defaults__` is a tuple of the default values, made when `def` ran.",
          },
        ],
        takeaways: [
          "A mutable default keeps its changes from call to call",
          "Python keeps the defaults on the function object, in `__defaults__`",
          "For a real cache, `@functools.cache` says what you mean",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The answer that never comes back",
        intro: "This `power` function has a base case and a smaller call, so it looks right. But line 4 works out the answer and **forgets to return it**. Watch what the frames hand back.",
        code: `def power(base, exp):
    if exp == 0:
        return 1
    base * power(base, exp - 1)

print(power(2, 3))
`,
        expect: { stdout: "", error: "TypeError" },
        goals: [
          "See a recursive call whose result is thrown away",
          "Watch `None` travel back up the stack",
          "Know why every path of a recursive function needs `return`",
        ],
        glossary: [
          ["Base case", "`exp == 0`: the call that stops and returns 1"],
          ["Lost answer", "a value that is worked out but not returned"],
          ["Nothing back", "`None`: what a function returns when it reaches its end"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Two to the power of three is two times two times two: eight. Here's a recursive way to work it out.",
              [1, "Line one defines power. If the exponent is zero, the answer is one. Otherwise, base times power of base with a smaller exponent. Now look at line four. Something is missing."],
            ],
            title: "Two to the power of three",
            body: `\`power(2, 3)\` is \`2 * power(2, 2)\`, and so on down to the base case \`power(2, 0)\`, which is 1.

Line 4 multiplies. Look at the start of that line.`,
          },
          {
            after: 1,
            tag: "flow",
            label: "Going down",
            say: [
              [6, "Line six calls power of two and three."],
              [1, "A frame opens: base two, exp three."],
              [2, "Exp is not zero."],
              [4, "So line four needs power of two and two first. The frame waits."],
              [1, "A second frame: exp two."],
              [4, "Not zero, so another call."],
              [1, "Third frame: exp one."],
              [4, "And one more call."],
              [1, "Fourth frame. Exp is zero this time."],
              [2, "Line two checks it."],
            ],
            title: "The frames stack up",
            body: `The calls go down just as in the lesson: \`exp\` is 3, then 2, then 1, then 0.

Four \`power\` frames wait on the stack. So far, nothing is wrong.`,
          },
          {
            after: 2,
            nth: 4,
            tag: "surprise",
            label: "Lost answer",
            sayAsk: "The base case returns one. Now the frame with exp one does line four: two times one. What does that frame hand back? One: two. Two: None. Or three: one?",
            sayAnswer: "None. Line four works out two, and then the function reaches its end with no return. The two is thrown away, and the call gives back None.",
            say: [
              [3, "The base case returns one, and its frame closes. That part is fine."],
              [4, "The frame with exp one wakes up on line four. Two times one is two. But nothing returns it. The function ends, and hands back None."],
            ],
            title: "The answer is worked out, then dropped",
            ask: {
              question: "`power(2, 1)` runs line 4: `2 * 1` is 2. What does the call hand back?",
              options: ["`2`", "`None`", "`1`"],
              answer: 1,
              explain: "Line 4 has no `return`. The value 2 is thrown away, and the function returns `None` at its end.",
            },
            body: `Line 4 is an expression with no \`return\`. Python works out \`2 * 1\`, and then forgets it.

The function reaches its end, so the call returns \`None\`.`,
            key: "A recursive call is only useful if its result is returned.",
          },
          {
            after: 4,
            nth: 4,
            tag: "concept",
            label: "The crash",
            say: [
              [4, "The next frame down, with exp two, gets None. Line four now runs two times None. Python can't do that, and raises a type error."],
              [6, "No frame catches it. The error drops through every frame, back to line six, and the program stops."],
            ],
            title: "`2 * None`",
            body: `\`power(2, 2)\` gets \`None\` from the call above, and line 4 runs \`2 * None\`: a **TypeError**.

The error goes down through every frame, and line 6 never prints.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Type error: unsupported operand types for times, int and None type. Nothing was printed.",
              "When a recursive function gives None, or a None error, check every path. Each one must return a value.",
              "The right line four: return base times power of base, exp minus one.",
            ],
            title: "TypeError: the answer was never returned",
            body: `\`TypeError: unsupported operand type(s) for *: 'int' and 'NoneType'\`.

Line 4 must hand its answer back: \`return base * power(base, exp - 1)\`. Every path of the function needs a \`return\`.`,
          },
        ],
        takeaways: [
          "The result of a recursive call must be returned, not just worked out",
          "A function that reaches its end returns `None`, and `None` travels up to the caller",
          "The error shows in a different frame than the missing `return`",
        ],
        fix: {
          task: "Line 4 works out the answer but does not hand it back. Fix it, so that line 6 prints 8.",
          goal: { stdout: "8\n", error: null },
          goalText: "Prints `8`",
          hint: "Put `return` at the start of line 4.",
          solution: `def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

print(power(2, 3))
`,
        },
      },
      {
        kind: "deeper",
        title: "Folders inside folders",
        intro: "A folder can hold files and other folders, as deep as you like. A loop alone can't walk that, but recursion can: **one call per folder**.",
        code: `folder = {"docs": {"a.txt": 3, "b.txt": 5}, "pic.png": 10}

def size(item):
    if isinstance(item, int):
        return item
    total = 0
    for child in item.values():
        total += size(child)
    return total

print(size(folder))
`,
        expect: { stdout: "18\n", error: null },
        goals: [
          "Walk nested data with a recursive function",
          "See a loop and recursion work together",
          "Find the base case in data: a file, not a folder",
        ],
        glossary: [
          ["Folder", "a dict: names to files or other folders"],
          ["File size", "an int: the base case"],
          ["Tree", "nested data, where a part looks like the whole"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A small disk. Each folder is a dict, and each file is just its size, a number.",
              [1, "Line one makes the top folder. It holds a folder called docs, with two files, and a picture of size ten."],
              [3, "Line three defines size. If the item is a number, that's a file. Otherwise, it's a folder: add up the size of every child."],
              [11, "Line eleven asks for the size of the whole thing."],
            ],
            title: "Files and folders",
            body: `A folder is a dict. A file is an int: its size. \`docs\` is a folder **inside** the top folder.

\`size\` has a base case for a file, and a loop over the children of a folder.`,
          },
          {
            after: 11,
            tag: "flow",
            label: "Top folder",
            say: [
              [3, "A frame for size opens. Item is the top folder."],
              [4, "Is it a number? No, it's a dict."],
              [6, "So total starts at zero."],
              [7, "The loop takes the first child: the docs folder."],
              [8, "And line eight calls size on it. The top frame waits."],
            ],
            title: "Start with the top folder",
            body: `The top folder is a dict, not an int, so \`size\` loops over its children.

The first child is \`docs\`, another folder. Line 8 calls \`size\` again.`,
          },
          {
            after: 8,
            tag: "concept",
            label: "Going deeper",
            sayAsk: "Size of docs is now running, while the top call waits. In this program, how deep will the stack of size frames get? One: two frames. Two: three frames. Or three: four frames?",
            sayAnswer: "Three frames. The top folder, then docs, then one file inside docs. A file is the base case, so it never goes deeper than that.",
            say: [
              [3, "A second size frame. Item is docs."],
              [4, "Still a dict, so it loops too."],
              [8, "Its first child is a dot txt. Line eight calls size on that."],
              [3, "Third frame. Item is three, just a number."],
              [5, "That's the base case. Line five returns three, with no new call."],
            ],
            title: "One frame per level",
            ask: {
              question: "`size(docs)` runs while the top call waits. How deep does the stack of `size` frames get?",
              options: ["2 frames", "3 frames", "4 frames"],
              answer: 1,
              explain: "Top folder, then `docs`, then one file in `docs`. A file is the base case: no new call.",
            },
            body: `\`size(docs)\` loops over its own children. For \`a.txt\`, it calls \`size(3)\`.

\`3\` is an int: the **base case**. It returns 3 with no new call.`,
            key: "The depth of the stack follows the depth of the data.",
          },
          {
            after: 5,
            tag: "flow",
            label: "Adding up",
            say: [
              [5, "Three goes back to the docs frame."],
              [7, "Docs adds it to its total, and takes the next file."],
              [8, "Size of b dot txt: five."],
              [9, "The docs loop is done. Its total, eight, goes back to the top frame."],
              [7, "The top frame adds eight, and the loop moves on to the picture."],
              [8, "The picture is a number, so size returns ten at once."],
              [5, "Base case again."],
              [9, "The top total is three plus five plus ten, and line nine returns it."],
            ],
            title: "Each folder adds up its children",
            body: `\`docs\` returns 3 + 5 = 8 to the top frame. The picture is a file, so it returns 10 at once.

Each frame has its **own** \`total\`, and each one adds its own children.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Eighteen: three plus five inside docs, and ten for the picture.",
              "Size never needs to know how deep the folders go. It handles one level, and calls itself for the rest. Add a folder inside docs, and the same code still works.",
            ],
            title: "18",
            body: `\`size\` handled one level at a time, and called itself for each folder inside.

This is where recursion shines: data that holds smaller copies of itself.`,
          },
        ],
        takeaways: [
          "Recursion fits nested data: a folder holds folders, a list holds lists",
          "A loop walks the children of one level; the recursive call goes one level down",
          "Each frame keeps its own `total`, so the sums do not mix",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "Three lambdas, one n",
        intro: "A loop makes three small functions, one for each `n`. You expect `0`, `10`, `20`. But a closure keeps the **name** `n`, not its value at the time. Watch what `n` is when the lambdas finally run.",
        code: `actions = []
for n in range(3):
    actions.append(lambda: n * 10)

for act in actions:
    print(act())
`,
        expect: { stdout: "20\n20\n20\n", error: null },
        goals: [
          "See that a function looks up an outer name when it runs, not when it is made",
          "Explain why all three lambdas give the same answer",
          "Fix it with a default value, which is made at once",
        ],
        glossary: [
          ["Lambda", "a small function without a name: `lambda: n * 10`"],
          ["Late binding", "the value of `n` is looked up when the function runs"],
          ["Snapshot", "`lambda n=n:`: a default value, made when the lambda is made"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "We want three small functions. The first gives zero, the next gives ten, the last gives twenty.",
              [1, "Line one makes an empty list for them."],
              [2, "Line two loops n over zero, one and two."],
            ],
            title: "Three functions in a loop",
            body: `Each time round the loop, line 3 makes a **lambda**, a small function, and puts it in the list.

The plan: each lambda gives \`n * 10\` for the \`n\` of its own turn.`,
          },
          {
            after: 2,
            tag: "flow",
            label: "Making them",
            say: [
              [3, "N is zero. Line three makes a lambda and appends it. Note that the body, n times ten, does not run now."],
              [2, "N becomes one."],
              [3, "A second lambda goes into the list."],
              [2, "N becomes two."],
              [3, "And a third."],
              [2, "The loop is done. Look at the global frame: n is still there, and it is two."],
              [5, "Now line five loops over the three functions."],
            ],
            title: "Three lambdas, and `n` ends at 2",
            body: `Line 3 runs three times and makes three lambdas. None of them runs yet: a lambda's body runs only when it is called.

After the loop, the name \`n\` still exists, and it points to **2**.`,
          },
          {
            after: 5,
            tag: "surprise",
            label: "First call",
            sayAsk: "The first lambda was made when n was zero. Now it is called. What does it give back? One: zero. Two: twenty. Or three: an error, because that n is gone?",
            sayAnswer: "Twenty. The lambda did not keep the value zero. It keeps the name n, and looks it up now. Now n is two, so it gives twenty.",
            say: [
              [6, "Line six calls the first lambda."],
              [3, "Its frame opens, and it needs n. It looks the name up right now, and finds n is two. Two times ten."],
              [5, "Twenty is printed. On to the next lambda."],
            ],
            title: "The lambda reads `n` now",
            ask: {
              question: "The first lambda was made when `n` was 0. What does it return now?",
              options: ["`0`", "`20`", "An error: that `n` is gone"],
              answer: 1,
              explain: "A function keeps the name `n`, not its value. It looks the name up when it runs, and now `n` is 2.",
            },
            body: `A function does not copy the outer values it uses. It keeps the **name** \`n\`, and looks it up **when it runs**.

The loop is over, so \`n\` is 2, and the first lambda gives 20.`,
            key: "A closure looks up outer names when it runs, not when it is made.",
          },
          {
            after: 6,
            nth: 2,
            tag: "concept",
            label: "Same n",
            say: [
              [3, "The second lambda runs, and looks up the same n. Still two."],
              [6, "Twenty again. And the third lambda?"],
              [3, "Same name, same value."],
              [5, "Twenty, for the third time."],
            ],
            title: "One `n` for all three",
            body: `All three lambdas look up the **same** name \`n\`. There is only one \`n\`, and it is 2.

So they all give the same answer.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Twenty, twenty, twenty. Not zero, ten, twenty.",
              "The fix is to take a snapshot of n when each lambda is made. Write lambda n equals n, colon, n times ten.",
              "A default value is made once, when the lambda is made. You saw that rule in the mutable default lesson. Here it helps.",
            ],
            title: "20, 20, 20",
            body: `Every lambda read \`n\` after the loop ended.

Take a snapshot with a default value, which is made when the lambda is made: \`lambda n=n: n * 10\`. Or build each function in a factory, like \`make_counter\`.`,
          },
        ],
        takeaways: [
          "A closure keeps outer **names**, and reads their values when it runs",
          "Functions made in a loop all see the last value of the loop name",
          "`lambda n=n: ...` takes a snapshot, because a default is made at once",
        ],
        fix: {
          task: "Change line 3 so that each lambda keeps the `n` of its own turn. Then the program prints 0, 10 and 20.",
          goal: { stdout: "0\n10\n20\n", error: null },
          goalText: "Prints `0`, `10`, `20`",
          hint: "Give the lambda a default value: `lambda n=n: n * 10`.",
          solution: `actions = []
for n in range(3):
    actions.append(lambda n=n: n * 10)

for act in actions:
    print(act())
`,
        },
      },
      {
        kind: "deeper",
        title: "A wrapper that counts calls",
        intro: "A closure can wrap **another function**: it keeps that function and a counter in its backpack. This is how decorators work, without the `@` yet.",
        code: `def counted(func):
    calls = 0
    def wrapper(x):
        nonlocal calls
        calls += 1
        print("call", calls, "of", func.__name__)
        return func(x)
    return wrapper

def double(x):
    return x * 2

double = counted(double)
print(double(5))
print(double(7))
`,
        expect: { stdout: "call 1 of double\n10\ncall 2 of double\n14\n", error: null },
        goals: [
          "Pass a function into a factory and get a new function back",
          "See a closure keep two names: `func` and `calls`",
          "Understand the idea behind a decorator",
        ],
        glossary: [
          ["Wrapper", "a function that calls another function and adds a step"],
          ["Backpack", "the closure: `func` and `calls`"],
          ["Decorator", "`@counted` above `def`: the same as `double = counted(double)`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "We want to count how often a function is called, without changing the function itself.",
              [1, "Line one defines counted. It takes a function, and builds a wrapper around it."],
              [10, "Line ten defines double, a plain function."],
              [13, "And line thirteen wraps it."],
            ],
            title: "Count the calls, keep the function",
            body: `\`counted\` is a **factory**, like \`make_counter\`. It takes a function \`func\` and returns a new function \`wrapper\`.

\`wrapper\` counts the call, then calls \`func\`.`,
          },
          {
            after: 13,
            tag: "concept",
            label: "Wrapping",
            sayAsk: "Line thirteen sets double to what counted gives back. After that, what does the name double point to? One: the old double, as before. Two: the wrapper, which carries the old double in its backpack. Or three: a copy of double?",
            sayAnswer: "The wrapper. The name double now points to wrapper, and the old double lives on, in the wrapper's backpack, as func.",
            say: [
              [1, "A frame for counted opens. Func points to the double function."],
              [2, "Calls starts at zero."],
              [3, "Line three builds wrapper. It uses calls and func from this frame, so it packs both in its backpack."],
              [8, "Line eight returns wrapper, and the frame of counted closes."],
              [14, "Look at the global frame: the name double now points to wrapper. The old double is only reachable from the backpack."],
            ],
            title: "The name `double` now points to the wrapper",
            ask: {
              question: "After line 13, what does the name `double` point to?",
              options: ["The old `double`, as before", "`wrapper`, which keeps the old `double` as `func`", "A copy of `double`"],
              answer: 1,
              explain: "`counted` returns `wrapper`, and line 13 points `double` to it. The old function lives on in the closure as `func`.",
            },
            body: `\`counted(double)\` returns \`wrapper\`, and line 13 gives it the name \`double\`.

The old function is not lost: \`wrapper\` keeps it in its closure as \`func\`, next to \`calls\`.`,
            key: "A closure can keep a function, not only a number.",
          },
          {
            after: 14,
            tag: "flow",
            label: "First call",
            say: [
              [3, "Line fourteen calls double with five. But double is the wrapper now, so a wrapper frame opens."],
              [5, "Nonlocal calls lets line five change the calls in the backpack. It becomes one."],
              [6, "Line six prints: call one of double."],
              [7, "Line seven calls func, the original double, with five."],
              [10, "A frame for the original double, on top of the wrapper."],
              [11, "Five times two: ten."],
              [7, "Ten goes back to the wrapper, and the wrapper hands it on. Line fourteen prints ten."],
            ],
            title: "The wrapper counts, then calls `func`",
            body: `Each call goes to \`wrapper\` first. It adds 1 to \`calls\` in the closure, prints a line, and then calls the original function.

The answer of \`func(x)\` goes back through the wrapper to the caller.`,
            python: "`func.__name__` is the name from the `def` line: `'double'`.",
          },
          {
            after: 15,
            tag: "flow",
            label: "Second call",
            say: [
              [3, "Line fifteen calls double with seven. A new wrapper frame, but the same backpack."],
              [6, "Calls was one, and now it's two. Call two of double."],
              [10, "The original double runs again."],
              [7, "Fourteen comes back through the wrapper."],
            ],
            title: "The count goes on",
            body: `The second call sees \`calls = 1\` in the closure, and makes it 2.

The wrapper frames come and go. The backpack with \`func\` and \`calls\` stays.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Call one, ten. Call two, fourteen. The function still doubles, and now it also counts.",
              "This pattern has a name: a decorator. Python lets you write at counted on the line above def double. That does exactly what line thirteen did here.",
            ],
            title: "A function with a memory, around another function",
            body: `\`wrapper\` kept two names in its closure: the original function and the counter.

Python has a short form for line 13: write \`@counted\` on the line above \`def double(x):\`. That is a **decorator**.`,
            key: "A decorator is a closure that wraps a function.",
          },
        ],
        takeaways: [
          "A factory can take a function and return a new function that wraps it",
          "The closure keeps both the wrapped function and its own state",
          "`@counted` above `def` is short for `double = counted(double)`",
        ],
      },
    ],
  },
];
