// The colors of one block of the reference site in light and dark mode: the gradient stops
// of its faces, its outline, the text on it, and the labels and links next to it.
import { chromium } from "playwright";
const URL = process.env.URL ?? "https://designed-to-scale.vercel.app/#/queues/4";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots/ref";
const b = await chromium.launch();
for (const scheme of ["light", "dark"]) {
  const p = await b.newPage({ viewport: { width: 1400, height: 860 }, deviceScaleFactor: 2 });
  await p.goto(URL, { waitUntil: "networkidle", timeout: 60_000 });
  if (scheme === "dark") await p.click('button[aria-label="Switch to dark theme"]');
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${OUT}/ref-zoom-${scheme}.png`, clip: { x: 470, y: 240, width: 330, height: 330 } });
  const r = await p.evaluate(() => {
    const cs = (el) => getComputedStyle(el);
    const grads = {};
    for (const g of document.querySelectorAll("linearGradient, radialGradient")) {
      grads[g.id] = [...g.querySelectorAll("stop")].map((s) => `${cs(s).stopColor} ${cs(s).stopOpacity}`).join(" | ");
    }
    const texts = [...document.querySelectorAll("svg text")].slice(0, 12).map((t) => `${t.textContent.trim()}: fill ${cs(t).fill}, stroke ${cs(t).stroke} ${cs(t).strokeWidth}, ${cs(t).fontWeight} ${cs(t).fontSize}, paint-order ${cs(t).paintOrder}`);
    const pills = [...document.querySelectorAll("svg rect")].filter((x) => +x.getAttribute("rx") >= 8).slice(0, 4).map((x) => `rect fill ${cs(x).fill} stroke ${cs(x).stroke} ${cs(x).strokeWidth}`);
    const links = [...document.querySelectorAll("svg path")].filter((x) => cs(x).fill === "none").slice(0, 6).map((x) => `path stroke ${cs(x).stroke} ${cs(x).strokeWidth} op ${cs(x).opacity} dash ${cs(x).strokeDasharray}`);
    const shapes = [...document.querySelectorAll("svg path, svg polygon")].filter((x) => cs(x).fill !== "none").slice(0, 40).map((x) => `${cs(x).fill} / ${cs(x).stroke} ${cs(x).strokeWidth} op ${cs(x).opacity} filter ${cs(x).filter}`);
    return { grads, texts, pills, links, shapes: [...new Set(shapes)] };
  });
  console.log(`=== ${scheme}\n${JSON.stringify(r, null, 1)}`);
  await p.close();
}
await b.close();
