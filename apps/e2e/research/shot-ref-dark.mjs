// The reference site in light and dark mode: screenshots, and the colors of the boxes and the text.
// Usage (e2e container): URL=<page> node research/shot-ref-dark.mjs
import { chromium } from "playwright";
const URL = process.env.URL ?? "https://designed-to-scale.vercel.app/#/queues/4";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots/ref";
const b = await chromium.launch();
for (const scheme of ["light", "dark"]) {
  const p = await b.newPage({ viewport: { width: 1400, height: 860 }, colorScheme: scheme });
  await p.goto(URL, { waitUntil: "networkidle", timeout: 60_000 });
  if (scheme === "dark") { await p.click('button[aria-label="Switch to dark theme"]').catch(() => {}); }
  await p.waitForTimeout(3000);
  await p.screenshot({ path: `${OUT}/ref-${scheme}.png` });
  const info = await p.evaluate(() => {
    const html = document.documentElement;
    const out = { htmlClass: html.className, dataTheme: html.dataset.theme ?? null, bodyBg: getComputedStyle(document.body).backgroundColor };
    // The colors that the SVG uses: fills, strokes and text fills, with a count of each.
    const tally = (sel, prop) => {
      const m = {};
      for (const el of document.querySelectorAll(sel)) {
        const v = getComputedStyle(el)[prop];
        if (v && v !== "none") m[v] = (m[v] ?? 0) + 1;
      }
      return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 14);
    };
    out.svgText = tally("svg text, svg tspan", "fill");
    out.svgFill = tally("svg path, svg rect, svg polygon", "fill");
    out.svgStroke = tally("svg path, svg rect, svg polygon, svg line", "stroke");
    out.htmlText = tally("p, h1, h2, h3, span, li, button", "color");
    out.fonts = tally("svg text, p, h1, h2, span", "fontFamily");
    out.toggles = [...document.querySelectorAll("button")].map((x) => x.getAttribute("aria-label") || x.textContent?.trim()).filter(Boolean).slice(0, 30);
    // CSS variables on :root that look like colors.
    const vars = {};
    for (const sh of document.styleSheets) {
      try { for (const r of sh.cssRules) if (r.selectorText && /:root|dark|theme/.test(r.selectorText)) for (const n of r.style) if (n.startsWith("--")) vars[`${r.selectorText} ${n}`] = r.style.getPropertyValue(n).trim(); } catch {}
    }
    out.vars = vars;
    return out;
  });
  console.log(`=== ${scheme}`);
  console.log(JSON.stringify(info, null, 1).slice(0, 9000));
  await p.close();
}
await b.close();
