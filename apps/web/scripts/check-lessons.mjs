// Lesson check: run every lesson in real Pyodide, the same Python as the browser.
// Fails when a lesson's `expect` or its tweak `solution` does not match what Python does,
// or when the starter code already meets the tweak goal (the tweak would be empty).
// Run: make lessons
import { EXAMPLES } from "../src/examples.ts";
import { LESSONS } from "../src/lessons/index.ts";
import { missOutcome } from "../src/lessons/outcome.ts";
import { existsSync, readFileSync } from "node:fs";
import { sceneStarts } from "../src/lessons/scenes.ts";
import { lessonStories } from "../src/lessons/types.ts";
import { codeMarks, cueLine, cueText, recordedTexts, sceneCues, voiceKey } from "../src/lessons/voice.ts";
import { basicStory, MAX_MIDDLE } from "../src/trace/basicStory.ts";
import { EXPLAINED } from "../src/trace/concepts.ts";
import { speakable } from "../src/trace/storyText.ts";
import { makeTracer } from "./pyodide-trace.mjs";

const trace = await makeTracer();
const problems = [];
const seen = new Set();
const fail = (lesson, msg) => problems.push(`${lesson.id}: ${msg}`);

function checkChoice(lesson, where, c) {
  if (!c.question || !c.explain) fail(lesson, `${where}: question and explain are required`);
  if (c.options.length < 2) fail(lesson, `${where}: needs 2 or more options`);
  if (!(c.answer >= 0 && c.answer < c.options.length)) fail(lesson, `${where}: answer ${c.answer} is not an option`);
  if (new Set(c.options).size !== c.options.length) fail(lesson, `${where}: options repeat`);
}

/**
 * Uniform stories: every lesson and every example has the same parts as the model lesson
 * (classes-and-objects): goals, a glossary, scenes with a spoken story, at least one
 * "guess first" question, and takeaways.
 */
function checkUniform(who, s) {
  if (!s?.scenes?.length) return fail(who, "no written story (scenes): every program has one");
  if (!(s.goals?.length >= 2)) fail(who, "the story needs 2 or 3 goals");
  if (!(s.glossary?.length >= 2)) fail(who, "the story needs a glossary (2 or more words)");
  if (!(s.takeaways?.length >= 2)) fail(who, "the story needs 2 or more takeaways");
  if (!s.scenes.some((sc) => sc.ask)) fail(who, "the story needs 1 or more \"guess first\" scenes (ask)");
  if (s.scenes.at(-1)?.tag !== "result") fail(who, "the last scene must be the result (tag: \"result\")");
}

/**
 * The spoken story of the scenes (Scene.say): every written scene has one, the texts have
 * no code marks, and a cue line runs in its scene, in the order of the cues.
 */
const MAX_TAIL = 3;
function checkVoice(who, scenes, starts, t) {
  scenes.forEach((sc, i) => {
    const name = `scene ${i + 1} "${sc.label}"`;
    if (!sc.say?.length) return fail(who, `${name}: no spoken story (say)`);
    const texts = [...sc.say.map(cueText), ...(sc.sayAsk ? [sc.sayAsk] : []), ...(sc.sayAnswer ? [sc.sayAnswer] : [])];
    for (const text of texts) {
      const marks = codeMarks(text);
      if (marks.length) fail(who, `${name}: the spoken text has ${marks.join(", ")}: "${text.slice(0, 60)}"`);
      if (text.split(/\s+/).length > 60) fail(who, `${name}: a cue has more than 60 words; split it`);
    }
    if (sc.ask && (!sc.sayAsk || !sc.sayAnswer)) fail(who, `${name}: a question needs sayAsk and sayAnswer`);
    if (starts[i] === null) return;
    const next = starts.slice(i + 1).find((x) => x !== null);
    const end = (next ?? t.steps.length) - 1;
    let at = starts[i];
    for (const cue of sc.say) {
      const line = cueLine(cue);
      if (line === undefined) continue;
      let found = -1;
      for (let j = at; j <= end; j++) if (t.steps[j].line === line) { found = j; break; }
      if (found < 0) fail(who, `${name}: the cue for line ${line} does not run in the scene (steps ${at + 1} to ${end + 1})`);
      else at = found;
    }
    // After the last cue, the rest of the scene walks with no voice: keep it short.
    if (end - at > MAX_TAIL)
      fail(who, `${name}: ${end - at} steps after the last line cue (step ${at + 1}) have no voice; the scene ends at step ${end + 1}. Add a cue for a later line (max ${MAX_TAIL} steps left)`);
  });
}

for (const lesson of LESSONS) {
  if (seen.has(lesson.id)) fail(lesson, "duplicate id");
  seen.add(lesson.id);
  checkChoice(lesson, "predict", lesson.predict);
  lesson.check.forEach((c, i) => checkChoice(lesson, `check ${i + 1}`, c));
  if (lesson.check.length < 1) fail(lesson, "needs 1 or more check questions");

  const t = trace(lesson.code, lesson.stdin);
  const miss = missOutcome(lesson.expect, t);
  if (miss) fail(lesson, `code: ${miss} stdout=${JSON.stringify(t.stdout)} error=${t.error?.type ?? null}`);
  const lines = lesson.code.split("\n").length;
  for (const line of Object.keys(lesson.notes ?? {})) {
    const n = Number(line);
    if (!(n >= 1 && n <= lines)) fail(lesson, `note for line ${line} is outside the code`);
    else if (!t.steps.some((s, i) => i > 0 && t.steps[i - 1].line === n && t.steps[i - 1].event !== "call"))
      fail(lesson, `note for line ${line} never shows (the line never runs)`);
  }

  checkUniform(lesson, lesson);
  let sceneInfo = "";
  if (lesson.scenes) {
    const sc = lesson.scenes;
    if (sc.length < 3 || sc.length > 8) fail(lesson, `has ${sc.length} scenes (use 3 to 8)`);
    if (sc[0] && sc[0].after !== 0) fail(lesson, "the first scene must start at the first step (after: 0)");
    const starts = sceneStarts(sc, t);
    starts.forEach((at, i) => {
      const name = `scene ${i + 1} "${sc[i].label}"`;
      if (at === null) fail(lesson, `${name} never starts (line ${sc[i].after} run ${sc[i].nth ?? 1} is not after the scene before)`);
      if (sc[i].label.length > 14) fail(lesson, `${name}: the label is longer than 14 characters`);
      if (!sc[i].title || !sc[i].body) fail(lesson, `${name}: title and body are required`);
      if (sc[i].ask) checkChoice(lesson, `${name} ask`, sc[i].ask);
      if (sc[i].lens && !["concept", "memory"].includes(sc[i].lens)) fail(lesson, `${name}: lens must be "concept" or "memory"`);
    });
    const known = starts.filter((x) => x !== null);
    if (new Set(known).size !== known.length) fail(lesson, "two scenes start at the same step");
    checkVoice(lesson, sc, starts, t);
    sceneInfo = `, scenes at steps ${starts.map((x) => (x === null ? "?" : x + 1)).join(" ")}`;
  }

  // The other programs of the lesson: the pitfall and going deeper.
  const kinds = (lesson.samples ?? []).map((x) => x.kind);
  if (kinds.length && kinds.join(" ") !== ["pitfall", "deeper"].slice(0, kinds.length).join(" "))
    fail(lesson, `samples must be "pitfall" then "deeper", not ${kinds.join(", ")}`);
  for (const sample of lesson.samples ?? []) {
    const who = { id: `${lesson.id}/${sample.kind}` };
    if (!sample.title || !sample.intro) fail(who, "title and intro are required");
    if (sample.code === lesson.code) fail(who, "the code is the same as the lesson code");
    const st = trace(sample.code, sample.stdin);
    const sm = missOutcome(sample.expect, st);
    if (sm) fail(who, `code: ${sm} stdout=${JSON.stringify(st.stdout)} error=${st.error?.type ?? null}`);
    checkUniform(who, sample);
    const sc = sample.scenes;
    // A sample is shorter than the lesson story: 4 or 5 scenes, one "guess first" question.
    if (sc.length < 4 || sc.length > 5) fail(who, `has ${sc.length} scenes (use 4 or 5)`);
    const asks = sc.filter((x) => x.ask).length;
    if (asks !== 1) fail(who, `has ${asks} "guess first" questions (use 1)`);
    // A pitfall has a "Fix the bug" task: its code misses the goal, the solution meets it.
    if (sample.kind === "pitfall" && !sample.fix) fail(who, "a pitfall needs a fix task (fix)");
    if (sample.fix) {
      if (!sample.fix.task || !sample.fix.goalText) fail(who, "fix: task and goalText are required");
      const fs = trace(sample.fix.solution, sample.stdin);
      const fm = missOutcome(sample.fix.goal, fs);
      if (fm) fail(who, `fix solution: ${fm} stdout=${JSON.stringify(fs.stdout)} error=${fs.error?.type ?? null}`);
      if (!missOutcome(sample.fix.goal, st)) fail(who, "the pitfall code already meets the fix goal");
    }
    if (sc[0] && sc[0].after !== 0) fail(who, "the first scene must start at the first step (after: 0)");
    const starts = sceneStarts(sc, st);
    starts.forEach((at, i) => {
      const name = `scene ${i + 1} "${sc[i].label}"`;
      if (at === null) fail(who, `${name} never starts (line ${sc[i].after} run ${sc[i].nth ?? 1} is not after the scene before)`);
      if (sc[i].label.length > 14) fail(who, `${name}: the label is longer than 14 characters`);
      if (!sc[i].title || !sc[i].body) fail(who, `${name}: title and body are required`);
      if (sc[i].ask) checkChoice(who, `${name} ask`, sc[i].ask);
    });
    const known = starts.filter((x) => x !== null);
    if (new Set(known).size !== known.length) fail(who, "two scenes start at the same step");
    checkVoice(who, sc, starts, st);
    sceneInfo += `; ${sample.kind}: ${st.steps.length} steps, scenes at ${starts.map((x) => (x === null ? "?" : x + 1)).join(" ")}`;
  }

  const s = trace(lesson.tweak.solution, lesson.stdin);
  const sMiss = missOutcome(lesson.tweak.goal, s);
  if (sMiss) fail(lesson, `tweak solution: ${sMiss} stdout=${JSON.stringify(s.stdout)} error=${s.error?.type ?? null}`);
  if (!missOutcome(lesson.tweak.goal, t)) fail(lesson, "the starter code already meets the tweak goal");

  console.log(`${problems.some((p) => p.startsWith(lesson.id + ":") || p.startsWith(lesson.id + "/")) ? "FAIL" : "PASS"} L${lesson.level} ${lesson.id} (${t.steps.length} steps${sceneInfo})`);
}

// The written stories of playground examples: the same scene rules, with up to 10 scenes.
for (const ex of EXAMPLES) {
  if (!ex.story) {
    fail({ id: `example ${ex.id}` }, "no written story: every program has one");
    console.log(`FAIL example ${ex.id} (no story)`);
    continue;
  }
  checkUniform({ id: `example ${ex.id}` }, ex.story);
  const sc = ex.story.scenes;
  const who = { id: `example ${ex.id}` };
  if (sc.length < 3 || sc.length > 10) fail(who, `has ${sc.length} scenes (use 3 to 10)`);
  if (sc[0] && sc[0].after !== 0) fail(who, "the first scene must start at the first step (after: 0)");
  const t = trace(ex.code, ex.stdin);
  const starts = sceneStarts(sc, t);
  starts.forEach((at, i) => {
    const name = `scene ${i + 1} "${sc[i].label}"`;
    if (at === null) fail(who, `${name} never starts (line ${sc[i].after} run ${sc[i].nth ?? 1} is not after the scene before)`);
    if (sc[i].label.length > 14) fail(who, `${name}: the label is longer than 14 characters`);
    if (sc[i].ask) checkChoice(who, `${name} ask`, sc[i].ask);
  });
  const known = starts.filter((x) => x !== null);
  if (new Set(known).size !== known.length) fail(who, "two scenes start at the same step");
  checkVoice(who, sc, starts, t);
  console.log(`${problems.some((p) => p.startsWith(who.id + ":")) ? "FAIL" : "PASS"} ${who.id} (${t.steps.length} steps, scenes at steps ${starts.map((x) => (x === null ? "?" : x + 1)).join(" ")})`);
}

// The basic story (code with no written story and no OOP story): for every example and
// lesson program, and for a few programs of the kinds that learners write. It must not
// fail, its scenes start in order, and the voice can say its text.
{
  // [code, the scene labels that the story must have]
  const extra = {
    "list-loop": ["nums = [3, 1, 2]\ntotal = 0\nfor n in nums:\n    total += n\nnums.append(total)\nprint(nums)\n", ["for loop", "+=", ".append()"]],
    pytest: ['import pytest\n\n@pytest.fixture\ndef username():\n    return "prashanth"\n\ndef test_username(username):\n    assert username == "prashanth"\n', ["import", "Fixture", "Test", "assert"]],
    "pytest-more": [
      "import pytest\n\n@pytest.fixture\ndef db():\n    conn = {'open': True}\n    yield conn\n    conn['open'] = False\n\n@pytest.mark.parametrize('a, b', [(1, 2), (2, 3)])\ndef test_add(a, b):\n    assert a + 1 == b\n\ndef test_db(db):\n    assert db['open']\n\ndef test_zero():\n    with pytest.raises(ZeroDivisionError):\n        1 / 0\n",
      ["Fixture", "Parametrize", "raises"],
    ],
    recursion: ["def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(4))\n", ["Recursion", "if"]],
    error: ["data = {'a': 1}\nprint(data['a'])\nprint(data['b'])\n", []],
    caught: ["def parse(s):\n    try:\n        return int(s)\n    except ValueError:\n        return 0\n\nprint(parse('x'))\n", ["try"]],
    endless: ["n = 0\nwhile True:\n    n += 1\n", ["while loop"]],
    closure: ["def make():\n    count = 0\n    def step():\n        nonlocal count\n        count += 1\n        return count\n    return step\n\ntick = make()\ntick()\nprint(tick())\n", ["Closure", "nonlocal"]],
    data: ["words = ['b', 'a', 'c']\nfirst, *rest = words\nlens = {w: len(w) for w in words}\nother = words\nother.sort()\nprint(f'{first} {words[1:]}', lens)\nfor k, v in lens.items():\n    if v > 1:\n        break\n", ["Unpacking", "Dict comp.", "Same object", ".sort()", "f-string"]],
    functions: ["import functools\n\ndef add(item, bag=[]):\n    bag.append(item)\n    return bag\n\ndef total(*nums, **opts):\n    return sum(nums)\n\n@functools.cache\ndef sq(x):\n    return x * x\n\ndef count_up(n):\n    i = 0\n    while i < n:\n        yield i\n        i += 1\n\nadd(1)\nadd(2)\nprint(total(1, 2, scale=3), sq(4), list(count_up(2)), sorted([3, 1], key=lambda v: -v))\n", ["Default trap", "*args", "Decorator", "Generator", "lambda"]],
  };
  const programs = [
    ...LESSONS.map((l) => [l.id, l.code, l.stdin]),
    ...LESSONS.flatMap((l) => (l.samples ?? []).map((x) => [`${l.id}/${x.kind}`, x.code, x.stdin])),
    ...EXAMPLES.map((e) => [e.id, e.code, e.stdin]),
    ...Object.entries(extra).map(([id, [code]]) => [id, code, ""]),
  ];
  let count = 0;
  for (const [id, code, stdin] of programs) {
    const who = { id: `basic story ${id}` };
    const t = trace(code, stdin);
    let story;
    try {
      story = basicStory(t);
    } catch (e) {
      fail(who, `throws: ${e}`);
      continue;
    }
    if (!story) continue;
    count++;
    const { scenes, starts } = story;
    if (scenes.length !== starts.length) fail(who, "scenes and starts differ in length");
    if (starts[0] !== 0 || starts.at(-1) !== t.steps.length - 1) fail(who, "the story must start at the first step and end at the last step");
    if (starts.some((x, i) => i > 0 && x <= starts[i - 1])) fail(who, `scene starts are not in order: ${starts}`);
    if (scenes.length > MAX_MIDDLE + 2) fail(who, `${scenes.length} scenes, more than ${MAX_MIDDLE + 2}`);
    scenes.forEach((sc, i) => {
      if (sc.label.length > 14) fail(who, `scene ${i + 1}: the label "${sc.label}" is longer than 14 characters`);
      for (const cue of sceneCues(sc)) {
        const marks = codeMarks(cueText(cue));
        if (marks.length) fail(who, `scene ${i + 1}: the spoken text has ${marks.join(", ")}: ${cueText(cue).slice(0, 80)}`);
      }
    });
    const want = extra[id]?.[1] ?? [];
    const labels = scenes.map((sc) => sc.label);
    // An idea on the same line as another idea is told in that scene: look in the text too.
    const lost = want.filter((w) => !labels.includes(w) && !scenes.some((sc) => sc.body.includes(`**${w}**`) || sc.body.includes(`Also on this line, ${w}`)));
    if (lost.length) fail(who, `no scene for ${lost.join(", ")}: ${JSON.stringify(labels)}`);
    const unknown = (t.concepts ?? []).map((c) => c.id).filter((c) => !EXPLAINED().includes(c));
    if (unknown.length) fail(who, `the tracer finds ideas that concepts.ts does not explain: ${[...new Set(unknown)].join(", ")}`);
    if (process.env.SHOW_STORY === id) {
      scenes.forEach((sc, i) => console.log(`\n[${starts[i] + 1}] ${sc.label} | ${sc.title}\n${sc.body}\n  SAY: ${sceneCues(sc).map(cueText).join(" / ")}`));
    }
  }
  console.log(`basic story: ${count} programs checked`);
}

// How the voice reads code in a story made from the run.
{
  const cases = [
    ["`words[1:]`", "words from 1 to the end"],
    ["`words[:2]`", "words from the start to 2"],
    ["`nums[0]`", "nums at 0"],
    ["`x * x for x in range(3)`", "x times x for x in range of 3"],
    ["`username == 'prashanth'`", "username equals prashanth"],
    ["`lambda v: -v`", "lambda v: minus v"],
    ["`3.14`", "3 point 14"],
    ["`**kwargs`", "double star kwargs"],
    ["`*args`", "star args"],
    ["`a ** 2`", "a to the power 2"],
    ["`bag=[]`", "bag gets an empty list"],
    ["`total += n`", "total plus equals n"],
    ["`n - 1`", "n minus 1"],
    ["`f'{total}'`", "total"],
    ["`add_item`", "add item"],
    ["`i < n`", "i is less than n"],
  ];
  const bad = cases.filter(([code, want]) => speakable(code) !== want).map(([code, want]) => `${code} -> "${speakable(code)}", want "${want}"`);
  if (bad.length) problems.push(`speech: ${bad.join("; ")}`);
  else console.log(`speech: ${cases.length} code forms read as words`);
}

// Every spoken text has its recording (make voice).
{
  const index = "public/voice/index.json";
  const have = new Set(existsSync(index) ? JSON.parse(readFileSync(index, "utf8")).clips : []);
  const stories = [...LESSONS.flatMap(lessonStories), ...EXAMPLES.filter((e) => e.story).map((e) => e.story.scenes)];
  const missing = recordedTexts(stories).filter((text) => !have.has(voiceKey(text)));
  if (missing.length) problems.push(`voice: ${missing.length} spoken texts have no recording. Run: make voice`);
  else console.log(`voice: all ${have.size} spoken texts are recorded`);
}

if (problems.length) {
  console.log("\n" + problems.join("\n"));
  process.exit(1);
}
console.log(`\n${LESSONS.length} lessons OK`);
