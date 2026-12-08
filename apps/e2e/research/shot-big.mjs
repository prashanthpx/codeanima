// Screenshots of a long program in the three views, at the end of the run.
// Usage (e2e container): CODE=<base64url> node research/shot-big.mjs
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 860 } });
await p.goto(`${BASE}/#/python/play?code=${process.env.CODE}`);
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.waitForSelector(".stage", { timeout: 20_000 });
await p.keyboard.press("End");
await p.waitForTimeout(1500);
const info = async (name) => {
  const r = await p.evaluate(() => {
    const st = document.querySelector(".stage");
    const cam = document.querySelector(".stage .camera, .stage .i-root");
    return { W: st?.clientWidth, H: st?.clientHeight, sw: st?.scrollWidth, sh: st?.scrollHeight, t: cam?.style.transform ?? cam?.getAttribute("style") };
  });
  console.log(name, JSON.stringify(r));
  await p.screenshot({ path: `${OUT}/big-${name}.png` });
};
const click = async (sel) => { if (await p.locator(sel).count()) { await p.click(sel); await p.waitForTimeout(800); } };
await info("start");
await click(".dim-switch button:has-text('3D')"); await info("3d");
await click(".dim-switch button:has-text('Flat')"); await info("flat");
await click(".dim-switch button:has-text('3D')");
await click(".lens-switch:not(.dim-switch) button:has-text('Memory')"); await info("memory");
await b.close();
