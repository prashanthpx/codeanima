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
    samples: [
      {
        kind: "pitfall",
        title: "The missing self",
        intro: "`tricks = 0` in `__init__` looks like it sets up the dog. But with no `self.` in front, it is only a local name. Watch where `tricks` goes on line 4.",
        code: `class Dog:
    def __init__(self, name):
        self.name = name
        tricks = 0

    def learn(self):
        self.tricks += 1


rex = Dog("Rex")
rex.learn()
print(rex.name, rex.tricks)
`,
        expect: { stdout: "", error: "AttributeError" },
        goals: ["See why `tricks = 0` in `__init__` does not reach the object", "Read the AttributeError that it causes later", "Know the correct form: `self.tricks = 0`"],
        glossary: [
          ["Local name", "a name in a function: it ends with the call"],
          ["Attribute", "`self.tricks`: a name in the pocket of the object"],
          ["No attribute", "`AttributeError`: the object has no such name"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "The same dog blueprint, with one small change. Can you spot it?",
              [1, "Line one starts the Dog class."],
              [2, "Line two is init. It sets up each new dog."],
              [6, "And line six is learn. It adds one to the trick counter."],
              [10, "Line ten builds a dog named Rex."],
            ],
            title: "Five letters are missing",
            body: `Line 3 says \`self.name = name\`. Line 4 says \`tricks = 0\`, with no \`self.\` in front.

Watch where each name goes when \`__init__\` runs.`,
          },
          {
            after: 10,
            tag: "concept",
            label: "Build rex",
            lens: "memory",
            sayAsk: "Line four says tricks equals zero, with no self in front. Where does tricks go? One: on the new dog, like the name. Or two: into a local name of init, which is gone when init ends?",
            sayAnswer: "Into a local name of init. With no self dot in front, Python makes a plain variable in the function, the same as in any function. When init ends, that variable is gone.",
            say: [
              [3, "Line three puts the name Rex on self, the new dog. Look at the dog on the stage: it has a name now."],
              [4, "Line four makes tricks. But look where it appears: in the frame of init, next to self and name. Not on the dog."],
              [11, "Init is over, and its frame is gone, with tricks inside it. The dog has a name, and nothing else."],
            ],
            title: "`tricks = 0` stays in `__init__`",
            ask: {
              question: "Line 4 runs `tricks = 0`. Where does `tricks` go?",
              options: ["On the new dog, like `name`", "Into a local name of `__init__`, gone when the call ends"],
              answer: 1,
              explain: "With no `self.` in front, an assignment makes a local name in the function. It is gone when `__init__` returns.",
            },
            body: `\`self.name = name\` puts \`name\` on the object. \`tricks = 0\` makes a **local name** in \`__init__\`, the same as in any function.

When \`__init__\` returns, its local names are gone. The dog has only \`name\`.`,
            key: "Only `self.x = …` puts `x` on the object.",
          },
          {
            after: 11,
            tag: "surprise",
            label: "rex.learn()",
            say: [
              [7, "Line eleven sends Rex the message learn. Line seven wants to add one to self dot tricks. To add one, Python must first read the old value."],
              [11, "But the dog has no tricks, and neither has the class. Python raises an attribute error, and the program stops."],
            ],
            title: "`self.tricks += 1` has nothing to read",
            body: `\`+=\` reads the old value first, then writes the new one. Python looks for \`tricks\` on \`rex\`, then in the class \`Dog\`. Neither has it.

The error shows on line 7, but the bug is on line 4.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Attribute error: Dog object has no attribute tricks.",
              "The error shows at line seven, but the bug is on line four. A name with no self dot belongs to the function, not to the object.",
              "The correct form is self dot tricks equals zero. In every method, an attribute of the object needs self dot in front.",
            ],
            title: "AttributeError at line 7, bug at line 4",
            body: `\`AttributeError: 'Dog' object has no attribute 'tricks'\`.

Write \`self.tricks = 0\` in \`__init__\`. The same bug comes back in any method: \`total = 0\` is local, \`self.total = 0\` is on the object.`,
          },
        ],
        takeaways: [
          "In a method, `x = 0` makes a local name, and `self.x = 0` makes an attribute",
          "The error shows later, on the first line that reads `self.x`",
          "Every attribute of the object needs `self.` in front, in every method",
        ],
        fix: {
          task: "Change line 4 so that the dog gets its own trick counter. Then `rex.learn()` works, and line 12 prints `Rex 1`.",
          goal: { stdout: "Rex 1\n", error: null },
          goalText: "Prints `Rex 1`",
          hint: "An attribute of the object needs `self.` in front: `self.tricks = 0`.",
          solution: `class Dog:
    def __init__(self, name):
        self.name = name
        self.tricks = 0

    def learn(self):
        self.tricks += 1


rex = Dog("Rex")
rex.learn()
print(rex.name, rex.tricks)
`,
        },
      },
      {
        kind: "deeper",
        title: "A bank account",
        intro: "A real class keeps its data safe. `deposit` and `withdraw` change the balance, and `withdraw` **refuses** to go below zero. Every change goes through a method.",
        code: `class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance
        self.history = []

    def deposit(self, amount):
        self.balance += amount
        self.history.append(amount)

    def withdraw(self, amount):
        if amount > self.balance:
            return False
        self.balance -= amount
        self.history.append(-amount)
        return True


ana = Account("Ana", 50)
ana.deposit(30)
ok = ana.withdraw(100)
ana.withdraw(20)
print(ana.owner, ana.balance, ok)
print(ana.history)
`,
        expect: { stdout: "Ana 60 False\n[30, -20]\n", error: null },
        goals: ["Give each object a list of its own in `__init__`", "Change the object only through its methods", "Return a value from a method to tell if it worked"],
        glossary: [
          ...words("object", "message", "pocket"),
          ["Guard", "an `if` in a method that protects the data of the object"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A bank account is a classic class. It holds data, and the methods that change that data safely.",
              [1, "Line one starts the Account blueprint."],
              [2, "Init sets up a new account, with an owner and a starting balance."],
              [7, "Deposit adds money."],
              [11, "And withdraw takes money out, but only when there's enough."],
              [19, "Line nineteen opens an account for Ana, with fifty."],
            ],
            title: "An account with three methods",
            body: `\`Account\` keeps three attributes: \`owner\`, \`balance\` and \`history\`.

Its methods are the only way the program changes them.`,
          },
          {
            after: 19,
            tag: "flow",
            label: "Open account",
            lens: "memory",
            say: [
              [3, "Init runs, with self as the new account. Line three stores the owner, Ana."],
              [4, "Line four stores the balance, fifty."],
              [5, "And line five gives the account a history list of its own, empty for now. Every account gets a fresh one."],
              [20, "Line twenty deposits thirty."],
            ],
            title: "Each account gets its own list",
            body: `\`self.history = []\` runs one time for each new account, so each account gets a **new** list in its own pocket.`,
            python: "`ana.history` is in `ana.__dict__`, not in the class.",
          },
          {
            after: 20,
            tag: "flow",
            label: "deposit()",
            say: [
              [8, "Self is ana. Line eight adds thirty to the balance. Eighty now."],
              [9, "Line nine notes the deposit in the history list."],
              [21, "Now line twenty one tries to take out a hundred, and keeps the answer in ok."],
            ],
            title: "`ana.deposit(30)`",
            body: `The method changes two attributes of the same object: the balance goes up to 80, and the history gets \`30\`.`,
          },
          {
            after: 21,
            tag: "surprise",
            label: "The guard",
            sayAsk: "Ana has eighty, and line twenty one asks to withdraw a hundred. What happens? One: the balance goes down to minus twenty. Two: withdraw gives back False, and nothing changes. Or three: Python raises an error?",
            sayAnswer: "Withdraw gives back False, and nothing changes. Line twelve is a guard. It checks the request before it touches the balance.",
            say: [
              [12, "Line twelve compares a hundred with the balance, eighty. Too much."],
              [13, "So line thirteen returns False right away. The balance is never touched."],
              [22, "Line twenty two asks for twenty. That's fine."],
              [12, "The guard checks again. Twenty is not more than eighty."],
              [14, "Line fourteen takes the money out. Sixty left."],
              [16, "The history records it, and line sixteen returns True."],
              [23, "Line twenty three prints the owner, the balance, and ok."],
            ],
            title: "The method protects the object",
            ask: {
              question: "Ana has 80. Line 21 asks to withdraw 100. What happens?",
              options: ["The balance goes down to -20", "`withdraw` returns `False`, and nothing changes", "Python raises an error"],
              answer: 1,
              explain: "Line 12 checks the amount first. It is too much, so line 13 returns `False` before the balance changes.",
            },
            body: `Line 12 is a **guard**: it checks the request before it changes anything. A request for too much gets \`False\` back.

The second request, 20, passes the guard and changes the balance.`,
            key: "A method can refuse a change. Code outside the class never touches the balance itself.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Ana, sixty, False. Then the history: thirty, and minus twenty.",
              "The account never went below zero, because every change went through a method that checks first. That's the real job of a class: it keeps the data and its rules together.",
            ],
            title: "Ana 60 False",
            body: `The balance is 60, the big withdrawal was refused, and the history shows each change.

The data and the rules for it live in one class.`,
          },
        ],
        takeaways: [
          "Make a list for each object in `__init__`: `self.history = []`",
          "Methods change the attributes of the object, and can refuse a bad change",
          "A method can return a value, such as `True` or `False`, to report what it did",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The forgotten super()",
        intro: "`Dog` gets its own `__init__` for a `breed`, and forgets the one in `Animal`. Nothing fails when the dog is built. Watch what the dog is missing.",
        code: `class Animal:
    def __init__(self, name):
        self.name = name

    def intro(self):
        return self.name + " says hi"


class Dog(Animal):
    def __init__(self, name, breed):
        self.breed = breed


rex = Dog("Rex", "beagle")
print(rex.breed)
print(rex.intro())
`,
        expect: { stdout: "beagle\n", error: "AttributeError" },
        goals: ["See that the `__init__` of a child replaces the one of its parent", "Find the attribute that was never set", "Call the parent with `super().__init__(name)`"],
        glossary: [
          ...words("family", "ladder", "superCall"),
          ["Override", "a child method with the same name: the method of the parent does not run"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Animal and Dog again. This time, a dog has one more thing: a breed.",
              [1, "Line one starts Animal. Its init, on line two, sets the name."],
              [5, "Line five is intro. It uses self dot name."],
              [9, "Line nine starts Dog, a child of Animal."],
              [10, "And line ten gives Dog an init of its own, with a name and a breed."],
              [14, "Line fourteen builds Rex, a beagle."],
            ],
            title: "A child with its own `__init__`",
            body: `\`Animal.__init__\` sets \`name\`. \`Dog\` writes its own \`__init__\` to set \`breed\`.

Look at line 11: it is the only line in \`Dog.__init__\`.`,
          },
          {
            after: 14,
            tag: "concept",
            label: "Build rex",
            lens: "memory",
            sayAsk: "Dog has an init, and Animal has one too. When line fourteen builds Rex, which init runs? One: both of them, first the init of Animal, then the init of Dog. Or two: only the init of Dog?",
            sayAnswer: "Only the init of Dog. The search ladder stops at the first init it finds, and that's in Dog. The init of Animal never runs, unless Dog asks for it.",
            say: [
              [11, "Watch the ladder. Python finds init in Dog, and stops there. Line eleven sets the breed, beagle."],
              [15, "Init is done. Look at rex on the stage. It has a breed, but no name. Line three never ran."],
            ],
            title: "`Dog.__init__` replaces `Animal.__init__`",
            ask: {
              question: "Both classes have `__init__`. Which one runs at `Dog(\"Rex\", \"beagle\")`?",
              options: ["Both: first `Animal.__init__`, then `Dog.__init__`", "Only `Dog.__init__`"],
              answer: 1,
              explain: "The search stops at the first `__init__` it finds, in `Dog`. Python never calls the parent's `__init__` by itself.",
            },
            body: `The search for \`__init__\` stops at \`Dog\`. \`Animal.__init__\` does not run, so \`self.name = name\` never runs.

The object has \`breed\`, and **no** \`name\`. There is no error yet.`,
            key: "A child `__init__` overrides the parent's. Python does not call both.",
          },
          {
            after: 15,
            tag: "surprise",
            label: "rex.intro()",
            say: [
              [16, "Line fifteen printed beagle, and all looks fine. Now line sixteen asks rex for intro."],
              [6, "Intro comes from Animal. Line six reads self dot name. But rex has no name."],
              [16, "An attribute error, and the program stops at line sixteen."],
            ],
            title: "The error shows up far from the bug",
            body: `\`intro\` comes from \`Animal\`, and it reads \`self.name\`. \`rex\` has no \`name\`, and neither has its class.

The error is in \`intro\`. The bug is in \`Dog.__init__\`.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Attribute error: Dog object has no attribute name.",
              "The error shows in intro, far away from the bug. The bug is the init of Dog, which never called its parent.",
              "The correct form: start the init of Dog with super, dot init, with name. Then Animal sets the name, and Dog adds the breed.",
            ],
            title: "AttributeError: no `name`",
            body: `\`AttributeError: 'Dog' object has no attribute 'name'\`.

Start \`Dog.__init__\` with \`super().__init__(name)\`. Then the parent sets its attributes, and the child adds its own.`,
          },
        ],
        takeaways: [
          "A child `__init__` replaces the `__init__` of the parent",
          "Call `super().__init__(...)` so that the parent sets its attributes too",
          "The AttributeError shows later, in a method that reads the missing attribute",
        ],
        fix: {
          task: "Change `Dog.__init__` so that the parent sets the name too. Then line 16 prints `Rex says hi`.",
          goal: { stdout: "beagle\nRex says hi\n", error: null },
          goalText: "Prints `beagle`, then `Rex says hi`",
          hint: "Add `super().__init__(name)` as the first line of `Dog.__init__`.",
          solution: `class Animal:
    def __init__(self, name):
        self.name = name

    def intro(self):
        return self.name + " says hi"


class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed


rex = Dog("Rex", "beagle")
print(rex.breed)
print(rex.intro())
`,
        },
      },
      {
        kind: "deeper",
        title: "A pay ladder",
        intro: "A family of three: a `Director` is a `Manager`, and a `Manager` is an `Employee`. One `pay` method in the parent works for all of them, and each call climbs as high as it needs.",
        code: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def bonus(self):
        return 0

    def pay(self):
        return self.salary + self.bonus()


class Manager(Employee):
    def bonus(self):
        return self.salary // 10


class Director(Manager):
    pass


for p in [Employee("Ana", 100), Manager("Bo", 200), Director("Cy", 300)]:
    print(p.name, p.pay())
`,
        expect: { stdout: "Ana 100\nBo 220\nCy 330\n", error: null },
        goals: ["Follow the search ladder up three classes", "See a method of the parent call the override of a child", "See a class with only `pass` get everything from its parents"],
        glossary: words("family", "ladder", "message", "self"),
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three classes for a small company: Employee, Manager, and Director.",
              [1, "Line one starts Employee. Every employee has a name and a salary."],
              [9, "Pay, on line nine, adds the salary and a bonus. It asks self dot bonus for the bonus."],
              [13, "Line thirteen makes Manager, a child of Employee. It overrides bonus: a tenth of the salary."],
              [18, "And line eighteen makes Director, a child of Manager. Its body is just pass. It adds nothing at all."],
              [22, "Line twenty two hires one of each, in a list."],
            ],
            title: "Three classes, one ladder",
            body: `The ladder is \`Director\`, then \`Manager\`, then \`Employee\`.

\`pay\` is written only one time, in \`Employee\`. \`bonus\` is in \`Employee\` and in \`Manager\`.`,
          },
          {
            after: 22,
            tag: "flow",
            label: "Ana's pay",
            say: [
              [3, "Each hire runs the init of Employee. Even the Director climbs two rungs to find it."],
              [23, "All three are built. The loop starts with Ana, a plain Employee."],
              [10, "Pay runs, and line ten calls self dot bonus."],
              [7, "Ana is an Employee, so the bonus of Employee runs: zero."],
              [23, "Ana got a hundred. Next comes Bo, a Manager."],
            ],
            title: "Ana: no bonus",
            body: `\`Employee.pay\` runs with \`self = Ana\`. The search for \`bonus\` starts at \`Employee\`, so the bonus is 0.`,
          },
          {
            after: 23,
            nth: 2,
            tag: "concept",
            label: "Bo's bonus",
            say: [
              [10, "Bo is a Manager. Pay still comes from Employee, and line ten calls self dot bonus again."],
              [15, "But the search starts at the class of Bo. Manager has a bonus: a tenth of two hundred. Twenty."],
              [23, "Bo gets two hundred and twenty. Now Cy, the Director."],
            ],
            title: "Bo: the parent calls the child",
            body: `\`pay\` is in \`Employee\`, but \`self\` is a \`Manager\`. So \`self.bonus()\` finds \`Manager.bonus\` first.`,
            key: "The search starts at the class of the object, every time.",
          },
          {
            after: 23,
            nth: 3,
            tag: "surprise",
            label: "Cy climbs",
            sayAsk: "Cy is a Director, and Director has no methods at all. Which bonus does Cy get? One: zero, from Employee. Two: thirty, from Manager. Or three: an attribute error?",
            sayAnswer: "Thirty, from Manager. The ladder goes Director, then Manager, then Employee. Manager is the first rung with a bonus, so the search stops there.",
            say: [
              [10, "Pay comes from Employee, two rungs up."],
              [15, "And bonus comes from Manager, one rung up. Thirty."],
              [22, "Cy gets three hundred and thirty, and the loop is done."],
            ],
            title: "Cy: the first rung wins",
            ask: {
              question: "`Director` has only `pass`. Which `bonus` does Cy get?",
              options: ["0, from `Employee`", "30, from `Manager`", "AttributeError"],
              answer: 1,
              explain: "The search goes `Director`, `Manager`, `Employee`. `Manager` is the first class with `bonus`, so the search stops there.",
            },
            body: `\`Director\` has no methods. The search climbs: \`Director\` has no \`bonus\`, \`Manager\` has it. It stops at the **first** class that has the name.`,
            python: "`Director.__mro__` is `(Director, Manager, Employee, object)`.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Ana a hundred, Bo two hundred and twenty, Cy three hundred and thirty.",
              "One pay method, written once, served three classes. Each call climbed only as high as it needed, and stopped at the first rung with the method.",
            ],
            title: "One `pay`, three answers",
            body: `\`pay\` is written once. Each object found \`bonus\` at the first class up its own ladder.

To change the bonus of directors only, add a \`bonus\` to \`Director\`. Nothing else changes.`,
          },
        ],
        takeaways: [
          "The search goes up the ladder, and stops at the first class with the name",
          "A child with only `pass` gets every method of its parents",
          "A method of the parent can call the override of any child, through `self`",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "Calling the parent by name",
        intro: "`Rect.__init__(side, side)` looks like a call to the parent. But it forgets `self`. Watch which value Python takes as `self`.",
        code: `class Rect:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Square(Rect):
    def __init__(self, side):
        Rect.__init__(side, side)


sq = Square(3)
print(sq.area())
`,
        expect: { stdout: "", error: "TypeError" },
        goals: ["See what `Rect.__init__(...)` needs that `super().__init__(...)` does not", "Read the TypeError: a missing argument", "Know the two correct forms"],
        glossary: [
          ...words("ladder", "superCall"),
          ["Plain function", "`Rect.__init__`: a method taken from the class, with no object"],
          ["Missing argument", "`TypeError`: a parameter got no value"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A Rect and a Square again, with no contract this time. Look closely at how Square calls its parent.",
              [1, "Line one starts Rect, with a width and a height."],
              [2, "Its init, on line two, takes three things: self, w, and h."],
              [10, "Line ten starts Square, a child of Rect."],
              [11, "The init of Square takes one side. Then line twelve calls Rect dot init, by its class name."],
              [15, "Line fifteen builds a square with a side of three."],
            ],
            title: "The parent, called by name",
            body: `\`Square.__init__\` does not use \`super()\`. It calls \`Rect.__init__\` through the class name, with two values.

\`Rect.__init__\` wants three: \`self\`, \`w\` and \`h\`.`,
          },
          {
            after: 15,
            tag: "concept",
            label: "Call by name",
            sayAsk: "Line twelve calls Rect dot init, with side and side. The init of Rect wants self, w, and h. What happens? One: w and h are both three. Two: a type error, because h is missing. Or three: Python makes a new Rect?",
            sayAnswer: "A type error. Through the class name, init is a plain function, and Python does not fill in self. So the first three becomes self, the second three becomes w, and h gets nothing.",
            say: [[12, "Python built an empty square, and its init runs. Self is the new square, and side is three. Now line twelve runs."]],
            title: "`Rect.__init__(side, side)`",
            ask: {
              question: "Line 12 calls `Rect.__init__(side, side)`. What happens?",
              options: ["`w` and `h` are both 3", "TypeError: `h` is missing", "Python makes a new `Rect`"],
              answer: 1,
              explain: "Through the class, `Rect.__init__` is a plain function. Python does not fill in `self`, so the values shift: `self = 3`, `w = 3`, and `h` gets nothing.",
            },
            body: `\`sq.area()\` fills in \`self\` for you: the object before the dot. \`Rect.__init__\` has **no** object before the dot, only a class.

So the values shift: \`self = 3\`, \`w = 3\`, and \`h\` gets nothing.`,
          },
          {
            after: 12,
            tag: "surprise",
            label: "self is lost",
            say: [
              [12, "Python refuses before the init of Rect even starts. It's missing one argument: h."],
              [15, "The error goes back to line fifteen, and the program stops. The square never got a width or a height."],
            ],
            title: "Missing one argument: `h`",
            body: `Python checks the arguments before it runs \`Rect.__init__\`. Three parameters, two values: \`TypeError\`.

The square was built, but it has no \`w\` and no \`h\`.`,
            key: "A method called through its class needs the object as the first argument.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Type error: Rect init is missing one required argument, h.",
              "The cause: a method that you call through its class name needs the object passed in by hand.",
              "Two correct forms. Super, dot init, with side and side: super fills in self for you. Or Rect dot init, with self, side, and side.",
            ],
            title: "TypeError: `self` was not passed",
            body: `\`TypeError: Rect.__init__() missing 1 required positional argument: 'h'\`.

Write one of these instead:
- \`super().__init__(side, side)\`: \`super()\` passes \`self\` for you, or
- \`Rect.__init__(self, side, side)\`: pass \`self\` by hand.

Prefer \`super()\`: it keeps working when the parent class changes its name.`,
          },
        ],
        takeaways: [
          "`Parent.method(...)` is a plain function: you must pass `self` first",
          "`super().method(...)` passes `self` for you",
          "A missing argument in a call to the parent often means a missing `self`",
        ],
        fix: {
          task: "Change line 12 so that the parent sets `w` and `h` on the square. Then line 16 prints `9`.",
          goal: { stdout: "9\n", error: null },
          goalText: "Prints `9`",
          hint: "Use `super().__init__(side, side)`, or pass `self` first: `Rect.__init__(self, side, side)`.",
          solution: `class Rect:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Square(Rect):
    def __init__(self, side):
        super().__init__(side, side)


sq = Square(3)
print(sq.area())
`,
        },
      },
      {
        kind: "deeper",
        title: "A report template",
        intro: "A contract can do real work. `render` is written once in `Report`, and it calls an **empty slot**, `body`. A grandchild builds on the `body` of its parent with `super().body()`.",
        code: `from abc import ABC, abstractmethod


class Report(ABC):
    @abstractmethod
    def body(self):
        pass

    def render(self):
        return "== " + self.body() + " =="


class Sales(Report):
    def __init__(self, total):
        self.total = total

    def body(self):
        return str(self.total) + " sold"


class Weekly(Sales):
    def body(self):
        return super().body() + " this week"


print(Weekly(42).render())
`,
        expect: { stdout: "== 42 sold this week ==\n", error: null },
        goals: ["See a method of the contract call a slot that a child fills", "Use `super()` in a normal method, not only in `__init__`", "Follow one call through three classes"],
        glossary: words("contract", "slot", "ladder", "superCall"),
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A small report tool. One contract, and two real reports.",
              [1, "Line one borrows ABC and abstractmethod."],
              [4, "Line four starts Report, the contract."],
              [6, "Body is the empty slot. Every report must say what's in it."],
              [9, "But render, on line nine, is a full method. It puts a frame around the body."],
              [13, "Line thirteen starts Sales, which fills the slot."],
              [21, "Line twenty one starts Weekly, a child of Sales, with a body of its own."],
              [26, "Line twenty six builds a weekly report of forty two, and asks it to render."],
            ],
            title: "A contract with a full method",
            body: `\`Report\` has an empty slot, \`body\`, and a full method, \`render\`, that uses it.

\`Sales\` fills the slot. \`Weekly\` changes the body of \`Sales\` a little.`,
          },
          {
            after: 26,
            tag: "flow",
            label: "render()",
            say: [
              [15, "Weekly has no init, so Python climbs to Sales. Line fifteen stores the total, forty two."],
              [10, "Now render. Weekly has none, Sales has none, so it comes from Report. Line ten calls self dot body."],
            ],
            title: "`render` comes from the contract",
            body: `\`Weekly(42)\` borrows \`__init__\` from \`Sales\`. Then \`render\` climbs to \`Report\`.

\`render\` calls \`self.body()\`, and \`self\` is a \`Weekly\` report.`,
          },
          {
            after: 10,
            tag: "concept",
            label: "Weekly body",
            say: [[23, "Self is a Weekly report, so the search starts at Weekly, and finds its body. Line twenty three calls super, dot body."]],
            title: "The slot is filled from below",
            body: `The contract does not know the kind of report. \`self.body()\` starts the search at \`Weekly\`, and \`Weekly\` has \`body\`.`,
            key: "A full method in a contract can call an empty slot. The child decides what runs.",
          },
          {
            after: 23,
            tag: "surprise",
            label: "super().body()",
            sayAsk: "Line twenty three is in Weekly, and it calls super, dot body. Which body runs? One: the body of Weekly again, over and over. Two: the body of Sales. Or three: the empty slot in Report?",
            sayAnswer: "The body of Sales. Super means the next class up the ladder after Weekly, and that's Sales. It has a real body, so that one runs, with the same self.",
            say: [
              [18, "Line eighteen builds the text: forty two sold."],
              [23, "Back in Weekly, line twenty three adds: this week."],
              [10, "And back in render, the frame goes around it."],
            ],
            title: "`super()` in a normal method",
            ask: {
              question: "Line 23 is in `Weekly` and calls `super().body()`. Which `body` runs?",
              options: ["`Weekly.body` again, over and over", "`Sales.body`", "The empty slot in `Report`"],
              answer: 1,
              explain: "`super()` means the next class up the ladder after `Weekly`: `Sales`. Its `body` runs, with the same `self`.",
            },
            body: `\`super()\` works in any method, not only in \`__init__\`. \`Weekly.body\` asks \`Sales.body\` for its text, and adds to it.

The child **extends** the method of its parent. It does not copy it.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "The report says: forty two sold this week, in a frame.",
              "Three classes built one line. Report gave the frame, Sales gave the number, and Weekly added the words at the end, with super.",
            ],
            title: "== 42 sold this week ==",
            body: `\`Report\` gave the frame, \`Sales\` gave the number, and \`Weekly\` added \`" this week"\`.

This shape is common: a contract with a full method that calls the slots its children fill.`,
          },
        ],
        takeaways: [
          "A full method in a contract can call an abstract method that a child fills",
          "`super().method()` runs the version of the parent in any method",
          "An override can extend the parent's result instead of replacing it",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "Asking for the type",
        intro: "Instead of a method in each class, one function checks `type(thing) == Cat`. It looks safe, until a `Kitten` arrives.",
        code: `class Cat:
    pass


class Kitten(Cat):
    pass


class Duck:
    pass


def speak(thing):
    if type(thing) == Cat:
        return "Meow"
    if type(thing) == Duck:
        return "Quack"


for thing in [Cat(), Kitten(), Duck()]:
    print(speak(thing))
`,
        expect: { stdout: "Meow\nNone\nQuack\n", error: null },
        goals: ["See why `type(x) == Cat` misses a child class", "See a function run off its end and return `None`", "Replace the type checks with a method in each class"],
        glossary: [
          ...words("forms", "family"),
          ["Type check", "`type(x) == Cat`: true only for that exact class"],
          ["No return", "the function ends with no `return`, so it gives `None`"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "Three animals, and one function that decides what each one says.",
              [1, "Line one is Cat. Its body is just pass. No methods at all."],
              [5, "Line five is Kitten, a child of Cat. A kitten is a cat."],
              [9, "Line nine is Duck."],
              [13, "Line thirteen defines speak, a function outside the classes. It asks each thing for its type."],
              [20, "Line twenty loops over a cat, a kitten, and a duck."],
            ],
            title: "One function decides",
            body: `The classes have no methods. The function \`speak\` asks for the type of each object, and picks an answer.

It has one \`if\` for each class that it knows.`,
          },
          {
            after: 21,
            tag: "flow",
            label: "The Cat",
            say: [
              [14, "Line fourteen asks: is the type of thing exactly Cat? Yes."],
              [15, "So line fifteen returns Meow."],
              [21, "The next thing is the Kitten."],
            ],
            title: "The Cat passes the test",
            body: `\`type(thing)\` is \`Cat\`, so the first test is true, and \`speak\` returns \`"Meow"\`.`,
          },
          {
            after: 21,
            nth: 2,
            tag: "surprise",
            label: "The Kitten",
            sayAsk: "Kitten is a child of Cat. Line fourteen checks: is the type of thing equal to Cat? One: yes, a kitten is a cat. Or two: no, its type is Kitten?",
            sayAnswer: "No. Type gives the exact class of the object, and that's Kitten. Kitten is a child of Cat, but it is not Cat itself, so the test is false.",
            say: [
              [14, "Line fourteen compares the type, Kitten, with Cat."],
              [16, "Not equal. Line sixteen checks for Duck. Also not equal."],
              [21, "No return ran, so speak gave back None, and the loop printed None. No error. Just a wrong answer."],
            ],
            title: "The Kitten fails both tests",
            ask: {
              question: "The object is a `Kitten`, a child of `Cat`. Is `type(thing) == Cat` true?",
              options: ["Yes: a kitten is a cat", "No: its type is `Kitten`"],
              answer: 1,
              explain: "`type()` gives the exact class of the object: `Kitten`. `Kitten` is not the same class as `Cat`, so the test is false.",
            },
            body: `\`type(thing)\` is \`Kitten\`, not \`Cat\`. Both tests are false, no \`return\` runs, and the function gives \`None\`.

There is no error. The program just prints the wrong thing.`,
            key: "`type(x) == C` ignores the family tree. A child class fails the test.",
          },
          {
            after: 21,
            nth: 3,
            tag: "flow",
            label: "The Duck",
            say: [
              [14, "The Duck fails the Cat test."],
              [16, "It passes the Duck test on line sixteen."],
              [17, "And line seventeen returns Quack."],
              [20, "Each new animal needs a new if in this function, and each child class slips through."],
            ],
            title: "Every class needs an `if`",
            body: `The Duck gets its answer. But each new class needs a new \`if\` in \`speak\`, and each new child class falls through to \`None\`.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Meow, None, Quack. The kitten lost its voice, and Python never complained.",
              "Type checks like these break when you add a child class, and they grow with every new animal.",
              "The correct form: give each class its own speak method, and call thing dot speak. Then Kitten gets Meow from Cat, for free.",
            ],
            title: "Meow, None, Quack",
            body: `Replace the checks with a method: put \`speak\` in each class, and call \`thing.speak()\`. A \`Kitten\` finds \`speak\` in \`Cat\`.

When you must test a type, use \`isinstance(thing, Cat)\`: it is true for a \`Kitten\` too.`,
          },
        ],
        takeaways: [
          "`type(x) == C` is false for a child of `C`",
          "A function that runs off its end returns `None`, with no error",
          "A method in each class replaces a chain of type checks",
        ],
        fix: {
          task: "Remove the type checks. Give `Cat` and `Duck` each a `speak` method, and make the loop print `thing.speak()`.",
          goal: { stdout: "Meow\nMeow\nQuack\n", error: null },
          goalText: "Prints `Meow`, `Meow`, `Quack`",
          hint: "In `Cat`, write `def speak(self):` with `return \"Meow\"`. `Kitten` gets it from `Cat`.",
          solution: `class Cat:
    def speak(self):
        return "Meow"


class Kitten(Cat):
    pass


class Duck:
    def speak(self):
        return "Quack"


for thing in [Cat(), Kitten(), Duck()]:
    print(thing.speak())
`,
        },
      },
      {
        kind: "deeper",
        title: "Notifications",
        intro: "A shop sends news through **any** channel. `notify_all` does not know if a channel is an email or a text message: it only calls `send`.",
        code: `class Email:
    def __init__(self, to):
        self.to = to

    def send(self, text):
        return "mail to " + self.to + ": " + text


class Sms:
    def __init__(self, number):
        self.number = number

    def send(self, text):
        return "sms to " + self.number + ": " + text[:10]


def notify_all(channels, text):
    for ch in channels:
        print(ch.send(text))


notify_all([Email("ana@shop.io"), Sms("555-0101")], "Your order shipped")
`,
        expect: { stdout: "mail to ana@shop.io: Your order shipped\nsms to 555-0101: Your order\n", error: null },
        goals: ["Write a function that works with any object that has `send`", "See two classes answer the same message with their own data", "Add a channel without changing the function"],
        glossary: [
          ...words("forms", "message", "pocket"),
          ["Channel", "any object with a `send(text)` method"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A shop wants to tell a customer that the order has shipped. Some people want an email, some want a text.",
              [1, "Line one is Email. It keeps an address, and its send builds a mail."],
              [9, "Line nine is Sms. It keeps a phone number, and its send cuts the text to ten letters."],
              [17, "Line seventeen is notify all. It loops over the channels, and calls send on each one."],
              [22, "Line twenty two builds one channel of each kind, and sends the news."],
            ],
            title: "Two channels, one function",
            body: `\`Email\` and \`Sms\` are not a family. They share only a method name: \`send\`.

\`notify_all\` works with any object that has \`send\`.`,
          },
          {
            after: 22,
            tag: "flow",
            label: "Two channels",
            say: [
              [3, "The Email keeps its address in its own pocket."],
              [11, "The Sms keeps its number in its own pocket."],
              [18, "Now notify all runs, with a list of two channels and a text."],
              [19, "The first channel is the Email. Line nineteen calls ch dot send."],
            ],
            title: "Each channel keeps its own data",
            body: `Each object keeps what it needs: an address, or a phone number. \`notify_all\` gets a list of both.`,
          },
          {
            after: 19,
            tag: "concept",
            label: "Email sends",
            say: [
              [6, "Python looks in the class of ch: Email. Line six builds the full mail, with the whole text."],
              [18, "The loop moves on."],
              [19, "Now ch is the Sms, and the same line runs again."],
            ],
            title: "`ch.send(text)`: the Email answers",
            body: `\`ch\` is the Email, so \`Email.send\` runs. It uses \`self.to\` and the whole text.`,
          },
          {
            after: 19,
            nth: 2,
            tag: "surprise",
            label: "Sms sends",
            sayAsk: "Same line, but now ch is the Sms. What gets printed? One: a full mail again. Two: a text to the number, cut to ten letters. Or three: an error, because notify all expects an Email?",
            sayAnswer: "A text to the number, cut to ten letters. Notify all never checks the kind of channel. It sends the message, and the Sms answers in its own way.",
            say: [
              [14, "Line fourteen is the send of Sms. It uses self dot number, and the first ten letters: Your order."],
              [18, "And the loop is done."],
            ],
            title: "Same call, another answer",
            ask: {
              question: "Line 19 runs again, and `ch` is the Sms. What does it print?",
              options: ["A full mail again", "A text to the number, cut to 10 letters", "An error: `notify_all` expects an Email"],
              answer: 1,
              explain: "`notify_all` never checks the kind of channel. Python looks up `send` on the Sms, so `Sms.send` runs.",
            },
            body: `The same line runs \`Sms.send\` now. It uses \`self.number\`, and \`text[:10]\`: only the first 10 letters.

\`notify_all\` does not change for a new kind of channel.`,
            key: "Code that only sends messages works with every kind of object that answers them.",
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "A full mail for Ana, and a short text for the phone.",
              "Notify all has no if, and no type check. Add a third channel class with a send, put one in the list, and it works with no change.",
            ],
            title: "One call, two kinds of message",
            body: `Each channel decided how to send. To add a new channel, write a class with \`send(self, text)\`. \`notify_all\` stays as it is.`,
          },
        ],
        takeaways: [
          "A function can work with any object that has the method it calls",
          "Each object answers with its own data, through `self`",
          "A new kind of object needs a new class, not a change to the function",
        ],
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
    samples: [
      {
        kind: "pitfall",
        title: "The counter that stays at 0",
        intro: "`self.count += 1` looks like it adds one to the shared counter. But a write through `self` goes into the **own pocket** of the object. Watch where `count` lands.",
        code: `class Team:
    count = 0

    def __init__(self, name):
        self.name = name
        self.count += 1


red = Team("red")
blue = Team("blue")
print(Team.count)
print(red.count)
`,
        expect: { stdout: "0\n1\n", error: null },
        goals: ["See that a read of `self.count` can find the class, but a write makes an object attribute", "Find the hidden copy in each object", "Change a class attribute through the class name"],
        glossary: [
          ...words("shelf", "pocket", "self"),
          ["Shadow", "an object attribute that hides the class attribute with the same name"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A team class that wants to count how many teams exist.",
              [1, "Line one starts Team."],
              [2, "Line two puts count on the shared shelf, at zero."],
              [4, "And init, on line four, tries to add one for each new team."],
              [9, "Line nine builds the red team."],
            ],
            title: "A counter on the shelf",
            body: `\`count = 0\` is a class attribute: one value, on the shared shelf. Line 6 means to add one to it for each new team.`,
          },
          {
            after: 9,
            tag: "concept",
            label: "Build red",
            lens: "memory",
            sayAsk: "Line six says self dot count, plus equals one. Self is red, and red has no count of its own. What changes? One: the count on the class goes up to one. Or two: red gets its own count of one, and the class keeps zero?",
            sayAnswer: "Red gets its own count. Plus equals reads, then writes. The read climbs to the shelf and finds zero. But the write goes to the object before the dot, so red's pocket gets a new count, one.",
            say: [
              [5, "Init runs, with self as red. Line five puts the name in red's pocket."],
              [6, "Now line six. Watch red's pocket, and the shelf."],
              [10, "Look at the stage. Red has its own count, one. The shelf still says zero."],
            ],
            title: "`self.count += 1` writes to the object",
            ask: {
              question: "Line 6 runs `self.count += 1` for `red`. What changes?",
              options: ["`Team.count` becomes 1", "`red` gets its own `count` of 1, and `Team.count` stays 0"],
              answer: 1,
              explain: "`+=` reads, then writes. The read finds `Team.count`, 0. The write makes a new attribute on `red`: `red.count = 1`.",
            },
            body: `\`self.count += 1\` is \`self.count = self.count + 1\`. The **read** climbs to the class and finds 0. The **write** goes to \`self\`: a new \`count\` in the pocket of \`red\`.

\`Team.count\` is still 0.`,
            key: "A read through `self` can climb to the class. A write through `self` always lands in the object.",
          },
          {
            after: 10,
            tag: "surprise",
            label: "Build blue",
            lens: "memory",
            say: [
              [6, "Blue does the same. It reads zero from the shelf, adds one, and keeps the one in its own pocket."],
              [11, "Two teams, and each one thinks it's the first. The shelf never moved."],
              [12, "Line twelve prints red's own count."],
            ],
            title: "Each team has a private copy",
            body: `\`blue\` reads 0 from the class too, and gets its own \`count\` of 1.

Now each object has a \`count\` that **shadows** the class attribute: it hides the shelf from that object.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Zero, then one. Team count is still zero, and red has a private copy that hides it.",
              "A read through self can climb to the class. A write through self always lands in the object.",
              "The correct form: Team dot count, plus equals one. Write through the class name, and the shelf changes for everyone.",
            ],
            title: "0 teams, says the class",
            body: `\`Team.count\` is 0, and each team has its own \`count\` of 1.

Write \`Team.count += 1\` instead. Then the class attribute changes, and every team reads the same number.`,
          },
        ],
        takeaways: [
          "A write through `self` makes an object attribute, even when the class has the name",
          "The object attribute then hides (shadows) the class attribute",
          "Change a class attribute through the class: `Team.count += 1`",
        ],
        fix: {
          task: "Change line 6 so that each new team adds one to the **shared** counter. Then both lines print `2`.",
          goal: { stdout: "2\n2\n", error: null },
          goalText: "Prints `2`, then `2`",
          hint: "Write through the class name: `Team.count += 1`.",
          solution: `class Team:
    count = 0

    def __init__(self, name):
        self.name = name
        Team.count += 1


red = Team("red")
blue = Team("blue")
print(Team.count)
print(red.count)
`,
        },
      },
      {
        kind: "deeper",
        title: "Numbered tickets",
        intro: "Class attributes done right: `next_id` is a counter on the shelf that gives each ticket its own number, and `price` is a shared default that one ticket overrides.",
        code: `class Ticket:
    next_id = 1
    price = 10

    def __init__(self, guest):
        self.guest = guest
        self.id = Ticket.next_id
        Ticket.next_id += 1


a = Ticket("Ana")
b = Ticket("Bo")
b.price = 5
Ticket.price = 12
for t in [a, b]:
    print(t.id, t.guest, t.price)
print("next:", Ticket.next_id)
`,
        expect: { stdout: "1 Ana 12\n2 Bo 5\nnext: 3\n", error: null },
        goals: ["Use a class attribute as a counter for ids", "Use a class attribute as a default that one object overrides", "See a change in the class reach every object with no value of its own"],
        glossary: [
          ...words("shelf", "pocket"),
          ["Default", "a class attribute that objects read until they get their own"],
        ],
        scenes: [
          {
            after: 0,
            tag: "setup",
            label: "The setup",
            say: [
              "A ticket office. Each ticket gets its own number, and all tickets share a price.",
              [1, "Line one starts Ticket."],
              [2, "On the shelf: next id, starting at one."],
              [3, "And a price of ten, for every ticket."],
              [11, "Line eleven sells the first ticket, to Ana."],
            ],
            title: "Two values on the shelf",
            body: `\`next_id\` and \`price\` are class attributes. \`next_id\` is a counter. \`price\` is a default for every ticket.`,
          },
          {
            after: 11,
            tag: "concept",
            label: "Ticket one",
            lens: "memory",
            say: [
              [7, "Self is the new ticket, for Ana. Line seven copies next id from the shelf into the ticket's own id: one."],
              [8, "Line eight adds one on the shelf, through the class name. The next ticket will get two."],
              [12, "Line twelve sells a ticket to Bo."],
            ],
            title: "Read the shelf, then move it on",
            body: `\`self.id = Ticket.next_id\` copies the number into the pocket of the ticket. \`Ticket.next_id += 1\` changes the shelf, through the **class name**.`,
            key: "Write a shared value through the class name, not through `self`.",
          },
          {
            after: 12,
            tag: "flow",
            label: "Ticket two",
            say: [
              [7, "Bo's ticket takes number two."],
              [8, "And the shelf moves on to three."],
              [13, "Line thirteen gives Bo a discount. His ticket gets a price of its own: five."],
            ],
            title: "A second number",
            body: `Bo's ticket gets id 2. Then line 13 writes \`b.price = 5\`: a new attribute in the pocket of \`b\`. The shelf still says 10.`,
          },
          {
            after: 13,
            tag: "surprise",
            label: "Price change",
            sayAsk: "Bo has his own price, five. Now line fourteen raises the price on the class to twelve. What does Ana's ticket cost now? One: ten, as before. Two: twelve. Or three: five, like Bo's?",
            sayAnswer: "Twelve. Ana's ticket has no price of its own, so it reads the shelf, and the shelf now says twelve. Bo keeps five, because his own price hides the shelf.",
            say: [
              [14, "Line fourteen changes the price on the shelf."],
              [15, "The loop starts with Ana."],
              [16, "One, Ana, twelve."],
              [15, "Then Bo."],
              [16, "Two, Bo, five."],
              [17, "And line seventeen shows the next number to give out: three."],
            ],
            title: "One change on the shelf",
            ask: {
              question: "Line 14 sets `Ticket.price = 12`. What is `a.price` now?",
              options: ["10, as before", "12", "5, like Bo's"],
              answer: 1,
              explain: "`a` has no `price` of its own, so it reads the class, which now says 12. `b` keeps its own 5.",
            },
            body: `\`a\` has no \`price\`, so \`a.price\` reads the shelf: 12. \`b\` has its own \`price\`, 5, which hides the shelf.

A change in the class reaches every object with no value of its own.`,
          },
          {
            after: "end",
            tag: "result",
            label: "Result",
            say: [
              "Ticket one for Ana at twelve, ticket two for Bo at five, and the next number is three.",
              "The shelf held a counter and a default. Each ticket kept its own number, and only Bo kept his own price.",
            ],
            title: "Numbers from the shelf",
            body: `The counter on the class gave each ticket a new id. The default price reached Ana, and Bo's own price overrode it.

An immutable value on the shelf, such as a number, is safe: a write through the object makes its own copy, and a write through the class changes it for all.`,
          },
        ],
        takeaways: [
          "A class attribute can count objects: read it into `self`, then change it through the class",
          "A class attribute is a default: an object reads it until it sets its own",
          "A change to the class reaches every object with no value of its own",
        ],
      },
    ],
  },
];
