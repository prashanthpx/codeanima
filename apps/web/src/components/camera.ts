// The camera of a stage: it centers the picture and scales it to fit (0.85x to 1.3x).
// The scale changes only when the picture no longer fits, or when it fits with a lot
// of space to spare, so the picture does not "breathe" at every step.
// A big picture (a long program) does not get smaller than 0.85x, so its text stays
// readable: the stage scrolls in both directions instead.
// Both views use it: the Memory view and the Concept view.
import type { RefObject } from "react";

/** The smallest scale: the text of a card stays readable. A bigger picture scrolls. */
export const MIN_SCALE = 0.85;
const MAX_SCALE = 1.3;
const PAD_X = 28;
const PAD_Y = 14;

export interface Camera {
  s: number;
  x: number;
  y: number;
}

/** Fit the picture into the stage. Returns true when the scale changed. */
export function fitCamera(
  stage: HTMLElement,
  camera: HTMLElement,
  over: { top: RefObject<HTMLElement>; bottom: RefObject<HTMLElement> },
  cam: Camera,
): boolean {
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const topH = over.top.current?.offsetHeight ?? 0;
  const botH = over.bottom.current?.offsetHeight ?? 0;
  const w = camera.offsetWidth;
  const h = camera.offsetHeight;
  if (!W || !H || !w || !h) return false;
  const areaH = H - topH - botH;
  const ideal = Math.max(MIN_SCALE, Math.min(MAX_SCALE, (W - 2 * PAD_X) / w, (areaH - 2 * PAD_Y) / h));
  let s = cam.s;
  // Change the scale when the picture does not fit, or when it could be 18% larger.
  if (!s || ideal < s - 0.001 || ideal > s * 1.18) s = Math.max(MIN_SCALE, Math.floor(ideal * 20) / 20);
  const x = Math.max(PAD_X, (W - w * s) / 2);
  // A little above the middle: the eye reads from the top.
  const y = topH + Math.max(PAD_Y, (areaH - h * s) * 0.42);
  const changed = s !== cam.s;
  if (changed || Math.abs(x - cam.x) > 0.5 || Math.abs(y - cam.y) > 0.5) {
    Object.assign(cam, { s, x, y });
    camera.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  }
  const scrolls = w * s > W - 2 * PAD_X || h * s > areaH - 2 * PAD_Y;
  stage.classList.toggle("scrolls", scrolls);
  sizeStage(stage, scrolls ? x + w * s + PAD_X : 0, scrolls ? y + h * s + botH + PAD_Y : 0);
  return changed;
}

/**
 * The scroll area of a stage: an empty box as big as the picture, with room for the
 * caption at the bottom, so the last row is not hidden under the caption.
 */
export function sizeStage(stage: HTMLElement, w: number, h: number) {
  let el = stage.querySelector<HTMLElement>(":scope > .stage-size");
  if (!w && !h) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.className = "stage-size";
    el.setAttribute("aria-hidden", "true");
    stage.prepend(el);
  }
  el.style.width = `${Math.ceil(w)}px`;
  el.style.height = `${Math.ceil(h)}px`;
}

/**
 * A stage that scrolls follows the action: after a step, when the part that changed is not
 * on the screen, the stage scrolls the least distance that shows it. When it is already on
 * the screen, the learner's own scroll position stays.
 */
export function followFocus(stage: HTMLElement, smooth: boolean) {
  if (!stage.classList.contains("scrolls")) return;
  const target = stage.querySelector<Element>(".is-changed, .card-changed, .active, .spot, .frame.current");
  if (!target) return;
  const wrap = stage.parentElement;
  const topH = wrap?.querySelector<HTMLElement>(":scope > .stage-top")?.offsetHeight ?? 0;
  const botH = wrap?.querySelector<HTMLElement>(":scope > .stage-bottom")?.offsetHeight ?? 0;
  const box = stage.getBoundingClientRect();
  const r = target.getBoundingClientRect();
  const view = { left: box.left + PAD_X, right: box.right - PAD_X, top: box.top + topH + PAD_Y, bottom: box.bottom - botH - PAD_Y };
  const dx = r.left < view.left ? r.left - view.left : r.right > view.right ? Math.min(r.right - view.right, r.left - view.left) : 0;
  const dy = r.top < view.top ? r.top - view.top : r.bottom > view.bottom ? Math.min(r.bottom - view.bottom, r.top - view.top) : 0;
  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) stage.scrollBy({ left: dx, top: dy, behavior: smooth ? "smooth" : "auto" });
}
