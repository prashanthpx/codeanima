// Download the Kokoro ONNX model files once, into models/ (the page loads them from there,
// as the app would self-host them). Run in the e2e container: node fetch-model.mjs
import { mkdirSync, existsSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const REPO = "onnx-community/Kokoro-82M-v1.0-ONNX";
const FILES = [
  "config.json",
  "tokenizer.json",
  "tokenizer_config.json",
  "onnx/model_quantized.onnx", // q8
  "onnx/model_q4.onnx",
  "onnx/model.onnx", // fp32
  "voices/af_heart.bin",
];
for (const f of FILES) {
  const out = `models/${REPO}/${f}`;
  if (existsSync(out) && statSync(out).size > 0) continue;
  mkdirSync(dirname(out), { recursive: true });
  const r = await fetch(`https://huggingface.co/${REPO}/resolve/main/${f}`);
  if (!r.ok) throw new Error(`${f}: HTTP ${r.status}`);
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log(f, (statSync(out).size / 1e6).toFixed(1), "MB");
}
