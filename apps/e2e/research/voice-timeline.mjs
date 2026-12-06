// A timeline of the narrator with real audio: each clip (start, end, or cut before its end)
// and each step change. Run make voice first (it writes voice-lines.json).
// Usage: MODE=aloud|play node research/voice-timeline.mjs
//   aloud: Read aloud on starts guided mode (the voice and the steps together).
//   play:  stop it, then press Play (with the voice on, Play is guided mode too).|play|keys node research/voice-timeline.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const MODE = process.env.MODE ?? "aloud";
const LESSON = process.env.LESSON ?? "classes-and-objects";
const texts = Object.fromEntries(JSON.parse(readFileSync(process.env.LINES ?? "../web/voice-lines.json", "utf8")).lines.map((l) => [l.key, l.text]));
const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(`${BASE}/#/python/learn/${LESSON}`);
await p.evaluate(() => localStorage.clear());
await p.reload();
await p.evaluate(() => {
  const t0 = performance.now();
  window.__log = [];
  const log = (e) => window.__log.push([Math.round(performance.now() - t0), e]);
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (!this.__hooked) {
      this.__hooked = true;
      this.addEventListener("ended", () => log(`  end   ${this.src.split("/").pop()}`));
    }
    log(`PLAY ${this.src.split("/").pop()}`);
    return play.call(this);
  };
  const pause = HTMLMediaElement.prototype.pause;
  HTMLMediaElement.prototype.pause = function () {
    if (!this.paused && !this.ended) log(`  CUT   ${this.src.split("/").pop()} at ${this.currentTime.toFixed(1)}s of ${this.duration.toFixed(1)}s`);
    return pause.call(this);
  };
  const srcDesc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "src");
  Object.defineProperty(HTMLMediaElement.prototype, "src", {
    get() { return srcDesc.get.call(this); },
    set(v) {
      if (!this.paused && !this.ended && this.currentSrc) log(`  CUT   ${this.currentSrc.split("/").pop()} at ${this.currentTime.toFixed(1)}s of ${this.duration.toFixed(1)}s (new src)`);
      srcDesc.set.call(this, v);
    },
  });
  let last = "";
  setInterval(() => {
    const s = document.querySelector(".step-count")?.textContent?.trim() ?? "";
    const sc = document.querySelector(".scene-count")?.textContent?.replace(/.*Scene/, "Scene").trim() ?? "";
    const k = `${s} | ${sc}`;
    if (k !== last) { last = k; log(`        ${k}`); }
  }, 50);
});
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.click('button:has-text("Next: predict")');
await p.locator(".option").first().click();
await p.click('button:has-text("Watch it run")');
await p.waitForSelector(".scene", { timeout: 20_000 });
await p.check('.scene-controls label:has-text("Read aloud") input');
await p.evaluate(() => document.activeElement?.blur());
const until = Date.now() + Number(process.env.SECONDS ?? 150) * 1000;
if (MODE === "play") {
  await p.click('.scene-controls button:has-text("Stop guide")');
  await p.keyboard.press("Home");
  await p.click("button.play");
}
while (Date.now() < until) {
  await p.waitForTimeout(500);
  if (await p.locator(".scene-ask.open").count()) await p.keyboard.press("2");
  const done = await p.evaluate(() => document.querySelector(".step-count")?.textContent?.match(/step (\d+) \/ \1$/));
  if (done) { await p.waitForTimeout(9000); break; }
}
const log = await p.evaluate(() => window.__log);
for (const [t, e] of log) {
  const key = e.match(/([0-9a-f]{8})\.mp3/)?.[1];
  const say = e.startsWith("PLAY") && key ? `  "${(texts[key] ?? "?").slice(0, 80)}"` : "";
  console.log(`${String(t).padStart(6)}  ${e.replace(/[0-9a-f]{8}\.mp3/, key ?? "")}${say}`);
}
await b.close();
