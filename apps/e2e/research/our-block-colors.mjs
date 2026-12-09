// The colors of the blocks in our 3D view, in dark and light theme (the OOP tour, last step).
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots/ref";
const b = await chromium.launch();
for (const theme of ["dark", "light"]) {
  const p = await b.newPage({ viewport: { width: 1400, height: 860 }, deviceScaleFactor: 2 });
  await p.addInitScript((t) => { localStorage.setItem("codeanima-theme", t); localStorage.setItem("codeanima-concept-dim", "3d"); localStorage.setItem("codeanima-story", "off"); }, theme);
  await p.goto(`${BASE}/#/python/play?ex=inherit`);
  await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
  await p.keyboard.press("End");
  await p.waitForTimeout(1500);
  await p.waitForSelector(".i-block", { timeout: 20_000 });
  await p.locator(".stage").screenshot({ path: `${OUT}/our-${theme}.png` });
  const r = await p.evaluate(() => {
    const cs = (el) => getComputedStyle(el);
    const grads = {};
    for (const g of document.querySelectorAll(".stage linearGradient, .stage radialGradient")) grads[g.id] = [...g.querySelectorAll("stop")].map((s) => `${cs(s).stopColor} ${cs(s).stopOpacity}`).join(" | ");
    const blk = document.querySelector(".i-class");
    const faces = [...blk.querySelectorAll("path, polygon")].map((x) => `${x.getAttribute("class")}: ${cs(x).fill} / ${cs(x).stroke} ${cs(x).strokeWidth} op ${cs(x).opacity}`);
    const label = blk.querySelector(".i-label");
    const card = document.querySelector(".i-card");
    const row = document.querySelector(".i-drawer rect");
    const t = document.querySelector(".i-t");
    return { theme: document.documentElement.dataset.theme, grads: Object.fromEntries(Object.entries(grads).slice(0, 8)), faces, label: `${cs(label).fill} ${cs(label).fontWeight} ${cs(label).fontSize}`, card: `${cs(card).fill} / ${cs(card).stroke}`, row: `${cs(row).fill} / ${cs(row).stroke}`, rowText: cs(t).fill, bg: cs(document.querySelector(".stage")).backgroundColor };
  });
  console.log(`=== ${theme}\n${JSON.stringify(r, null, 1)}`);
  await p.close();
}
await b.close();
