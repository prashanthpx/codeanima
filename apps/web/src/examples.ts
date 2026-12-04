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
  },
  {
    id: "input",
    title: "Reading input()",
    stdin: "Ada\n36",
    code: `name = input("Name? ")
age = int(input("Age? "))
print(f"{name} will be {age + 1} next year")
`,
  },
];
