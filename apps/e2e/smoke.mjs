// Browser smoke test: open codeanima, wait for Pyodide, run examples, check the view.
// Runs in the Playwright container: make e2e
import { chromium } from "playwright";

const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 860 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

let failed = 0;
const check = (ok, what) => {
  console.log(`${ok ? "PASS" : "FAIL"} ${what}`);
  if (!ok) failed += 1;
};

const t0 = Date.now();
await page.goto(`${BASE}/#/play`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
check(true, `Python loaded in ${Date.now() - t0} ms: ${await page.textContent(".status")}`);
await page.waitForSelector(".frame", { timeout: 20_000 });

// Aliasing example: steps are 0 = start, 1 = before line 1, 2 = before line 2, 3 = after "b = a".
const count = async (sel) => page.locator(sel).count();
await page.keyboard.press("Home");
for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
await page.waitForTimeout(600);
const caption = await page.textContent(".caption");
check(/SAME object/.test(caption ?? ""), `aliasing caption: ${caption}`);
const ptrs = await page.$$eval(".frame .ptr", (els) => els.map((e) => e.dataset.to));
check(ptrs.length === 2 && ptrs[0] === ptrs[1], `two names point to one object: ${JSON.stringify(ptrs)}`);
check((await count(".arrows path.arrow")) >= 2, "arrows drawn");
await page.screenshot({ path: `${OUT}/aliasing.png` });
// Every example has a written story, with classes or not: the panel opens with it.
check((await page.textContent(".story-panel-head .badge").catch(() => ""))?.includes("Written"), "the aliasing example (no classes) opens its written story");

// Recursion example: play to the deepest step and check frames.
await page.selectOption('select[aria-label="Examples"]', "recursion");
await page.click("button.run");
await page.waitForSelector(".frame", { timeout: 20_000 });
let maxFrames = 0;
const total = Number((await page.textContent(".step-count")).match(/\/ (\d+)/)[1]);
for (let i = 0; i < total; i++) {
  maxFrames = Math.max(maxFrames, await count(".frame"));
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(40);
}
check(maxFrames === 5, `recursion depth shown: ${maxFrames} frames`);
await page.keyboard.press("End");
await page.waitForTimeout(400);
check((await page.textContent(".output pre")).includes("24"), "factorial output 24");

// Linked list: go to the end, screenshot.
await page.selectOption('select[aria-label="Examples"]', "linked");
await page.click("button.run");
await page.waitForSelector(".frame", { timeout: 20_000 });
await page.keyboard.press("End");
await page.waitForTimeout(800);
check((await count(".card.k-instance")) === 3, "three Node objects");
await page.screenshot({ path: `${OUT}/linked-list.png` });

// Classes: methods are rows in the class card, dashed "is a" arrows, and the
// caption says where Python found a method.
await page.selectOption('select[aria-label="Examples"]', "inherit");
// The example has a written story. The learner's own code (one more line) gets a story made from the run.
await page.click(".code-pane .cm-content");
await page.keyboard.press("Control+End");
await page.keyboard.type("# my own copy");
await page.click("button.run");
await page.waitForSelector(".stage-wrap.concept", { timeout: 20_000 });
// Code with classes opens a story panel. A program with no written story gets one made from the run.
await page.waitForSelector(".story-panel .scene", { timeout: 5_000 });
check((await page.textContent(".story-panel-head .badge"))?.includes("Made from your run"), "OOP code gets a story made from the run");
check((await count(".scene-bar li")) >= 5, `the made story has a scene for each OOP moment: ${await count(".scene-bar li")}`);
{
  // The scene text says what to watch for; it does not repeat the caption of the stage.
  await page.click('.scene-bar button:has-text("rex.intro()")').catch(() => page.keyboard.press("Shift+ArrowRight"));
  await page.waitForTimeout(400);
  const body = (await page.textContent(".scene-body"))?.replace(/\s+/g, " ").trim() ?? "";
  const cap = (await page.textContent(".stage-wrap .caption"))?.replace(/\s+/g, " ").trim() ?? "";
  check(body.length > 40 && !body.includes(cap) && !cap.includes(body.slice(0, 30)), `the made story does not repeat the caption: "${body.slice(0, 60)}…" / "${cap}"`);
}
// The checks below are about the stage itself: close the panel (the choice is saved).
await page.uncheck('label.toggle:has-text("Story") input');
// The arrow keys step the program only when the focus is not on a form field.
await page.evaluate(() => document.activeElement?.blur());
check((await count(".story-panel")) === 0 && (await count(".story-beat")) >= 4, "the Story switch closes the panel, and the stage shows its beat line again");

// The Concept view opens first for OOP code: blueprint tiles in a family tree, objects
// on the floor, a story timeline and an ideas checklist.
check(true, "the Concept view opens first for code with inheritance");
const cTotal = Number((await page.textContent(".step-count")).match(/\/ (\d+)/)[1]);

// 3D is the default: blocks on an isometric floor, a child class stands on its parent.
check((await count(".stage-wrap.iso")) === 1, "the Concept view opens in 3D");
let saw3dMsg = false;
let sawFound = false;
let sawBuilt = false;
for (let i = 1; i < cTotal; i++) {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(30);
  saw3dMsg = saw3dMsg || (await count(".i-msg")) > 0;
  sawFound = sawFound || (await count(".i-drawer.found")) > 0;
  sawBuilt = sawBuilt || (await count(".i-edge.built.on")) > 0;
}
check((await count(".i-class")) === 2 && (await count('.i-class[data-level="1"]')) === 1, "3D: two class blocks, Dog under Animal in the tree");
check((await count(".i-obj")) === 1 && sawBuilt, "3D: the object block stands on the floor, built from Dog");
check((await page.getAttribute(".i-class .i-outline", "d")).includes("Q"), "3D: the blocks have rounded corners");
check((await count(".i-edge.isa")) === 1 && (await count(".i-replay")) === 1, "3D: an is-a link, and a Replay button");
check((await count(".i-ccard .i-drawer")) === 4, `3D: a card row for each own method (Animal 3, Dog 1): ${await count(".i-ccard .i-drawer")}`);
check(saw3dMsg && sawFound, "3D: the message token goes down the stack and finds the drawer");
await page.screenshot({ path: `${OUT}/concept-3d.png` });

// The flat cards.
await page.click(".dim-switch button:has-text('Flat')");
await page.waitForSelector(".c-camera", { timeout: 5_000 });
await page.keyboard.press("Home");
const tags = new Set();
let sawMsg = false;
for (let i = 1; i < cTotal; i++) {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(30);
  tags.add(await page.textContent(".caption-tag").catch(() => ""));
  sawMsg = sawMsg || (await count(".c-msg")) > 0;
}
check((await count(".c-class")) === 2, `two blueprint tiles: ${await count(".c-class")}`);
check((await count(".c-edge.isa")) === 1, "an is-a edge joins Dog to Animal");
check((await count(".c-obj")) === 1 && (await count(".c-edge.built")) === 1, "the object stands on the floor, built from Dog");
check((await count(".c-slot.inherited")) >= 1, "Dog shows the methods that it inherits");
check(sawMsg, "a method call sends a message token");
check(tags.has("Inheritance") && tags.has("Object"), `idea tags on the caption: ${[...tags].join(", ")}`);
check((await count(".story-beat")) >= 4 && (await count(".idea.seen")) >= 3, "the story timeline and the ideas checklist fill in");
await page.screenshot({ path: `${OUT}/concept.png` });
await page.click(".story-beat:first-child button");
await page.waitForTimeout(200);
check((await page.textContent(".story-beat.now .story-label")) === "class Animal", "a click on the timeline jumps to that moment");

// The same run in the Memory view.
await page.click(".lens-switch button:has-text('Memory')");
await page.waitForSelector(".frame", { timeout: 5_000 });
await page.keyboard.press("Home");
const oopCaptions = [];
const oopTotal = Number((await page.textContent(".step-count")).match(/\/ (\d+)/)[1]);
for (let i = 1; i < oopTotal; i++) {
  await page.keyboard.press("ArrowRight");
  oopCaptions.push(await page.textContent(".caption"));
}
await page.waitForTimeout(400);
check((await count(".card.k-function")) === 0, "methods are rows in the class card, not function cards");
check((await count(".method.inherited")) >= 1, "the subclass lists the inherited methods");
check((await count(".tag.over")) === 1, "Dog.speak is marked as an override");
check((await count(".arrows path.arrow.link")) === 2, `dashed "is a" arrows: ${await count(".arrows path.arrow.link")}`);
check(oopCaptions.some((c) => /has no `?intro`?, so Python takes it from the base class `?Animal/.test(c.replace(/\s+/g, " "))), "the caption explains the method lookup");
check(oopCaptions.some((c) => /body of class Dog/.test(c)), "the class body has its own caption");
await page.screenshot({ path: `${OUT}/classes.png` });

// The OOP tour: Python refuses to build the abstract class, `super()` asks the real
// parent, one message gets different answers, and a `_private` name stays inside.
await page.selectOption('select[aria-label="Examples"]', "oop-tour");
await page.click("button.run");
await page.waitForSelector(".stage-wrap.concept", { timeout: 20_000 });
await page.click('.story-beat button:has-text("refused")');
await page.waitForTimeout(300);
check((await count(".c-class.refused .c-stamp")) === 1, "the abstract class gets a can't-build stamp");
const tourCaps = [];
await page.keyboard.press("Home");
const tourTotal = Number((await page.textContent(".step-count")).match(/\/ (\d+)/)[1]);
for (let i = 1; i < tourTotal; i++) {
  await page.keyboard.press("ArrowRight");
  const tag = await page.textContent(".caption-tag").catch(() => "");
  tourCaps.push(`${tag}: ${await page.textContent(".caption")}`.replace(/\s+/g, " "));
}
check(tourCaps.some((c) => /super\(\) skips the own class and asks the parent Rect/.test(c)), "super() asks the real parent (Rect)");
check(tourCaps.some((c) => /^Polymorphism: Same message, different answer/.test(c)), "the polymorphism beat is found");
check((await count(".c-private .c-attr")) === 1, "the _r attribute stays inside the Circle object");
const storyLabels = await page.locator(".story-beat .story-label").allTextContents();
check(storyLabels.every((l) => l !== "build shape"), `list items are not named after the loop variable: ${storyLabels.join(", ")}`);
check((await count(".idea")) === 7 && (await count(".idea.seen")) === 7, `all the ideas of the tour are ticked: ${await count(".idea.seen")}/${await count(".idea")}`);

// The tour in 3D: the stamp on the abstract block, and _r on the hidden side of Circle.
await page.click(".dim-switch button:has-text('3D')");
await page.waitForSelector(".i-scene", { timeout: 5_000 });
check((await count(".i-private .i-drawer")) === 1, "3D: the _r attribute is in the inside part of the Circle card");
check((await count('.i-class[data-level="2"]')) === 1, "3D: Square is two levels under Shape");
await page.keyboard.press("Home");
await page.click('.story-beat button:has-text("refused")');
await page.waitForTimeout(300);
check((await count(".i-class.refused")) === 1 && (await count(".i-stamp")) === 1, "3D: the abstract block gets a can't-build stamp");
await page.screenshot({ path: `${OUT}/oop-tour-3d.png` });
await page.screenshot({ path: `${OUT}/oop-tour.png` });

// Exception example.
await page.selectOption('select[aria-label="Examples"]', "exception");
await page.click("button.run");
await page.waitForSelector(".frame", { timeout: 20_000 });
await page.keyboard.press("End");
await page.waitForTimeout(400);
check((await page.textContent(".output pre")).includes("caught: invalid literal"), "exception caught output");

// Infinite loop: step limit, no hang.
await page.selectOption('select[aria-label="Examples"]', "aliasing");
await page.click(".code-pane .cm-content");
await page.keyboard.press("Control+a");
await page.keyboard.type("i = 0\nwhile True:\n    i += 1\n");
await page.click("button.run");
await page.waitForSelector(".banner", { timeout: 30_000 });
check((await page.textContent(".banner")).includes("5,000"), "step limit banner");

// The code is not in the address bar: the draft is kept in the browser, and only Share
// makes a link with the code. A shared link loads its code, then the address goes short.
check(!(await page.evaluate(() => location.hash)).includes("code="), `Run does not put the code in the address bar: ${await page.evaluate(() => location.hash)}`);
await page.reload();
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
check((await page.textContent(".code-pane .cm-content"))?.includes("while True"), "a reload keeps the program (the draft of this browser)");
{
  const shared = Buffer.from('x = "shared"\nprint(x)\n').toString("base64url");
  await page.goto(`${BASE}/#/python/play?code=${shared}&step=2`);
  await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
  await page.waitForFunction(() => document.querySelector(".code-pane .cm-content")?.textContent?.includes("shared"), null, { timeout: 10_000 });
  check((await page.evaluate(() => location.hash)) === "#/python/play", `a shared link loads its code, then the address is short: ${await page.evaluate(() => location.hash)}`);
}
{
  // Long names fit in their boxes: in 3D a block name gets a smaller font, two lines, or
  // "start…end"; in Flat and in the ladder a name wraps between its word parts.
  const code = [
    "class AbstractConfigurationProviderBase:",
    "    def describe_configuration_source(self):",
    '        return "base"',
    "class EnvironmentVariableConfigurationProvider(AbstractConfigurationProviderBase):",
    "    def __init__(self, environment_variable_prefix):",
    "        self.environment_variable_prefix = environment_variable_prefix",
    "class Db(AbstractConfigurationProviderBase):",
    "    pass",
    'production_environment_configuration_provider = EnvironmentVariableConfigurationProvider("CODEANIMA_PRODUCTION_")',
    "db = Db()",
    "print(db.describe_configuration_source())",
    "",
  ].join("\n");
  await page.goto(`${BASE}/#/python/play?code=${Buffer.from(code).toString("base64url")}`);
  await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
  await page.waitForSelector(".stage", { timeout: 20_000 });
  await page.keyboard.press("End");
  await page.waitForTimeout(1200);
  const over = () =>
    page.evaluate(() => {
      const bad = [];
      for (const el of document.querySelectorAll(".c-name, .c-kind, .c-mname, .c-note, .c-attr > span, .rung-cls, .rung-text")) {
        const box = el.closest(".c-class, .c-obj, .rung")?.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        if (box && (r.right > box.right + 1 || r.left < box.left - 1)) bad.push(el.textContent);
      }
      for (const g of document.querySelectorAll(".i-block")) {
        const body = g.querySelector(".i-body path")?.getBoundingClientRect();
        const t = g.querySelector(".i-label")?.getBoundingClientRect();
        if (body && t && (t.left < body.left - 1 || t.right > body.right + 1)) bad.push(g.querySelector(".i-label").textContent);
      }
      return bad;
    });
  if (!(await count(".i-block"))) await page.click(".dim-switch button:has-text('3D')");
  await page.waitForTimeout(600);
  const iso = await over();
  const title = await page.locator(".i-class .i-label title").first().textContent().catch(() => "");
  check(iso.length === 0 && title === "AbstractConfigurationProviderBase", `3D: long names fit in the blocks and the cards, with the full name as a tooltip: ${JSON.stringify(iso)} / ${title}`);
  await page.click(".dim-switch button:has-text('Flat')");
  await page.waitForTimeout(800);
  const flat = await over();
  check(flat.length === 0 && (await count(".c-class")) === 3, `Flat and the ladder: long names wrap inside their boxes: ${JSON.stringify(flat)}`);
  await page.click(".dim-switch button:has-text('3D')");
}

// Code without classes gets a basic story made from the run, so Read aloud works for it too.
for (const [what, code, want] of [
  ["a list program", "nums = [3, 1, 2]\ntotal = 0\nfor n in nums:\n    total += n\nnums.append(total)\nprint(nums)\n", /for loop/],
  ["a pytest program", 'import pytest\n\n@pytest.fixture\ndef username():\n    return "prashanth"\n\ndef test_username(username):\n    assert username == "prashanth"\n', /Fixture/],
]) {
  await page.goto(`${BASE}/#/python/play?code=${Buffer.from(code).toString("base64url")}`);
  await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
  await page.waitForSelector(".stage", { timeout: 20_000 });
  await page.check('label.toggle:has-text("Story") input');
  await page.waitForSelector(".story-panel .scene", { timeout: 5_000 });
  const badge = await page.textContent(".story-panel-head .badge");
  const bar = await page.$$eval(".scene-bar li", (els) => els.map((e) => e.textContent.trim()));
  const aloud = await count('.story-panel label.toggle:has-text("Read aloud")');
  check(badge?.includes("Made from your run") && bar.length >= 3 && bar.some((t) => want.test(t)) && aloud === 1, `${what} gets a story that explains its Python ideas, with Read aloud: ${badge} / ${JSON.stringify(bar)} / Read aloud ${aloud}`);
  if (what === "a pytest program") {
    await page.click('.scene-bar button:has-text("Result")');
    await page.waitForTimeout(500);
    const body = (await page.textContent(".scene-body")) ?? "";
    check(/pytest ran the tests: 1 passed/.test(body), `the result scene of the pytest program tells the test result: ${body.slice(0, 120)}`);
    await page.screenshot({ path: `${OUT}/basic-story-pytest.png` });
  }
  await page.uncheck('label.toggle:has-text("Story") input');
}

// Dark mode screenshot.
await page.emulateMedia({ colorScheme: "dark" });
await page.selectOption('select[aria-label="Examples"]', "generator");
await page.click("button.run");
await page.waitForSelector(".frame", { timeout: 20_000 });
for (let i = 0; i < 9; i++) await page.keyboard.press("ArrowRight");
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/generator-dark.png` });
const genCaptions = [];
await page.keyboard.press("Home");
const genTotal = Number((await page.textContent(".step-count")).match(/\/ (\d+)/)[1]);
for (let i = 0; i < genTotal; i++) {
  genCaptions.push(await page.textContent(".caption"));
  await page.keyboard.press("ArrowRight");
}
check(genCaptions.some((c) => /yields 3 and pauses/.test(c)), "generator yield caption");
check(genCaptions.some((c) => /countdown resumes/.test(c)), "generator resume caption");

// Phone width.
await page.setViewportSize({ width: 390, height: 844 });
await page.emulateMedia({ colorScheme: "light" });
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/phone.png`, fullPage: true });

// ------------------------------------------------------------ lessons
await page.setViewportSize({ width: 1400, height: 860 });
await page.emulateMedia({ colorScheme: "light" });
await page.goto(`${BASE}/#/`);
await page.evaluate(() => localStorage.clear());
await page.reload();
// The landing page: Python is a link, Go is grayed out and is not a link; the demo plays by itself.
await page.waitForSelector(".lang-card");
check((await count(".lang-card")) === 2, `the landing page shows 2 languages: ${await count(".lang-card")}`);
check(
  (await count("a.lang-card")) === 1 && (await page.textContent(".lang-card.planned"))?.includes("Go"),
  "Python is a link; Go is grayed out and is not a link",
);
await page.waitForSelector(".hero-demo .stage-wrap", { timeout: 30_000 });
const demoAt = await page.textContent(".hero-demo figcaption");
await page.waitForTimeout(3500);
check(demoAt !== (await page.textContent(".hero-demo figcaption")), `the landing demo plays by itself: ${demoAt.trim().slice(0, 14)}…`);
await page.screenshot({ path: `${OUT}/landing.png` });
check((await count(".land-stats dd")) === 4, "the landing page shows 4 numbers about the course");
check((await count(".level-card")) === 5 && (await count(".level-card ol a")) === 26, "the landing page shows 5 level cards with 26 lessons");
check((await page.getAttribute(".level-card .level-card-open", "href"))?.endsWith("/learn/names-and-objects"), "the Level 01 card opens its first lesson");
await page.fill(".land-search input", "recursion");
check((await page.textContent(".land-search .search-hit.on"))?.includes("Recursion and the call stack"), "the landing search finds the recursion lesson");
await page.keyboard.press("Enter");
await page.waitForSelector('.lesson-head h1:has-text("Recursion")');
check(true, "Enter in the search opens the lesson");
await page.goto(`${BASE}/#/go`);
check((await page.textContent("h1"))?.includes("Go is coming soon"), "#/go says that Go is coming soon");
await page.goto(`${BASE}/#/learn/recursion`);
await page.waitForSelector(".lesson-head h1");
check((await page.evaluate(() => location.hash)) === "#/python/learn/recursion", "an old lesson link moves to #/python/learn/…");
await page.click('a.lang-card, a.nav:has-text("Learn")');
await page.waitForSelector(".lesson-card");
check((await page.evaluate(() => location.hash)) === "#/python", "Learn opens the Python course at #/python");
check((await count(".hub-tree .tree-lesson")) === 26, `the course page shows the open tree with 26 lessons: ${await count(".hub-tree .tree-lesson")}`);
check((await count(".lesson-card")) === 26, `home lists 26 lessons: ${await count(".lesson-card")}`);
await page.screenshot({ path: `${OUT}/home.png`, fullPage: true });

await page.click('a.button:has-text("Start lesson 1")');
await page.waitForSelector(".lesson-head h1");
check((await page.textContent(".lesson-head h1")) === "Names and objects", "lesson 1 opens");
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
check((await page.textContent(".placeholder"))?.includes("Press Play"), "before Watch, the stage says: press Play");
check(!(await page.locator('.beat:has-text("Watch")').isDisabled()), "Watch is open before the prediction: the guess is optional");
check(!(await page.locator(".timeline .play").isDisabled()), "Play works in the Hook beat");

await page.click('button:has-text("Next: predict")');
await page.click('.option:has-text("6 5")');
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".frame", { timeout: 20_000 });
// Every lesson has a written story: Watch opens the scene panel (it takes the place of the teacher notes).
await page.waitForSelector(".scene-bar li", { timeout: 5_000 });
check((await count(".scene-bar li")) >= 4 && (await count(".scene-goals li")) >= 2 && (await count(".scene-glossary li, .scene-glossary tr, .scene-glossary dt")) >= 2, "lesson 1 has the same story parts as the class lessons: scenes, goals, a glossary");
await page.keyboard.press("End");
await page.waitForSelector(".verdict.is-right");
check(true, "the correct prediction is confirmed at the last step");
await page.screenshot({ path: `${OUT}/lesson-watch.png` });

check((await page.textContent(".scene-foot"))?.includes("Next: the pitfall"), "the last scene of the right way leads to the pitfall");
await page.click('.beat:has-text("Tweak")');
check(!(await page.locator(".code-pane.locked").count()), "the editor is unlocked in Tweak");
await page.click(".code-pane .cm-content");
await page.keyboard.press("Control+a");
await page.keyboard.type("x = 5\ny = 6\nprint(x, y\n");
await page.click("button.run");
await page.waitForSelector(".verdict.is-wrong", { timeout: 20_000 });
check(true, `a wrong tweak is reported: ${await page.textContent(".verdict.is-wrong")}`);
await page.click("text=Show a solution");
await page.click('button:has-text("Put it in the editor")');
await page.click("button.run");
await page.waitForSelector(".verdict.is-right", { timeout: 20_000 });
check(true, "the solution meets the tweak goal");

await page.click('button:has-text("Next: check")');
const questions = await count(".choice");
for (let q = 0; q < questions; q++) await page.locator(".choice").nth(q).locator(".option").first().click();
await page.waitForSelector(".finish");
check((await count(".explain")) === questions, `every check answer is explained (${questions})`);
await page.screenshot({ path: `${OUT}/lesson-check.png` });
await page.click('a.button:has-text("Next lesson:")');
await page.waitForSelector(".lesson-head h1");
check((await page.textContent(".lesson-head h1")) === "Strings never change", "next lesson opens");

await page.click('a.nav:has-text("Learn")');
await page.waitForSelector(".lesson-card");
check((await count(".lesson-card.done")) === 1, "home marks lesson 1 as done");
check((await page.textContent(".progress-line")).includes("1 of 26"), "home shows 1 of 26 done");
check((await count(".hub-tree .tree-lesson.done")) === 1, "the tree marks lesson 1 as done");

// The course tree on a lesson: a rail by default; "[" opens it; a click on a lesson goes there.
await page.click('.hub-tree a.tree-lesson:has-text("Strings never change")');
await page.waitForSelector(".rail");
check(!(await count(".tree-pop")) && !(await count(".tree-col")), "the lesson page starts with the rail, not the open tree");
check(!(await count(".rail-dot")), "the rail has no lesson dots");
check((await count(".lesson-steps .step-dot")) === 6 && (await count(".lesson-steps .step-dot.done")) === 1, "the lesson bar shows the 6 lessons of level 1, one done");
check((await page.textContent(".lesson-steps .step-where"))?.includes("Lesson 2 of 6"), "the lesson bar shows Lesson 2 of 6");
check((await page.textContent(".lesson-steps .step-arrow.next"))?.includes("and / or"), `the lesson bar names the next lesson: ${await page.textContent(".lesson-steps .step-arrow.next")}`);
check((await page.getAttribute(".lesson-head .crumbs a:nth-of-type(2)", "href"))?.endsWith("/learn/strings-never-change"), "the Level link opens the first lesson that is not done");
check((await page.getAttribute(".try-play", "href"))?.includes("/play?code="), "Try in Playground links to the playground with the code");
await page.keyboard.press("[");
await page.waitForSelector(".tree-pop");
check((await page.textContent(".tree-pop .tree-lesson.current"))?.includes("Strings never change"), "the tree marks the current lesson");
check((await count(".tree-pop .tree-lang.planned")) === 1 && !(await count(".tree-pop .tree-lang.planned a")), "Go is grayed out in the tree");
await page.click('.tree-pop button.tree-row:has-text("Functions")');
await page.click('.tree-pop a.tree-lesson:has-text("Closures remember")');
await page.waitForSelector('.lesson-head h1:has-text("Closures remember")');
check(!(await count(".tree-pop")), "a lesson in the tree opens and the tree closes");
await page.keyboard.press("[");
await page.click(".tree-pin");
await page.waitForSelector(".tree-col");
await page.reload();
await page.waitForSelector(".lesson-head h1");
check((await count(".tree-col")) === 1, "a pinned tree stays open after a reload");
await page.click(".tree-pin");
check((await count(".rail")) === 1, "Fold puts the tree back in the rail");
await page.keyboard.press("/");
await page.waitForSelector(".tree-pop .search input:focus");
await page.keyboard.type("dict");
await page.keyboard.press("Enter");
await page.waitForSelector('.lesson-head h1:has-text("Dictionaries")');
check(!(await count(".tree-pop")), "/ opens the tree search, and Enter opens the first result");

// A lesson with three programs: the right way, the pitfall, going deeper.
await page.goto(`${BASE}/#/python/learn/sort-and-sorted`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click(".timeline .play");
await page.waitForSelector(".beat.on:has-text('Watch')");
await page.waitForSelector(".guess-first");
check(true, "Play in Hook opens Watch and offers the guess first");
await page.click(".guess-first button");
await page.waitForSelector(".beat.on:has-text('Predict')");
await page.click('.beat:has-text("Hook")');
await page.click('button:has-text("Next: predict")');
await page.click('.option:has-text("[70, 95, 82]")');
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".programs .program-tab");
check((await count(".programs .program-tab")) === 3, "Watch shows 3 program tabs");
check((await page.textContent(".program-tab.on"))?.includes("The right way"), "the first tab is the right way");
await page.click('.scene-bar button:has-text("Result")');
await page.click('button:has-text("Next: the pitfall")');
await page.waitForFunction(() => document.querySelector(".code-pane .cm-content")?.textContent?.includes("scores = scores.sort()"));
await page.waitForSelector('.scene-bar button:has-text("List lost")');
check((await page.textContent(".program-tab.on"))?.includes("The pitfall") && (await count(".program-intro.is-pitfall")) === 1, "the pitfall tab shows its code, its intro and its own story");
await page.click('.scene-bar button:has-text("Result")');
await page.waitForSelector('.scene-title:has-text("TypeError at line 4")');
check(true, "the pitfall story ends at the TypeError");
await page.click('button:has-text("Fix the bug")');
check(!(await count(".code-pane.locked")) && (await count(".scene-bar")) === 0, "Fix the bug unlocks the editor and hides the story");
await page.click(".code-pane .cm-content");
await page.keyboard.press("Control+End");
await page.keyboard.type("# still wrong\n");
await page.click("button.run");
await page.waitForSelector(".verdict.is-wrong", { timeout: 20_000 });
check(true, `a wrong fix is reported: ${await page.textContent(".verdict.is-wrong")}`);
await page.click("text=Show a solution");
await page.click('button:has-text("Put it in the editor")');
await page.click("button.run");
await page.waitForSelector('.verdict.is-right:has-text("Bug fixed")', { timeout: 20_000 });
check(true, "the solution fixes the bug");
await page.screenshot({ path: `${OUT}/lesson-pitfall.png` });
await page.click('.fix-actions button:has-text("Next: going deeper")');
await page.waitForFunction(() => document.querySelector(".code-pane .cm-content")?.textContent?.includes("def rank(player)"));
await page.waitForSelector('.scene-bar button:has-text("Key calls")');
check(true, "the going-deeper tab shows the ranking program and its story");
await page.click('.scene-bar button:has-text("Result")');
await page.click('button:has-text("Next: change the code")');
await page.waitForFunction(() => document.querySelector(".code-pane .cm-content")?.textContent?.includes("ranked = sorted(scores)"));
check(!(await count(".programs")), "Tweak goes back to the lesson code, with no tabs");

// Recursion lesson, dark mode, deep step.
await page.emulateMedia({ colorScheme: "dark" });
await page.goto(`${BASE}/#/learn/recursion`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click('button:has-text("Next: predict")');
await page.click('.option:has-text("4")');
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".frame", { timeout: 20_000 });
let deepest = 0;
for (let i = 0; i < 12; i++) {
  await page.keyboard.press("ArrowRight");
  deepest = Math.max(deepest, await count(".frame"));
}
await page.waitForTimeout(600);
check(deepest === 5, `recursion lesson shows 5 frames: ${deepest}`);
await page.screenshot({ path: `${OUT}/lesson-recursion-dark.png` });

await page.setViewportSize({ width: 390, height: 844 });
await page.emulateMedia({ colorScheme: "light" });
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/lesson-phone.png`, fullPage: true });
await page.setViewportSize({ width: 1000, height: 800 });
await page.waitForTimeout(300);
await page.screenshot({ path: `${OUT}/lesson-medium.png` });

// ------------------------------------------------------------ motion v2
await page.setViewportSize({ width: 1400, height: 860 });
await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
await page.goto(`${BASE}/#/learn/loops-break-continue`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click('button:has-text("Next: predict")');
await page.click('.option:has-text("11")');
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".frame", { timeout: 20_000 });
check((await count(".hud .chip")) === 5, `counters shown: ${await count(".hud .chip")}`);
const loopCaptions = [];
let sawChanges = false;
let sawToken = false;
const loopSteps = Number((await page.textContent(".step-count")).match(/\/ (\d+)/)[1]);
for (let i = 1; i < loopSteps; i++) {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(90);
  if (await count(".fx-token")) sawToken = true;
  loopCaptions.push(await page.textContent(".caption-line"));
  if (await count(".changes .chg")) sawChanges = true;
}
check(loopCaptions.some((c) => /n < 0 → -1 < 0 is True → run the if block/.test(c)), "decision caption with values");
check(loopCaptions.some((c) => /n gets the next item from \[3, 8, -1, 5\]: 8/.test(c)), "for-loop caption with the item");
check(loopCaptions.some((c) => /break → leave the loop/.test(c)), "break caption");
check(sawChanges, "What changed list shows");
check(sawToken, "a value token flies (total += n)");

// A call: argument tokens fly into the new frame; the ring marks a new object.
await page.goto(`${BASE}/#/learn/calling-a-function`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click('button:has-text("Next: predict")');
await page.click(".option >> nth=1");
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".frame", { timeout: 20_000 });
let callToken = false;
let returnToken = false;
for (let i = 1; i < 9; i++) {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(80);
  const tokens = await page.$$eval(".fx-token", (els) => els.map((e) => e.textContent));
  const cap = await page.textContent(".caption-line");
  if (/Python calls greet/.test(cap) && tokens.includes("'Ada'")) callToken = true;
  if (/text gets the returned value/.test(cap) && tokens.some((t) => t.startsWith("'Hi Ada"))) returnToken = true;
}
check(callToken, "argument token flies into the new frame");
check(returnToken, "return value token flies back to its name");

// A jump does not animate, and it stops the effects that still run.
await page.keyboard.press("ArrowLeft");
await page.keyboard.press("ArrowRight");
await page.keyboard.press("Home");
await page.keyboard.press("End");
await page.waitForTimeout(60);
check((await count(".fx-token")) === 0, "no tokens on a jump");

// The stage: the camera fits a small picture larger than 1x, the caption is a pill on
// the stage, the code band follows the line, and a step glides frames (FLIP).
const camScale = await page.$eval(".camera", (el) => el.getBoundingClientRect().width / el.offsetWidth);
check(camScale > 1.05, `camera scales a small picture up: ${camScale.toFixed(2)}x`);
check((await count(".stage-wrap .caption-pill .caption")) === 1, "the caption is a pill on the stage");
await page.keyboard.press("Home");
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(400);
const bandA = await page.$eval(".cm-band.on", (el) => el.style.transform).catch(() => "");
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(400);
const bandB = await page.$eval(".cm-band.on", (el) => el.style.transform).catch(() => "");
check(bandA !== "" && bandB !== "" && bandA !== bandB, `the code band moves: ${bandA} -> ${bandB}`);
let sawFlip = false;
for (let i = 0; i < 8 && !sawFlip; i++) {
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(40);
  sawFlip = await page.evaluate(() => document.getAnimations().some((a) => a.id === "flip"));
}
check(sawFlip, "frames and cards glide (FLIP) when the layout changes");

// The story: written scenes, the scene bar, Shift+→, the goals, the key idea, Up next, guided mode.
await page.goto(`${BASE}/#/python/learn/recursion`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click('button:has-text("Next: predict")');
await page.click('.option:text-is("4")');
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".scene", { timeout: 20_000 });
check((await count(".scene-bar li")) === 7, `the recursion lesson has 7 scenes in the scene bar: ${await count(".scene-bar li")}`);
check((await page.textContent(".scene-title"))?.includes("A function that calls itself"), "the first scene shows at step 1");
check((await count(".scene-goals li")) === 3 && (await count(".scene-key")) === 1, "the first scene shows the goals and a key idea");
await page.keyboard.press("Shift+ArrowRight");
await page.waitForTimeout(200);
check((await page.textContent(".scene-count"))?.includes("Scene 2 / 7"), "Shift+→ goes to the next scene");
await page.click('.scene-bar button:has-text("Base case")');
await page.waitForTimeout(300);
check((await page.textContent(".step-count"))?.includes("step 15 /"), `a click on "Base case" goes to step 15: ${await page.textContent(".step-count")}`);
check((await count(".frame")) === 5, `the base case shows 4 fact frames and the global frame: ${await count(".frame")}`);
check((await count(".scene-bar li.past")) === 4, "the scene bar marks the 4 scenes before as seen");
await page.keyboard.press("End");
await page.waitForTimeout(200);
check((await page.textContent(".scene-foot"))?.includes("Next: the pitfall") && !(await count(".scene-next")), "the last scene of the right way leads to the pitfall, not yet to the next lesson");
check((await count(".scene .verdict.is-right")) === 1, "the last scene confirms the prediction");
await page.click('.scene-bar button:has-text("Coming back")');
await page.selectOption('select[aria-label="Speed"]', "4");
await page.click('.scene-controls button:has-text("Guided")');
check((await page.textContent(".scene-controls button"))?.includes("Stop guide"), "guided mode starts");
// "Coming back" asks a question first: guided mode waits for the answer.
await page.waitForSelector(".scene-ask .options button, .scene .options button", { timeout: 5_000 });
await page.keyboard.press("1");
await page.waitForFunction(() => document.querySelector(".scene-count")?.textContent?.includes("Scene 7 / 7"), null, { timeout: 40_000 });
check((await page.textContent(".step-count"))?.includes("step 20 / 20"), "guided mode tells a scene, plays its steps and stops at the next scene");
await page.click('.scene-controls button:has-text("Stop guide")');

// The OOP story: the words of the story, "guess first" scenes, the live search ladder,
// guided mode that waits for a guess, and a scene that switches the stage to Memory.
await page.goto(`${BASE}/#/python/learn/inheritance-and-lookup`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click('button:has-text("Next: predict")');
await page.locator(".option").nth(1).click();
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".scene", { timeout: 20_000 });
check((await count(".scene-glossary dl > div")) === 5, "the first OOP scene shows the words of the story");
check((await count(".scene-bar .scene-dot.has-ask")) === 2, "the scene bar marks the 2 scenes that ask a question");
await page.click('.scene-bar button:has-text("Build rex")');
await page.waitForTimeout(300);
check((await count(".scene-ask.open")) === 1 && (await count(".scene-body")) === 0, "a guess-first scene shows its question and hides its text");
check((await count(".scene-dock.folded")) === 1 && (await count(".oop-now")) === 0, "while a question waits, the dock folds: the live card cannot give the answer away");
await page.keyboard.press("2");
await page.waitForTimeout(200);
check((await count(".scene-ask .explain.is-right")) === 1 && (await count(".scene-body")) === 1, "key 2 answers: the answer is correct, and the text shows");
check((await page.textContent(".oop-now"))?.includes("__init__") && (await count(".oop-now .rung")) === 2, "Python, right now: the ladder for __init__ has 2 rungs (Dog, then Animal)");
check((await page.textContent(".oop-now .rung.yes"))?.includes("Animal"), "the ladder finds __init__ in Animal");
{
  const cap = (await page.textContent(".stage-wrap .caption"))?.replace(/\s+/g, " ").trim() ?? "";
  check(cap.length > 0 && cap.length <= 70 && cap.includes("→"), `with the story open, the stage caption is one short line: "${cap}"`);
}
{
  // A step changes only the dock: the text of the scene stays where it is.
  await page.waitForTimeout(700);
  const before = await page.evaluate(() => [".scene-title", ".scene-body", ".scene-dock"].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top)).join(","));
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(250);
  const after = await page.evaluate(() => [".scene-title", ".scene-body", ".scene-dock"].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top)).join(","));
  check(before === after, `a step does not move the scene text or the dock (${before} / ${after})`);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  // Drag the dock handle 20 px up (the story text keeps its room: the dock stops at the limit): the dock is taller, the height is saved, a double-click resets it.
  const dockH = () => page.evaluate(() => Math.round(document.querySelector(".scene-dock").getBoundingClientRect().height));
  const h0 = await dockH();
  const g = await page.locator(".dock-grip").boundingBox();
  await page.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
  await page.mouse.down();
  await page.mouse.move(g.x + g.width / 2, g.y + g.height / 2 - 20, { steps: 6 });
  await page.mouse.up();
  const h1 = await dockH();
  check(Math.abs(h1 - h0 - 20) <= 2 && (await page.evaluate(() => localStorage.getItem("codeanima-dock"))) !== null, `the dock handle drags the live view taller and saves it (${h0} -> ${h1})`);
  await page.dblclick(".dock-grip");
  check(Math.abs((await dockH()) - h0) <= 2, "a double-click resets the height of the live view");
}
await page.click('.dock-tabs button:has-text("On the stage")');
check((await page.textContent(".scene-score"))?.includes("1/1"), `the panel counts the guesses: ${await page.textContent(".scene-count")}`);
check((await count(".cast-chip.cls")) === 2 && (await page.textContent(".cast"))?.includes("is a Animal"), "On the stage lists the blueprints and the family");
await page.click('.scene-bar button:has-text("rex.intro()")');
await page.selectOption('select[aria-label="Speed"]', "4");
await page.click('.scene-controls button:has-text("Guided")');
await page.waitForFunction(() => document.querySelector(".scene-count")?.textContent?.includes("Scene 6 / 7"), null, { timeout: 30_000 });
await page.waitForTimeout(1500);
check((await count(".scene-ask.open")) === 1 && (await page.textContent(".scene-count"))?.includes("Scene 6 / 7"), "guided mode waits at a question");
await page.keyboard.press("2");
await page.waitForFunction(() => document.querySelector(".scene-count")?.textContent?.includes("Scene 7 / 7"), null, { timeout: 40_000 });
check((await page.textContent(".step-count"))?.includes("step 25 / 25"), "after the answer, guided mode goes on to the end");
check((await count(".scene-takeaways li")) === 3, "the last scene lists what you can now explain");

await page.goto(`${BASE}/#/python/learn/shared-class-attributes`);
await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await page.click('button:has-text("Next: predict")');
await page.locator(".option").nth(1).click();
await page.click('button:has-text("Watch it run")');
await page.waitForSelector(".scene", { timeout: 20_000 });
await page.click('.scene-bar button:has-text("Bo joins")');
await page.waitForTimeout(400);
check((await page.textContent(".lens-switch:not(.dim-switch) button.on"))?.includes("Memory"), "a scene can switch the stage to the Memory view");
await page.click('.scene-bar button:has-text("Two teams")');
await page.waitForTimeout(400);
check((await page.textContent(".lens-switch:not(.dim-switch) button.on"))?.includes("Concept"), "the next scene without a view goes back to Concept");

// The playground: the written story of the OOP tour, and the drag handles.
await page.goto(`${BASE}/#/python/play?ex=oop-tour`);
await page.waitForSelector(".stage-wrap", { timeout: 90_000 });
await page.check('label.toggle:has-text("Story") input');
await page.evaluate(() => document.activeElement?.blur());
await page.waitForSelector(".story-panel .scene", { timeout: 10_000 });
check((await page.textContent(".story-panel-head .badge"))?.includes("Written"), "the OOP tour has a written story");
check((await count(".scene-bar li")) === 10, `the OOP tour story has 10 scenes: ${await count(".scene-bar li")}`);
{
  // A big picture keeps a readable size (0.85x or more) and the stage scrolls instead.
  await page.keyboard.press("End");
  await page.waitForTimeout(600);
  const big = await page.evaluate(() => {
    const st = document.querySelector(".stage");
    const cam = st?.querySelector(".camera, .i-root");
    const s = Number(cam?.style.transform.match(/scale\(([\d.]+)\)/)?.[1] ?? 0);
    return { s, scrolls: st?.classList.contains("scrolls"), wide: st ? st.scrollWidth > st.clientWidth || st.scrollHeight > st.clientHeight : false };
  });
  check(big.s >= 0.85 && big.scrolls && big.wide, `a big picture stays readable and the stage scrolls: ${JSON.stringify(big)}`);
}
await page.click('.scene-bar button:has-text("self.area()")');
await page.waitForTimeout(300);
check((await page.textContent(".scene-title"))?.includes("The contract calls the child") && (await count(".scene-ask.open")) === 1, "the tour asks which area runs");
const codeW = async () => (await page.locator('[data-col="code"]').boundingBox()).width;
const w0 = await codeW();
const hb = await page.locator(".splitter-s1").boundingBox();
await page.mouse.move(hb.x + hb.width / 2, hb.y + 200);
await page.mouse.down();
await page.mouse.move(hb.x + hb.width / 2 + 90, hb.y + 200, { steps: 6 });
await page.mouse.up();
await page.waitForTimeout(200);
const w1 = await codeW();
check(Math.abs(w1 - w0 - 90) <= 4, `a drag of the handle makes the code column 90 px wider: ${Math.round(w0)} -> ${Math.round(w1)}`);
check((await page.evaluate(() => JSON.parse(localStorage.getItem("codeanima-cols") ?? "{}").code)) === Math.round(w1), "the new width is saved");
await page.focus(".splitter-s1");
const stepBefore = await page.textContent(".step-count");
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(150);
check(Math.abs((await codeW()) - (w1 - 24)) <= 2, "← on a focused handle makes the column 24 px narrower");
check((await page.textContent(".step-count")) === stepBefore, `the arrow key on a handle does not step the program: ${stepBefore}`);
await page.dblclick(".splitter-s1");
await page.waitForTimeout(150);
check(Math.abs((await codeW()) - w0) <= 2 && (await page.evaluate(() => localStorage.getItem("codeanima-cols"))) === "{}", "a double-click resets the width");
const pw0 = (await page.locator('[data-col="panel"]').boundingBox()).width;
const pb = await page.locator(".splitter-s2").boundingBox();
await page.mouse.move(pb.x + pb.width / 2, pb.y + 200);
await page.mouse.down();
await page.mouse.move(pb.x + pb.width / 2 - 60, pb.y + 200, { steps: 6 });
await page.mouse.up();
await page.waitForTimeout(200);
check(Math.abs((await page.locator('[data-col="panel"]').boundingBox()).width - pw0 - 60) <= 4, "a drag to the left makes the story panel wider");
await page.dblclick(".splitter-s2");

// The narrator: the recorded voice plays, and in guided mode the program follows the cues.
// The test browser has no sound: the audio stub records each clip and ends it at once.
{
  await page.goto(`${BASE}/#/python/learn/classes-and-objects`);
  await page.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
  await page.evaluate(() => {
    window.__played = [];
    window.__spoken = [];
    HTMLMediaElement.prototype.play = function () {
      // Note the step when the clip ends: the page has drawn the step of the cue by then.
      const src = this.src;
      setTimeout(() => {
        window.__played.push({ src, step: document.querySelector(".step-count")?.textContent?.trim() });
        this.dispatchEvent(new Event("ended"));
      }, 700);
      return Promise.resolve();
    };
    if (window.speechSynthesis) {
      window.speechSynthesis.speak = (u) => {
        window.__spoken.push(u.text);
        setTimeout(() => u.onend?.(new Event("end")), 30);
      };
    }
  });
  await page.click('button:has-text("Next: predict")');
  await page.locator(".option").first().click();
  await page.click('button:has-text("Watch it run")');
  await page.waitForSelector(".scene", { timeout: 20_000 });
  const index = await page.evaluate(() => fetch("/voice/index.json").then((r) => r.json()));
  const stepAt = async () => Number((await page.textContent(".step-count")).match(/step (\d+)/)[1]);
  const s0 = await stepAt();
  await page.check('.scene-controls label:has-text("Read aloud") input');
  await page.evaluate(() => document.activeElement?.blur());
  await page.waitForTimeout(2500);
  check((await page.textContent(".scene-controls button"))?.includes("Stop guide") && (await stepAt()) > s0, `Read aloud starts the voice and the animation together (step ${s0} -> ${await stepAt()})`);
  check((await page.textContent("button.play"))?.includes("Pause"), "while the voice tells the story, the timeline button is Pause");
  // Stop: the voice and the steps stop together.
  await page.click(".scene-controls button:has-text(\"Stop guide\")");
  await page.waitForTimeout(800);
  const n1 = await page.evaluate(() => window.__played.length);
  const s1 = await stepAt();
  await page.waitForTimeout(2000);
  check((await page.evaluate(() => window.__played.length)) === n1 && (await stepAt()) === s1, "Stop ends the voice and the animation together");
  // Pause in the timeline is a Stop too.
  await page.click(".scene-controls button:has-text(\"Guided\")");
  await page.waitForTimeout(1500);
  await page.click("button.play");
  await page.waitForTimeout(800);
  const s2 = await stepAt();
  await page.waitForTimeout(1500);
  check(!(await page.textContent(".scene-controls button"))?.includes("Stop guide") && (await stepAt()) === s2, "Pause in the timeline stops the voice and the animation");
  const first = await page.evaluate(() => window.__played.map((p) => p.src));
  check(first.length >= 2 && first.every((src) => index.clips.includes(src.split("/").pop().replace(".mp3", ""))), `Read aloud plays the recorded voice (${first.length} clips of ${index.voice})`);
  check((await page.evaluate(() => window.__spoken.length)) === 0, "a recorded story does not use the browser voice");
  // Guided mode at the question of scene 3: the question is asked, then the answer and the cues.
  await page.click('.scene-bar button:has-text("Build rex")');
  await page.evaluate(() => (window.__played = []));
  await page.click('.scene-controls button:has-text("Guided")');
  await page.waitForTimeout(4000);
  check((await page.evaluate(() => window.__played.length)) >= 3 && (await count(".scene-ask.open")) === 1, "guided mode asks the question aloud (lead, question, tail) and waits");
  await page.evaluate(() => (window.__played = []));
  await page.keyboard.press("2");
  await page.waitForFunction(() => window.__played.length >= 6, null, { timeout: 25_000 });
  const steps = await page.evaluate(() => window.__played.map((p) => p.step));
  const cueSteps = steps.slice(2, 6);
  check(new Set(cueSteps).size === 4, `the highlighted step follows the voice, cue by cue: ${cueSteps.join(", ")}`);
  await page.click('.scene-controls button:has-text("Stop guide")');
  // With the voice on, Play is guided mode: the program waits for the voice at each scene.
  await page.click('.scene-bar button:has-text("Blueprint")');
  await page.click("button.play");
  await page.waitForTimeout(400);
  check((await page.textContent(".scene-controls button"))?.includes("Stop guide"), "with Read aloud on, Play starts guided mode, so a new scene does not cut the voice");
  // Read aloud off stops the voice and the animation.
  await page.uncheck('.scene-controls label:has-text("Read aloud") input');
  await page.waitForTimeout(300);
  check(!(await page.textContent(".scene-controls button"))?.includes("Stop guide"), "Read aloud off stops the guided voice and the steps");
}

check((await page.evaluate(() => document.documentElement.dataset.theme)) === "dark", "dark is the default theme");
{
  // Dark grading: a box keeps its hue but is deep, with light text. In light mode it is pastel.
  const lumOf = (c) => {
    const [r, g, b] = c.match(/[\d.]+/g).map(Number);
    return Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
  };
  const tones = async () => {
    const r = await page.evaluate(() => {
      const top = document.querySelector("#i-top-0 stop");
      const label = document.querySelector(".i-label");
      return { top: top ? getComputedStyle(top).stopColor : "", label: label ? getComputedStyle(label).fill : "" };
    });
    return { top: lumOf(r.top), label: lumOf(r.label) };
  };
  await page.goto(`${BASE}/#/python/play?ex=inherit`);
  await page.waitForSelector(".lens-switch", { timeout: 90_000 });
  await page.click(".lens-switch:not(.dim-switch) button:has-text('Concept')");
  await page.click(".dim-switch button:has-text('3D')");
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press("End");
  await page.waitForSelector(".i-label", { timeout: 10_000 });
  const dark = await tones();
  check(dark.top < 90 && dark.label > 200, `dark: a 3D block is deep with a light label: ${JSON.stringify(dark)}`);
  await page.click(".lens-switch:not(.dim-switch) button:has-text('Memory')");
  await page.waitForSelector(".card-body", { timeout: 10_000 });
  const card = await page.evaluate(() => {
    const el = document.querySelector(".k-class .card-body");
    return getComputedStyle(el).backgroundColor;
  });
  const [cr, cg, cb] = card.match(/[\d.]+/g).map(Number);
  check(lumOf(card) < 70 && cr > cg && cr > cb, `dark: a Memory card has a deep tint of its type (a class is warm amber): ${card}`);
  await page.click(".lens-switch:not(.dim-switch) button:has-text('Concept')");
  await page.click(".theme-toggle");
  await page.waitForTimeout(300);
  const light = await tones();
  check(light.top > 200 && light.label < 90, `light: the same block is pastel with a dark label: ${JSON.stringify(light)}`);
}
check((await page.evaluate(() => document.documentElement.dataset.theme)) === "light", "the toggle switches to light");
await page.click(".theme-toggle");

check(errors.length === 0, `no page errors ${errors.length ? JSON.stringify(errors) : ""}`);
await browser.close();
process.exit(failed ? 1 : 0);
