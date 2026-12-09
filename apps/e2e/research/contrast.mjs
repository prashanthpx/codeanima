// Contrast of the light text on each deep fill of the dark theme (WCAG 2 ratio).
const hsl = (h, s, l) => { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12; const a = s * Math.min(l, 1 - l); return [0, 8, 4].map((n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (c) => c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const cream = hex("#ece2d0");
const fills = {
  "3D lavender top": hsl(262, 30, 33), "3D sky top": hsl(213, 30, 30),
  "3D peach top": hsl(28, 32, 27), "3D sage top": hsl(96, 30, 24), "3D rose top": hsl(338, 28, 31), "3D sand top": hsl(43, 32, 24), "ref green top": hsl(95, 30, 29),
  "list cell": hsl(213, 32, 21), "dict": hsl(172, 28, 21), "function": hsl(336, 26, 21), "class": hsl(36, 32, 21), "object": hsl(35, 12, 21),
};
for (const [k, v] of Object.entries(fills)) console.log(`${k.padEnd(18)} ${ratio(cream, v).toFixed(1)}:1`);
