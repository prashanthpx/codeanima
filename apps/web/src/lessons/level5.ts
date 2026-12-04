// Level 5: objects and classes. OOP is told with one set of story words, in every lesson
// and on the Concept view of the stage: a class is a blueprint, an object is built from it,
// a method call is a message, and the search for a method is a ladder up the family tree.
// The explain panel shows the ladder live (components/OopLive.tsx).
import type { Glossary, Lesson } from "./types.ts";

const W = {
  blueprint: ["Blueprint", "a `class`: it describes objects, it is not one"],
  object: ["Object", "a thing built from a class (an instance)"],
  tag: ["Name tag", "a variable that points to an object"],
  message: ["Message", "a method call, for example `rex.learn()`"],
  self: ["`self`", "the object that got the message"],
  family: ["Family tree", "inheritance: `class Dog(Animal)`"],
  ladder: ["Search ladder", "method lookup: the class of the object first, then its parents"],
  contract: ["Contract", "an abstract class (`ABC`)"],
  slot: ["Empty slot", "an `@abstractmethod` that a child must fill"],
  superCall: ["`super()`", "the next class up the ladder, with the same `self`"],
  forms: ["Many forms", "polymorphism: one call, and the object decides the answer"],
  shelf: ["Shared shelf", "a class attribute: one value, in the class"],
  pocket: ["Own pocket", "an object attribute: `self.x = …`"],
} satisfies Record<string, [string, string]>;

const words = (...keys: (keyof typeof W)[]): Glossary => keys.map((k) => W[k]);

export const LEVEL_5: Lesson[] = [
  {
    id: "classes-and-objects",
    level: 5,
    title: "Blueprints and objects",
    summary: "A class is a blueprint. Objects are built from it. `self` is the object.",
    hook: `A **class** is a blueprint. It describes what its objects have and what they can do. It is not a dog: it is the plan for a dog.

Here one blueprint builds two dogs. Both dogs use the same \`learn\` method. Do they also share their tricks?`,
    code: `class Dog:
    def __init__(self, name):
        self.name = name
        self.tricks = 0

    def learn(self):
        self.tricks += 1


rex = Dog("Rex")
fido = Dog("Fido")
rex.learn()
rex.learn()
print(rex.name, rex.tricks)
print(fido.name, fido.tricks)
`,
    expect: { stdout: "Rex 2\nFido 0\n", error: null },
    predict: {
      question: "`rex` learns two tricks. What does the last line print?",
      options: ["Fido 0", "Fido 2", "AttributeError"],
      answer: 0,
      explain: "Each object has its own attributes. `rex.learn()` changes only `rex.tricks`, so `fido.tricks` is still 0.",
    },
    minutes: 9,
    goals: ["See a class as a blueprint, not an object", "Watch `__init__` fill in a new object", "Find out what `self` is"],
    glossary: words("blueprint", "object", "tag", "message", "self"),
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Let's meet our first blueprint.",
          [1, "Look at line one. The word class tells Python: get ready, I'm about to describe a kind of thing. Here, that thing is a dog."],
          [2, "Python reads the body of the class, line by line. Line two describes how to set up a new dog."],
          [6, "And line six describes a trick that a dog can learn. Notice that no dog exists yet. Python is only reading the plan."],
        ],
        title: "A blueprint for dogs",
        body: `Line 1 starts a \`class\` statement. Python reads the body and makes a **blueprint** with the name \`Dog\`.

No dog exists yet. A blueprint only describes dogs.`,
      },
      {
        after: 6,
        nth: 2,
        tag: "concept",
        label: "Blueprint",
        say: [
          "Python has finished reading the plan. Up on the stage, a new blueprint appears, with the name Dog.",
          "Inside it are the two methods that we just read: in-it and learn.",
          "Remember this part: there is just one copy of each method, and it lives in the blueprint.",
          [10, "Now line ten asks for a real dog."],
        ],
        title: "`Dog` is a blueprint with two methods",
        body: `The blueprint holds two methods: \`__init__\` and \`learn\`. There is **one copy** of each method, in the class.

The objects that we build will not get copies. They use the methods of their class.`,
        python: "`class Dog:` makes a class object and binds the name `Dog` to it. A `def` in the class body makes a method.",
      },
      {
        after: 10,
        tag: "flow",
        label: "Build rex",
        sayAsk: "Line ten says Dog, with the name Rex. Python calls the init method, and init has a helper called self. So what is self? One: the Dog class. Two: the new, empty object. Or three: the name rex?",
        sayAnswer: "Self is the brand new, empty object. Python makes the object first, then hands it to init to fill in. The name rex comes last.",
        say: [
          [2, "Watch the init method start. Python has just built an empty dog, and inside init, that dog is called self."],
          [3, "Line three gives it a name: Rex."],
          [4, "Line four gives it a trick counter, starting at zero."],
          [11, "The init method is done. Only now does the tag rex get pinned onto the new dog. You can see it on the stage."],
        ],
        title: '`Dog("Rex")` builds an object',
        ask: {
          question: '`Dog("Rex")` runs `__init__(self, name)`. What is `self`?',
          options: ["The class `Dog`", "The new, empty object", "The name `rex`"],
          answer: 1,
          explain: "Python first makes a new, empty object. Then it calls `__init__` with that object as `self`. The name `rex` points to it only when `__init__` is done.",
        },
        body: `Python makes a new, empty \`Dog\` object and gives it to \`__init__\` as \`self\`. Lines 3 and 4 put two attributes on it: \`name\` and \`tricks\`.

When \`__init__\` is done, line 10 puts the name tag \`rex\` on the new object.`,
        python: '`Dog("Rex")` makes the object with `Dog.__new__`, then runs `Dog.__init__(obj, "Rex")`.',
      },
      {
        after: 11,
        tag: "flow",
        label: "Build fido",
        say: [
          [2, "Line eleven asks the same blueprint for a second dog. Init runs again, with a fresh, empty self."],
          [3, "This time, the name is Fido."],
          [4, "And Fido gets a trick counter of its own, also at zero."],
          [12, "Now there are two dogs on the stage. Two objects, one blueprint. Each dog keeps its own name and counter, while the methods stay in the class."],
        ],
        title: "A second object with its own attributes",
        body: `The same blueprint builds a second dog. It has its **own** \`name\` and its own \`tricks\`.

Two objects, one class. The methods stay in the class.`,
        key: "Attributes live in the object. Methods live in the class.",
      },
      {
        after: 12,
        tag: "concept",
        label: "rex.learn()",
        sayAsk: "Line twelve sends the message learn to Rex. Inside learn, line seven adds one to self dot tricks. Which dog changes? One: only Rex. Two: Rex and Fido. Or three: the Dog class itself?",
        sayAnswer: "Only Rex changes. The message went to Rex, so inside learn, self is Rex. Fido is not touched at all.",
        say: [
          [6, "Here's the secret. Rex dot learn really means: take the learn method from the Dog blueprint, and run it with Rex as self."],
          [7, "The stage now shows memory. See how self and rex are two arrows to the very same dog? So when line seven adds one, it's Rex's counter that goes up."],
          [13, "Line thirteen sends the same message again."],
          [7, "And Rex is up to two tricks."],
          [14, "What about Fido? Fido never got a message, so Fido still has zero."],
        ],
        title: "`rex.learn()`: a message to `rex`",
        lens: "memory",
        ask: {
          question: "`rex.learn()` runs line 7: `self.tricks += 1`. Which object changes?",
          options: ["Only `rex`", "`rex` and `fido`", "The class `Dog`"],
          answer: 0,
          explain: "The message goes to `rex`, so in `learn`, `self` is `rex`. Only `rex.tricks` changes.",
        },
        body: `Python finds \`learn\` in the class of \`rex\` and calls it with \`rex\` as \`self\`. The stage now shows memory: \`self\` and \`rex\` point to the **same** object.

\`self.tricks += 1\` changes that object, and only that object.`,
        python: "`rex.learn()` is the same as `Dog.learn(rex)`.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "And there's our answer: Rex two, Fido zero.",
          "One blueprint, and one learn method, shared by every dog. But each dog keeps its own pocket of attributes.",
          "And self is not magic. It's simply the object in front of the dot.",
        ],
        title: "Rex 2, Fido 0",
        body: `\`rex\` learned two tricks. \`fido\` learned none. Each object keeps its own attributes, but both use the one \`learn\` method of the class.`,
        key: "`self` is not magic. It is the object before the dot.",
      },
    ],
    takeaways: [
      "A class is a blueprint, and `Dog(...)` builds an object from it",
      "`__init__` fills in a new object, and `self` is that object",
      "`rex.learn()` means `Dog.learn(rex)`: the method is shared, the attributes are not",
    ],
    tweak: {
      task: 'Add a method `show(self)` that returns `self.name + " knows " + str(self.tricks)`. Let `fido` learn one trick, then print `fido.show()`.',
      goalText: "Prints Fido knows 1",
      goal: { contains: "Fido knows 1" },
      hint: "Put `def show(self):` in the class, under `learn`. Then call `fido.learn()` before you print.",
      solution: `class Dog:
    def __init__(self, name):
        self.name = name
        self.tricks = 0

    def learn(self):
        self.tricks += 1

    def show(self):
        return self.name + " knows " + str(self.tricks)


rex = Dog("Rex")
fido = Dog("Fido")
fido.learn()
print(fido.show())
`,
    },
    check: [
      {
        question: "You build 100 dogs. How many copies of the method `learn` are in memory?",
        options: ["1, in the class", "100, one in each object", "101"],
        answer: 0,
        explain: "Methods live in the class. Every object uses the same one.",
      },
      {
        question: "In `fido.learn()`, what is `self`?",
        options: ["`Dog`", "`fido`", "`rex`"],
        answer: 1,
        explain: "`self` is the object before the dot.",
      },
    ],
  },
  {
    id: "inheritance-and-lookup",
    level: 5,
    title: "Inheritance and the search ladder",
    summary: "A child class gets the methods of its parent. Python climbs to find a method.",
    hook: `A child class gets everything that its parent has. \`class Dog(Animal)\` means: a Dog **is an** Animal.

Here \`Dog\` replaces only one method, \`speak\`. But \`intro\` is in \`Animal\`, and it calls \`self.speak()\`. Which \`speak\` will it get?`,
    code: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return self.name + " says " + self.speak()


class Dog(Animal):
    def speak(self):
        return "Woof"


rex = Dog("Rex")
print(rex.intro())
`,
    expect: { stdout: "Rex says Woof\n", error: null },
    predict: {
      question: "What does the program print?",
      options: ["Rex says ...", "Rex says Woof", "AttributeError: Dog has no intro"],
      answer: 1,
      explain: "`intro` comes from `Animal`. In it, `self` is `rex`, a Dog. `self.speak()` starts the search at `Dog` again, so the `speak` of Dog runs.",
    },
    minutes: 10,
    goals: ['Read `class Dog(Animal)` as "a Dog is an Animal"', "Follow the search ladder of a method call", "See why `self.speak()` can run the method of a child"],
    glossary: words("blueprint", "family", "ladder", "message", "self"),
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "This time, we have a whole family of blueprints.",
          [1, "Line one begins the parent, Animal. Later, at line twelve, comes its child, Dog."],
          [5, "Python reads the methods one by one. Here's speak."],
          [8, "And here's intro. Nothing runs yet. Python is still only reading the plan."],
        ],
        title: "A family of blueprints",
        body: `This program has two blueprints. \`Animal\` is the parent. \`Dog\` is its child.

On the stage, a child stands below its parent, with an **is a** line between them.`,
      },
      {
        after: 8,
        nth: 2,
        tag: "concept",
        label: "Animal",
        say: [
          "The Animal blueprint is ready. Up on the stage, it holds three methods.",
          "Its speak just says three dots. An animal in general has no sound of its own.",
          "Keep an eye on intro. It builds a sentence, and it asks self dot speak for the sound.",
          [12, "Now line twelve starts a second blueprint, Dog, a child of Animal."],
          [13, "Line thirteen gives Dog a speak of its own. Hold on to that thought."],
        ],
        title: "`Animal`: the parent blueprint",
        body: `\`Animal\` has three methods: \`__init__\`, \`speak\` and \`intro\`. Its \`speak\` gives only \`"..."\`: an animal in general has no sound.

\`intro\` builds a sentence. It asks \`self.speak()\` for the sound.`,
      },
      {
        after: 13,
        nth: 2,
        tag: "concept",
        label: "Dog is Animal",
        say: [
          "See the Dog blueprint standing below Animal, with an is a line between them? That's what Animal in the brackets on line twelve means.",
          "Dog writes only one method, its own speak. It covers up the speak of Animal. That's called an override.",
          "Everything else, init and intro, Dog simply inherits, for free.",
          [17, "Line seventeen asks for a real dog. But wait. Dog has no init of its own."],
        ],
        title: "`Dog` is an `Animal`",
        body: `\`class Dog(Animal)\` makes a child class. \`Dog\` defines only \`speak\`, and it **replaces** the \`speak\` of \`Animal\`. This is an override.

\`Dog\` gets \`__init__\` and \`intro\` from \`Animal\` with no extra code.`,
        python: "`Dog.__bases__` is `(Animal,)`. `Dog.speak` overrides `Animal.speak`.",
      },
      {
        after: 17,
        tag: "flow",
        label: "Build rex",
        sayAsk: "Line seventeen builds a Dog named Rex. But the Dog blueprint has no init method. So what happens? One: a type error, because Dog has no init. Two: Python uses the init of Animal. Or three: the new dog gets no name?",
        sayAnswer: "Python uses the init of Animal. It climbs the search ladder: first Dog, then Animal. Animal has an init, so that one runs, with the new dog as self.",
        say: [
          [2, "Watch the search ladder. Dog says no, so Python climbs one rung up to Animal, and runs its init."],
          [3, "Line three gives the new object a name, Rex. And self here is a Dog, not a plain animal."],
          [18, "Now the tag rex is pinned on. Next, line eighteen sends rex a message: intro."],
        ],
        title: '`Dog("Rex")` borrows `__init__`',
        ask: {
          question: '`Dog` has no `__init__`. What happens at `Dog("Rex")`?',
          options: ["TypeError: Dog has no `__init__`", "Python uses the `__init__` of `Animal`", "The object gets no `name`"],
          answer: 1,
          explain: "Python climbs the ladder: `Dog` first, then `Animal`. `Animal` has `__init__`, so it runs, with the new Dog as `self`.",
        },
        body: `Look at the search ladder below: \`Dog\` has no \`__init__\`, so Python climbs to \`Animal\`.

\`Animal.__init__\` runs, but \`self\` is a **Dog**. The object is a Dog with the name \`"Rex"\`.`,
      },
      {
        after: 18,
        tag: "concept",
        label: "rex.intro()",
        say: [
          "Rex gets the message intro. Where does Python look first? In the class of rex, Dog.",
          [8, "Dog has no intro, so up the ladder we go. Animal has one, and line eight starts to run it."],
          [9, "Remember, self is still rex. Line nine needs a sound, so it calls self dot speak. And that's the big question."],
        ],
        title: "`rex.intro()` climbs the ladder",
        body: `\`rex\` is a Dog. Python asks \`Dog\` for \`intro\`: no. Then it asks \`Animal\`: yes.

\`Animal.intro\` runs, and \`self\` is still \`rex\`.`,
        python: "Python searches the classes in `Dog.__mro__`: `Dog`, then `Animal`, then `object`.",
      },
      {
        after: 9,
        tag: "surprise",
        label: "self.speak()",
        sayAsk: "Line nine lives in the Animal blueprint, and it calls self dot speak. Which speak runs? One: the speak of Animal, because the code is in Animal. Or two: the speak of Dog, because self is a Dog?",
        sayAnswer: "The speak of Dog runs. Python doesn't care where the code is written. It looks at the object, and self is rex, a Dog, so the search starts at Dog again.",
        say: [
          [13, "See the jump? Python went right back to the bottom of the ladder, and found speak in Dog, on line thirteen."],
          [14, "Line fourteen hands back Woof."],
          [9, "And back in intro, the sentence is complete. Here's the idea to keep: every message starts its search at the object's own class."],
        ],
        title: "`self.speak()` starts at the bottom again",
        ask: {
          question: "Line 9 is in `Animal`, and it calls `self.speak()`. Which `speak` runs?",
          options: ["`Animal.speak`, because the code is in Animal", "`Dog.speak`, because `self` is a Dog"],
          answer: 1,
          explain: "Python does not look at where the code is. It looks at the object: `self` is `rex`, a Dog, so the search starts at `Dog` again.",
        },
        body: `This is the key moment of inheritance. The code of \`intro\` is in \`Animal\`, but the search for \`speak\` starts at the class of \`self\`: \`Dog\`.

\`Dog\` has \`speak\`, so \`"Woof"\` comes back.`,
        key: "A method call starts its search at the class of the object, not at the class where the code is.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Rex says Woof. Two blueprints built one sentence: intro came from Animal, and Woof came from Dog.",
          "That's why an override works. The parent's code calls the child's version, because self is the child.",
          "So a child can change one small part, and still reuse everything else.",
        ],
        title: "Rex says Woof",
        body: `\`intro\` came from \`Animal\`. \`speak\` came from \`Dog\`. Two classes built one sentence.

This is why an override works: the code of the parent calls the version of the child.`,
      },
    ],
    takeaways: [
      "`class Dog(Animal)` gives `Dog` every method of `Animal`",
      "A method call searches the class of the object first, then its parents",
      "In a parent method, `self.method()` can run the override of the child",
    ],
    tweak: {
      task: 'Add `class Puppy(Dog)` with its own `speak` that returns `"Yip"`. Print `Puppy("Bit").intro()`.',
      goalText: "Prints Bit says Yip",
      goal: { contains: "Bit says Yip" },
      hint: "`class Puppy(Dog):` and then a `def speak(self):` that returns the new sound.",
      solution: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return self.name + " says " + self.speak()


class Dog(Animal):
    def speak(self):
        return "Woof"


class Puppy(Dog):
    def speak(self):
        return "Yip"


rex = Dog("Rex")
print(rex.intro())
print(Puppy("Bit").intro())
`,
    },
    check: [
      {
        question: "`Puppy(Dog)` has no `intro`. Where does Python find it?",
        options: ["In `Dog`", "In `Animal`, after it asks `Puppy` and `Dog`", "Nowhere: AttributeError"],
        answer: 1,
        explain: "The ladder is `Puppy`, `Dog`, `Animal`. Only `Animal` has `intro`.",
      },
      {
        question: "What does an override do?",
        options: ["It deletes the method of the parent", "It replaces the method for the child class and its children", "It changes the method for every class"],
        answer: 1,
        explain: "The parent keeps its own version. Objects of the child class find the new version first.",
      },
    ],
  },
  {
    id: "contracts-and-super",
    level: 5,
    title: "Contracts and super()",
    summary: "An abstract class is a contract. `super()` runs the version of the parent.",
    hook: `Some blueprints are not finished on purpose. An **abstract** class is a contract: it says "every shape has an \`area\`", but it leaves that slot empty.

\`super()\` lets a child run the version of its parent. Here a \`Square\` is a \`Rect\` with equal sides.`,
    code: `from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def area(self):
        pass


class Rect(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Square(Rect):
    def __init__(self, side):
        super().__init__(side, side)


try:
    Shape()
except TypeError:
    print("Shape() refused")

sq = Square(3)
print(sq.area())
`,
    expect: { stdout: "Shape() refused\n9\n", error: null },
    predict: {
      question: "What does `Shape()` on line 25 do?",
      options: ["It builds a Shape with no area", "It raises TypeError", "It returns None"],
      answer: 1,
      explain: "`Shape` has an empty slot: the abstract method `area`. Python does not build an object from a class with empty slots.",
    },
    minutes: 11,
    goals: ["See an abstract class as a contract with empty slots", "Watch Python refuse an unfinished class", "Follow `super()` to the `__init__` of the parent"],
    glossary: words("contract", "slot", "family", "ladder", "superCall"),
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          [1, "Line one borrows two tools from Python's A B C module: ABC, and abstractmethod."],
          [4, "Line four starts a blueprint called Shape. But this one is special."],
          [5, "Line five puts a little label on the method below it. It says: this one is abstract."],
          [6, "Line six is the method that gets the label: area. On the stage, watch for a dashed slot. It's a promise that some child will have to keep."],
        ],
        title: "A contract and two shapes",
        body: `\`Shape\` is a contract. \`Rect\` and \`Square\` are real shapes.

Watch the dashed slot on the stage: it is a promise that a child class must keep.`,
      },
      {
        after: 6,
        nth: 3,
        tag: "concept",
        label: "Contract",
        say: [
          "Shape is ready, and it's not a normal blueprint. It's a contract.",
          "It says every shape must have an area. But look at the area slot on the stage. It's dashed, and empty. Shape gives no answer of its own.",
          [10, "So who fills it? Line ten starts Rect, a child that signs the contract."],
          [11, "Line eleven gives Rect its own in-it, for a width and a height."],
          [15, "And line fifteen is the important one. Rect writes an area, with a real body."],
        ],
        title: "`Shape` is a contract",
        body: `\`Shape(ABC)\` with \`@abstractmethod\` says: every shape **must** have \`area\`. But \`Shape\` gives no body for it. Its slot is empty.`,
        python: "`ABC` and `@abstractmethod` come from the `abc` module.",
      },
      {
        after: 15,
        nth: 2,
        tag: "concept",
        label: "Rect fills it",
        say: [
          "Rect is built. Up on the stage, its area slot isn't dashed any more. It has a real body: width times height.",
          "The contract is met, so Python will happily build Rect objects.",
          [19, "Line nineteen starts one more blueprint, Square, a child of Rect."],
          [20, "Line twenty gives Square an in-it of its own, and nothing else. No area at all. Where will a square get one?"],
        ],
        title: "`Rect` fills the slot",
        body: `\`Rect\` is a \`Shape\`, and it gives \`area\` a body: \`w * h\`.

Now the contract is met, so Python can build \`Rect\` objects.`,
      },
      {
        after: 20,
        nth: 2,
        tag: "concept",
        label: "Square",
        say: [
          "Square writes just one method, its own init, which takes a single side. It has no area at all. It'll borrow the one from Rect.",
          [24, "Now line twenty four opens a try block. We're about to test the contract."],
          [25, "Line twenty five asks for a plain Shape. Can Python build an object from a contract with an empty slot?"],
        ],
        title: "`Square` is a `Rect`",
        body: `\`Square\` has its own \`__init__\` with one side. It has no \`area\`: it gets the one from \`Rect\`.`,
      },
      {
        after: 25,
        tag: "surprise",
        label: "Refused",
        say: [
          [25, "No. Python checks the slots before it builds anything. Area is still empty, so it raises a type error, and no shape is made."],
          [26, "The error jumps to line twenty six, where except catches it."],
          [27, "And line twenty seven prints: Shape refused."],
          "Here's the rule to keep. A contract can't make objects. It only makes rules for its children.",
        ],
        title: "`Shape()` is refused",
        body: `Python checks the slots before it builds. \`area\` is still empty, so Python raises \`TypeError\` and builds nothing.

The \`except\` on line 26 catches the error, and line 27 prints the message.`,
        key: "An abstract class cannot make objects. It only makes rules for its children.",
      },
      {
        after: 29,
        tag: "flow",
        label: "Build sq",
        say: [
          "Line twenty nine asks for a Square with a side of three.",
          [20, "Python builds an empty square and runs its init. Self is the new square, and side is three."],
          [21, "But Square doesn't set a width or a height itself. Line twenty one hands the job to its parent, with super."],
        ],
        title: "`Square(3)` builds a square",
        body: `Python makes a new \`Square\` object and runs \`Square.__init__\` with \`side = 3\`.

\`Square.__init__\` does not set \`w\` and \`h\` itself. It asks its parent to do it.`,
      },
      {
        after: 21,
        tag: "concept",
        label: "super()",
        sayAsk: "Line twenty one calls super, then init, with side and side. Which init runs? One: the init of Square, again. Two: the init of Rect, the next class up. Or three: the init of Shape?",
        sayAnswer: "The init of Rect runs. Super means the next class up the search ladder after Square, and that's Rect. It runs with the very same self.",
        say: [
          [11, "Watch the ladder. Super skips Square and climbs one rung to Rect."],
          [12, "Line twelve puts a width of three on the square."],
          [13, "Line thirteen adds a height of three. Same object, same self, all the way through."],
          [30, "Back at the top, the tag sq is pinned on. The child reused its parent's code without copying a word."],
        ],
        title: "`super()` asks the parent",
        ask: {
          question: "Line 21 calls `super().__init__(side, side)`. Which `__init__` runs?",
          options: ["`Square.__init__` again", "`Rect.__init__`, the next class up", "`Shape.__init__`"],
          answer: 1,
          explain: "`super()` means: the next class up the ladder after `Square`. That is `Rect`. It runs with the same `self`.",
        },
        body: `\`super()\` skips \`Square\` and asks \`Rect\`. \`Rect.__init__\` runs with the **same** object as \`self\`, and it sets \`w = 3\` and \`h = 3\`.

The child uses the code of the parent. It does not copy it.`,
        python: "Here `super().__init__(3, 3)` does the same as `Rect.__init__(self, 3, 3)`.",
      },
      {
        after: 30,
        tag: "result",
        label: "sq.area()",
        say: [
          "Line thirty sends sq the message area. Square has no area, so up the ladder we go.",
          [15, "Rect has one, on line fifteen."],
          [16, "Width times height. Three times three. That's nine."],
          [30, "One contract, one class that keeps it, and one child that reuses everything."],
        ],
        title: "9: the area comes from `Rect`",
        body: `\`sq.area()\` climbs the ladder: \`Square\` has no \`area\`, and \`Rect\` has it. 3 × 3 = 9.

One contract, one class that keeps it, and one child that reuses everything.`,
      },
    ],
    takeaways: [
      "An abstract class is a contract: a child class must fill its empty slots",
      "Python refuses to build a class that still has empty slots",
      "`super()` runs the version of the parent, with the same `self`",
    ],
    tweak: {
      task: "Add `class Circle(Shape)` with `__init__(self, r)` and an `area` that returns `3 * self.r * self.r`. Print `Circle(2).area()`.",
      goalText: "Prints 12",
      goal: { contains: "12" },
      hint: "Copy the shape of `Rect`: an `__init__` that keeps `r`, and an `area` that uses it.",
      solution: `from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def area(self):
        pass


class Rect(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return 3 * self.r * self.r


print(Circle(2).area())
`,
    },
    check: [
      {
        question: "A child of `Shape` has no `area`. What happens when you build it?",
        options: ["It works, and `area` gives None", "TypeError, the same as for `Shape`", "SyntaxError"],
        answer: 1,
        explain: "The slot is still empty in the child, so the child is abstract too.",
      },
      {
        question: "In `Square.__init__`, what does `super()` stand for?",
        options: ["The class `Shape`", "The next class after `Square` in the search order, for the same object", "A new `Rect` object"],
        answer: 1,
        explain: "`super()` continues the search above `Square`, and it keeps the same `self`.",
      },
    ],
  },
  {
    id: "polymorphism",
    level: 5,
    title: "One message, many answers",
    summary: "Polymorphism: the same call, and each object answers in its own way.",
    hook: `**Polymorphism** means "many forms": one message, and each kind of object answers in its own way.

In Python, the objects do not need a common parent. Here a cat, a duck and a robot share only the name of a method.`,
    code: `class Cat:
    def speak(self):
        return "Meow"


class Duck:
    def speak(self):
        return "Quack"


class Robot:
    def speak(self):
        return "Beep"


for thing in [Cat(), Duck(), Robot()]:
    print(thing.speak())
`,
    expect: { stdout: "Meow\nQuack\nBeep\n", error: null },
    predict: {
      question: "`Cat`, `Duck` and `Robot` have no common parent class. What does the loop do?",
      options: ["TypeError at the Duck", "It prints Meow, Quack, Beep", "It prints Meow three times"],
      answer: 1,
      explain: "Python looks up `speak` on each object at the moment of the call. Each class has its own `speak`, so each object gives its own answer.",
    },
    minutes: 8,
    goals: ["Send one message to three kinds of objects", "See each class answer in its own way", "Learn why Python needs no common parent (duck typing)"],
    glossary: words("blueprint", "object", "message", "forms"),
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "Meet three strangers.",
          [1, "Line one is a Cat."],
          [6, "Line six, a Duck."],
          [11, "And line eleven, a Robot. No family here. None of them is the parent of another."],
          [12, "But listen closely. Each one has a method with the very same name: speak."],
        ],
        title: "Three strangers",
        body: `Three blueprints: \`Cat\`, \`Duck\` and \`Robot\`. They are not a family: no class is the parent of another.

Each one has a method with the same name: \`speak\`.`,
      },
      {
        after: 12,
        nth: 2,
        tag: "concept",
        label: "Blueprints",
        say: [
          "Up on the stage, three separate blueprints, each with its own speak inside. See how no line joins them?",
          "The only thing they share is a name.",
          [16, "Now line sixteen builds one object from each blueprint, and puts them in a list."],
        ],
        title: "Same name, three bodies",
        body: `On the stage, three separate blueprints each have their own \`speak\`. No line joins them. Only the name of the method is the same.`,
      },
      {
        after: 16,
        tag: "flow",
        label: "Three objects",
        say: [
          "The loop picks the first object. The tag thing now points at the Cat.",
          [17, "Line seventeen sends thing the message speak. But thing is just a tag. So who will answer?"],
        ],
        title: "One object of each kind",
        body: `Line 16 builds a list with a Cat, a Duck and a Robot. The loop name \`thing\` points to one of them at a time.

Now \`thing\` is the Cat.`,
      },
      {
        after: 17,
        tag: "concept",
        label: "Cat answers",
        say: [
          [2, "Python asks the class of thing. That's Cat, and Cat has a speak."],
          [3, "Line three hands back Meow, and out it goes."],
          [17, "The loop moves on. The tag thing slides over to the Duck, and the very same line runs again."],
        ],
        title: "`thing.speak()`: the Cat answers",
        body: `Python asks the class of \`thing\`: \`Cat\`. It has \`speak\`, so \`Cat.speak\` runs and gives \`"Meow"\`.`,
      },
      {
        after: 17,
        nth: 2,
        tag: "surprise",
        label: "Duck answers",
        sayAsk: "Line seventeen runs again, word for word the same. But now thing points at the Duck. What does thing dot speak give? One: Meow, because the line did not change. Or two: Quack, because the object changed?",
        sayAnswer: "It gives Quack. The line is the same, but thing points at a different object. Python looks up speak on the Duck, so the Duck's version runs.",
        say: [
          [7, "Watch the jump. This time, Python lands in the Duck blueprint, on line seven."],
          [8, "And Quack comes back."],
          "Here's the secret. Python finds the method at the very moment of the call, on whatever object is in front of the dot. One message, many answers.",
          [17, "One more time. It's the Robot's turn."],
        ],
        title: "Same line, new answer",
        ask: {
          question: "The same line runs again, now with the Duck. What does `thing.speak()` give?",
          options: ['`"Meow"`: the line did not change', '`"Quack"`: the object changed'],
          answer: 1,
          explain: "The line is the same, but `thing` points to another object. Python looks up `speak` on the Duck, so the version of Duck runs.",
        },
        body: `Line 17 did not change. The object did. Python looks up \`speak\` **at the moment of the call**, on the object that \`thing\` points to now.

This is polymorphism: the caller does not need to know the kind of object.`,
        key: "The method that runs depends on the object, not on the line of code.",
      },
      {
        after: 17,
        nth: 3,
        tag: "flow",
        label: "Robot answers",
        say: [
          [12, "Off to the Robot blueprint, on line twelve."],
          [13, "Beep."],
          "Notice that the loop never asked what kind of thing it held. If it can speak, that's good enough. People call this duck typing.",
        ],
        title: "And the Robot says Beep",
        body: `A third kind of object gives a third answer. The loop never checks the type.`,
        python: 'This style is called **duck typing**: "if it can speak, it is good enough".',
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Meow, Quack, Beep. One message, three answers.",
          "And here's the beauty of it. Write a fourth blueprint with a speak, drop it in the list, and the loop works without changing a single line.",
        ],
        title: "Meow, Quack, Beep",
        body: `One message, three answers. Add a fourth class with a \`speak\`, and the loop works with no change.`,
      },
    ],
    takeaways: [
      "Polymorphism: one call, and the object decides the answer",
      "Python looks up the method on the object at the moment of the call",
      "Duck typing: any object with the method works, with no common parent",
    ],
    tweak: {
      task: 'Add a class `Cow` whose `speak` returns `"Moo"`, and put a `Cow()` in the list.',
      goalText: "Prints Moo",
      goal: { contains: "Moo" },
      solution: `class Cat:
    def speak(self):
        return "Meow"


class Duck:
    def speak(self):
        return "Quack"


class Robot:
    def speak(self):
        return "Beep"


class Cow:
    def speak(self):
        return "Moo"


for thing in [Cat(), Duck(), Robot(), Cow()]:
    print(thing.speak())
`,
    },
    check: [
      {
        question: "You add `class Fish:` with no `speak`, and put a `Fish()` in the list. What happens?",
        options: ["It prints None", "AttributeError when the loop gets to the fish", "The loop skips the fish"],
        answer: 1,
        explain: "Python looks for `speak` on the fish and its class. It finds nothing, so it raises AttributeError.",
      },
      {
        question: "What decides which `speak` runs on line 17?",
        options: ["The line number", "The class of the object that `thing` points to", "The order of the classes in the file"],
        answer: 1,
        explain: "The lookup starts at the class of the object, at the moment of the call.",
      },
    ],
  },
  {
    id: "shared-class-attributes",
    level: 5,
    title: "The shared class attribute",
    summary: "A name in the class body is shared by every object. A list there is a trap.",
    hook: `An attribute can live in the object or in the class. A name in the class body, such as \`members = []\`, lives in the **class**: one value for all objects.

Two teams, two new members. How many lists are there?`,
    code: `class Team:
    members = []

    def __init__(self, name):
        self.name = name

    def join(self, person):
        self.members.append(person)


red = Team("red")
blue = Team("blue")
red.join("Ana")
blue.join("Bo")
print(red.members)
`,
    expect: { stdout: "['Ana', 'Bo']\n", error: null },
    predict: {
      question: "What does line 15 print?",
      options: ["['Ana']", "['Ana', 'Bo']", "AttributeError: red has no members"],
      answer: 1,
      explain: "`members` is a class attribute: one list, in the class. `red.join` and `blue.join` both append to that list.",
    },
    minutes: 9,
    goals: ["Tell a class attribute from an object attribute", "See the lookup of an attribute climb from the object to its class", "Correct the bug: make the list in `__init__`"],
    glossary: words("blueprint", "object", "shelf", "pocket", "self"),
    scenes: [
      {
        after: 0,
        tag: "setup",
        label: "The setup",
        say: [
          "One blueprint, two teams. Let's see where each team keeps its things.",
          [1, "Line one starts the Team blueprint."],
          [2, "Now look at line two. A list called members, sitting right in the class body, not inside init. Remember that."],
          [7, "Then come two methods, init and join."],
        ],
        title: "Two teams, one blueprint",
        body: `One blueprint, \`Team\`, and two teams built from it: \`red\` and \`blue\`.

Look at where each attribute lives: in the class, or in the object.`,
      },
      {
        after: 7,
        nth: 2,
        tag: "concept",
        label: "Shared list",
        say: [
          "The blueprint is done. Up on the stage, members sits on the blueprint itself. Think of it as a shared shelf: one list, for every team this blueprint will ever build.",
          [11, "Line eleven builds the red team."],
          [5, "Init gives it a name, red, in its own pocket."],
          [12, "And line twelve builds the blue team."],
        ],
        title: "`members` lives in the class",
        body: `\`members = []\` is in the class body, not in \`__init__\`. So the list belongs to the **blueprint** \`Team\`: one list, on a shared shelf.

On the stage, the blueprint shows \`members\` as class data.`,
        python: "`members` is a class attribute. It is in `Team.__dict__`.",
      },
      {
        after: 12,
        tag: "flow",
        label: "Two teams",
        say: [
          [4, "Init runs again, with a fresh, empty self."],
          [5, "Blue gets a name in its own pocket too."],
          "Now look closely at both objects. Each has a name, and nothing else. No members anywhere. Init never made one.",
          [13, "So what happens when line thirteen asks red to take in a new member?"],
        ],
        title: "Two objects with only a `name`",
        body: `Each team gets its own \`name\` in its own pocket. Look at the objects: they have **no** \`members\` attribute. \`__init__\` never makes one.`,
      },
      {
        after: 13,
        tag: "concept",
        label: "red.join()",
        sayAsk: "Line thirteen sends red the message join, with Ana. Inside join, line eight uses self dot members. But red has no members of its own. So what does it find? One: an attribute error. Two: the list in the Team class. Or three: a new, empty list just for red?",
        sayAnswer: "It finds the list in the Team class. Looking up an attribute climbs just like a method: first the object's own pocket, then its class. Red's pocket has no members, so Python reaches the shared shelf.",
        say: [
          [7, "The stage now shows memory. Self is red, and red's pocket holds only a name."],
          [8, "So Python climbs to the shelf, and append puts Ana into the shared list. Not red's list. The blueprint's list."],
          [14, "Now line fourteen sends the same message to blue, with Bo. Can you guess where Bo will land?"],
        ],
        title: "`self.members` climbs to the class",
        lens: "memory",
        ask: {
          question: "`red` has no `members` attribute. What does `self.members` on line 8 find?",
          options: ["AttributeError", "The list in the class `Team`", "A new empty list for `red`"],
          answer: 1,
          explain: "The lookup of an attribute climbs the same way as a method: first the object, then its class. `red` has no `members`, so Python finds the list in `Team`.",
        },
        body: `The stage now shows memory. \`self\` is \`red\`, and \`red\` has only \`name\`. Python climbs to the class and finds the shared list.

\`append\` changes that list: the one in the class.`,
        python: "`red.members` looks in `red.__dict__` first, then in `Team.__dict__`.",
      },
      {
        after: 14,
        tag: "surprise",
        label: "Bo joins",
        say: [
          [7, "Self is blue now. And blue's pocket has no members either."],
          [8, "So up it climbs, to the very same shelf, and Bo goes into the very same list."],
          "Red and blue now share their members. Nobody asked for that!",
          [15, "So when line fifteen prints red's members, what will we see?"],
        ],
        title: "Bo joins the same list",
        lens: "memory",
        body: `\`blue.join("Bo")\` climbs to the same class and appends to the **same** list.

Now red and blue share their members. Nobody asked for this.`,
        key: "A mutable class attribute is shared by every object. A change through one object changes it for all.",
      },
      {
        after: "end",
        tag: "result",
        label: "Result",
        say: [
          "Ana and Bo. Red has two members, even though only Ana joined red.",
          "A list on the shared shelf belongs to every object. Change it through one, and it changes for all.",
          "The fix? Make the list inside init, with self dot members. Then each team gets its own list, in its own pocket.",
        ],
        title: "Red has two members",
        body: `\`red.members\` and \`blue.members\` are one list. The correction: make the list in \`__init__\` with \`self.members = []\`, so that each team gets its own list.`,
      },
    ],
    takeaways: [
      "A name in the class body is a class attribute, shared by all objects",
      "Lookup goes to the object first, then to the class, then to the parents",
      "Make a list for each object in `__init__`: `self.members = []`",
    ],
    tweak: {
      task: "Correct the bug: give each team its own list, so that line 15 prints `['Ana']`.",
      goalText: "Prints ['Ana']",
      goal: { stdout: "['Ana']\n" },
      hint: "Remove `members = []` from the class body. Put `self.members = []` in `__init__`.",
      solution: `class Team:
    def __init__(self, name):
        self.name = name
        self.members = []

    def join(self, person):
        self.members.append(person)


red = Team("red")
blue = Team("blue")
red.join("Ana")
blue.join("Bo")
print(red.members)
`,
    },
    check: [
      {
        question: "`Team.count = 0` is a class attribute. Then `red.count = 5` runs. What is `blue.count`?",
        options: ["5", "0", "AttributeError"],
        answer: 1,
        explain: "An assignment through `red` makes a new attribute on `red`. It does not change the class. `blue.count` still finds `Team.count`, which is 0.",
      },
      {
        question: "Where do you make a list that each object owns?",
        options: ["In the class body", "In `__init__`, with `self.items = []`", "At the top of the file"],
        answer: 1,
        explain: "`__init__` runs one time for each new object, so each object gets a new list.",
      },
    ],
  },
];
