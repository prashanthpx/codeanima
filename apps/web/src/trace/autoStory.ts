// A story for any code with classes, made from the trace: the learner's own code too.
// The text of a scene says what to watch for and why it matters. It does not repeat the
// caption of the stage or the Right now card, which tell what Python does at each step.
// Each OOP moment (trace/concept.ts beats) can become a scene: a new blueprint, a new
// object, a message, or a refused build. Repeats are left out (the same method of the
// same class), and the most telling moments stay when there are too many:
//   refused, polymorphism > inheritance, super() > class > first object > own call.
import type { Scene, SceneTag } from "../lessons/types";
import { ideaSteps, IDEAS, lookupOrder, type Beat } from "./concept";
import type { HeapObject, Trace } from "./types";

type ClassObj = Extract<HeapObject, { kind: "class" }>;

export interface AutoStory {
  scenes: Scene[];
  /** The step where each scene starts. */
  starts: number[];
  takeaways: string[];
}

const MAX_MIDDLE = 9;

const short = (s: string) => (s.length > 14 ? s.slice(0, 13) + "…" : s);

function priority(b: Beat, firstObject: boolean): number {
  if (b.kind === "refused") return 6;
  if (b.kind === "call") return b.poly ? 6 : b.via === "inherited" ? 5 : b.via === "super" ? 5 : 2;
  if (b.kind === "class") return 4;
  return firstObject ? 3 : 1;
}

function sceneFor(trace: Trace, b: Beat): Scene {
  const at = trace.steps[b.step];
  const base = { after: 0 as const };
  switch (b.kind) {
    case "class": {
      const c = b.ref ? (at.heap[b.ref] as ClassObj | undefined) : undefined;
      const parents = c ? lookupOrder(at, b.ref!).slice(1, 2).map((r) => (at.heap[r] as ClassObj).name) : [];
      const abstract = !!c?.abstract?.length;
      const name = `\`${b.className}\``;
      const body = abstract && !parents.length
        ? `${name} is a contract. It names the methods that every child class must have, but it gives them no body. Watch what happens when the code asks for an object of a contract.`
        : parents.length
          ? `${name} names \`${parents[0]}\` as its parent. From now on, a ${name} object can use every method of \`${parents[0]}\`, and ${name} can replace one with its own version. Look for the **is a** line between the two blueprints.`
          : `A blueprint is not an object. It lists what every ${name} object will be able to do. Find it at the top of the stage: the objects will stand under it.`;
      return {
        ...base,
        body,
        tag: "concept",
        label: short(b.className ?? "class"),
        title: abstract ? `\`${b.className}\` is a contract` : parents.length ? `\`${b.className}\` is a \`${parents[0]}\`` : `The blueprint \`${b.className}\``,
        python: `\`class ${b.className}${c?.bases.length ? `(${c.bases.join(", ")})` : ""}:\` makes a class object and binds the name \`${b.className}\` to it.`,
      };
    }
    case "object":
      return {
        ...base,
        body: `Python builds a new ${`\`${b.className}\``} object${b.who ? ` for the name \`${b.who}\`` : ""} and hands it to \`__init__\` as \`self\`. Ask yourself: which class gives the \`__init__\`? The **Right now** card shows the answer.`,
        tag: "flow",
        label: short(b.who ? `Build ${b.who}` : `New ${b.className}`),
        title: b.who ? `Build \`${b.who}\`` : `A new \`${b.className}\``,
        python: `\`${b.className}(…)\` makes a new object, then runs \`__init__(self, …)\` with that object as \`self\`.`,
      };
    case "call": {
      const owner = b.path?.length ? (at.heap[b.path[b.path.length - 1]] as ClassObj | undefined)?.name : undefined;
      const tag: SceneTag = b.poly ? "surprise" : b.via === "own" ? "flow" : "concept";
      const title = b.poly
        ? `Same message, new answer: \`${b.label}\``
        : b.via === "super"
          ? `\`super()\` asks \`${owner}\``
          : b.via === "inherited"
            ? `\`${b.label}\` climbs the ladder`
            : `\`${b.label}\`: a message`;
      const self = b.who && b.who !== "self" ? b.who : "self";
      const first = b.path?.length ? (at.heap[b.path[0]] as ClassObj | undefined)?.name : undefined;
      const m = `\`${b.method}\``;
      const body = b.poly
        ? `The message ${m} went to an object of another class before. Now a different method answers. The caller did not change: the object decides (polymorphism).`
        : b.via === "super"
          ? `\`super()\` changes where the search starts: Python skips the own class and asks the parent. The object stays the same \`self\`.`
          : b.via === "inherited"
            ? `${first ? `\`${first}\`` : "The class of the object"} has no ${m}. Watch Python climb the family tree, one class at a time, until a class has it.`
            : `\`${self}\` gets the message ${m}. Python looks for the method in the class of the object first. The **Right now** card shows the search.`;
      return {
        ...base,
        body,
        tag,
        label: short(b.label),
        title,
        python: owner ? `Python runs \`${owner}.${b.method}(${self})\`.` : undefined,
      };
    }
    case "refused":
      return {
        ...base,
        tag: "surprise",
        label: "Refused",
        title: `\`${b.className}()\` is refused`,
        body: `The code asks for an object of a contract. Python stops it, because a method with no body cannot run. Only a child class that fills every empty slot can build objects.`,
      };
  }
}

export function autoStory(trace: Trace, beats: Beat[]): AutoStory | null {
  if (beats.length < 2) return null;
  const last = trace.steps.length - 1;

  // Leave out the repeats.
  const seenCall = new Set<string>();
  const seenObj = new Set<string>();
  const picked: { beat: Beat; prio: number }[] = [];
  for (const b of beats) {
    if (b.step <= 0 || b.step >= last) continue;
    let first = false;
    if (b.kind === "call") {
      const key = `${b.method}@${b.ownerRef}@${b.via}`;
      if (seenCall.has(key)) continue;
      seenCall.add(key);
    }
    if (b.kind === "object") {
      first = !seenObj.has(b.className ?? "");
      seenObj.add(b.className ?? "");
    }
    picked.push({ beat: b, prio: priority(b, first) });
  }
  // Too many: keep the most telling moments, in the order of the run.
  let keep = picked;
  if (picked.length > MAX_MIDDLE) {
    const ranked = [...picked].sort((a, b) => b.prio - a.prio || a.beat.step - b.beat.step).slice(0, MAX_MIDDLE);
    keep = picked.filter((p) => ranked.includes(p));
  }

  const classes = beats.filter((b) => b.kind === "class").map((b) => `\`${b.className}\``);
  const names = classes.length > 1 ? `${classes.slice(0, -1).join(", ")} and ${classes[classes.length - 1]}` : (classes[0] ?? "");
  const scenes: Scene[] = [
    {
      after: 0,
      tag: "setup",
      label: "The setup",
      title: classes.length === 1 ? "One blueprint, one story" : `${classes.length} blueprints, one story`,
      body: `This program has the ${classes.length === 1 ? "blueprint" : "blueprints"} ${names}. The story follows each moment that matters for objects: a new blueprint, a new object, and each message that an object gets.

The text under the stage and the **Right now** card tell what Python does at each step. This panel tells what to watch for.`,
    },
  ];
  const starts = [0];
  for (const { beat } of keep) {
    if (beat.step <= starts[starts.length - 1]) continue;
    scenes.push(sceneFor(trace, beat));
    starts.push(beat.step);
  }
  const ideas = ideaSteps(trace, beats);
  const shown = IDEAS.filter((i) => ideas.has(i.id));
  if (last > starts[starts.length - 1]) {
    scenes.push({
      after: "end",
      tag: "result",
      label: "Result",
      title: "What this program showed",
      body: shown.length
        ? `This run showed ${shown.length === 1 ? "one idea" : `${shown.length} ideas`} of OOP: ${shown.map((i) => `**${i.label}**`).join(", ")}. Change the code and press **Run**: the story follows your version.`
        : "The program is done. Change the code and press **Run**: the story follows your version.",
    });
    starts.push(last);
  }
  return { scenes, starts, takeaways: shown.map((i) => `**${i.label}**: ${i.hint.charAt(0).toLowerCase()}${i.hint.slice(1)}`) };
}
