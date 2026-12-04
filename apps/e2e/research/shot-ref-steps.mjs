// Steps through an outside page's interactive story and takes a screenshot at each step. Design study only.
// Usage: node research/shot-ref-steps.mjs <url> <name> [clicks]
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const [url, name, n = "8"] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
await p.waitForTimeout(2500);
await p.screenshot({ path: `screenshots/ref-${name}-0.png` });
writeFileSync(`screenshots/ref-${name}.txt`, await p.evaluate(() => document.body.innerText));
const buttons = await p.evaluate(() =>
  [...document.querySelectorAll("button, [role=button], a")].map((e) => (e.innerText || e.getAttribute("aria-label") || "").trim().slice(0, 40)).filter(Boolean),
);
console.log("buttons:", JSON.stringify(buttons));
for (let i = 1; i <= Number(n); i++) {
  const next = p.locator("button").filter({ hasText: /^(Next|Continue|Step|▶|→)/i }).first();
  if (!(await next.count())) { console.log("no next button"); break; }
  await next.click().catch(() => {});
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `screenshots/ref-${name}-${i}.png` });
}
writeFileSync(`screenshots/ref-${name}-end.txt`, await p.evaluate(() => document.body.innerText));
await b.close();
