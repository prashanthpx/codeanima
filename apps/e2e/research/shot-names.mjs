// Long names: does any name run past its box? Screenshots of the ladder and a report of
// the boxes that overflow, in the 3D and the Flat view, at the end of the run.
// Usage (e2e container): CODE=<base64url> node research/shot-names.mjs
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
await p.locator(".ladder").scrollIntoViewIfNeeded();
await p.locator(".ladder").screenshot({ path: `${OUT}/names-ladder.png` });
const over = () =>
  p.evaluate(() => {
    const bad = [];
    // HTML boxes: the text is wider than the box.
    for (const el of document.querySelectorAll(".c-name, .c-kind, .c-mname, .c-note, .c-attr > span, .c-tag, .rung-cls, .rung-text")) {
      const box = el.closest(".c-class, .c-obj, .rung, .c-tags")?.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (box && (r.right > box.right + 1 || r.left < box.left - 1)) bad.push(`${el.className}: ${el.textContent}`);
    }
    // 3D: a block label is wider than its block.
    for (const g of document.querySelectorAll(".i-block")) {
      const body = g.querySelector(".i-body path, .i-body polygon")?.getBoundingClientRect();
      const t = g.querySelector(".i-label")?.getBoundingClientRect();
      if (body && t && (t.left < body.left - 1 || t.right > body.right + 1)) bad.push(`i-label: ${g.querySelector(".i-label").textContent}`);
    }
    return bad;
  });
console.log("3d overflow:", JSON.stringify(await over()));
await p.click(".dim-switch button:has-text('Flat')");
await p.waitForTimeout(900);
console.log("flat overflow:", JSON.stringify(await over()));
await b.close();
