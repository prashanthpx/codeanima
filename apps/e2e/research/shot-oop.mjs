// Screenshots of the OOP story: a Level 5 lesson, the playground story of the OOP tour,
// and a drag of the code column. Usage: node research/shot-oop.mjs   (output: screenshots/oop-*.png)
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const W = Number(process.env.W ?? 1440);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: W, height: Number(process.env.H ?? 900) } });
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
const shot = (n) => p.screenshot({ path: `screenshots/oop-${n}-${W}.png` });
const scene = () => p.textContent(".scene-count");

await p.goto(`${BASE}/#/python/learn/inheritance-and-lookup`);
await p.evaluate(() => localStorage.clear());
await p.reload();
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.click('button:has-text("Next: predict")');
await p.locator(".option").nth(1).click();
await p.click('button:has-text("Watch it run")');
await p.waitForSelector(".scene", { timeout: 20_000 });
await p.waitForTimeout(1200);
await shot("lesson-1");
for (let i = 0; i < 3; i++) await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(1400);
console.log("ask scene:", await scene());
await shot("lesson-ask");
await p.keyboard.press("2");
await p.waitForTimeout(900);
await shot("lesson-answered");
await p.keyboard.press("Shift+ArrowRight");
await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(1400);
console.log("self.speak scene:", await scene());
await p.keyboard.press("2");
await p.waitForTimeout(1200);
await shot("lesson-speak");
await p.keyboard.press("End");
await p.waitForTimeout(1200);
await shot("lesson-end");

await p.goto(`${BASE}/#/python/learn/shared-class-attributes`);
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.click('button:has-text("Next: predict")');
await p.locator(".option").nth(1).click();
await p.click('button:has-text("Watch it run")');
await p.waitForSelector(".scene", { timeout: 20_000 });
for (let i = 0; i < 4; i++) await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(1500);
console.log("memory scene:", await scene(), "lens:", await p.textContent(".lens-switch button.on"));
await shot("trap-memory");

await p.goto(`${BASE}/#/python/play?ex=oop-tour`);
await p.waitForSelector(".story-panel .scene", { timeout: 90_000 });
await p.waitForTimeout(1500);
await shot("play-1");
for (let i = 0; i < 7; i++) await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(1500);
console.log("play scene:", await scene());
await shot("play-ask");
await p.keyboard.press("2");
await p.waitForTimeout(1200);
await shot("play-answered");

// Drag the code column 140 px narrower.
const h = p.locator(".splitter-s1");
const box = await h.boundingBox();
const codeBefore = (await p.locator('[data-col="code"]').boundingBox()).width;
await p.mouse.move(box.x + box.width / 2, box.y + 300);
await p.mouse.down();
await p.mouse.move(box.x - 140, box.y + 300, { steps: 8 });
await p.mouse.up();
await p.waitForTimeout(800);
const codeAfter = (await p.locator('[data-col="code"]').boundingBox()).width;
console.log("code width:", Math.round(codeBefore), "->", Math.round(codeAfter), "saved:", await p.evaluate(() => localStorage.getItem("codeanima-cols")));
await shot("play-dragged");

// The user's own code: a story made from the run.
await p.goto(`${BASE}/#/python/play?ex=inherit`);
await p.waitForSelector(".story-panel .scene", { timeout: 90_000 });
console.log("auto story badge:", await p.textContent(".story-panel-head .badge"), "scenes:", await p.locator(".scene-bar li").count());
for (let i = 0; i < 4; i++) await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(1400);
await shot("play-auto");
console.log("page errors:", errors.length ? errors : "none");
await b.close();
