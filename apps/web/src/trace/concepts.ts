// The Python idea behind each part of the code, explained at the step where it runs.
// The tracer finds the ideas in the syntax tree (concepts() in tracer.py): a fixture, a
// loop, a comprehension, a closure, … This file has, for each idea:
//   - when: the step of the run where the idea happens (the first time), and
//   - what: a scene that explains the idea with the names and values of this program.
// The stories made from a run (basicStory.ts, and the OOP story through addConcepts)
// put these scenes before their own scenes. An idea that never runs gets no scene.
// Imports use .ts so that the lesson check script can load this file in Node.
import type { Scene } from "../lessons/types.ts";
import { fname, KIND_NAME, labelFor, plural, scene, short, valueText, type Moment } from "./storyText.ts";
import type { Concept, Frame, Step, Trace } from "./types.ts";

const code = (s: unknown) => `\`${String(s ?? "")}\``;
const list = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).map(code).join(", ")} and ${code(names[names.length - 1])}` : names.map(code).join("");
const str = (v: unknown) => (typeof v === "string" ? v : "");
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const top = (s: Step): Frame | undefined => s.frames[s.frames.length - 1];

// ------------------------------------------------------------------ when

/** The first step where `line` is about to run (a "line" step, from..to). */
function firstLine(trace: Trace, from: number, to = from): number | null {
  for (let i = 1; i < trace.steps.length; i++) {
    const s = trace.steps[i];
    if (s.event === "line" && s.line >= from && s.line <= to) return i;
  }
  return null;
}

/** The first call of the function `name` (when the test says yes to the step). */
function firstCall(trace: Trace, name: string, test: (s: Step, i: number) => boolean = () => true): number | null {
  for (let i = 1; i < trace.steps.length; i++) {
    const s = trace.steps[i];
    const t = top(s);
    if (s.event === "call" && t && fname(t.name) === name && !t.classBody && test(s, i)) return i;
  }
  return null;
}

/** How many times the line runs in the frame of step `at` (a loop header: passes + 1). */
function runsInFrame(trace: Trace, at: number, line: number): number {
  const id = top(trace.steps[at])?.id;
  let n = 0;
  for (let i = at; i < trace.steps.length; i++) {
    const s = trace.steps[i];
    const t = top(s);
    if (t?.id === id && s.event === "line" && s.line === line) n++;
    if (t?.id === id && s.event === "return") break;
  }
  return n;
}

/** The next step in the same frame after step `at`: where the program went. */
function nextInFrame(trace: Trace, at: number): Step | null {
  const id = top(trace.steps[at])?.id;
  for (let i = at + 1; i < trace.steps.length; i++) {
    const s = trace.steps[i];
    if (top(s)?.id === id) return s;
  }
  return null;
}

/** The value of a local name at a step, as short text. */
function local(s: Step, name: string): string | null {
  const ref = top(s)?.locals[name];
  return ref ? valueText(s, ref) : null;
}

// ------------------------------------------------------------------ what

interface Explained {
  /** The step where the idea happens. */
  at: number;
  prio: number;
  label: string;
  title: string;
  body: string;
  key: string;
  python?: string;
}

type Explain = (c: Concept, trace: Trace, all: Concept[]) => Explained | null;

const KNOWN_DECORATORS: Record<string, string> = {
  property: "`@property` makes a method that the code reads like an attribute, with no `()`.",
  staticmethod: "`@staticmethod` makes a method that gets no `self`: it belongs to the class only as a name.",
  classmethod: "`@classmethod` makes a method that gets the class as its first argument, `cls`, not an object.",
  dataclass: "`@dataclass` writes `__init__`, `__repr__` and `__eq__` for the class from its fields.",
  cache: "`@cache` remembers each result: a second call with the same arguments returns the saved value.",
  lru_cache: "`@lru_cache` remembers the latest results: a second call with the same arguments returns the saved value.",
  abstractmethod: "`@abstractmethod` marks a method that each child class must write.",
  wraps: "`@wraps` copies the name and the docstring of the wrapped function.",
};

const EXPLAIN: Record<string, Explain> = {
  // ---------------------------------------------------------------- pytest
  "pytest-fixture": (c, trace, all) => {
    const name = str(c.name);
    const tests = all.filter((t) => t.id === "pytest-test" && strs(t.uses).includes(name)).map((t) => str(t.name));
    const users = [...tests, ...all.filter((f) => f.id === "pytest-fixture" && strs(f.uses).includes(name)).map((f) => `${str(f.name)} (a fixture)`)];
    const at = firstCall(trace, name, (s) => !!s.tests);
    if (at === null) return null;
    const asks = users.length ? `${list(users)} ${users.length === 1 ? "asks" : "ask"} for it: ${users.length === 1 ? "it has" : "each has"} a parameter with the same name, ${code(name)}.` : "A test asks for it by a parameter with the same name.";
    const deps = strs(c.uses);
    return {
      at,
      prio: 9,
      label: "Fixture",
      title: `${code(name)} is a fixture`,
      body: `\`@pytest.fixture\` on line ${c.first} makes ${code(name)} a **fixture**: a function that prepares data for tests. Your code does not call it. pytest calls it, because ${asks}

pytest runs the fixture first and keeps what it ${c.yields ? "yields" : "returns"}. Then it passes that value to the test. This is **dependency injection**: the test names what it needs, and pytest supplies it.${deps.length ? ` This fixture asks for ${list(deps)} too, so pytest runs ${deps.length === 1 ? "that fixture" : "those fixtures"} before it.` : ""}${c.yields ? `

The fixture uses \`yield\`. The code before \`yield\` is the setup, and the value of \`yield\` goes to the test. After the test, pytest runs the rest of the fixture: the teardown.` : ""}`,
      key: "A fixture prepares data for a test. pytest matches it to the test by the parameter name, and runs it again for each test.",
      python: `\`@pytest.fixture\` marks the function. A test parameter named ${code(name)} gets the value that ${code(name)} ${c.yields ? "yields" : "returns"}.`,
    };
  },
  "pytest-test": (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name);
    if (at === null) return null;
    const s = trace.steps[at];
    const uses = strs(c.uses);
    const values = uses.map((u) => `${code(u)} is ${local(s, u) ?? "a value"}`);
    const auto = !!s.tests;
    return {
      at,
      prio: 8,
      label: "Test",
      title: `pytest runs ${code(name)}`,
      body: `${auto ? `pytest finds the tests by their names: each function whose name starts with \`test\`${c.cls ? `, in a class whose name starts with \`Test\`` : ""}. Your code does not call ${code(name)}: pytest calls it after the program ends.` : `${code(name)} is a test function, and here your own code calls it.`}${uses.length ? `

${auto ? `Before the call, pytest read the parameters of the test: ${list(uses)}. For each one, it ran the fixture with the same name. Now the test gets the values: ${values.join(", ")}.` : `It gets ${values.join(", ")}.`}` : ""}

The test passes if it ends with no error. It fails if an \`assert\` is false or an exception leaves it.`,
      key: "pytest calls each test function. The parameters of a test name the fixtures that it needs.",
    };
  },
  "pytest-parametrize": (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name);
    if (at === null) return null;
    const runs = trace.steps.filter((s) => s.event === "call" && fname(top(s)?.name ?? "") === name).length;
    return {
      at,
      prio: 8,
      label: "Parametrize",
      title: "One test, many cases",
      body: `\`@pytest.mark.parametrize\` on line ${c.first} gives ${code(name)} a list of cases for ${code(str(c.args).replace(/["']/g, ""))}${c.cases ? `: ${code(c.cases)}` : ""}. pytest runs the test one time for each case, with new values each time${runs > 1 ? ` (${plural(runs, "run")} here)` : ""}. Each case passes or fails on its own.`,
      key: "parametrize runs one test function with many inputs.",
    };
  },
  "pytest-raises": (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 7,
      label: "raises",
      title: `The test expects ${code(c.exc || "an exception")}`,
      body: `\`with pytest.raises(${str(c.exc)}):\` says: the code in this block must raise ${code(c.exc)}. If it does, pytest catches the exception and the test goes on. If the block ends with no exception, the test fails.`,
      key: "pytest.raises turns an expected error into a passing test.",
    };
  },
  assert: (c, trace, all) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    // False when the next step of this frame is an AssertionError on this line.
    let failed = false;
    for (let i = at + 1; i < trace.steps.length; i++) {
      const s = trace.steps[i];
      if (top(s)?.id !== top(trace.steps[at])?.id) continue;
      failed = s.event === "exception" && s.exception?.type === "AssertionError";
      break;
    }
    const inTest = all.some((t) => t.id === "pytest-test");
    return {
      at,
      prio: 7,
      label: "assert",
      title: `\`assert\` checks a fact`,
      body: `Line ${c.line} checks ${code(c.test)}. If it is true, nothing happens and the code goes on. If it is false, Python raises \`AssertionError\`.${inTest ? " In a test, a false `assert` makes pytest mark the test **FAILED**." : ""}

Here the condition is **${failed ? "false" : "true"}**.`,
      key: "assert stops the code when a fact is not true. Tests are made of asserts.",
    };
  },

  // ---------------------------------------------------------------- functions
  decorator: (c, trace) => {
    const decs = strs(c.decorators);
    const at = firstLine(trace, Number(c.first ?? c.line), c.line);
    if (at === null || !decs.length) return null;
    const name = str(c.name);
    const d = decs[0];
    const known = KNOWN_DECORATORS[d.split(".").pop() ?? ""];
    return {
      at,
      prio: 7,
      label: "Decorator",
      title: `\`@${d}\` wraps ${code(name)}`,
      body: `A **decorator** is a function that takes a function (or a class) and gives back a new one. \`@${d}\` means: after \`def ${name}\`, Python runs \`${name} = ${d}(${name})\`. The name ${code(name)} now points to what the decorator gave back.${known ? `\n\n${known}` : ""}${decs.length > 1 ? `\n\nWith more than one decorator, the one nearest to \`def\` runs first.` : ""}`,
      key: "@decorator above a def is a short form of name = decorator(name).",
    };
  },
  generator: (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name);
    if (at === null) return null;
    return {
      at,
      prio: 8,
      label: "Generator",
      title: `${code(name)} is a generator`,
      body: `${code(name)} has \`yield\`, so a call does not run its body. The call only makes a **generator object**. Each \`next()\`, or each pass of a \`for\` loop, runs the body up to the next \`yield\`, gives that value, and pauses there.

Watch the frame of ${code(name)}: it stays alive between the values, with its local names. When the body ends, the generator is done.`,
      key: "yield makes a function a generator: it gives values one at a time and pauses between them.",
    };
  },
  recursion: (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name, (s) => s.frames.slice(0, -1).some((f) => fname(f.name) === name));
    if (at === null) return null;
    const s = trace.steps[at];
    const depth = s.frames.filter((f) => fname(f.name) === name).length;
    let max = depth;
    for (const st of trace.steps) max = Math.max(max, st.frames.filter((f) => fname(f.name) === name).length);
    const args = Object.keys(top(s)?.locals ?? {}).map((k) => `${code(k)} is ${local(s, k)}`);
    return {
      at,
      prio: 9,
      label: "Recursion",
      title: `${code(name)} calls itself`,
      body: `${code(name)} calls ${code(name)} again${args.length ? `, now with ${args.join(", ")}` : ""}. This is **recursion**. Each call gets its own frame with its own names, so the stack grows: ${plural(depth, "frame")} of ${code(name)} now, ${max} at the deepest point.

A recursive function needs a **base case**: a case that returns with no new call. When the base case returns, the frames return one by one, in the reverse order.`,
      key: "Each recursive call has its own frame. The base case stops the calls.",
    };
  },
  closure: (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name);
    if (at === null) return null;
    const uses = strs(c.uses);
    const outer = str(c.outer);
    const outerAlive = trace.steps[at].frames.some((f) => fname(f.name) === outer);
    return {
      at,
      prio: 8,
      label: "Closure",
      title: `${code(name)} remembers ${list(uses)}`,
      body: `${code(name)} was made inside ${code(outer)}, and it uses ${list(uses)} from ${code(outer)}.${outerAlive ? "" : ` ${code(outer)} has already returned, but ${code(name)} still has ${uses.length === 1 ? "that name" : "those names"}.`} This is a **closure**: an inner function keeps the names of the function that made it.

Each call of ${code(outer)} makes a new closure with its own values.`,
      key: "A closure is an inner function that keeps the names of its outer function.",
    };
  },
  "mutable-default": (c, trace) => {
    const at = firstLine(trace, Number(c.first ?? c.line), c.line);
    if (at === null) return null;
    const name = str(c.name);
    return {
      at,
      prio: 9,
      label: "Default trap",
      title: `A shared default: \`${c.param}=${c.value}\``,
      body: `Python makes a default value **one time**, when \`def ${name}\` runs, not at each call. ${code(c.value)} is a mutable object, so every call that uses the default gets **the same** object. A change in one call stays there for the next call.

The usual fix: \`${c.param}=None\`, and make a new object in the body when \`${c.param}\` is \`None\`.`,
      key: "A default value is made one time. A mutable default is shared by all calls.",
    };
  },
  "default-arg": (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name);
    if (at === null) return null;
    const now = local(trace.steps[at], str(c.param));
    return {
      at,
      prio: 5,
      label: "Default",
      title: `${code(c.param)} has a default value`,
      body: `In \`def ${name}\`, the parameter ${code(c.param)} has the default value ${code(c.value)}. A call that gives no value for ${code(c.param)} gets the default.${now ? ` In this call, ${code(c.param)} is ${now}.` : ""}`,
      key: "A parameter with a default value is optional in the call.",
    };
  },
  "star-args": (c, trace) => {
    const name = str(c.name);
    const at = firstCall(trace, name);
    if (at === null) return null;
    const s = trace.steps[at];
    const parts = [
      c.args ? `\`*${c.args}\` collects the extra positional arguments into a tuple${local(s, str(c.args)) ? ` (here ${local(s, str(c.args))})` : ""}.` : "",
      c.kwargs ? `\`**${c.kwargs}\` collects the extra keyword arguments into a dict${local(s, str(c.kwargs)) ? ` (here ${local(s, str(c.kwargs))})` : ""}.` : "",
    ].filter(Boolean);
    return {
      at,
      prio: 7,
      label: "*args",
      title: `${code(name)} takes any number of arguments`,
      body: parts.join(" "),
      key: "*args gives a tuple of extra arguments; **kwargs gives a dict of extra keyword arguments.",
    };
  },
  lambda: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 6,
      label: "lambda",
      title: "A function with no name",
      body: `${code(c.src)} makes a small function with no name. It has one expression, and it returns the value of that expression. Code often passes a \`lambda\` to another function, for example as \`key=\` of \`sorted\`.`,
      key: "lambda args: expression is a one-line function.",
    };
  },
  global: (c, trace) => {
    // A declaration makes no step of its own: explain it at the next line that runs.
    const at = firstLine(trace, c.line, c.line + 5);
    if (at === null) return null;
    const names = strs(c.names);
    return {
      at,
      prio: 6,
      label: "global",
      title: `\`global ${names.join(", ")}\``,
      body: `An assignment in a function normally makes a local name. \`global ${names.join(", ")}\` says: in this function, ${list(names)} ${names.length === 1 ? "is" : "are"} the global ${names.length === 1 ? "name" : "names"}, so an assignment changes the global frame.`,
      key: "global lets a function assign to a name of the module.",
    };
  },
  nonlocal: (c, trace) => {
    // A declaration makes no step of its own: explain it at the next line that runs.
    const at = firstLine(trace, c.line, c.line + 5);
    if (at === null) return null;
    const names = strs(c.names);
    return {
      at,
      prio: 6,
      label: "nonlocal",
      title: `\`nonlocal ${names.join(", ")}\``,
      body: `\`nonlocal ${names.join(", ")}\` says: ${list(names)} ${names.length === 1 ? "is" : "are"} the ${names.length === 1 ? "name" : "names"} of the outer function. An assignment here changes the outer name, and it makes no new local name.`,
      key: "nonlocal lets an inner function assign to a name of the outer function.",
    };
  },
  class: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const bases = strs(c.bases);
    return {
      at,
      prio: 5,
      label: "Class",
      title: `The class ${code(c.name)}`,
      body: `\`class ${c.name}\` makes a class object: a blueprint for objects.${bases.length ? ` It names ${list(bases)} as its parent, so its objects can use the methods of ${list(bases)}.` : ""} A call such as \`${c.name}(…)\` makes a new object and runs \`__init__\` on it.`,
      key: "A class is a blueprint. Each call of the class makes a new object.",
    };
  },

  // ---------------------------------------------------------------- data
  alias: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const after = nextInFrame(trace, at);
    const ref = after ? top(after)?.locals[str(c.name)] : undefined;
    const o = ref && after ? after.heap[ref] : undefined;
    const mutable = !!o && (o.kind === "sequence" ? o.type === "list" : o.kind === "dict" || o.kind === "set" || o.kind === "instance");
    return {
      at,
      prio: 8,
      label: "Same object",
      title: `${code(c.name)} and ${code(c.source)}: one object`,
      body: `\`${c.name} = ${c.source}\` copies nothing. It makes ${code(c.name)} point to the **same object** as ${code(c.source)}. Watch the stage: a second arrow goes to the same object.${mutable ? `

This object can change. A change through ${code(c.name)} is also a change for ${code(c.source)}, because there is only one object. To get a separate copy, use \`${c.source}.copy()\`.` : ""}`,
      key: "Assignment never copies. It gives the object one more name.",
    };
  },
  mutation: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const s = trace.steps[at];
    const ref = top(s)?.locals[str(c.name)] ?? s.frames[0]?.locals[str(c.name)];
    const o = ref ? s.heap[ref] : undefined;
    const noun = o && "type" in o ? (KIND_NAME[o.type] ?? o.type) : "object";
    return {
      at,
      prio: 7,
      label: labelFor(`.${c.method}()`, String(c.method)),
      title: `\`${c.name}.${c.method}()\` changes the ${noun}`,
      body: `\`${c.method}\` changes the ${noun} ${code(c.name)} **in place**. Python makes no new object: the arrow from ${code(c.name)} stays the same, and every name that points to this ${noun} sees the change.${c.method === "sort" || c.method === "reverse" ? ` \`${c.method}()\` returns \`None\`, not the ${noun}.` : ""}`,
      key: "A method such as append changes the object itself. Every name for it sees the change.",
    };
  },
  "item-assign": (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 6,
      label: "Set an item",
      title: `\`${c.target}[${c.key}] = …\``,
      body: `\`${c.target}[${c.key}] = …\` changes the object ${code(c.target)} in place: it adds or replaces the item at ${code(c.key)}. The name ${code(c.target)} still points to the same object.`,
      key: "obj[key] = value changes the object. It does not make a new one.",
    };
  },
  "aug-assign": (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const op = str(c.op) || "+=";
    return {
      at,
      prio: 5,
      label: op,
      title: `\`${c.target} ${op} …\``,
      body: `\`${c.target} ${op} x\` is a short form of \`${c.target} = ${c.target} ${op.slice(0, -1)} x\`. For a number or a string, Python makes a new object and moves the name ${code(c.target)} to it, because these objects never change. For a list, \`+=\` changes the same list.`,
      key: "x += 1 makes a new number object and moves the name to it.",
    };
  },
  unpacking: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 6,
      label: "Unpacking",
      title: `\`${c.target} = …\`: unpacking`,
      body: `\`${c.target} = ${c.value}\` unpacks: Python takes the items on the right, one by one, and gives each one to a name on the left. The counts must match, else Python raises \`ValueError\`.`,
      key: "a, b = pair gives each item of the pair its own name.",
    };
  },
  slice: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 5,
      label: "Slice",
      title: `${code(c.src)}: a slice`,
      body: `${code(c.src)} is a **slice**: a new sequence with the items from the start index up to, but not including, the end index. An empty start means "from the first item", and an empty end means "to the last item". The original sequence does not change.`,
      key: "seq[a:b] makes a new sequence with the items a to b-1.",
    };
  },
  comprehension: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const kind = str(c.kind);
    return {
      at,
      prio: 8,
      label: kind === "generator" ? "Gen. expr." : `${kind[0].toUpperCase()}${kind.slice(1)} comp.`,
      title: kind === "generator" ? "A generator expression" : `A ${kind} comprehension`,
      body: kind === "generator"
        ? `${code(c.src)} is a **generator expression**. It makes no list: it gives the items one at a time, only when the code asks for the next one. This saves memory for big data.`
        : `${code(c.src)} builds a new ${kind} in one expression. It loops over the items, keeps the ones that pass the \`if\` (when there is one), and collects one result for each. It is a short form of a \`for\` loop that ${kind === "dict" ? "sets a key" : "adds an item"} at each pass.`,
      key: "A comprehension is a loop that builds a new collection in one expression.",
    };
  },
  fstring: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 4,
      label: "f-string",
      title: "An f-string",
      body: `${code(c.src)} is an **f-string**. Python runs each expression in curly braces, \`{…}\`, and puts its value into the text.`,
      key: "f\"…{x}…\" puts the value of x into the text.",
    };
  },
  input: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 6,
      label: "input()",
      title: "`input()` waits for a line",
      body: "`input()` stops the program and waits for a line of text. It always returns a **string**: use `int()` to get a number. In codeanima, type the lines in the **Input** box under the code.",
      key: "input() always returns a string.",
    };
  },
  import: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const mods = strs(c.modules);
    const pytest = mods.includes("pytest");
    return {
      at,
      prio: pytest ? 6 : 3,
      label: "import",
      title: `\`import ${mods.join(", ")}\``,
      body: `\`import\` loads a module and gives it a name in this program: ${list(mods)}. Then the code can use the names in the module, with a dot after the module name.${pytest ? "\n\nIn codeanima, `import pytest` gets a small built-in pytest. After the program ends, it finds the tests and runs them, as pytest does in a terminal." : ""}`,
      key: "import gives the program the names of a module.",
    };
  },

  // ---------------------------------------------------------------- flow
  "for-loop": (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const passes = Math.max(0, runsInFrame(trace, at, c.line) - 1);
    const t = str(c.target);
    const it = str(c.iter);
    const kind = str(c.kind);
    const how: Record<string, string> = {
      range: `\`${it}\` gives the numbers one at a time. It makes no list in memory.`,
      enumerate: "`enumerate` gives pairs: a count (from 0) and the item.",
      zip: "`zip` gives pairs: one item from each sequence, side by side.",
      reversed: "`reversed` gives the items from the last to the first.",
      sorted: "`sorted` makes a new sorted list, and the loop goes over it.",
      "dict-items": "`.items()` gives the pairs of the dict: a key and its value.",
      "dict-keys": "`.keys()` gives the keys of the dict.",
      "dict-values": "`.values()` gives the values of the dict.",
    };
    return {
      at,
      prio: 8,
      label: "for loop",
      title: `A loop over ${code(it)}`,
      body: `\`for ${t} in ${it}:\` takes the items of ${code(it)} one at a time. Each pass gives ${c.unpack ? `the names ${code(t)}` : `the name ${code(t)}`} the next item, then runs the indented block. When no items are left, the loop ends.${how[kind] ? ` ${how[kind]}` : ""}${c.unpack ? ` The target has more than one name, so Python unpacks each item into them.` : ""}

In this run, the block runs **${plural(passes, "time")}**.`,
      key: "A for loop runs its block one time for each item.",
    };
  },
  "while-loop": (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const passes = Math.max(0, runsInFrame(trace, at, c.line) - (c.forever ? 0 : 1));
    return {
      at,
      prio: 8,
      label: "while loop",
      title: `A loop while ${code(c.test)}`,
      body: c.forever
        ? `\`while True:\` is never false. Only a \`break\`, a \`return\` or an error ends this loop.`
        : `\`while ${c.test}:\` checks the condition before each pass. While it is true, the block runs again. When it is false, the loop ends. Something in the block must change the condition, else the loop never ends.`,
      key: "A while loop runs its block until its condition is false.",
      ...(passes ? { python: `In this run, the block starts ${plural(passes, "time")}.` } : {}),
    };
  },
  break: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 6,
      label: "break",
      title: "`break` ends the loop",
      body: "`break` ends the loop at once. Python skips the rest of the passes and goes to the line after the loop.",
      key: "break leaves the nearest loop.",
    };
  },
  continue: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 6,
      label: "continue",
      title: "`continue` skips to the next pass",
      body: "`continue` skips the rest of this pass. The loop goes on with the next item.",
      key: "continue starts the next pass of the nearest loop.",
    };
  },
  if: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const next = nextInFrame(trace, at);
    const yes = !!next && next.line === c.body;
    const elifs = Number(c.elifs ?? 0);
    return {
      at,
      prio: 4,
      label: "if",
      title: `A decision: \`if ${c.test}\``,
      body: `Python checks ${code(c.test)}. If it is true, the indented block runs.${elifs ? ` Each \`elif\` adds one more condition, checked in order.` : ""}${c.orelse ? " If no condition is true, the `else` block runs." : " If it is false, Python skips the block."} Only one branch runs.

Here the condition is **${yes ? "true" : "false"}**.`,
      key: "if runs a block only when its condition is true.",
    };
  },
  try: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    const handlers = strs(c.handlers).filter(Boolean);
    return {
      at,
      prio: 7,
      label: "try",
      title: "`try`: code that can fail",
      body: `The \`try\` block runs code that can fail. If an exception happens in it, Python jumps to the first \`except\` that matches the type of the exception${handlers.length ? ` (here: ${list(handlers)})` : ""}, and the program goes on.${c.orelse ? " The `else` block runs only when no exception happened." : ""}${c.final ? " The `finally` block runs in every case, with or without an error." : ""}`,
      key: "try/except catches an error, so the program can go on.",
    };
  },
  raise: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 7,
      label: "raise",
      title: `\`raise\` ${c.exc ? code(c.exc) : ""}`,
      body: `\`raise\` makes an exception on purpose. Python stops the normal flow, and the exception leaves frame after frame until an \`except\` catches it. If nothing catches it, the program stops with that error.`,
      key: "raise signals an error to the caller.",
    };
  },
  with: (c, trace) => {
    const at = firstLine(trace, c.line);
    if (at === null) return null;
    return {
      at,
      prio: 7,
      label: "with",
      title: `\`with ${short(str(c.ctx), 30)}\``,
      body: `\`with\` uses a **context manager**. Python runs its setup before the block${c.alias ? ` and gives the result the name ${code(c.alias)}` : ""}. After the block, Python runs its cleanup, also when an error happens. For example, a file opened with \`with\` is always closed.`,
      key: "with runs the cleanup of a resource in every case.",
    };
  },
};

/** The ideas that this file explains. */
export const EXPLAINED = (): string[] => Object.keys(EXPLAIN);

/** At most this many scenes for one kind of idea (the first ones). */
const PER_ID: Record<string, number> = { "pytest-fixture": 3, "pytest-test": 3 };

/** A scene for each Python idea of the code that runs, at the step where it runs. */
export function conceptMoments(trace: Trace, skip: string[] = []): Moment[] {
  const all = trace.concepts ?? [];
  const out: Moment[] = [];
  const count = new Map<string, number>();
  for (const c of all) {
    const explain = EXPLAIN[c.id];
    if (!explain || skip.includes(c.id)) continue;
    if ((count.get(c.id) ?? 0) >= (PER_ID[c.id] ?? 1)) continue;
    let e: Explained | null = null;
    try {
      e = explain(c, trace, all);
    } catch {
      e = null; // an odd program: no scene for this idea
    }
    if (!e) continue;
    count.set(c.id, (count.get(c.id) ?? 0) + 1);
    out.push({ kind: `concept:${c.id}`, step: e.at, prio: e.prio, scene: scene("concept", e.label, e.title, e.body, e.python, undefined, e.key) });
  }
  return out;
}

/** The ideas that the OOP story tells in its own way. */
const OOP_TOLD = ["class"];
/** At most this many idea scenes go into the OOP story. */
const MAX_OOP_CONCEPTS = 6;

/**
 * The OOP story with the scenes of the other Python ideas of the code (a loop, a fixture,
 * a closure, …). A step that already has an OOP scene keeps it.
 */
export function addConcepts<T extends { scenes: Scene[]; starts: number[] }>(story: T, trace: Trace): T {
  const last = trace.steps.length - 1;
  const taken = new Set(story.starts);
  const extra = conceptMoments(trace, OOP_TOLD)
    .filter((m) => m.step > 0 && m.step < last && !taken.has(m.step))
    .sort((a, b) => b.prio - a.prio || a.step - b.step)
    .slice(0, MAX_OOP_CONCEPTS);
  if (!extra.length) return story;
  const merged = [
    ...story.scenes.map((s, i) => ({ s, at: story.starts[i] })),
    ...extra.map((m) => ({ s: m.scene, at: m.step })),
  ];
  // The setup stays first and the result stays last.
  merged.sort((a, b) => a.at - b.at || (a.s.after === "end" ? 1 : b.s.after === "end" ? -1 : 0));
  return { ...story, scenes: merged.map((x) => x.s), starts: merged.map((x) => x.at) };
}
