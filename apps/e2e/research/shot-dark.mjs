// Dark mode: the stage of each example at a middle step and at the end, and the colors of
// the parts that are lighter than the stage (a light part on a dark stage glares).
// Usage (e2e container): THEME=dark|light IDS=a,b node research/shot-dark.mjs
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots/dark";
const THEME = process.env.THEME ?? "dark";
const IDS = (process.env.IDS ?? "aliasing,recursion,dict,generator,exception,linked,inherit").split(",");
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 860 } });
await p.addInitScript((t) => { localStorage.setItem("codeanima-theme", t); localStorage.setItem("codeanima-story", "off"); }, THEME);
for (const id of IDS) {
  await p.goto(`${BASE}/#/python/play?ex=${id}`);
  await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
  await p.waitForSelector(".stage", { timeout: 20_000 });
  await p.waitForTimeout(600);
  const n = await p.evaluate(() => Number(document.querySelector(".step-count")?.textContent?.match(/\/ (\d+)/)?.[1] ?? 0));
  await p.keyboard.press("Home");
  for (let i = 0; i < Math.floor(n * 0.6); i++) await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(900);
  await p.locator(".stage").screenshot({ path: `${OUT}/${THEME}-${id}.png` });
  const light = await p.evaluate(() => {
    const lum = (c) => { const m = c.match(/[\d.]+/g); if (!m || (m[3] !== undefined && +m[3] < 0.5)) return null; const [r, g, b2] = m.map(Number); return 0.2126 * r + 0.7152 * g + 0.0722 * b2; };
    const out = {};
    for (const el of document.querySelectorAll(".stage *")) {
      const cs = getComputedStyle(el);
      const bg = el instanceof SVGElement ? cs.fill : cs.backgroundColor;
      const l = lum(bg);
      if (l !== null && l > 150 && el.getBoundingClientRect().width > 6) {
        const k = `${(el.getAttribute("class") || el.tagName).toString().split(" ").slice(0, 2).join(".")} ${bg}`;
        out[k] = (out[k] ?? 0) + 1;
      }
    }
    return out;
  });
  console.log(id, JSON.stringify(light));
}
await b.close();
