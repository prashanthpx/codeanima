// A basic story for any program, made from the trace: the story of code that has no
// written story and no OOP story (trace/autoStory.ts). It stops at the moments that matter
// in most programs:
//   - a name gets a new list, dict, set or tuple;
//   - the first call of each function, and what that call returns;
//   - the first output;
//   - the first exception;
// then a result scene: done, stopped by an error, or stopped at the step limit.
// The text says what to watch for. It does not repeat the caption of the stage, which
// tells what Python does at each step. The panel text is read aloud (sceneCues).
// Imports use .ts so that the lesson check script can load this file in Node.
import type { Scene, SceneTag } from "../lessons/types.ts";
import { spokenFromCode } from "../lessons/voice.ts";
import type { HeapObject, Ref, Step, Trace } from "./types.ts";

export interface BasicStory {
  scenes: Scene[];
  /** The step where each scene starts. */
  starts: number[];
  takeaways: string[];
}

/** At most this many scenes between the setup and the result. */
export const MAX_MIDDLE = 8;
/** At most this many "new data" scenes: the first ones tell the most. */
const MAX_DATA = 3;

type Kind = "data" | "call" | "return" | "output" | "raise";
interface Moment {
  kind: Kind;
  step: number;
  prio: number;
  scene: Scene;
}

const short = (s: string, n = 14) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
/** "outer.<locals>.inner" -> "inner". */
const fname = (qualname: string) => qualname.split(".").pop() ?? qualname;
const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const KIND_NAME: Record<string, string> = { list: "list", tuple: "tuple", dict: "dict", set: "set", frozenset: "frozenset" };

/** A value as short text for the panel: 3, 'abc', a list of 3 items, … */
export function valueText(step: Step, ref: Ref | undefined): string {
  const o: HeapObject | undefined = ref ? step.heap[ref] : undefined;
  if (!o) return "a value";
  switch (o.kind) {
    case "primitive":
      return `\`${short(o.repr, 24)}\``;
    case "sequence":
    case "set": {
      const n = o.items.length + o.more;
      return n === 0 ? `an empty ${KIND_NAME[o.type] ?? o.type}` : `a ${KIND_NAME[o.type] ?? o.type} of ${plural(n, "item")}`;
    }
    case "dict": {
      const n = o.entries.length + o.more;
      return n === 0 ? "an empty dict" : `a dict with ${plural(n, "key")}`;
    }
    case "function":
      return `the function \`${fname(o.name)}\``;
    case "instance":
      return `a \`${o.type}\` object`;
    case "class":
      return `the class \`${o.name}\``;
    default:
      return `a \`${o.type}\` value`;
  }
}

const isData = (o: HeapObject | undefined) => !!o && (o.kind === "sequence" || o.kind === "set" || o.kind === "dict");

/**
 * Panel text as the voice says it: no code marks. Names lose their underscores
 * (add_item -> add item), and brackets and code signs become pauses.
 */
export function speakable(text: string): string {
  return spokenFromCode(text)
    .replace(/_+/g, " ")
    .replace(/[()[\]{}=<>#|\\]/g, " ")
    .replace(/([A-Za-z])\.([A-Za-z])/g, "$1 dot $2")
    .replace(/\s+([,.:;!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** "Call fact" when it fits the scene bar, else the name alone. */
const labelFor = (text: string, name: string) => (text.length <= 14 ? text : short(name));

function scene(tag: SceneTag, label: string, title: string, body: string, python?: string, say?: string): Scene {
  return {
    after: 0,
    tag,
    label: short(label),
    title,
    body,
    ...(python ? { python } : {}),
    say: [speakable(say ?? body)],
  };
}

/** The moments of the run, in the order of the steps. */
function moments(trace: Trace): Moment[] {
  const steps = trace.steps;
  const out: Moment[] = [];
  const called = new Set<string>();
  const firstFrame = new Map<string, string>(); // frame id -> function name, for its return
  const seenData = new Set<Ref>();
  let dataCount = 0;
  let printed = false;
  let raised = false;

  for (let i = 1; i < steps.length; i++) {
    const s = steps[i];
    const prev = steps[i - 1];
    const top = s.frames[s.frames.length - 1];
    if (!top) continue;

    // The first call of each function (not a class body, not a resumed generator).
    if (s.event === "call" && top.name !== "<module>" && !top.classBody) {
      const name = fname(top.name);
      if (!called.has(name)) {
        called.add(name);
        firstFrame.set(top.id, name);
        const args = Object.entries(top.locals);
        const argText = args.length
          ? `Its ${args.length === 1 ? "argument" : "arguments"}: ${args.map(([k, r]) => `\`${k}\` is ${valueText(s, r)}`).join(", ")}.`
          : "It gets no arguments.";
        const caller = s.frames.length > 1 ? s.frames[s.frames.length - 2] : undefined;
        // The small pytest of the tracer calls the tests (and their fixtures) after the program.
        const by = s.tests && caller?.name === "<module>"
          ? "pytest"
          : caller
            ? `Line ${caller.line} of ${caller.name === "<module>" ? "the main program" : `\`${fname(caller.name)}\``}`
            : "Python";
        out.push({
          kind: "call",
          step: i,
          prio: 3,
          scene: scene(
            "flow",
            labelFor(`Call ${name}`, name),
            `\`${name}\` is called`,
            `${by} calls \`${name}\`. ${argText}

Python makes a new frame for \`${name}\` on top of the stack. Its names live in this frame, apart from the names of the caller. The frame stays until \`${name}\` returns.`,
            "A call makes a new frame. Each call has its own local names.",
          ),
        });
      }
    }

    // What the first call of each function returns (a generator pauses: not a return).
    if (s.event === "return" && firstFrame.has(top.id) && !top.generator) {
      const name = firstFrame.get(top.id)!;
      firstFrame.delete(top.id);
      const o = s.return ? s.heap[s.return] : undefined;
      const none = o?.kind === "primitive" && o.repr === "None";
      out.push({
        kind: "return",
        step: i,
        prio: none ? 1 : 2,
        scene: scene(
          "flow",
          labelFor(`${name} returns`, `${name} ↩`),
          `\`${name}\` returns ${none ? "`None`" : valueText(s, s.return)}`,
          none
            ? `\`${name}\` ends without a value, so Python gives back \`None\`. Its frame leaves the stack, and its local names go with it.`
            : `\`${name}\` gives back ${valueText(s, s.return)}. Watch the value go back to the line that called it. The frame of \`${name}\` leaves the stack, and its local names go with it.`,
          "`return` ends the call and sends one value back to the caller.",
        ),
      });
    }

    // A name gets a new list, dict, set or tuple.
    if (dataCount < MAX_DATA && s.event !== "call") {
      const before = prev.frames.find((f) => f.id === top.id);
      for (const [name, ref] of Object.entries(top.locals)) {
        if (seenData.has(ref) || (before && before.locals[name] === ref)) continue;
        const o = s.heap[ref];
        if (!isData(o) || prev.heap[ref]) continue;
        seenData.add(ref);
        dataCount++;
        const what = valueText(s, ref);
        const where = top.name === "<module>" ? "" : ` in \`${fname(top.name)}\``;
        const line = before?.line ?? prev.line;
        const noun = KIND_NAME[(o as { type: string }).type] ?? "object";
        out.push({
          kind: "data",
          step: i,
          prio: dataCount === 1 ? 3 : 2,
          scene: scene(
            "concept",
            labelFor(`New ${name}`, name),
            `\`${name}\` gets ${what}`,
            `Line ${line}${where} makes ${what} and gives it the name \`${name}\`. On the stage, the name is on the left and the ${noun} is on the right, with an arrow between them.

The name does not hold the ${noun}: it points to it. Watch for a second arrow to the same object, or for a change to it.`,
            "A name is a reference to an object. Two names can point to one object.",
          ),
        });
        break;
      }
    }

    // The first output.
    if (!printed && s.out > prev.out) {
      printed = true;
      const text = trace.stdout.slice(prev.out, s.out).replace(/\n$/, "");
      const lines = text.split("\n");
      out.push({
        kind: "output",
        step: i,
        prio: 3,
        scene: scene(
          "result",
          "First output",
          "The first output",
          `Line ${prev.line} prints \`${short(lines[0], 40)}\`${lines.length > 1 ? ` and ${plural(lines.length - 1, "more line")}` : ""}. Look at the **Output** box under the code.

\`print\` turns each value into text first. The objects on the stage do not change.`,
          undefined,
          `The first output. Line ${prev.line} prints ${lines.length > 1 ? `${lines.length} lines` : "a line"}. Look at the Output box under the code. Print turns each value into text first. The objects on the stage do not change.`,
        ),
      });
    }

    // The first exception.
    if (!raised && s.event === "exception" && s.exception) {
      raised = true;
      const { type, message } = s.exception;
      const caught = !trace.error || trace.error.type !== type;
      out.push({
        kind: "raise",
        step: i,
        prio: 4,
        scene: scene(
          "surprise",
          short(type),
          `\`${type}\` at line ${s.line}`,
          `Line ${s.line} raises \`${type}\`${message ? `: ${short(message, 60)}` : ""}. Python stops this line at once.

${caught ? "Watch where the exception goes: Python leaves each frame until an `except` block catches it." : "No `except` block catches it, so the program will stop with this error."}`,
          "An exception leaves frame after frame until an `except` block catches it.",
        ),
      });
    }
  }
  return out;
}

function setupScene(trace: Trace): Scene {
  const last = trace.steps[trace.steps.length - 1];
  const globals = last.frames[0]?.locals ?? {};
  const funcs = Object.values(globals)
    .map((r) => last.heap[r])
    .filter((o): o is Extract<HeapObject, { kind: "function" }> => o?.kind === "function")
    .map((o) => `\`${fname(o.name)}\``);
  const list = funcs.length > 1 ? `${funcs.slice(0, -1).join(", ")} and ${funcs[funcs.length - 1]}` : (funcs[0] ?? "");
  const lines = trace.code.replace(/\n+$/, "").split("\n").length;
  return scene(
    "setup",
    "The setup",
    `A program of ${plural(lines, "line")}`,
    `${funcs.length ? `This program defines ${plural(funcs.length, "function")}: ${list}.` : "This program has no functions."} Python runs it one line at a time, from line 1.

The story stops at each moment that matters: a new list or dict, a call, a return, an output, an error. The text under the stage tells what Python does at each step.`,
  );
}

function resultScene(trace: Trace): Scene {
  const n = trace.steps.length;
  const text = trace.stdout.replace(/\n$/, "");
  const outLines = text ? text.split("\n").length : 0;
  const printed = !outLines
    ? " It printed nothing."
    : outLines === 1 && text.length <= 40 && !text.includes("`")
      ? ` It printed \`${text}\`.`
      : ` It printed ${plural(outLines, "line")}.`;
  // The summary line of the small pytest of the tracer: "pytest: 1 passed, 1 failed".
  const tests = /^pytest: (\d+ (passed|failed|error|skipped|xfailed).*)$/m.exec(trace.stdout)?.[1];
  const verdict = tests ? ` pytest ran the tests: ${tests}.` : "";
  const again = "Change the code and press **Run**: the story follows your version.";
  let body: string;
  if (trace.error) {
    const where = trace.error.line ? ` at line ${trace.error.line}` : "";
    body = `The program stops with \`${trace.error.type}\`${where}${trace.error.message ? `: ${short(trace.error.message, 60)}` : ""}.${printed}

${again}`;
  } else if (trace.truncated) {
    body = `The run stops at the step limit, after ${plural(n, "step")}. A loop that never ends can do this.${printed}

${again}`;
  } else {
    body = `The program is done after ${plural(n, "step")}.${tests ? verdict : printed}

${again}`;
  }
  return { ...scene("result", "Result", trace.error ? "The program stops" : "What this run did", body), after: "end" };
}

export function basicStory(trace: Trace): BasicStory | null {
  const steps = trace.steps;
  if (steps.length < 3) return null;
  const last = steps.length - 1;

  // One moment for each step: the most telling one. Then the most telling moments, in
  // the order of the run.
  const byStep = new Map<number, Moment>();
  for (const m of moments(trace)) {
    if (m.step <= 0 || m.step >= last) continue;
    const had = byStep.get(m.step);
    if (!had || m.prio > had.prio) byStep.set(m.step, m);
  }
  let keep = [...byStep.values()].sort((a, b) => a.step - b.step);
  if (keep.length > MAX_MIDDLE) {
    const ranked = new Set([...keep].sort((a, b) => b.prio - a.prio || a.step - b.step).slice(0, MAX_MIDDLE));
    keep = keep.filter((m) => ranked.has(m));
  }

  const scenes: Scene[] = [setupScene(trace)];
  const starts = [0];
  for (const m of keep) {
    scenes.push(m.scene);
    starts.push(m.step);
  }
  scenes.push(resultScene(trace));
  starts.push(last);
  return { scenes, starts, takeaways: [] };
}
