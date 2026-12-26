// A lesson is data. The 5 beats (BRAINSTORM.md section 7):
//   1 Hook -> 2 Predict -> 3 Watch -> 4 Tweak -> 5 Check
// `npm run lessons` runs every lesson in Pyodide and fails when `expect` or a
// tweak `solution` no longer matches what Python does.

export interface Choice {
  question: string;
  options: string[];
  /** Index into options. */
  answer: number;
  /** Shown after the learner answers. */
  explain: string;
}

/** What a run must produce. Every given field must match. */
export interface Outcome {
  /** Exact stdout. */
  stdout?: string;
  /** stdout must contain this text. */
  contains?: string;
  /** Uncaught exception type, for example "TypeError". Use null for "no error". */
  error?: string | null;
}

/** The kind of a scene. It shows as a tag on the scene card. */
export type SceneTag = "setup" | "concept" | "flow" | "surprise" | "result";

/**
 * Beat 3 is told as a short story: 3 to 8 written scenes over the run of the lesson code.
 * A scene starts at a step of the trace and lasts until the next scene starts.
 * The scenes belong to the lesson code only. After a tweak, the page uses the step text.
 */
export interface Scene {
  /**
   * The scene starts right after this line has run (the same rule as `notes`).
   * 0 is the first step. "end" is the last step.
   */
  after: number | "end";
  /** When the line runs more than one time: start after run number `nth` (default 1). */
  nth?: number;
  tag: SceneTag;
  /** One or two words for the scene bar, for example "Base case". */
  label: string;
  title: string;
  /** One or two short paragraphs. Supports `code` and **bold**. */
  body: string;
  /** A "Key idea" box under the text. */
  key?: string;
  /**
   * Guess first: the scene asks this question before it shows its text. The learner
   * picks an answer, then the scene explains. Guided mode waits for the answer.
   */
  ask?: Choice;
  /** "In Python terms": the exact Python words for the idea of the scene. */
  python?: string;
  /** For code with classes: the view of the stage that this scene shows. */
  lens?: "concept" | "memory";
  /**
   * The spoken story of the scene: what the narrator says, cue by cue. It is not the
   * text of the panel read aloud: it is told to a listener, and it points at the code and
   * the stage. A cue with a line number moves the program to that line when the voice
   * starts it (guided mode), so the voice and the highlighted line go together.
   * Plain spoken English: no code marks (no backticks, underscores, dots between words or
   * brackets). The lesson check rejects them. The audio is made by `make voice`.
   */
  say?: Cue[];
  /** A "guess first" scene: the question as the narrator asks it, with the options. */
  sayAsk?: string;
  /** A "guess first" scene: what the narrator says after the guess, after "That's right." or "Not quite." */
  sayAnswer?: string;
}

/** One or two spoken sentences. With a line: [line, text]. */
export type Cue = string | [number, string];

/** A word of the story and the Python word for it: ["Blueprint", "class"]. */
export type Glossary = [string, string][];

export interface Lesson {
  id: string;
  level: number;
  title: string;
  /** One line for the lesson list. */
  summary: string;
  /** Beat 1: a short problem or a surprise. Supports `code` and **bold**. */
  hook: string;
  code: string;
  stdin?: string;
  /** Show small ints and strs as their own cards (default: inline in the slot). */
  cards?: boolean;
  /** Proved by the lesson check script. */
  expect: Outcome;
  /** Beat 2. */
  predict: Choice;
  /** About how long the lesson takes, in minutes. */
  minutes?: number;
  /** "In this lesson you will…": 2 or 3 short goals, shown in the first scene. */
  goals?: string[];
  /** Beat 3: the story of the run. Lessons without scenes use the step text only. */
  scenes?: Scene[];
  /** The words of the story and their Python words, shown in the first scene. */
  glossary?: Glossary;
  /** "What you can now explain": shown in the last scene. */
  takeaways?: string[];
  /** Beat 3: an extra note when a line has just run (key = line number). */
  notes?: Record<number, string>;
  /** Beat 4. */
  tweak: Fix;
  /** Beat 5. */
  check: Choice[];
  /**
   * More programs for the same idea, shown as tabs in the Watch beat. The lesson code is
   * the first tab: the right way, in a simple program. Then, in this order:
   *   - "pitfall": a mistake that people make, and why it goes wrong;
   *   - "deeper": the same idea in a bigger, realistic program.
   * Each program has its own written story, with the same rules as the lesson story.
   */
  samples?: Sample[];
}

export type SampleKind = "pitfall" | "deeper";

export interface Sample {
  kind: SampleKind;
  title: string;
  /** One or two sentences above the story: what this program shows. Supports `code` and **bold**. */
  intro: string;
  code: string;
  stdin?: string;
  /** Proved by the lesson check script. */
  expect: Outcome;
  goals: string[];
  glossary: Glossary;
  scenes: Scene[];
  takeaways: string[];
  /** A pitfall program: the learner edits the code until it works ("Fix the bug"). */
  fix?: Fix;
}

/** A task on the code of a program: the tweak of a lesson, or the fix of a pitfall. */
export interface Fix {
  task: string;
  goal: Outcome;
  /** Text that tells the learner what the goal is, for example "Prints [1, 2]". */
  goalText: string;
  hint?: string;
  /** A program that meets the goal. The check script runs it. */
  solution: string;
}

/** The written stories of a lesson: its own, then one for each sample program. */
export function lessonStories(lesson: Lesson): Scene[][] {
  return [...(lesson.scenes ? [lesson.scenes] : []), ...(lesson.samples ?? []).map((s) => s.scenes)];
}

export interface Level {
  level: number;
  title: string;
  blurb: string;
}
