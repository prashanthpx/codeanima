// Every lesson, in path order. Imports use .ts so that Node can load this file
// directly (type stripping) in the lesson check script.
import { LEVEL_1 } from "./level1.ts";
import { LEVEL_2 } from "./level2.ts";
import { LEVEL_3 } from "./level3.ts";
import { LEVEL_4 } from "./level4.ts";
import { LEVEL_5 } from "./level5.ts";
import type { Lesson, Level } from "./types";

export const LEVELS: Level[] = [
  { level: 1, title: "First steps", blurb: "Names, values, decisions, loops and errors." },
  { level: 2, title: "Data structures", blurb: "Lists, tuples, dicts, copies and comprehensions." },
  { level: 3, title: "Functions", blurb: "Frames, defaults, recursion and closures." },
  { level: 4, title: "Iteration and errors", blurb: "Generators and exceptions." },
  { level: 5, title: "Objects and classes", blurb: "Blueprints, self, inheritance, contracts and polymorphism." },
];

export const LESSONS: Lesson[] = [...LEVEL_1, ...LEVEL_2, ...LEVEL_3, ...LEVEL_4, ...LEVEL_5];

export function findLesson(id: string): { lesson: Lesson; prev?: Lesson; next?: Lesson; number: number } | null {
  const i = LESSONS.findIndex((l) => l.id === id);
  if (i < 0) return null;
  return { lesson: LESSONS[i], prev: LESSONS[i - 1], next: LESSONS[i + 1], number: i + 1 };
}

/** The lesson that a level link opens: the first lesson of the level that is not done, else the first lesson. */
export function levelStart(level: number, done: (id: string) => boolean): Lesson | undefined {
  const here = LESSONS.filter((l) => l.level === level);
  return here.find((l) => !done(l.id)) ?? here[0];
}
