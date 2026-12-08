// Long Python names in a small box. A name breaks only between its word parts: the humps
// of CamelCase and the words of snake_case. When a name must be shorter, the start and
// the end stay ("Environment…Provider"), because the end often tells the kind of thing.
import { Fragment } from "react";

/** The word parts of a name: "EnvironmentConfig" -> Environment, Config; "dry_run" -> dry_, run. */
export function nameParts(s: string): string[] {
  return s
    .replace(/([a-z0-9])([A-Z])/g, "$1\0$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1\0$2")
    .replace(/([A-Za-z0-9])(_+)(?=[A-Za-z0-9])/g, "$1$2\0")
    .replace(/([.,(]\s*)(?=\S)/g, "$1\0")
    .split("\0")
    .filter(Boolean);
}

/** A name that can wrap between its word parts (and nowhere else, if there is room). */
export function Breakable({ text }: { text: string }) {
  const parts = nameParts(text);
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {p}
        </Fragment>
      ))}
    </>
  );
}

/**
 * The text with a zero-width break point between the word parts of each name, for text
 * that goes through markdown (Rich), where a <wbr> cannot go.
 */
export function softBreaks(s: string): string {
  return nameParts(s).join("​");
}

/** The name in at most n characters: the start, "…", and the end. */
export function squeeze(s: string, n: number): string {
  if (s.length <= n) return s;
  if (n < 5) return s.slice(0, Math.max(1, n - 1)) + "…";
  const parts = nameParts(s);
  // The end: whole parts, up to almost half of the room. The last part may take more,
  // when 3 characters of the start stay ("Var…Provider" says more than "Variab…ider").
  const last = parts[parts.length - 1];
  const tailRoom = Math.max(Math.floor((n - 1) * 0.45), parts.length > 1 && last.length <= n - 4 ? last.length : 0);
  let tail = "";
  for (let i = parts.length - 1; i > 0 && tail.length + parts[i].length <= tailRoom; i--) tail = parts[i] + tail;
  if (!tail) tail = s.slice(-tailRoom);
  // The start: the rest of the room, cut at the end of a part when one is near.
  let head = n - 1 - tail.length;
  let at = 0;
  for (const p of parts) {
    if (at + p.length > head) break;
    at += p.length;
  }
  if (at >= head - 4 && at > 0) head = at;
  return s.slice(0, head) + "…" + tail;
}

/**
 * The name in at most `lines` lines; line i holds at most room[i] characters. The last line
 * keeps the end of the name. A short name stays on one line.
 */
export function fitLines(s: string, room: number[]): string[] {
  if (s.length <= room[0]) return [s];
  const parts = nameParts(s);
  const out: string[] = [];
  let line = "";
  let i = 0;
  for (; i < parts.length && out.length < room.length - 1; i++) {
    const p = parts[i];
    const max = room[out.length];
    if (line && line.length + p.length > max) {
      out.push(line);
      line = "";
      if (out.length === room.length - 1) break;
    }
    if (!line && p.length > max) {
      // One part is longer than a line: cut it.
      out.push(p.slice(0, max));
      parts[i] = p.slice(max);
      i--;
      continue;
    }
    line += p;
  }
  const rest = line + parts.slice(i).join("");
  if (rest) out.push(squeeze(rest, room[out.length] ?? room[room.length - 1]));
  return out.slice(0, room.length);
}
