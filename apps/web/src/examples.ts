import type { Glossary, Scene } from "./lessons/types.ts";

/** A written story for an example (the same scene rules as a lesson). Other code with classes gets a story made from the trace. */
export interface ExampleStory {
  scenes: Scene[];
  goals?: string[];
  glossary?: Glossary;
  takeaways?: string[];
}

export interface Example {
  id: string;
  title: string;
  code: string;
  stdin?: string;
  story?: ExampleStory;
}

export const EXAMPLES: Example[] = [
  {
    id: "aliasing",
    title: "Names point to objects (aliasing)",
    code: `a = [1, 2]
b = a          # no copy: a second name for the same list
b.append(3)
print(a)       # what do you predict?

c = a.copy()   # a real copy
c.append(4)
print(a, c)
`,
    story: {
      goals: ["Watch two names point to one list", "See a change through one name show up in the other", "Make a real copy with `.copy()`"],
      glossary: [
        ["Name tag", "a variable name"],
        ["Arrow", "a reference to an object"],
        ["Second name", "an alias: `b = a`"],
        ["Real copy", "a new list: `a.copy()`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Here's a tiny program with a big lesson inside. Three names, and a question: how many lists?",
            [1, "Look at line one. It builds a list holding one and two, and pins the name a on it."],
          ],
          title: "Three names, how many lists?",
          body: "This program uses three names: `a`, `b` and `c`. It changes a list through one name and prints another name.\n\nCount the lists on the stage as you go. The answer is not always the number of names.",
          key: "A name is a tag on an object, not a box with its own copy.",
        },
        {
          after: 1,
          tag: "concept",
          label: "Two names",
          say: [
            "Up on the stage, the list sits on the right. On the left, the name a, with an arrow to it.",
            [2, "Now line two: b equals a. Does Python build a second list? Let's watch."],
            [3, "No new list. Just a second arrow, from b, to the very same list. Now line three appends a three, through b."],
          ],
          title: "`b = a` adds a second name",
          body: "Line 2 does not copy anything. It makes the name `b` point to the **same** list as `a`.\n\nOne list, two arrows.",
          key: "Assignment never copies. It adds one more name to the same object.",
          python: "`b = a` binds `b` to the object that `a` points to. After it, `a is b` is `True`.",
        },
        {
          after: 3,
          tag: "surprise",
          label: "Who changed?",
          sayAsk: "Line three added a three through b. Now line four prints a. What do you see? One: one and two. Two: one, two and three. Or three: an error?",
          sayAnswer: "One, two and three. There's only one list, and b dot append changed it. So a sees the three as well.",
          ask: {
            question: "`b.append(3)` has run. What does line 4, `print(a)`, show?",
            options: ["[1, 2]", "[1, 2, 3]", "An error"],
            answer: 1,
            explain: "`a` and `b` point to one list. `b.append(3)` changed that list, so `a` shows the 3 too.",
          },
          say: [
            "Look at the stage. The one list now holds three items, and both arrows still point to it.",
            [4, "Line four prints a."],
            [6, "And there in the output: one, two, three. The change through b shows up through a. Now line six asks for something different, a real copy."],
          ],
          title: "A change through `b` shows in `a`",
          body: "`b.append(3)` changes the one list. `a` points to that list too, so `print(a)` shows `[1, 2, 3]`.",
        },
        {
          after: 6,
          tag: "concept",
          label: "A real copy",
          sayAsk: "Line six gave c a copy of the list, and line seven will add a four to c. What will a hold afterwards? One: one, two, three. Or two: one, two, three, four?",
          sayAnswer: "Just one, two, three. A copy is a brand new list, so a change to c stays in c.",
          ask: {
            question: "`c = a.copy()`, then line 7 runs `c.append(4)`. What does `a` hold after that?",
            options: ["[1, 2, 3]", "[1, 2, 3, 4]"],
            answer: 0,
            explain: "`a.copy()` makes a new list. `c` points to it, so `c.append(4)` does not touch the list of `a`.",
          },
          say: [
            [7, "Look at the stage. Line six built a second list on the right, and c points to it. Two lists now. Line seven appends a four, to c only."],
            [8, "See? Only the new list grew. Line eight prints a and c, side by side."],
          ],
          title: "`a.copy()` makes a new list",
          body: "Line 6 builds a **new** list with the same items, and `c` points to it. Now the stage shows two lists.\n\n`c.append(4)` changes only the new list.",
          key: "When you want a list of your own, ask for a copy.",
          python: "`a.copy()`, `a[:]` and `list(a)` all make a new list. After it, `c is a` is `False`.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "And there it is. a is one, two, three, and c is one, two, three, four.",
            "b was never a list of its own. It was just another tag on the list of a.",
            "So remember: equals gives you a new name. Copy gives you a new list.",
          ],
          title: "[1, 2, 3] and [1, 2, 3, 4]",
          body: "Three names, two lists. `a` and `b` share one list. `c` has its own.",
          key: "`b = a` shares. `c = a.copy()` copies.",
        },
      ],
      takeaways: [
        "`b = a` gives the same list a second name: nothing is copied",
        "A change through one name shows up through every name of that object",
        "`a.copy()` makes a new list that changes on its own",
      ],
    },
  },
  {
    id: "rebind",
    title: "Rebind vs mutate",
    code: `x = 10
y = x
x = x + 1      # ints are immutable: x points to a NEW object

nums = [10]
alias = nums
nums += [11]   # lists are mutable: the same object changes
print(y, alias)
`,
    story: {
      goals: ["See why `x = x + 1` does not change `y`", "See why `nums += [11]` does change `alias`", "Tell rebinding from mutating"],
      glossary: [
        ["Name tag", "a variable name"],
        ["Move the tag", "rebind a name: `x = x + 1`"],
        ["Change the object", "mutate it: `nums += [11]`"],
        ["Can't change", "immutable (`int`, `str`)"],
        ["Can change", "mutable (`list`, `dict`)"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "This program has two halves. First a number, then a list. Both look like they change a value. But do they really?",
            [1, "Line one pins the name x on the number ten."],
          ],
          title: "Two halves, one question",
          body: "The first half works with a number, the second half with a list. Each half gives an object two names and then \"changes\" it through one name.\n\nWatch which arrow moves, and which object changes.",
        },
        {
          after: 1,
          tag: "concept",
          label: "Two names",
          sayAsk: "Line two says y equals x. Then line three says x equals x plus one. Afterwards, what does y point to? One: eleven. Or two: still ten?",
          sayAnswer: "Still ten. Line three doesn't change the ten. It builds a new number, eleven, and moves only the tag x.",
          ask: {
            question: "Line 2 runs `y = x`. Line 3 runs `x = x + 1`. What does `y` point to after line 3?",
            options: ["11", "10"],
            answer: 1,
            explain: "`x + 1` makes a new int, 11. Only the name `x` moves to it. `y` still points to 10.",
          },
          say: [
            [2, "Line two, y equals x, gives the same ten a second name."],
            [3, "There's the second arrow, from y. Now line three works out x plus one, which is eleven, and pins x on the result. Keep your eye on the arrow of x."],
          ],
          title: "`y = x`: two names for 10",
          body: "Line 2 makes `y` point to the same object as `x`: the int 10.\n\nLine 3 asks for `x + 1`. What happens to that 10?",
        },
        {
          after: 3,
          tag: "surprise",
          label: "New object",
          say: [
            "Look at the stage. The arrow of x moved to a new object, eleven. And y? It still points to ten. Nobody touched the ten.",
            "A number can't change. So plus one always builds a new number, and only the tag moves.",
            [5, "Now the second half. Line five makes a list holding ten, with the name nums."],
            [6, "And line six gives that list a second name: alias."],
          ],
          title: "`x` moved, `y` stayed",
          body: "An int cannot change. `x + 1` makes a **new** int, 11, and line 3 moves the name `x` to it.\n\n`y` still points to the old 10.",
          key: "`x = x + 1` makes a new object and moves the name. It never changes the old object.",
          python: "`int` is immutable. `x = x + 1` rebinds `x`; `y` keeps the old object.",
        },
        {
          after: 6,
          tag: "concept",
          label: "Mutate",
          sayAsk: "Line seven says nums plus equals a list with eleven. Does alias see the eleven? One: no, nums gets a brand new list, just like x did. Or two: yes, the one list changes in place?",
          sayAnswer: "Yes, alias sees it. A list can change, so plus equals adds the eleven to the same list. No new list, and no arrow moves.",
          ask: {
            question: "Line 7 runs `nums += [11]`. Does `alias` see the 11?",
            options: ["No: `nums` gets a new list, as `x` did", "Yes: the same list changes"],
            answer: 1,
            explain: "A list is mutable. `+=` on a list adds the items to the same object, so both names see them.",
          },
          say: [
            [7, "Two arrows, nums and alias, point to one list. Line seven runs plus equals."],
            [8, "Look at the stage. The list grew in place, and both arrows still point to it. Line eight prints y and alias."],
          ],
          title: "`nums += [11]` changes the list",
          body: "A list can change. `+=` adds 11 to the **same** list, and no name moves.\n\n`alias` points to that list, so it sees the 11.",
          key: "On a list, `+=` changes the object. Every name of it sees the change.",
          python: "`list` is mutable. `nums += [11]` works like `nums.extend([11])`: the object changes and no name moves.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "The output: ten, and the list ten, eleven.",
            "y kept the old ten, because x moved to a new number. But alias saw the eleven, because the list itself changed.",
            "That's the whole difference. Rebinding moves a tag. Mutating changes the object.",
          ],
          title: "10 and [10, 11]",
          body: "`y` is still 10: line 3 moved `x`, not the 10. `alias` is `[10, 11]`: line 7 changed the list that both names share.",
          key: "Rebind moves a name. Mutate changes the object.",
        },
      ],
      takeaways: [
        "Numbers and strings cannot change: `x = x + 1` makes a new object",
        "Lists can change: `+=` on a list changes the same object",
        "A second name sees a mutation, but not a rebind",
      ],
    },
  },
  {
    id: "function",
    title: "Function calls and frames",
    code: `def area(width, height):
    result = width * height
    return result

def describe(w, h):
    a = area(w, h)
    return f"{w} x {h} = {a}"

print(describe(3, 4))
`,
    story: {
      goals: ["See that `def` stores a function and runs nothing", "Watch each call get its own frame", "Follow a return value back to the caller"],
      glossary: [
        ["Recipe", "a function, made by `def`"],
        ["Frame", "the names of one call (local variables)"],
        ["Stack", "the call stack"],
        ["Hand back", "`return`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Two functions, and one of them calls the other. Let's watch what happens on the stack.",
            [1, "Line one defines area. Python doesn't run its body yet. It just saves the function under the name area."],
            [5, "Line five does the same for describe."],
            [9, "And line nine is the first line that really calls something: describe, with three and four."],
          ],
          title: "Two functions, one call",
          body: "Lines 1 and 5 only **make** two functions: `def` stores the body and runs none of it.\n\nThe work starts at line 9, with one call.",
          key: "`def` makes a function. Its body runs only when someone calls it.",
        },
        {
          after: 9,
          tag: "concept",
          label: "New frame",
          sayAsk: "Line nine calls describe with three and four. Where do the names w and h live? One: in the global frame. Two: in a new frame, just for this call. Or three: inside the function, shared by every call?",
          sayAnswer: "In a new frame, just for this call. Every call gets a fresh frame for its own names, and the frame goes away when the call ends.",
          ask: {
            question: "Line 9 calls `describe(3, 4)`. Where do `w` and `h` live?",
            options: ["In the global frame", "In a new frame for this call", "In the function, shared by every call"],
            answer: 1,
            explain: "Each call gets a new frame. The arguments 3 and 4 are bound to `w` and `h` in that frame.",
          },
          say: [
            "Up on the stage, a new frame lands on the stack: describe, with w three and h four.",
            [6, "Line six calls area, and hands it w and h."],
          ],
          title: "A call makes a frame",
          body: "Python puts a new frame for `describe` on the stack. In it, `w` is 3 and `h` is 4.\n\nThe global frame stays below it.",
          key: "Each call gets its own frame: a fresh set of names.",
          python: "A call makes a new frame (a local namespace) and binds the arguments to the parameters: `w = 3`, `h = 4`.",
        },
        {
          after: 6,
          tag: "flow",
          label: "Stack grows",
          sayAsk: "Area is running now. Which frames are on the stack? One: only area. Two: global, describe and area. Or three: just global and area?",
          sayAnswer: "All three: global, describe and area. Describe hasn't finished. It's paused on line six, waiting for the answer from area.",
          ask: {
            question: "While `area` runs, which frames are on the stack?",
            options: ["Only `area`", "global, `describe` and `area`", "global and `area`"],
            answer: 1,
            explain: "`describe` is not done: it waits on line 6 for `area` to return. So three frames are open.",
          },
          say: [
            "Look at the stage. The frame of area sits on top. It has its own names, width and height.",
            [2, "Line two multiplies width by height. Three times four, twelve."],
            [3, "Line three hands result back."],
          ],
          title: "Three frames on the stack",
          body: "`area` gets its own frame with `width` = 3 and `height` = 4. `describe` waits below it, in the middle of line 6.\n\nLine 2 computes 12.",
        },
        {
          after: 3,
          tag: "concept",
          label: "Return",
          say: [
            "The frame of area is done, and it leaves the stack. Its names go with it. Only the value twelve travels back.",
            [7, "We're back in describe, on line seven. The name a now holds twelve, and line seven builds the sentence: three by four equals twelve."],
            "Then describe hands that sentence back, and its frame leaves the stack too.",
          ],
          title: "The value goes back, the frame goes away",
          body: "`return result` hands 12 back to line 6, and the frame of `area` leaves the stack. `a` gets 12.\n\nThen `describe` returns its text, and its frame leaves too.",
          key: "A return value travels back. The frame and its names are gone.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "And line nine prints it: three by four equals twelve.",
            "Every call got its own frame. The frames stacked up, then left in reverse order.",
            "And area never saw the names w or h. It only got their values, under names of its own.",
          ],
          title: "3 x 4 = 12",
          body: "Two calls, two frames. Each frame held its own names, and each `return` sent one value back to its caller.",
        },
      ],
      takeaways: [
        "`def` makes a function, and a call runs its body",
        "Each call gets its own frame, on top of the stack",
        "`return` sends a value back, and the frame leaves the stack",
      ],
    },
  },
  {
    id: "recursion",
    title: "Recursion: the call stack grows",
    code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))
`,
    story: {
      goals: ["Watch a function call itself", "See the frames stack up, then close in reverse order", "Find the base case that stops the calls"],
      glossary: [
        ["Smaller problem", "a recursive call: `factorial(n - 1)`"],
        ["Floor", "the base case: `n <= 1`"],
        ["Frame", "the names of one call, here its own `n`"],
        ["Pile of frames", "the call stack"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Here's a function that solves a problem by calling itself.",
            [1, "Line one defines factorial. Factorial of four means four times three times two times one."],
            [6, "Python skips the body for now. Line six is where the first call happens."],
          ],
          title: "A function that calls itself",
          body: "`factorial(4)` is 4 × 3 × 2 × 1. The function uses a smaller copy of the same problem: `factorial(4)` is `4 * factorial(3)`.\n\nWatch the frames. Each call gets its own `n`.",
          key: "A recursive function needs a base case: a value where it stops calling itself.",
        },
        {
          after: 6,
          tag: "flow",
          label: "First call",
          say: [
            [2, "Line six calls factorial of four. A new frame lands on the stack, and in it, n is four. Line two asks: is n at most one?"],
            [4, "No. So line four wants four times factorial of three. But it can't multiply yet. It needs that answer first."],
          ],
          title: "`factorial(4)` must wait",
          body: "The first call gets a frame with `n` = 4. The test `n <= 1` is False, so line 4 runs.\n\nLine 4 needs `factorial(3)` before it can multiply. The frame waits.",
        },
        {
          after: 4,
          tag: "concept",
          label: "Stack grows",
          sayAsk: "Every call waits for a smaller call. At the deepest point, how many factorial frames are open at once? One: just one. Two: four. Or three: twenty-four?",
          sayAnswer: "Four. Factorial of four, three, two and one, all open at the same time, each one waiting for the call it made.",
          ask: {
            question: "Each call waits for a smaller one. At most, how many `factorial` frames are open at the same time?",
            options: ["1", "4", "24"],
            answer: 1,
            explain: "4 calls 3, 3 calls 2, 2 calls 1. That is 4 frames. `factorial(1)` returns without a new call.",
          },
          say: [
            [2, "A second frame lands, with n equal to three. Line two checks it. Three is still too big."],
            [4, "So line four calls factorial of two."],
            [2, "Another frame, and n is two. Still too big."],
            [4, "Line four calls factorial of one."],
          ],
          title: "The frames stack up",
          body: "Each call makes a new frame with a smaller `n`: 3, then 2. Each frame stops on line 4 and waits for the call it made.\n\nThe names are the same, but every frame has its **own** `n`.",
          python: "Each call has its own local namespace, so the four `n` names do not clash.",
        },
        {
          after: 4,
          nth: 3,
          tag: "surprise",
          label: "Base case",
          say: [
            "Four frames now, stacked up on the stage. Each one has its own n: four, three, two, one.",
            [2, "Line two checks n one more time. Is one at most one? Yes, at last."],
            [3, "So line three returns one, with no new call. This is the base case. It's what stops the recursion."],
          ],
          title: "`n <= 1`: the calls stop",
          body: "In the fourth frame, `n` is 1. The test is True, so line 3 returns 1 and makes **no** new call.\n\nThe stack stops growing here.",
          key: "The base case answers without a new call. Without it, the calls would never stop.",
        },
        {
          after: 3,
          tag: "flow",
          label: "Unwind",
          sayAsk: "The base case is done. Now the waiting frames can finish. Which one finishes first? One: factorial of four, the oldest. Or two: factorial of two, the newest one still waiting?",
          sayAnswer: "Factorial of two finishes first. The stack works like a pile of plates: the last frame in is the first one out.",
          ask: {
            question: "`factorial(1)` returned 1. Which waiting frame finishes first?",
            options: ["`factorial(4)`, the oldest", "`factorial(2)`, the newest"],
            answer: 1,
            explain: "The stack is last in, first out. `factorial(2)` was waiting for this answer, so it finishes first.",
          },
          say: [
            [3, "Factorial of one hands back one, and its frame leaves the stack."],
            [4, "Now factorial of two can finish line four. Two times one is two."],
            "Then factorial of three: three times two, six. And factorial of four: four times six, twenty-four.",
          ],
          title: "The answers come back up",
          body: "Each frame gets its answer, multiplies, and returns: 2 × 1 = 2, 3 × 2 = 6, 4 × 6 = 24.\n\nThe frames leave the stack in reverse order.",
          python: "The call stack is last in, first out (LIFO).",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "And line six prints twenty-four.",
            "Four frames stacked up on the way down, each one waiting. Then the base case answered, and the answers flowed back up, one multiplication at a time.",
            "Every recursive function needs that base case. It's the floor that stops the fall.",
          ],
          title: "24",
          body: "Four calls went down, four answers came back up. The base case `n <= 1` made it stop.",
          key: "Calls go down to the base case. Answers come back up.",
        },
      ],
      takeaways: [
        "A recursive function calls itself with a smaller problem",
        "Each call gets its own frame, and the frames leave in reverse order",
        "The base case returns without a new call and stops the recursion",
      ],
    },
  },
  {
    id: "default",
    title: "Trap: mutable default argument",
    code: `def add_item(item, bucket=[]):
    bucket.append(item)
    return bucket

first = add_item("apple")
second = add_item("pear")   # surprise?
print(first, second, first is second)
`,
    story: {
      goals: ["See when Python makes a default value", "Watch two calls share one default list", "Learn the safe way: `None`"],
      glossary: [
        ["Recipe", "a function, made by `def`"],
        ["Spare bucket", "the default value: `bucket=[]`"],
        ["Same bucket", "the same object: `first is second`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "This function looks harmless. Give it an item, and it hands back a bucket with that item inside.",
            [1, "Look at line one. If you don't pass a bucket, the default is an empty list. And Python makes that list right now, while it reads the def. Just once."],
          ],
          title: "A function with a spare bucket",
          body: "`add_item` puts an item in a bucket and returns the bucket. If you give no bucket, it uses the default: `[]`.\n\nThe question: is that a **new** empty list on every call?",
        },
        {
          after: 1,
          tag: "concept",
          label: "One default",
          say: [
            "Up on the stage, the name add item points to a function. And tucked inside that function is the default list, already made, and empty.",
            [5, "Line five calls add item with apple, and with no bucket."],
          ],
          title: "The default is made one time",
          body: "The `def` line runs one time, and that is when Python makes the default list. The function keeps it.\n\nEvery call without a bucket will get **this** list.",
          key: "A default value is made one time, when `def` runs.",
          python: "Default values are evaluated when `def` runs and are stored in `add_item.__defaults__`.",
        },
        {
          after: 5,
          tag: "flow",
          label: "First call",
          say: [
            [2, "A new frame opens. Item is apple. We gave no bucket, so bucket points to the default list. Line two appends apple to it."],
            [3, "Line three returns the bucket."],
            [6, "Back in the global frame, first points to that list, now holding apple. And line six calls again, with pear."],
          ],
          title: "Apple goes in the default list",
          body: "`bucket` is the default list. `bucket.append(item)` puts `\"apple\"` in it, and `first` gets that list.\n\nThe default list is no longer empty.",
        },
        {
          after: 6,
          tag: "surprise",
          label: "Same bucket",
          sayAsk: "Line six calls add item again, with pear, and again with no bucket. What does bucket start as this time? One: a fresh empty list. Two: the same list, with apple still in it. Or three: nothing at all?",
          sayAnswer: "The same list, apple and all. The default was made once, when the def ran, and every call without a bucket gets that very same list.",
          ask: {
            question: "Line 6 calls `add_item(\"pear\")`, again with no bucket. What is `bucket` at the start of the call?",
            options: ["A new empty list", "The same list, with \"apple\" in it", "None"],
            answer: 1,
            explain: "The default list was made one time, at `def`. The first call left \"apple\" in it.",
          },
          say: [
            "Look at the stage. Bucket points to the old list, the very one that first points to.",
            [2, "Line two appends pear, into the list that first holds."],
            [3, "Line three returns it. Same list, now apple and pear."],
            [7, "Back in the global frame, second gets that list. Line seven prints first and second, and asks: is first the same object as second?"],
          ],
          title: "The second call gets the same list",
          body: "No new list is made. `bucket` is the default list again, with `\"apple\"` still in it, and `\"pear\"` goes in too.\n\n`first` and `second` now point to **one** list.",
          key: "Every call without a bucket shares the one default list.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "The output: apple and pear, twice, and then True.",
            "First and second aren't two lists. They're two names for the one default list. That's what first is second checks: the same object.",
            "The fix is simple. Use None as the default, and make a new list inside the function.",
          ],
          title: "One list, two names, True",
          body: "`first` and `second` are the same list, so `first is second` is `True`.\n\nThe safe way: `bucket=None`, then `if bucket is None: bucket = []` in the body.",
          key: "Never use a list or a dict as a default. Use `None`.",
        },
      ],
      takeaways: [
        "A default value is made one time, when `def` runs",
        "A mutable default is shared by every call that uses it",
        "Use `None` as the default and make the list in the body",
      ],
    },
  },
  {
    id: "copy2d",
    title: "Trap: [[0] * 3] * 3",
    code: `grid = [[0] * 3] * 3    # three names for ONE inner list
grid[0][0] = 1
print(grid)

good = [[0] * 3 for _ in range(3)]
good[0][0] = 1
print(good)
`,
    story: {
      goals: ["See what `* 3` copies, and what it does not", "Watch one change show up in every row", "Build a grid with a fresh list in each row"],
      glossary: [
        ["Row", "an inner list"],
        ["Arrow", "a reference to an object"],
        ["Copy the arrows", "`[row] * 3`"],
        ["Fresh rows", "a list comprehension: `[[0] * 3 for _ in range(3)]`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Two ways to build a grid of zeros, three by three. They look almost the same. They're not.",
            [1, "Line one builds the first grid. It makes one row of three zeros, then times three makes a list of three rows. Or so it seems."],
          ],
          title: "Two grids that look alike",
          body: "Both grids start as three rows of three zeros. Then the program sets one cell to 1 and prints the grid.\n\nWatch how many row lists the stage shows.",
        },
        {
          after: 1,
          tag: "concept",
          label: "One row",
          sayAsk: "Line one used times three to make three rows. How many row lists are there really? One: three separate rows. Or two: just one row, listed three times?",
          sayAnswer: "Just one row. Times three copies the arrows, not the row. So all three slots of grid point to the very same inner list.",
          ask: {
            question: "Line 1 made `grid` with `[[0] * 3] * 3`. How many inner lists are there?",
            options: ["3 different lists", "1 list, three times"],
            answer: 1,
            explain: "`* 3` repeats the reference, not the object. All three slots point to one inner list.",
          },
          say: [
            "Look at the stage. Grid has three slots, but all three arrows go to the same small list.",
            [2, "Line two sets the first item of the first row to one."],
            [3, "And line three prints the whole grid."],
          ],
          title: "Three slots, one row",
          body: "`[0] * 3` makes one row. `* 3` on the outer list copies the **arrow** to that row three times.\n\nSo `grid[0]`, `grid[1]` and `grid[2]` are the same list.",
          key: "`*` on a list copies the references, not the objects.",
          python: "After `[[0] * 3] * 3`, `grid[0] is grid[1]` is `True`.",
        },
        {
          after: 3,
          tag: "surprise",
          label: "Every row",
          say: [
            "The output has a one at the start of every row! We changed one cell, but there's only one row, so every row shows the change.",
            [5, "Now the right way. Line five uses a list comprehension. It works out zero times three again on each turn of its loop, so each turn builds a new row."],
          ],
          title: "One change, three rows",
          body: "`grid[0][0] = 1` changed the one inner list. All three slots point to it, so the print shows `[1, 0, 0]` three times.",
        },
        {
          after: 5,
          nth: 4,
          tag: "concept",
          label: "Fresh rows",
          sayAsk: "Line six sets the first item of the first row of good to one. What will line seven print? One: a one at the start of every row, like before. Or two: a one in the first row only?",
          sayAnswer: "A one in the first row only. The comprehension built a fresh row on each turn, so good has three separate rows.",
          ask: {
            question: "Line 6 runs `good[0][0] = 1`. What does line 7 print?",
            options: ["[[1, 0, 0], [1, 0, 0], [1, 0, 0]]", "[[1, 0, 0], [0, 0, 0], [0, 0, 0]]"],
            answer: 1,
            explain: "The comprehension runs `[0] * 3` three times: three different rows. Only the first one changes.",
          },
          say: [
            "Look at the stage. Good has three arrows, to three different rows.",
            [6, "Line six changes the first row."],
            [7, "Only that row changed. Line seven prints good."],
          ],
          title: "A new row on each turn",
          body: "The comprehension runs `[0] * 3` once per turn of its loop, so each slot of `good` points to its **own** row.\n\n`good[0][0] = 1` changes only the first row.",
          key: "Build each row in a loop, and every row is its own list.",
          python: "`[[0] * 3 for _ in range(3)]` evaluates `[0] * 3` three times: three new lists.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "And there it is. One, zero, zero, then two rows of zeros.",
            "Times three on a list copies the arrows, not the objects. With numbers that's harmless, because numbers never change. With rows, all the arrows share one row.",
            "So for a grid, build each row in a loop.",
          ],
          title: "Only one row changed",
          body: "`grid` had one row with three arrows to it. `good` has three rows. That is why only `good` changed in one place.",
        },
      ],
      takeaways: [
        "`[row] * 3` makes three references to one row",
        "A change through one reference shows in every slot that shares it",
        "A list comprehension builds a new row on each turn",
      ],
    },
  },
  {
    id: "generator",
    title: "Generators pause and resume",
    code: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

gen = countdown(3)
print(next(gen))
print(next(gen))
for value in gen:
    print("loop got", value)
`,
    story: {
      goals: ["See that calling a generator function runs nothing", "Watch `yield` pause a function and `next()` resume it", "See a `for` loop drive a generator"],
      glossary: [
        ["Paused function", "a generator"],
        ["Hand out and pause", "`yield`"],
        ["Wake up", "`next(gen)`"],
        ["Finished", "`StopIteration`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "This function has a strange word inside: yield. That one word changes everything.",
            [1, "Line one defines countdown. It looks like a normal function with a loop."],
            [6, "Line six calls countdown with three. Or does it?"],
          ],
          title: "A function with `yield`",
          body: "`countdown` has a loop and a `yield` in it. Because of the `yield`, it is a **generator function**.\n\nWatch when its body really runs.",
        },
        {
          after: 6,
          tag: "concept",
          label: "Generator",
          sayAsk: "Line six called countdown with three. How much of countdown has run? One: the whole loop. Two: up to the first yield. Or three: not a single line?",
          sayAnswer: "Not a single line. A function with yield inside doesn't run when you call it. It hands back a generator, paused before its first line.",
          ask: {
            question: "Line 6 runs `gen = countdown(3)`. How much of `countdown` runs?",
            options: ["The whole loop", "Up to the first `yield`", "Nothing yet"],
            answer: 2,
            explain: "Calling a generator function only makes a generator object. The body runs on the first `next()`.",
          },
          say: [
            "Look at the stage. Gen points to a generator object. But there's no frame for countdown on the stack. Nothing has run.",
            [7, "Line seven calls next on gen. That's the push that wakes it up."],
          ],
          title: "`countdown(3)` makes a generator",
          body: "The call runs **no** line of `countdown`. It returns a generator object, paused before line 2, and `gen` points to it.",
          key: "Calling a generator function runs nothing. It returns a generator.",
          python: "A function with `yield` is a generator function. Calling it returns a generator; `next()` runs the body.",
        },
        {
          after: 7,
          tag: "flow",
          label: "First yield",
          say: [
            [2, "Now the frame of countdown lands on the stack, and n is three. Line two checks the loop: is three bigger than zero? Yes."],
            [3, "Line three yields n."],
            [8, "Countdown hands out three and pauses right there. Its frame leaves the stack, but n is kept safe in the generator. Line seven prints three, and line eight asks for the next one."],
          ],
          title: "`yield` hands out 3 and pauses",
          body: "`next(gen)` starts the body. At `yield n`, the generator gives 3 to `next` and **pauses**.\n\nIts frame leaves the stack, but the generator keeps `n` and its place.",
        },
        {
          after: 8,
          tag: "surprise",
          label: "Resume",
          sayAsk: "Line eight calls next again. Where does countdown pick up? One: back at the very start, with n three again. Or two: right after the yield, on line four?",
          sayAnswer: "Right after the yield, on line four. A generator remembers where it stopped, and all its names, n included.",
          ask: {
            question: "Line 8 calls `next(gen)` again. Where does `countdown` go on?",
            options: ["At line 1, from the start, with n = 3", "Right after the `yield`, at line 4"],
            answer: 1,
            explain: "A generator remembers its place and its names. It goes on right after the `yield`.",
          },
          say: [
            [4, "The same frame comes back, and n is still three. Line four takes one away from n."],
            [2, "n is two now, and line two loops back."],
            [3, "Line three yields two, and the generator pauses again."],
            [9, "Line eight prints two. And line nine starts a for loop over gen."],
          ],
          title: "`next()` resumes after the `yield`",
          body: "The frame comes back with `n` = 3, and the body goes on at line 4. `n` becomes 2, the loop goes round, and `yield` hands out 2.",
          key: "`yield` pauses the function. `next()` resumes it right after the `yield`.",
        },
        {
          after: 9,
          tag: "flow",
          label: "For loop",
          say: [
            "A for loop is just next, called again and again for you.",
            [4, "The generator resumes on line four. n drops to one."],
            [3, "Line three yields one."],
            [10, "The loop gets value one, and line ten prints loop got one."],
            [9, "Back to line nine, for the next value."],
          ],
          title: "`for` calls `next()` for you",
          body: "Each turn of the `for` loop asks the generator for its next value. The generator resumes, yields 1, and the loop body prints it.",
          python: "`for value in gen` calls `next(gen)` on each turn and stops at `StopIteration`.",
        },
        {
          after: 9,
          nth: 2,
          tag: "surprise",
          label: "Finished",
          say: [
            [4, "The generator resumes once more. Line four takes n down to zero."],
            [2, "Line two checks: is zero bigger than zero? No. The loop ends, and so does countdown. The generator is finished."],
            "The for loop notices and stops, quietly. No error.",
          ],
          title: "The generator runs out",
          body: "`n` becomes 0, the `while` test is False, and the body ends. The generator is finished.\n\nThe `for` loop sees that and stops, with no error.",
          key: "When a generator ends, a `for` loop just stops.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "Three, two, and loop got one. Three values, handed out one at a time.",
            "Each time, countdown paused at yield, with n kept safe, and then went on right where it stopped.",
            "That's a generator: a function that can pause, and pick up again later.",
          ],
          title: "3, 2, loop got 1",
          body: "`countdown` made its values one at a time, only when asked. Between the values, it waited with its names intact.",
        },
      ],
      takeaways: [
        "Calling a generator function returns a generator and runs nothing",
        "`yield` hands out a value and pauses; `next()` resumes after it",
        "A `for` loop calls `next()` for you and stops when the generator ends",
      ],
    },
  },
  {
    id: "closure",
    title: "Closures remember",
    code: `def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

counter = make_counter()
counter()
counter()
print(counter())
`,
    story: {
      goals: ["Watch a function build and return another function", "See `count` live on after `make_counter` ends", "Find out what `nonlocal` does"],
      glossary: [
        ["Function factory", "an outer function that returns a new function"],
        ["Inner function", "a `def` inside a `def`: here `increment`"],
        ["Backpack", "a closure: the outer names that a function keeps"],
        ["Reach out", "`nonlocal count`: use the name of the outer function"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Here's a little puzzle. A function that finishes, but something inside it refuses to disappear.",
            [1, "Line one defines make counter. Python only notes the function for now. Nothing inside it runs yet."],
            [9, "Jump down to line nine. That's the first line that really does something. It calls make counter."],
            [1, "And there we go. A new frame for make counter goes on the stack."],
            [2, "Line two makes a name, count, starting at zero."],
          ],
          title: "A function that makes functions",
          body: `\`make_counter\` is a **function factory**: it builds a new function and gives it back.

Line 9 calls it. A frame for \`make_counter\` goes on the stack, and line 2 sets \`count\` to 0 in that frame.`,
        },
        {
          after: 2,
          tag: "concept",
          label: "Inner function",
          say: [
            "Look at the stage. Count lives in the frame of make counter, right next to the stack.",
            [3, "Now line three defines a function inside the function. It's called increment, and it uses count."],
            [7, "And line seven returns increment itself. Notice there are no brackets after it. It doesn't call increment, it hands it over."],
          ],
          title: "`increment` is born inside `make_counter`",
          body: `Lines 3 to 6 define an **inner function**, \`increment\`. Its body uses \`count\`, a name of the outer function.

Line 7 returns the function itself, not a call of it.`,
          python: "A `def` inside a function makes a new function object each time the outer function runs.",
        },
        {
          after: 7,
          nth: 2,
          tag: "surprise",
          label: "Still there",
          sayAsk: "Make counter has returned, and its frame has left the stack. So what happens to count? One: it's gone, with the frame. Two: increment keeps it alive, in its closure. Or three: it turns into a global name?",
          sayAnswer: "Increment keeps it alive. A function carries the outer names it needs, like a little backpack. That backpack is called a closure.",
          say: [
            [10, "Line ten calls counter. And counter is just another name for increment."],
            [5, "Line five adds one to count. Not a new count. The very same one, from the backpack."],
            [6, "So line six returns one."],
            [11, "Line eleven calls counter again. Let's look closer at how that works."],
          ],
          title: "The frame is gone, `count` is not",
          ask: {
            question: "`make_counter` has returned and its frame is gone. What happens to `count`?",
            options: ["It is gone with the frame", "`increment` keeps it in its closure", "It becomes a global name"],
            answer: 1,
            explain: "`increment` uses `count`, so Python keeps `count` alive for it. The function carries it in its **closure**.",
          },
          body: `The frame of \`make_counter\` left the stack, but \`counter\` (the function \`increment\`) still holds \`count\`. That is a **closure**.

Line 10 calls it: \`count\` goes from 0 to 1.`,
          key: "A closure is a function plus the outer names it uses.",
        },
        {
          after: 11,
          tag: "concept",
          label: "nonlocal",
          say: [
            "A brand new frame for increment. But see on the stage? It can still see count, and count is one.",
            [5, "Line five adds one again. This works because of line four, nonlocal count. It says: don't make a new local name, use the count of make counter."],
            [6, "Count is two now, and line six returns it."],
            [12, "Line twelve calls counter a third time, and prints what comes back."],
          ],
          title: "`nonlocal` reaches out",
          body: `Each call gets a fresh frame for \`increment\`, but the same \`count\` from the closure. Now it goes from 1 to 2.

Line 4, \`nonlocal count\`, makes this work. Without it, \`count += 1\` would make a new local name and fail.`,
          python: "`nonlocal count` binds `count` to the cell of the outer function. You can see the cell in `counter.__closure__`.",
        },
        {
          after: 12,
          tag: "flow",
          label: "Third call",
          sayAsk: "Third call. What will line twelve print? One: one, because count starts at zero each time. Two: three. Or three: an error, because count is gone?",
          sayAnswer: "It prints three. Count is not reset. It lives in the closure, and every call adds one to the same count.",
          say: [
            [5, "Here's line five, one more time, with the same count."],
            [6, "Two becomes three, and line six hands the three back to print."],
          ],
          title: "The count keeps going",
          ask: {
            question: "What does `print(counter())` on line 12 show?",
            options: ["1", "3", "An error: `count` is gone"],
            answer: 1,
            explain: "`count` is not reset. It lives in the closure, and each call adds 1: 1, 2, 3.",
          },
          body: `The third call finds \`count\` = 2 in the closure and makes it 3. \`count = 0\` on line 2 ran only one time, when the factory ran.`,
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "And there it is: three.",
            "Make counter ran just once, and finished long ago. But the function it made still carries count in its backpack.",
            "Every call reaches into that backpack, and adds one to the very same count.",
          ],
          title: "It prints 3",
          body: `\`make_counter\` ran one time. The function it returned kept \`count\` alive, and each call added 1 to it.`,
          key: "A function remembers the outer names it uses, even after the outer function ends.",
        },
      ],
      takeaways: [
        "A function can build and return another function",
        "The inner function keeps the outer names it uses: its closure",
        "`nonlocal` lets the inner function change an outer name",
      ],
    },
  },
  {
    id: "linked",
    title: "Classes: a linked list",
    code: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

head = None
for v in [3, 2, 1]:
    head = Node(v, head)

node = head
while node:
    print(node.value)
    node = node.next
`,
    story: {
      goals: ["Build a chain of objects that point to each other", "See why the list comes out in reverse", "Walk a chain by following `next`"],
      glossary: [
        ["Blueprint", "a `class`: here `Node`"],
        ["Link", "an attribute that points to another object: `self.next`"],
        ["Chain", "a linked list: each node points to the next one"],
        ["Front door", "`head`: the name that points to the first node"],
        ["End of the chain", "`None`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Let's build a chain, one link at a time.",
            [1, "Line one starts a blueprint called Node."],
            [2, "Line two says how to set up a node. It gets a value, and a next. If you don't give a next, it's None."],
            [6, "Line six makes the front door of our chain, head. It points to None, because there's no chain yet."],
            [7, "Line seven loops over three, two and one."],
          ],
          title: "A blueprint for links",
          body: `\`Node\` is a **blueprint** for one link of a chain. Each node holds a \`value\` and a \`next\`: the node after it.

\`head\` is the **front door** of the chain. It starts as \`None\`: the chain is empty.`,
        },
        {
          after: 7,
          tag: "flow",
          label: "First node",
          say: [
            [8, "First round, v is three. Line eight builds a node, and passes head as its next. Head is still None."],
            [3, "Inside init, line three stores the value, three."],
            [4, "And line four stores next. It's None, so this node is the end of the chain."],
            [7, "Back on line eight, head now points to the new node. Our chain has one link."],
          ],
          title: "The first node: 3",
          body: `\`Node(3, None)\` builds a node with \`value\` 3 and \`next\` = \`None\`. Then line 8 points \`head\` to it.

The chain is one node long: 3.`,
        },
        {
          after: 7,
          nth: 2,
          tag: "concept",
          label: "Second node",
          sayAsk: "Now v is two, and line eight builds a node with head as its next. Where will the next of this new node point? One: to None. Two: to the node with three. Or three: to itself?",
          sayAnswer: "To the node with three. Head pointed there when line eight ran, so that's what the new node gets as its next.",
          say: [
            [8, "Watch the arrows on the stage. Line eight passes head, the node with three, to the new node."],
            [3, "Line three stores its value, two."],
            [4, "Line four is the link. Next points to the node with three."],
            [7, "And then head moves to the new node. The new node is at the front, and three is behind it."],
          ],
          title: "Each new node goes in front",
          ask: {
            question: "Line 8 runs `Node(2, head)`. Where does the new node's `next` point?",
            options: ["To `None`", "To the node with 3", "To itself"],
            answer: 1,
            explain: "`head` points to the node with 3 when line 8 runs. The new node gets it as `next`, then `head` moves to the new node.",
          },
          body: `The new node gets the old \`head\` as its \`next\`. Then \`head\` moves to the new node.

The stage shows memory: an arrow from each node to the node after it. The chain is now 2, then 3.`,
          key: "`Node(v, head)` puts the new node in front of the chain.",
          python: "`self.next = next` stores a reference to the other object. Nothing is copied.",
        },
        {
          after: 7,
          nth: 3,
          tag: "flow",
          label: "Third node",
          say: [
            [8, "Last round, v is one. Same story: a new node, pointing to the old head."],
            [4, "Line four links it to the node with two."],
            [7, "Head moves to the front again. The chain reads one, two, three."],
            [10, "The loop is done. Line ten makes a second name, node, for walking the chain."],
          ],
          title: "The chain: 1, 2, 3",
          body: `The third node goes in front too. We built 3, then 2, then 1, so the chain now reads 1 → 2 → 3.`,
        },
        {
          after: 10,
          tag: "concept",
          label: "Walk",
          sayAsk: "Line ten points node at the same object as head. The loop will print each value. What does it print first? One: three, the first node we built. Two: one. Or three: None?",
          sayAnswer: "It prints one. We built three first, but every new node went in front. So the walk starts at one, the last node we built.",
          say: [
            [11, "Node and head are two arrows to the very same node. No copy. Line eleven checks: is there a node? Yes."],
            [12, "So line twelve prints its value: one."],
            [13, "Line thirteen is the step of the walk. Node follows the next arrow, to the node with two."],
            [11, "And back to line eleven: still a node, so we go on."],
          ],
          title: "Walk the chain",
          ask: {
            question: "The walk starts at `head`. What does it print first?",
            options: ["3", "1", "None"],
            answer: 1,
            explain: "Each new node went in front, so `head` points to the last node built: 1.",
          },
          body: `\`node = head\` gives the first node a second name. Nothing is copied.

\`while node:\` goes on while \`node\` is a node. \`node = node.next\` moves one link along.`,
          python: "`while node:` is true for any object and false for `None`.",
        },
        {
          after: 12,
          nth: 2,
          tag: "flow",
          label: "Follow next",
          say: [
            [13, "Two is printed. Line thirteen follows the next arrow again, to three."],
            [12, "Line twelve prints three."],
            [13, "Now line thirteen follows next from the last node. And the next of three is None."],
            [11, "Line eleven checks one more time. None is not a node, so the walk stops."],
          ],
          title: "Until `next` is `None`",
          body: `The walk prints 2, then 3. The \`next\` of the last node is \`None\`, so \`node\` becomes \`None\` and the loop ends.`,
          key: "`None` marks the end of the chain.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "One, two, three. The reverse of the order we built them in.",
            "Each node only knows one thing: who comes next. And head is the front door.",
            "To walk the chain, start at the front door, and follow the arrows until you reach None.",
          ],
          title: "It prints 1, 2, 3",
          body: `We built 3, 2, 1, but each new node went in front. So the walk from \`head\` prints 1, 2, 3.`,
        },
      ],
      takeaways: [
        "A node points to the next node: a chain of objects",
        "`Node(v, head)` puts a new node in front, so the order flips",
        "To walk the chain, follow `next` until you reach `None`",
      ],
    },
  },
  {
    id: "inherit",
    title: "Classes, inheritance and method lookup",
    code: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return f"{self.name} says {self.speak()}"


class Dog(Animal):
    def speak(self):          # overrides Animal.speak
        return "Woof"


rex = Dog("Rex")
print(rex.intro())           # intro comes from Animal, speak from Dog
`,
    story: {
      goals: ["See a child class get the methods of its parent", "Follow the search ladder of each message", "Watch a parent method call the child's version"],
      glossary: [
        ["Blueprint", "a `class`: it describes objects, it is not one"],
        ["Family tree", "inheritance: `class Dog(Animal)`"],
        ["Search ladder", "method lookup: the class of the object first, then its parents"],
        ["Message", "a method call, for example `rex.intro()`"],
        ["`self`", "the object that got the message"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Two blueprints today, a parent and a child.",
            [1, "Line one starts the parent blueprint, Animal."],
            [2, "Line two sets up a new animal. Every animal gets a name."],
            [5, "Line five is speak. A plain animal just says three dots."],
            [8, "And line eight is intro. It uses the name, and calls self dot speak. Remember that call."],
          ],
          title: "A parent blueprint",
          body: `\`Animal\` is a **blueprint** with three methods: \`__init__\`, \`speak\` and \`intro\`.

\`intro\` uses \`self.speak()\`. Keep an eye on that call.`,
        },
        {
          after: 8,
          nth: 2,
          tag: "concept",
          label: "Child class",
          lens: "concept",
          say: [
            "Up on the stage, the Animal blueprint appears, with its three methods.",
            [12, "Line twelve starts a second blueprint, Dog. See Animal in the brackets? That makes Dog a child of Animal."],
            [13, "Dog writes only one method, on line thirteen. Its own speak, which says Woof."],
          ],
          title: "`Dog` is a child of `Animal`",
          body: `\`class Dog(Animal)\` makes \`Dog\` a **child** of \`Animal\`. \`Dog\` writes only one method: its own \`speak\`.

Everything else, \`Dog\` gets from its parent.`,
          python: "`class Dog(Animal)` makes `Dog` a subclass of `Animal`. Its own `speak` **overrides** `Animal.speak`.",
        },
        {
          after: 13,
          nth: 2,
          tag: "concept",
          label: "Family tree",
          lens: "concept",
          sayAsk: "Line seventeen asks for a Dog named Rex. But Dog has no init of its own. What happens? One: an error, Dog can't set up an object. Two: Python uses the init of Animal. Or three: Rex is built with no name?",
          sayAnswer: "Python uses the init of Animal. It looks in Dog first, finds no init, and climbs one rung up the ladder to the parent.",
          say: [
            [17, "Look at the family tree on the stage. Dog stands below Animal. Now line seventeen asks for a dog."],
            [2, "Dog has no init, so Python climbs up to Animal, and runs the init on line two. Self is the new dog."],
            [3, "Line three gives it a name: Rex."],
            [18, "And the tag rex goes on the new dog. It's a Dog object, set up by its parent's init."],
          ],
          title: "`Dog(\"Rex\")` climbs to `Animal`",
          ask: {
            question: "`Dog` has no `__init__`. What does `Dog(\"Rex\")` do?",
            options: ["TypeError: `Dog` cannot set up an object", "It runs `Animal.__init__`", "It builds a dog with no name"],
            answer: 1,
            explain: "Python looks for `__init__` in `Dog`, finds none, and climbs to `Animal`. `self` is the new Dog object.",
          },
          body: `The **search ladder**: Python looks in the class of the object first, then in its parent. \`Dog\` has no \`__init__\`, so \`Animal.__init__\` sets up the dog.`,
          key: "A child gets every method of its parent that it does not write itself.",
        },
        {
          after: 18,
          tag: "flow",
          label: "rex.intro()",
          lens: "memory",
          sayAsk: "Intro lives in Animal, and line nine says self dot speak. There are two speak methods. Which one runs? One: the speak of Animal, the three dots. Or two: the speak of Dog, Woof?",
          sayAnswer: "The speak of Dog. The search always starts at the class of self, and self is Rex, a Dog. It doesn't matter where intro is written.",
          say: [
            [8, "Line eighteen sends the message intro to Rex. Dog has no intro, so Python climbs to Animal again, and finds it on line eight."],
            [9, "See on the stage? Self and rex point to the same dog. Line nine calls self dot speak. So which speak is it?"],
          ],
          title: "`rex.intro()`: a message to `rex`",
          ask: {
            question: "`intro` is in `Animal`. Line 9 runs `self.speak()`. Which `speak` runs?",
            options: ["`Animal.speak`: \"...\"", "`Dog.speak`: \"Woof\""],
            answer: 1,
            explain: "The search starts at the class of `self`, not at the class of the code. `self` is a Dog.",
          },
          body: `\`Dog\` has no \`intro\`, so Python climbs to \`Animal\`. \`Animal.intro\` runs, and \`self\` is \`rex\`.

The stage shows memory: \`self\` and \`rex\` point to the **same** object.`,
          python: "`rex.intro()` is the same as `Animal.intro(rex)` here.",
        },
        {
          after: 9,
          tag: "surprise",
          label: "self.speak()",
          lens: "concept",
          say: [
            [13, "The search starts at Dog, the class of self. And Dog has a speak, right on line thirteen."],
            [14, "Line fourteen returns Woof. The three dots of Animal never run."],
            [9, "Back in intro, line nine puts the sentence together: Rex says Woof."],
          ],
          title: "The parent calls the child",
          body: `The code of \`intro\` is in \`Animal\`, but the search for \`speak\` starts at the class of \`self\`: \`Dog\`. \`Dog.speak\` wins, so \`Animal.speak\` never runs.`,
          key: "The search starts at the class of `self`, every time.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "Rex says Woof.",
            "Two messages, two climbs up the ladder. Init and intro came from Animal, because Dog didn't have them.",
            "But speak came from Dog, because the search always starts at the class of self. The child's version wins.",
          ],
          title: "Rex says Woof",
          body: `\`__init__\` and \`intro\` came from \`Animal\`. \`speak\` came from \`Dog\`, because the search starts at the class of the object.`,
        },
      ],
      takeaways: [
        "A child class gets every method that it does not write itself",
        "Method lookup starts at the class of `self`, then climbs to the parent",
        "A parent method can call the child's version: `self.speak()` found `Dog.speak`",
      ],
    },
  },
  {
    id: "oop-tour",
    title: "OOP tour: abstract class, inheritance, super(), polymorphism",
    code: `from abc import ABC, abstractmethod


class Shape(ABC):               # a contract: every shape must have area()
    @abstractmethod
    def area(self):
        pass

    def describe(self):
        return f"{self.name}: area {self.area()}"


class Rect(Shape):
    def __init__(self, w, h):
        self.name = "rect"
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Square(Rect):              # a square is a rect with equal sides
    def __init__(self, side):
        super().__init__(side, side)
        self.name = "square"


class Circle(Shape):
    def __init__(self, r):
        self.name = "circle"
        self._r = r              # "private": stays inside the object

    def area(self):
        return round(3.14 * self._r ** 2, 1)


try:
    s = Shape()                  # Python refuses: area() has no body
except TypeError as e:
    print("refused:", e)

shapes = [Rect(2, 3), Square(2), Circle(1)]
for shape in shapes:
    print(shape.describe())      # one message, three answers
`,
    story: {
      goals: ["See a contract, a family tree and `super()` in one program", "Follow the search ladder of each message", "Watch one message get three answers"],
      glossary: [
        ["Contract", "an abstract class (`ABC`)"],
        ["Empty slot", "an `@abstractmethod`"],
        ["Family tree", "inheritance: `class Rect(Shape)`"],
        ["Search ladder", "method lookup: the class of the object first, then its parents"],
        ["Message", "a method call, for example `shape.describe()`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Welcome to the tour. One small program, and almost every big idea of objects.",
            [1, "Line one brings in two tools, ABC and abstractmethod. We need them to write a contract."],
            [4, "Line four starts the first blueprint, Shape."],
            [5, "And line five marks area as an empty slot. Keep an eye on that slot. Everything turns on it."],
            [9, "Line nine adds a second method, describe, with a real body."],
          ],
          title: "One contract, three shapes",
          body: `This tour shows the big ideas of OOP in one program: a contract (\`Shape\`), a family tree (\`Rect\`, \`Square\`, \`Circle\`), \`super()\`, a private attribute, and one message with three answers.

Use **Next scene** or press **Guided**. The panel shows what Python does at each moment.`,
        },
        {
          after: 9,
          nth: 2,
          tag: "concept",
          label: "Contract",
          say: [
            "Shape is done, and up on the stage it isn't an ordinary blueprint. It's a contract.",
            "It has two methods. Describe has a real body. Area is an empty slot, and every child must fill it.",
            "Here's the twist: describe already calls self dot area, before anyone has filled that slot.",
            [13, "Line thirteen starts the first child, Rect."],
            [23, "Line twenty-three, Square, a child of Rect."],
            [29, "And line twenty-nine, Circle."],
            [34, "On line thirty-four, Circle fills the empty slot with an area of its own. Let's see how the family fits together."],
          ],
          title: "`Shape` is a contract",
          body: `\`Shape\` has two methods. \`describe\` has a body. \`area\` is an **empty slot** (\`@abstractmethod\`): each child must fill it.

\`describe\` already uses \`self.area()\`, before any class gives \`area\` a body.`,
          python: "`class Shape(ABC)` with `@abstractmethod` makes an abstract class.",
        },
        {
          after: 34,
          nth: 2,
          tag: "concept",
          label: "Family tree",
          say: [
            "Look at the stage: a family tree. Shape on top, Rect and Circle below it, and Square below Rect.",
            "Rect and Circle each fill the area slot in their own way.",
            "Square fills nothing. It borrows area from Rect, and only changes how it's set up.",
            [39, "Now line thirty-nine tries something bold. It asks the contract itself for an object."],
          ],
          title: "Three children, one parent",
          body: `\`Rect\` and \`Circle\` fill the \`area\` slot, each in its own way. \`Square\` is a \`Rect\`: it keeps the \`area\` of \`Rect\` and changes only \`__init__\`.

On the stage, each child stands below its parent.`,
          python: "`Square.__mro__` is `Square`, `Rect`, `Shape`, `ABC`, `object`: the search ladder.",
        },
        {
          after: 39,
          tag: "surprise",
          label: "Refused",
          sayAsk: "Line thirty-nine asks for a Shape, straight from the contract. What happens? One: Python builds a Shape with no area. Or two: a type error, because the area slot is empty?",
          sayAnswer: "Python refuses with a type error. Before it builds anything, it checks for empty slots, and Shape still has one: area.",
          say: [
            [40, "The error jumps to line forty, where the except is waiting for it."],
            [41, "Line forty-one prints the refusal. A contract can't build objects. Only its children can."],
            [43, "So line forty-three builds three real shapes."],
            [14, "First a rect, two by three. Its init method gives it a name, a width and a height."],
            [25, "Next, a square of side two. Look at line twenty-five: super, then init. Hold that thought."],
          ],
          title: "`Shape()` is refused",
          ask: {
            question: "Line 39 runs `Shape()`. What happens?",
            options: ["Python builds a Shape with no area", "TypeError: the slot `area` is empty"],
            answer: 1,
            explain: "Python checks the empty slots before it builds an object. `Shape` still has one, so it raises TypeError.",
          },
          body: `A contract cannot make objects. The \`except\` on line 40 catches the TypeError, and line 41 prints it.`,
          key: "Build the children of an abstract class, not the class itself.",
        },
        {
          after: 25,
          tag: "concept",
          label: "super()",
          sayAsk: "The init method of Square says super, then init, with side and side. Which init runs next? One: the init of Rect, with the same object. Two: the init of Shape. Or three: the init of Square, all over again?",
          sayAnswer: "The init of Rect runs, with the very same object as self. Super means the next rung up the search ladder after Square, and that's Rect.",
          say: [
            [14, "See where we landed? Line fourteen, inside Rect. And self is still our square."],
            [15, "Line fifteen names it rect, for now. Then its width and height both become two."],
            [26, "Back in Square, line twenty-six fixes the name: square."],
            [30, "Now the third shape. A circle of radius one, and its init method starts."],
          ],
          title: "`Square(2)` asks `Rect` to set it up",
          ask: {
            question: "`Square.__init__` runs `super().__init__(side, side)`. Which `__init__` runs next?",
            options: ["`Rect.__init__`, with the same object", "`Shape.__init__`", "`Square.__init__` again"],
            answer: 0,
            explain: "`super()` is the next class up the ladder after `Square`: `Rect`. It gets the same `self`.",
          },
          body: `The ladder skips \`Square\` and runs \`Rect.__init__\` with the same object. It sets \`w\` and \`h\` to 2.

When it returns, line 26 changes \`name\` to \`"square"\`.`,
        },
        {
          after: 32,
          tag: "concept",
          label: "Private _r",
          say: [
            [32, "Line thirty-two tucks the radius away, as underscore r. See the little lock on the stage?"],
            "That underscore is a promise between programmers: hands off from outside. Want the size of the circle? Send it a message and ask for its area.",
            "Python won't stop you, though. It's an agreement, not a wall.",
            [44, "All three shapes are in the list now. Line forty-four starts the loop."],
            [45, "And line forty-five sends the first message: describe."],
          ],
          title: "`_r` stays inside the circle",
          body: `A name that starts with \`_\` is private by agreement. Code outside the class should not use \`circle._r\`. It should call \`area()\`.

On the stage, \`_r\` has a lock.`,
          python: "Python does not block `_r`: the `_` is a promise between programmers. A name with two underscores, `__r`, gets the new name `_Circle__r`.",
        },
        {
          after: 45,
          tag: "concept",
          label: "describe()",
          say: [
            "The rect gets the message describe. But Rect has no describe of its own.",
            [9, "So Python climbs the search ladder, one rung up to Shape, and finds describe on line nine."],
            [10, "Inside, self is the rect. Line ten asks self dot area. But in Shape, area is an empty slot. So which area runs?"],
          ],
          title: "`shape.describe()` climbs to `Shape`",
          body: `The loop sends \`describe\` to the rect. \`Rect\` has no \`describe\`, so Python climbs to \`Shape\`.

\`Shape.describe\` runs, and \`self\` is the rect.`,
        },
        {
          after: 10,
          tag: "surprise",
          label: "self.area()",
          sayAsk: "Describe lives in Shape, where area is only an empty slot. So when line ten says self dot area, what runs? One: the empty area of Shape. Or two: the area of Rect, because self is a rect?",
          sayAnswer: "The area of Rect runs. The search always starts at the class of self, not at the class where the code is written, and self is a rect.",
          say: [
            [19, "So the search begins at Rect, and finds area right there on line nineteen."],
            [20, "Two times three. Six."],
            [44, "Describe wraps it into a sentence, and there's the first line of output: rect, area six."],
            [9, "Next, the square gets the very same message, and climbs to describe again."],
            [19, "This time the search for area starts at Square, finds nothing, and climbs one rung to Rect. Two times two is four."],
            [44, "The second line of output: square, area four."],
            [9, "And now the circle gets the very same message."],
          ],
          title: "The contract calls the child",
          ask: {
            question: "`describe` is in `Shape`, where `area` is empty. What does `self.area()` run?",
            options: ["The empty `Shape.area`", "`Rect.area`, because `self` is a Rect"],
            answer: 1,
            explain: "The search starts at the class of `self`, not at the class of the code. `self` is a Rect.",
          },
          body: `The code of \`describe\` is in the contract, but the search for \`area\` starts at the class of \`self\`: \`Rect\`. It has \`area\`, so 2 × 3 = 6.`,
          key: "A parent can call a method that only its children define.",
        },
        {
          after: 10,
          nth: 5,
          tag: "surprise",
          label: "Three answers",
          say: [
            [34, "Last comes the circle. The search for area starts at Circle, and Circle has its own, on line thirty-four."],
            [35, "Three point one four, times the radius squared, rounded. Three point one."],
            [44, "And the third line of output: circle, area three point one."],
            "One message, three answers. The loop never asked what kind of shape it had. Each object decided for itself.",
          ],
          title: "One message, three answers",
          body: `The loop sent \`describe\` to a Rect, a Square and now a Circle. The line is the same, but \`self.area()\` finds another \`area\` each time: \`Rect.area\` two times (\`Square\` gets it from \`Rect\`), then \`Circle.area\`.`,
          key: "Polymorphism: the caller sends one message, and the object decides the answer.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "Three lines of output, and the whole tour in one small program.",
            "A contract that Python refused to build. A family tree, where children fill the empty slots or borrow them. Super, passing the same self up the ladder. A private radius behind a lock.",
            "And one message, with three different answers. Now it's your turn: change a shape, run it again, and watch the story change with you.",
          ],
          title: "What the tour showed",
          body: `Three lines of output, and five ideas of OOP. Change the code and press **Run**: the panel tells the story of your version too.`,
        },
      ],
      takeaways: [
        "An abstract class is a contract, and Python refuses to build it",
        "A child fills the slots, or gets them from its parent",
        "`super()` runs the version of the parent with the same `self`",
        "`_name` is private by agreement",
        "One message, and each object answers in its own way",
      ],
    },
  },
  {
    id: "dict",
    title: "Counting with a dict",
    code: `words = "the cat and the hat".split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
`,
    story: {
      goals: ["Use a dict as a tally sheet: one key per word", "See how `get(w, 0)` handles a missing key", "Watch a repeated word add 1 instead of a new key"],
      glossary: [
        ["Tally sheet", "a dict: `counts = {}`"],
        ["Label", "a key: here a word"],
        ["Tally", "the value for a key: here a count"],
        ["Look up, or 0", "`counts.get(w, 0)`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "Let's count words, the way you'd keep a tally on paper.",
            [1, "Line one takes a short sentence, and split cuts it into words at the spaces."],
            [2, "There they are on the stage: five words, and the appears twice. Line two makes an empty dict. That's our tally sheet."],
            [3, "Line three walks through the words, one at a time."],
          ],
          title: "A sentence and a tally sheet",
          body: `\`split()\` cuts the sentence into a list of 5 words. \`counts = {}\` is an empty **dict**: a tally sheet with no labels yet.

The loop gives each word to \`w\`, one at a time.`,
        },
        {
          after: 3,
          tag: "concept",
          label: "get(w, 0)",
          sayAsk: "The first word is the, and the tally sheet is empty. What does counts dot get, with w and zero, give back? One: an error, the key is missing. Two: zero. Or three: None?",
          sayAnswer: "It gives zero. Get looks up the key, and when the key is missing, it gives back the default you passed in. Here that's zero.",
          say: [
            [4, "Line four reads from the right. First, look up the word on the sheet. Then add one. Then write the result back under the word."],
            [3, "The is not on the sheet yet, so get gives zero, plus one is one. A new label appears: the, one."],
            [4, "Next word: cat."],
          ],
          title: "`get` never fails",
          ask: {
            question: "`counts` is empty and `w` is `'the'`. What does `counts.get(w, 0)` give?",
            options: ["KeyError: the key is missing", "0", "None"],
            answer: 1,
            explain: "`get` gives the value of the key, or the default (here `0`) when the key is missing.",
          },
          body: `\`counts.get(w, 0)\` looks up \`w\`. The key is missing, so it gives the default, \`0\`. Then \`+ 1\`, and \`counts[w] = 1\` writes a new key.`,
          python: "`counts[w]` alone raises KeyError for a missing key. `counts.get(w, 0)` gives `0` instead.",
          key: "`get(key, default)` reads a key that may not be there yet.",
        },
        {
          after: 4,
          nth: 2,
          tag: "flow",
          label: "New keys",
          say: [
            [3, "Cat is new too. Zero plus one, and cat gets a one."],
            [4, "Then comes and."],
            [3, "Also new. And gets a one. Three labels on the sheet now."],
          ],
          title: "Each new word gets a key",
          body: `\`'cat'\` and \`'and'\` are new words, so each one gets a new key with the value 1.`,
        },
        {
          after: 3,
          nth: 4,
          tag: "surprise",
          label: "Seen again",
          sayAsk: "And now the word the comes back. It's already on the sheet. What does line four do? One: it adds a second key, the. Two: the count of the goes up to two. Or three: an error, because the key already exists?",
          sayAnswer: "The count of the goes up to two. A dict holds each key only once. Get finds the old one, adds one, and the new value replaces it.",
          say: [
            [4, "Line four looks up the, and this time it's there, with a one."],
            [3, "One plus one is two. Look at the stage: no new label. The old tally just changed to two."],
            [4, "The last word is hat."],
            [3, "Hat is new, so it gets a one."],
            [5, "The words are all used up. Line five prints the tally sheet."],
          ],
          title: "A known key adds 1",
          ask: {
            question: "`'the'` comes again. What does line 4 do?",
            options: ["It adds a second key `'the'`", "`counts['the']` becomes 2", "KeyError: the key already exists"],
            answer: 1,
            explain: "A dict has each key one time. `get` finds the old value, 1, and line 4 writes 2 over it.",
          },
          body: `Now \`get\` finds the key, so it gives 1, not 0. Line 4 writes \`2\` over the old value. A dict never has the same key twice.`,
          key: "Writing to a key that exists replaces its value.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "There's our tally: the, two. Cat, one. And, one. Hat, one.",
            "One line did all the work. Look up the word, or start from zero, then add one.",
            "And see the order? A dict keeps its keys in the order they first arrived.",
          ],
          title: "The tally",
          body: `\`{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}\`. Four keys for five words, because \`'the'\` came twice. The keys keep the order in which they were first added.`,
        },
      ],
      takeaways: [
        "A dict maps each key to one value, like a tally sheet",
        "`counts.get(w, 0)` reads a key, or gives 0 when it is missing",
        "Writing to a key that exists replaces its value",
      ],
    },
  },
  {
    id: "exception",
    title: "Exceptions unwind the stack",
    code: `def parse(text):
    return int(text)

def total(items):
    s = 0
    for item in items:
        s += parse(item)
    return s

try:
    total(["1", "2", "three"])
except ValueError as err:
    print("caught:", err)
`,
    story: {
      goals: ["Watch the stack grow as functions call functions", "See an error leave each frame until something catches it", "Find out what `except ... as err` gives you"],
      glossary: [
        ["Safety net", "a `try` block with an `except`"],
        ["Error", "an exception, here `ValueError`"],
        ["Unwind", "the error leaves each frame, back to the caller"],
        ["Catch", "`except ValueError as err`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "This one is about what happens when something goes wrong, deep inside a call.",
            [1, "Line one defines parse. It turns a piece of text into a number."],
            [4, "Line four defines total. It adds up a list of texts, with parse doing the work."],
            [10, "Line ten opens a try block. Think of it as a safety net."],
            [11, "And line eleven calls total, with one, two, and the word three. Spelled out. Hmm."],
          ],
          title: "A safety net",
          body: `\`parse\` turns text into a number. \`total\` adds up a list with \`parse\`.

Line 10 opens a \`try\` block: a **safety net**. Line 11 calls \`total\` with \`"1"\`, \`"2"\` and \`"three"\`.`,
        },
        {
          after: 11,
          tag: "flow",
          label: "Stack grows",
          say: [
            [5, "A frame for total goes on the stack. Line five starts the sum at zero."],
            [7, "The first item is one. Line seven calls parse with it."],
            [2, "Now there are three frames on the stack: the global frame, total, and parse on top. Int turns the text one into the number one."],
            [6, "Back in total, s is one."],
            [2, "Then parse runs again, for two."],
            [6, "And s is three."],
          ],
          title: "Calls stack up",
          body: `Each call puts a frame on the stack: \`total\`, then \`parse\` on top of it. \`"1"\` and \`"2"\` parse fine, and \`s\` grows to 3.`,
        },
        {
          after: 6,
          nth: 3,
          tag: "surprise",
          label: "\"three\"",
          sayAsk: "The last item is the word three, spelled out in letters. Parse hands it to int. What happens? One: int returns three. Two: int returns zero. Or three: int raises a value error?",
          sayAnswer: "Int raises a value error. It can read digits, but not words. So Python stops parse right there, and throws an error.",
          say: [
            [7, "Line seven calls parse, with the word three."],
            [2, "And line two hands it to int."],
          ],
          title: "`int(\"three\")`",
          ask: {
            question: 'What does `int("three")` do?',
            options: ["It returns 3", "It returns 0", "It raises ValueError"],
            answer: 2,
            explain: "`int` reads digits, not words. It raises `ValueError`.",
          },
          body: `\`int\` reads digits like \`"2"\`, but not words. \`"three"\` is a word.`,
        },
        {
          after: 2,
          nth: 5,
          tag: "concept",
          label: "Unwind",
          sayAsk: "The error is raised inside parse, and parse has no except. What happens next? One: the program stops at once. Two: parse's frame closes, and the error goes back to its caller, total. Or three: Python skips the bad item and goes on?",
          sayAnswer: "The frame of parse closes, and the error goes back to the caller. Python walks back down the stack, frame by frame, looking for an except.",
          say: [
            [2, "Here it is, raised on line two. Look at the stack. Parse has no except, so its frame closes."],
            [7, "The error lands back in total, on line seven, the line that made the call. Total has no except either. So its frame closes too, and the running sum of three goes with it."],
            [11, "Now the error is back in the global frame, at line eleven. And line eleven sits inside the safety net."],
          ],
          title: "The error unwinds the stack",
          ask: {
            question: "`parse` raises the error and has no `except`. What happens next?",
            options: ["The program stops at once", "`parse` closes and the error goes to `total`", "Python skips the bad item"],
            answer: 1,
            explain: "An error leaves the frame and goes to the caller. Python looks for an `except` in each frame, down the stack.",
          },
          body: `No \`except\` in \`parse\`, so its frame closes and the error goes to the caller, \`total\`. No \`except\` there either, so \`total\` closes too.

The error **unwinds** the stack, frame by frame, until a \`try\` catches it.`,
          key: "An error goes back through the callers until an `except` catches it.",
          python: "Python looks for a matching `except` in each frame. The traceback lists the frames it left.",
        },
        {
          after: 11,
          nth: 2,
          tag: "concept",
          label: "Caught",
          say: [
            [12, "The error jumps to line twelve. Does except value error match? Yes, it's a value error."],
            [13, "So the error gets a name, err, and line thirteen prints it."],
          ],
          title: "`except` catches it",
          body: `\`except ValueError as err\` matches the error. \`err\` is the error object, and printing it shows its message.

The rest of \`total\` never ran. Its sum, 3, is gone.`,
          python: "`except ValueError as err` binds the exception to `err`. Python deletes `err` when the block ends.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "Caught! Invalid literal for int, with the word three.",
            "The error started two calls deep, in parse. It climbed out of parse, then out of total, until the safety net caught it.",
            "So you don't need a try in every function. One net, at the right level, is enough.",
          ],
          title: "Caught at the top",
          body: `The error was raised two calls deep, but caught in the global frame. Frames with no \`except\` just close and pass the error on.`,
        },
      ],
      takeaways: [
        "Each call puts a frame on the stack",
        "An error leaves each frame until an `except` catches it",
        "`except ValueError as err` gives the error a name",
      ],
    },
  },
  {
    id: "input",
    title: "Reading input()",
    stdin: "Ada\n36",
    code: `name = input("Name? ")
age = int(input("Age? "))
print(f"{name} will be {age + 1} next year")
`,
    story: {
      goals: ["See `input()` read one line of text", "Find out why the age needs `int()`", "Build a sentence with an f-string"],
      glossary: [
        ["Typed line", "what `input()` reads: one line"],
        ["Text", "a string (`str`)"],
        ["Turn into a number", "`int(...)`"],
        ["Fill-in sentence", "an f-string: `f\"{name} ...\"`"],
      ],
      scenes: [
        {
          after: 0,
          tag: "setup",
          label: "The setup",
          say: [
            "This program talks with you. It asks two questions, and someone types the answers: Ada, and thirty-six.",
            [1, "Line one shows the question, Name, and waits for a line of typing."],
          ],
          title: "A program that asks",
          body: `\`input("Name? ")\` shows the question and waits. Here the answers are typed for us: \`Ada\`, then \`36\`.`,
        },
        {
          after: 1,
          tag: "concept",
          label: "input()",
          sayAsk: "Line two will read the next answer, thirty-six. What kind of thing does input give back? One: a number. Or two: a string of text, the characters three and six?",
          sayAnswer: "A string of text. Input always gives back text, even when the person types digits.",
          say: [
            [2, "Ada came back, and name points to it. See on the stage? It's text, in quotes. Now line two asks for the age."],
          ],
          title: "`input()` gives text",
          ask: {
            question: "Line 2 reads `36`. What does `input()` give back?",
            options: ["The number 36", "The string \"36\""],
            answer: 1,
            explain: "`input()` always gives a string, even when the person types digits.",
          },
          body: `\`input()\` reads one line and gives it back as a **string**. \`name\` points to \`'Ada'\`.`,
          python: "`input(prompt)` writes the prompt, reads one line, and returns it as a `str`, without the newline.",
        },
        {
          after: 2,
          tag: "surprise",
          label: "int()",
          sayAsk: "Line two wraps input in int. What if it didn't? What would age plus one do with the text thirty-six? One: give thirty-seven. Two: give three, six, one. Or three: a type error?",
          sayAnswer: "A type error. Python won't add a number to a string. That's why line two turns the text into a real number first.",
          say: [
            [3, "Look at age on the stage. No quotes now: it's the number thirty-six. So line three can add one to it."],
          ],
          title: "`int()` makes a number",
          ask: {
            question: 'Without `int()`, `age` would be `"36"`. What would `age + 1` do?',
            options: ["Give 37", "Give \"361\"", "Raise TypeError"],
            answer: 2,
            explain: "Python does not add a string and an int. It raises TypeError. `int()` turns the text into a number first.",
          },
          body: `\`int("36")\` turns the text into the number 36. Now \`age + 1\` is 37.

Line 3 builds the sentence with an **f-string**: each \`{...}\` is filled in with a value.`,
          key: "`input()` gives text. Use `int()` to get a number.",
        },
        {
          after: "end",
          tag: "result",
          label: "Result",
          say: [
            "Ada will be thirty-seven next year.",
            "Input always hands you text. When you need a number, wrap it in int.",
            "And the f-string fills each blank of the sentence with a value.",
          ],
          title: "Ada will be 37 next year",
          body: `\`name\` stayed text. \`age\` became a number, so \`age + 1\` worked. The f-string put both into one sentence.`,
        },
      ],
      takeaways: [
        "`input()` reads one line and gives a string",
        "`int(...)` turns text like `\"36\"` into a number",
        "An f-string fills each `{...}` with a value",
      ],
    },
  },
];
