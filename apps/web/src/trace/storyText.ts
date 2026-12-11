// Text helpers for the stories made from a run (basicStory.ts, concepts.ts): values as
// short text, labels for the scene bar, and the spoken form of a panel text.
// Imports use .ts so that the lesson check script can load this file in Node.
import type { Scene, SceneTag } from "../lessons/types.ts";
import { spokenFromCode } from "../lessons/voice.ts";
import type { HeapObject, Ref, Step } from "./types.ts";

/** A moment of the run that can become a scene. A higher prio stays when there are too many. */
export interface Moment {
  kind: string;
  step: number;
  prio: number;
  scene: Scene;
}

export const short = (s: string, n = 14) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
/** "outer.<locals>.inner" -> "inner". */
export const fname = (qualname: string) => qualname.split(".").pop() ?? qualname;
export const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
export const KIND_NAME: Record<string, string> = { list: "list", tuple: "tuple", dict: "dict", set: "set", frozenset: "frozenset" };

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

export const isData = (o: HeapObject | undefined) => !!o && (o.kind === "sequence" || o.kind === "set" || o.kind === "dict");

/**
 * Panel text as the voice says it: no code marks. Names lose their underscores
 * (add_item -> add item), and brackets and code signs become pauses.
 */
/**
 * Code as words, inside `code` (before spokenFromCode reads it). The order matters: the
 * signs of two characters come before the signs of one character.
 */
const SIGNS: [RegExp, string | ((...m: string[]) => string)][] = [
  [/(\d)\.(\d)/g, "$1 point $2"], // 3.14
  [/\bf(["'])/g, "$1"], // f'…' (the braces go later)
  // words[1:] -> words from 1 to the end; nums[0] -> nums at 0
  [/(\w+)\[\s*(-?\w*)\s*:\s*(-?\w*)\s*\]/g, (_, n, a, b) => ` ${n} from ${a || "the start"} to ${b || "the end"} `],
  [/(\w+)\[([^\][:]+)\]/g, " $1 at $2 "],
  [/\[\]/g, " an empty list "],
  [/\{\}/g, " an empty dict "],
  [/==/g, " equals "],
  [/!=/g, " is not equal to "],
  [/<=/g, " is at most "],
  [/>=/g, " is at least "],
  [/\+=/g, " plus equals "],
  [/-=/g, " minus equals "],
  [/\*=/g, " times equals "],
  [/->/g, " returns "],
  [/\s\*\*\s/g, " to the power "],
  [/\*\*(?=\w)/g, " double star "],
  [/\s\*\s/g, " times "],
  [/\*(?=\w)/g, " star "],
  [/\s\/\/\s/g, " floor divided by "],
  [/\s\/\s/g, " divided by "],
  [/\s%\s/g, " modulo "],
  [/\s\+\s/g, " plus "],
  [/\s-\s/g, " minus "],
  [/(^|[\s(,:])-(?=\w)/g, "$1minus "],
  [/@/g, " at "],
  [/(\w)\s*<\s*(\w)/g, "$1 is less than $2"],
  [/(\w)\s*>\s*(\w)/g, "$1 is greater than $2"],
];

const speakCode = (c: string) => SIGNS.reduce((t, [re, w]) => t.replace(re, w as string), c);

export function speakable(text: string): string {
  const words = text.replace(/`([^`]*)`/g, (_, c: string) => "`" + speakCode(c) + "`");
  return spokenFromCode(words)
    .replace(/_+/g, " ")
    .replace(/[()[\]{}=<>#|\\]/g, " ")
    .replace(/([A-Za-z])\.([A-Za-z])/g, "$1 dot $2")
    .replace(/\s+([,.:;!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** "Call fact" when it fits the scene bar, else the name alone. */
export const labelFor = (text: string, name: string) => (text.length <= 14 ? text : short(name));

export function scene(tag: SceneTag, label: string, title: string, body: string, python?: string, say?: string, key?: string): Scene {
  return {
    after: 0,
    tag,
    label: short(label),
    title,
    body,
    ...(python ? { python } : {}),
    ...(key ? { key } : {}),
    say: [speakable(say ?? body)],
  };
}

