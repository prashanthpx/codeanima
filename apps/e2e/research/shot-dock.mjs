// The story panel: does a step move the text? Measures the scene text box at each step of
// one scene, and takes screenshots. Usage: W=1440 H=900 node research/shot-dock.mjs
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const W = Number(process.env.W ?? 1440);
const H = Number(process.env.H ?? 900);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: W, height: H } });
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
const shot = (n) => p.screenshot({ path: `screenshots/dock-${n}-${W}x${H}.png` });
const pos = () =>
  p.evaluate(() => {
    const r = (s) => document.querySelector(s)?.getBoundingClientRect();
    const t = r(".scene-title"), body = r(".scene-body"), dock = r(".scene-dock"), nav = r(".scene-nav");
    return [t?.top, body?.top, body?.height, dock?.top, dock?.height, nav?.top].map((x) => (x === undefined ? "-" : Math.round(x))).join(" ");
  });

await p.goto(`${BASE}/#/python/learn/inheritance-and-lookup`);
await p.evaluate(() => localStorage.clear());
await p.reload();
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.click('button:has-text("Next: predict")');
await p.locator(".option").nth(1).click();
await p.click('button:has-text("Watch it run")');
await p.waitForSelector(".scene", { timeout: 20_000 });
await p.waitForTimeout(800);
await shot("lesson-1");
await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(600);
console.log("scene", await p.textContent(".scene-count"));
console.log("title bodyTop bodyH dockTop dockH navTop");
for (let i = 0; i < 6; i++) {
  console.log(await pos(), "|", (await p.textContent(".step-count"))?.trim());
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(350);
}
await shot("lesson-2");
for (let i = 0; i < 2; i++) await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(900);
await shot("lesson-ask");
await p.keyboard.press("2");
await p.waitForTimeout(900);
await shot("lesson-answered");
await p.click('.dock-tabs button:has-text("On the stage")').catch(() => console.log("no tabs"));
await p.waitForTimeout(300);
await shot("lesson-cast");
await p.keyboard.press("End");
await p.waitForTimeout(1000);
await shot("lesson-end");

await p.goto(`${BASE}/#/python/play?ex=oop-tour`);
await p.waitForSelector(".story-panel .scene", { timeout: 90_000 });
await p.waitForTimeout(1200);
await shot("play-1");
for (let i = 0; i < 4; i++) await p.keyboard.press("Shift+ArrowRight");
await p.waitForTimeout(900);
for (let i = 0; i < 4; i++) {
  console.log("play", await pos());
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(300);
}
await shot("play-5");
console.log("page errors:", errors.length ? errors : "none");
await b.close();
