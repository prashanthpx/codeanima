// Run test.html in Chromium for each setting, print the speed, save one WAV per setting.
// Run in the e2e container: node run.mjs
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";
const ROOT = new URL(".", import.meta.url).pathname;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".json": "application/json" };
// Port 8701: plain. Port 8702: cross-origin isolated (COOP/COEP), which WebAssembly threads need.
const serve = (iso) =>
  createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    try {
      const body = await readFile(join(ROOT, path === "/" ? "test.html" : path));
      const h = { "content-type": TYPES[extname(path)] ?? "application/octet-stream" };
      if (iso) Object.assign(h, { "cross-origin-opener-policy": "same-origin", "cross-origin-embedder-policy": "require-corp" });
      res.writeHead(200, h).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
const plain = serve(false).listen(8701);
const iso = serve(true).listen(8702);
await mkdir(join(ROOT, "out"), { recursive: true });
const CASES = (process.env.CASES ?? "q8:8701,q8:8702,fp32:8702").split(",");
const b = await chromium.launch({ args: ["--enable-unsafe-webgpu", "--enable-features=Vulkan"] });
for (const c of CASES) {
  const [dtype, port, device = "wasm"] = c.split(":");
  const p = await b.newPage();
  // Offline: every outside request fails (the page loads the model from models/).
  await p.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  const t0 = Date.now();
  const at = () => ((Date.now() - t0) / 1000).toFixed(1) + "s";
  p.on("console", (m) => console.log(at(), "console", m.type(), m.text().slice(0, 300)));
  p.on("crash", () => console.log(at(), "PAGE CRASH"));
  p.on("requestfailed", (r) => console.log(at(), "failed", r.url().slice(0, 120), r.failure()?.errorText));
  p.on("request", (r) => r.url().includes("localhost") || console.log(at(), "request", r.url().slice(0, 120)));
  p.on("pageerror", (e) => console.log("pageerror", String(e).slice(0, 300)));
  await p.goto(`http://localhost:${port}/test.html?dtype=${dtype}&device=${device}`);
  await p.waitForFunction(() => window.result, null, { timeout: 240_000 });
  const r = await p.evaluate(() => window.result);
  if (r.wav) await writeFile(join(ROOT, "out", `${dtype}-${device === "webgpu" ? "webgpu" : port === "8702" ? "threads" : "1thread"}.wav`), Buffer.from(r.wav, "base64"));
  delete r.wav;
  console.log(JSON.stringify({ port, ...r }));
  await p.close();
}
await b.close();
plain.close();
iso.close();
