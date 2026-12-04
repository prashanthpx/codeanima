// The OOP lesson on a phone: a guess-first scene. Output: screenshots/oop-phone-*.png
import { chromium } from "playwright";
const BASE = process.env.CODEANIMA_URL ?? "http://web:5173";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
await p.goto(`${BASE}/#/python/learn/inheritance-and-lookup`);
await p.waitForSelector('.status[data-status="ready"]', { timeout: 90_000 });
await p.click('button:has-text("Next: predict")');
await p.locator(".option").nth(1).click();
await p.click('button:has-text("Watch it run")');
await p.waitForSelector(".scene", { timeout: 20_000 });
await p.click('.scene-bar button:has-text("5")').catch(() => {});
await p.locator(".scene-bar li").nth(5).locator("button").click();
await p.waitForTimeout(1200);
await p.screenshot({ path: "screenshots/oop-phone-ask.png", fullPage: true });
console.log("page errors:", errors.length ? errors : "none");
await b.close();
