// A pytest program in the playground: the tests run, the output shows the result.
// Usage (e2e container): CODE=<base64url> node research/shot-pytest.mjs
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const OUT = process.env.SHOT_DIR ?? "/repo/apps/e2e/screenshots";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 860 } });
await p.goto(`${BASE}/#/python/play?code=${process.env.CODE}`);
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.waitForSelector(".stage", { timeout: 20_000 });
await p.keyboard.press("End");
await p.waitForTimeout(400);
for (let i = 0; i < 3; i++) await p.keyboard.press("ArrowLeft");
await p.waitForTimeout(1200);
await p.screenshot({ path: `${OUT}/pytest.png` });
console.log("error box:", await p.locator(".error, .run-error").count());
console.log("output:", JSON.stringify(await p.locator(".stdout, .output, pre.out").first().textContent().catch(() => "?")));
await b.close();
