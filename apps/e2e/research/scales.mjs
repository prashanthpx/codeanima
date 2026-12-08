// The camera scale of every example in each view, at the end of the run.
// Usage (e2e container): node research/scales.mjs
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 860 } });
await p.goto(`${BASE}/#/python/play`);
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
const ids = await p.$$eval('select[aria-label="Examples"] option', (o) => o.map((x) => x.value).filter(Boolean));
const scale = () => p.evaluate(() => {
  const el = document.querySelector(".stage .camera, .stage .i-root");
  return el?.style.transform.match(/scale\(([\d.]+)\)/)?.[1] ?? "-";
});
const pick = async (sel) => { if (await p.locator(sel).count()) { await p.click(sel); await p.waitForTimeout(600); return true; } return false; };
for (const id of ids) {
  await p.selectOption('select[aria-label="Examples"]', id);
  await p.click("button.run");
  await p.waitForSelector(".stage", { timeout: 20_000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.activeElement?.blur());
  await p.keyboard.press("End");
  await p.waitForTimeout(900);
  const row = { id };
  if (await pick(".lens-switch:not(.dim-switch) button:has-text('Concept')")) {
    await pick(".dim-switch button:has-text('3D')"); row.iso = await scale();
    await pick(".dim-switch button:has-text('Flat')"); row.flat = await scale();
    await pick(".dim-switch button:has-text('3D')");
    await pick(".lens-switch:not(.dim-switch) button:has-text('Memory')");
  }
  row.memory = await scale();
  console.log(JSON.stringify(row));
}
await b.close();
