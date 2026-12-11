// Serve the speed test for your own browser, cross-origin isolated (WebAssembly threads).
// Run with: make voice-speed, then open http://localhost:8381 (see the README of the test).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const ROOT = new URL(".", import.meta.url).pathname;
const PORT = Number(process.env.PORT ?? 8381);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".json": "application/json" };
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  // Only the page, the libraries and the model files.
  if (!(path === "/" || path === "/test.html" || path.startsWith("/node_modules/") || path.startsWith("/models/"))) {
    res.writeHead(404).end();
    return;
  }
  try {
    const file = path === "/" ? "/test.html" : path;
    const body = await readFile(join(ROOT, file));
    res.writeHead(200, {
      "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      "cross-origin-opener-policy": "same-origin",
      "cross-origin-embedder-policy": "require-corp",
      "cache-control": path.startsWith("/models/") ? "max-age=86400" : "no-cache",
    }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(PORT, "0.0.0.0", () => console.log(`Kokoro speed test: http://localhost:${PORT}  (Ctrl+C to stop)`));
