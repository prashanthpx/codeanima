// Drag handles between the columns of the lesson page and the playground.
//   - Drag a handle with the mouse (or a finger) to make a column wider or narrower.
//   - Focus a handle and use ← and → for 24 px steps. Enter or a double-click resets it.
// The widths are saved in localStorage (codeanima-cols), so the next page opens the same.
// The grids read them as the CSS variables --code-w and --panel-w; with no saved width
// the CSS default applies.
import { useCallback, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

const KEY = "codeanima-cols";

export type Column = "code" | "panel";
type Widths = Partial<Record<Column, number>>;

const LIMITS: Record<Column, { min: number; max: (grid: number) => number }> = {
  // The stage needs room: the code column stops at 55 % of the grid.
  code: { min: 200, max: (grid) => Math.max(260, grid * 0.55) },
  panel: { min: 260, max: (grid) => Math.max(300, Math.min(620, grid * 0.4)) },
};

function readWidths(): Widths {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Widths;
    const out: Widths = {};
    for (const c of ["code", "panel"] as Column[]) if (typeof raw[c] === "number" && raw[c]! > 0) out[c] = raw[c];
    return out;
  } catch {
    return {};
  }
}

function saveWidths(w: Widths) {
  try {
    localStorage.setItem(KEY, JSON.stringify(w));
  } catch {
    // No storage: the widths hold only for this page.
  }
}

/** The saved column widths, as CSS variables for the grid, and a setter. */
export function useColumns() {
  const [widths, setWidths] = useState<Widths>(readWidths);
  const set = useCallback((col: Column, px: number | null) => {
    setWidths((w) => {
      const next = { ...w };
      if (px === null) delete next[col];
      else next[col] = Math.round(px);
      saveWidths(next);
      return next;
    });
  }, []);
  const style = {
    ...(widths.code ? { "--code-w": `${widths.code}px` } : {}),
    ...(widths.panel ? { "--panel-w": `${widths.panel}px` } : {}),
  } as CSSProperties;
  return { widths, set, style };
}

/**
 * A vertical handle in its own grid column. `col` is the column that it resizes: the
 * element with data-col="code" (on its left) or data-col="panel" (on its right).
 */
export function Splitter({
  col,
  area,
  set,
  label,
}: {
  col: Column;
  /** The grid area of the handle: "s1" or "s2". */
  area: string;
  set: (col: Column, px: number | null) => void;
  label: string;
}) {
  const [drag, setDrag] = useState(false);

  /** The element of the column, and the grid around it. */
  const measure = (handle: HTMLElement) => {
    const grid = handle.parentElement!;
    const target = grid.querySelector<HTMLElement>(`:scope > [data-col="${col}"]`);
    return { grid: grid.getBoundingClientRect().width, width: target?.getBoundingClientRect().width ?? 320 };
  };
  const clamp = (px: number, grid: number) => Math.min(LIMITS[col].max(grid), Math.max(LIMITS[col].min, px));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const handle = e.currentTarget;
    const { grid, width } = measure(handle);
    const x0 = e.clientX;
    // The code column grows to the right. The panel is on the right side, so it grows to the left.
    const sign = col === "code" ? 1 : -1;
    handle.setPointerCapture(e.pointerId);
    setDrag(true);
    document.body.classList.add("is-resizing");
    const move = (ev: globalThis.PointerEvent) => set(col, clamp(width + sign * (ev.clientX - x0), grid));
    const up = () => {
      setDrag(false);
      document.body.classList.remove("is-resizing");
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const { grid, width } = measure(e.currentTarget);
    const sign = col === "code" ? 1 : -1;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      set(col, clamp(width + sign * (e.key === "ArrowRight" ? 24 : -24), grid));
    } else if (e.key === "Enter" || e.key === "Home") {
      set(col, null);
    } else return;
    // The arrow keys also step the program: a handle with focus keeps them.
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      className={`splitter splitter-${area}${drag ? " dragging" : ""}`}
      style={{ gridArea: area }}
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      title={`${label}. Drag, or use ← →. Double-click to reset.`}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onDoubleClick={() => set(col, null)}
      onKeyDown={onKeyDown}
    >
      <span className="splitter-grip" aria-hidden="true" />
    </div>
  );
}
