// The narrator's words, shared by the page, the lesson check and `make voice`.
//   - Each spoken text has a key: a hash of the voice name and the text. `make voice`
//     records each text of the written stories as public/voice/<key>.mp3, and lists the
//     keys in public/voice/index.json. The page plays a recording when there is one.
//   - Text with no recording (the story made from the learner's own code) goes to the
//     browser's voice. spokenFromCode() turns code marks into words for it.
// Imports use .ts so that the lesson check script can load this file in Node.
import type { Cue, Scene } from "./types.ts";

/** The recorded voice (Kokoro). Change it, then run `make voice`: every clip is new. */
export const VOICE = "af_heart";
export const VOICE_SPEED = 0.94;

/** Short phrases that every story uses. */
export const PHRASES = {
  right: "That's right!",
  wrong: "Not quite.",
  skip: "Let's see what really happens.",
  askLead: "Before we go on, a question for you.",
  askTail: "Take a guess. Press the number of your answer.",
};

/** FNV-1a, 32 bit, as 8 hex digits. */
function hash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

/**
 * How to say the words that a voice gets wrong. Found with a speech-to-text check of the
 * recordings: "Init" at the start of a sentence came out as "in-ear".
 */
const SAY_AS: [RegExp, string][] = [
  [/\binit\b/g, "in-it"],
  [/\bInit\b/g, "In-it"],
];

/** The text as the voice gets it: the words of SAY_AS replaced, spaces made even. */
export function toSpeech(text: string): string {
  let out = text.replace(/\s+/g, " ").trim();
  for (const [word, as] of SAY_AS) out = out.replace(word, as);
  return out;
}

/** The same text always has the same key. The key is of the text as the voice says it. */
export function voiceKey(text: string): string {
  return hash(`${VOICE}|${VOICE_SPEED}|${toSpeech(text)}`);
}

export const cueText = (c: Cue): string => (typeof c === "string" ? c : c[1]);
export const cueLine = (c: Cue): number | undefined => (typeof c === "string" ? undefined : c[0]);

/** Marks that a voice cannot say well. Spoken texts must not have them. */
export function codeMarks(text: string): string[] {
  const out: string[] = [];
  if (/`/.test(text)) out.push("a backtick");
  if (/\*\*/.test(text)) out.push("stars");
  if (/_/.test(text)) out.push("an underscore");
  if (/[()[\]{}=<>#|\\]/.test(text)) out.push("a bracket or a code sign");
  if (/[A-Za-z]\.[A-Za-z]/.test(text)) out.push("a dot between two words");
  if (/→|->/.test(text)) out.push("an arrow");
  return out;
}

/**
 * Code marks in a text of the panel, as words: for the browser voice, when a scene has no
 * spoken story (a story made from the run).
 */
export function spokenFromCode(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, (_, code: string) =>
      code
        .replace(/__(\w+)__/g, "$1")
        .replace(/\(\s*…?\s*\)/g, "")
        .replace(/\(([^)]*)\)/g, " of $1")
        .replace(/\b_(\w)/g, "underscore $1")
        .replace(/\./g, " dot ")
        .replace(/["']/g, "")
        .replace(/\s*=\s*/g, " gets "),
    )
    .replace(/\s*(→|->)\s*/g, ", then ")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** What the narrator says for a scene: its spoken story, or its panel text as words. */
export function sceneCues(scene: Scene): Cue[] {
  if (scene.say?.length) return scene.say;
  return [spokenFromCode(`${scene.title}. ${scene.body}`)];
}

/** The question of a "guess first" scene, as the narrator asks it. */
export function askCues(scene: Scene): Cue[] {
  if (!scene.ask) return [];
  if (scene.sayAsk) return [PHRASES.askLead, scene.sayAsk, PHRASES.askTail];
  const opts = scene.ask.options.map((o, i) => `${i + 1}: ${spokenFromCode(o)}.`).join(" ");
  return [PHRASES.askLead, `${spokenFromCode(scene.ask.question)} ${opts}`, PHRASES.askTail];
}

/** After the guess: right or wrong, then why. */
export function answerCues(scene: Scene, guess: number | "skip"): Cue[] {
  if (!scene.ask) return [];
  const lead = guess === "skip" ? PHRASES.skip : guess === scene.ask.answer ? PHRASES.right : PHRASES.wrong;
  return [lead, scene.sayAnswer ?? spokenFromCode(scene.ask.explain)];
}

/** Every text of the written stories that `make voice` must record. */
export function recordedTexts(stories: Scene[][]): string[] {
  const out = new Set<string>(Object.values(PHRASES));
  for (const scenes of stories)
    for (const s of scenes) {
      if (!s.say?.length) continue;
      for (const c of s.say) out.add(cueText(c));
      if (s.sayAsk) out.add(s.sayAsk);
      if (s.sayAnswer) out.add(s.sayAnswer);
    }
  return [...out];
}
