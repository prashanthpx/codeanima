// Live cards for code with classes, in the explain panel next to the story.
//   OopNow  "Python, right now": what Python does at this step, in plain words.
//           A message (a method call) shows the search ladder: the classes that Python
//           asks, in order, until one has the method. This is the hard part of OOP.
//   Cast    who is on the stage: the blueprints (classes) and the objects with their names.
// Both come from the trace (trace/concept.ts), so they work for the learner's own code too.
import { useMemo, type ReactNode } from "react";
import { beatAt, classOrder, isLive, lookupOrder, sceneAt, type Beat } from "../trace/concept";
import type { HeapObject, Ref, Step, Trace } from "../trace/types";
import { Rich } from "../viz/parts";
import { Breakable, softBreaks } from "./names";

type ClassObj = Extract<HeapObject, { kind: "class" }>;

interface Rung {
  name: string;
  family: number;
  state: "no" | "yes" | "skip";
  text: string;
}

function familyOf(step: Step, order: Map<Ref, number>): Map<Ref, number> {
  const out = new Map<Ref, number>();
  for (const t of sceneAt(step, order).classes) out.set(t.ref, t.family);
  return out;
}

function Ladder({ rungs }: { rungs: Rung[] }) {
  return (
    <ol className="ladder">
      {rungs.map((r, i) => (
        <li key={r.name + i} className={`rung ${r.state} fam-${r.family % 6}`} style={{ animationDelay: `${i * 140}ms` }}>
          <span className="rung-n">{i + 1}</span>
          <span className="rung-cls"><Breakable text={r.name} /></span>
          <span className="rung-text">
            <Rich text={softBreaks(r.text)} />
          </span>
          <span className="rung-mark" aria-hidden="true">
            {r.state === "yes" ? "✓" : r.state === "skip" ? "↷" : "✗"}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The classes that Python asks for `attr`, from the class `start`, up to the first one that has it. */
function searchFor(step: Step, start: Ref, attr: string, fam: Map<Ref, number>): Rung[] {
  const rungs: Rung[] = [];
  for (const ref of lookupOrder(step, start)) {
    const c = step.heap[ref] as ClassObj;
    const has = attr in c.attrs;
    rungs.push({ name: c.name, family: fam.get(ref) ?? 0, state: has ? "yes" : "no", text: has ? `has \`${attr}\`` : `no \`${attr}\`` });
    if (has) break;
  }
  return rungs;
}

function Code({ text }: { text: string }) {
  return <code>{text}</code>;
}

/** "Python, right now": the current OOP moment, in plain words. */
export function OopNow({ trace, index, beats }: { trace: Trace; index: number; beats: Beat[] }) {
  const order = useMemo(() => classOrder(trace), [trace]);
  const beat = beatAt(beats, index);
  const step = trace.steps[index];
  if (!beat || !step) return null;
  const at = trace.steps[beat.step];
  const fam = familyOf(at, order);
  const live = isLive(beat, step);
  const cname = (ref?: Ref) => (ref ? ((at.heap[ref] as ClassObj | undefined)?.name ?? "?") : "?");

  let head = "";
  let main: ReactNode = null;
  let foot: ReactNode = null;

  if (beat.kind === "call") {
    const path = beat.path ?? [];
    const owner = path[path.length - 1];
    const rungs: Rung[] = path.map((ref, i) => {
      const last = i === path.length - 1;
      const skip = beat.via === "super" && i === 0 && !last;
      return {
        name: cname(ref),
        family: fam.get(ref) ?? 0,
        state: last ? "yes" : skip ? "skip" : "no",
        text: last ? `has \`${beat.method}\`` : skip ? "skipped by super()" : `no \`${beat.method}\``,
      };
    });
    head = "Message";
    main = (
      <>
        <p className="now-line">
          <Code text={beat.label} /> goes to {beat.who && beat.who !== "self" ? <Code text={beat.who} /> : "the object"}, a{" "}
          <strong>{beat.className}</strong>. Python asks the classes in order:
        </p>
        <Ladder rungs={rungs} />
      </>
    );
    foot = live ? (
      <>
        Now running <Code text={`${cname(owner)}.${beat.method}(self)`} />, and <Code text="self" /> is{" "}
        {beat.who && beat.who !== "self" ? <Code text={beat.who} /> : "the same object"}.
      </>
    ) : (
      <>Done. The answer went back to the caller.</>
    );
  } else if (beat.kind === "object") {
    const rungs = beat.cls ? searchFor(at, beat.cls, "__init__", fam) : [];
    const found = rungs.length > 0 && rungs[rungs.length - 1].state === "yes";
    head = "Build";
    main = (
      <>
        <p className="now-line">
          <Code text={`${beat.className}(…)`} /> builds a new object from the blueprint <strong>{beat.className}</strong>
          {beat.who ? (
            <>
              . The name <Code text={beat.who} /> will point to it.
            </>
          ) : (
            "."
          )}
        </p>
        {found && (
          <>
            <p className="now-line muted">Then Python looks for <Code text="__init__" /> to fill in the object:</p>
            <Ladder rungs={rungs} />
          </>
        )}
      </>
    );
    foot = live && beat.frameId ? (
      <>
        <Code text="__init__" /> is running. Inside it, <Code text="self" /> is the new object.
      </>
    ) : (
      <>The object is ready. Its attributes are its own; its methods stay in the class.</>
    );
  } else if (beat.kind === "class") {
    const tile = sceneAt(at, order).classes.find((t) => t.ref === beat.ref);
    if (!tile) return null;
    const own = tile.slots.filter((s) => s.state === "own");
    const inherited = tile.slots.filter((s) => s.state === "inherited");
    const empty = tile.slots.filter((s) => s.state === "empty");
    head = tile.abstract.length ? "Contract" : "Blueprint";
    main = (
      <>
        <p className="now-line">
          <Code text={`class ${tile.name}`} /> is a {tile.abstract.length ? "contract" : "blueprint"}
          {tile.bases.length ? (
            <>
              {" "}
              that <strong>is a</strong> {tile.bases.map((b, i) => <span key={b}>{i ? ", " : ""}<Code text={b} /></span>)}
            </>
          ) : null}
          . It is not an object.
        </p>
        <div className={`slots fam-${tile.family % 6}`}>
          {own.map((s) => (
            <span key={s.name} className="slot own" title={s.overrides ? `Replaces ${s.overrides}.${s.name}` : "Defined here"}>
              {s.name}
              {s.overrides ? <em> replaces {s.overrides}</em> : null}
            </span>
          ))}
          {inherited.map((s) => (
            <span key={s.name} className="slot inherited" title={`From ${s.from}`}>
              {s.name} <em>from {s.from}</em>
            </span>
          ))}
          {empty.map((s) => (
            <span key={s.name} className="slot empty" title="Abstract: a child class must fill it">
              {s.name} <em>empty</em>
            </span>
          ))}
          {tile.data.map((d) => (
            <span key={d.name} className="slot data" title="A class attribute: one value, shared by every object">
              {d.name} <em>shared</em>
            </span>
          ))}
        </div>
      </>
    );
    foot = empty.length ? (
      <>Python will not build this class until a child fills the empty slots.</>
    ) : tile.data.length ? (
      <>A class attribute belongs to the blueprint. Every object of this class sees the same one.</>
    ) : (
      <>The methods live here, one copy for all objects of this class.</>
    );
  } else {
    head = "Refused";
    main = (
      <p className="now-line">
        <Code text={`${beat.className}()`} /> fails: the slot{beat.missing && beat.missing.length > 1 ? "s" : ""}{" "}
        {(beat.missing ?? []).map((m, i) => (
          <span key={m}>
            {i ? ", " : ""}
            <Code text={m} />
          </span>
        ))}{" "}
        {beat.missing && beat.missing.length > 1 ? "are" : "is"} still empty.
      </p>
    );
    foot = <>Build a child class that fills every slot. Then Python can build it.</>;
  }

  return (
    <section className={`oop-now k-${beat.kind}${live ? " live" : ""}`} aria-label="Python, right now" key={beat.step}>
      <h3>
        <span className="now-dot" aria-hidden="true" /> Python, right now · <span className="now-kind">{head}</span>
      </h3>
      {main}
      <p className="now-foot">{foot}</p>
    </section>
  );
}

/** Who is on the stage: the blueprints and the objects, in their family colors. */
export function Cast({ trace, index, beats }: { trace: Trace; index: number; beats: Beat[] }) {
  const order = useMemo(() => classOrder(trace), [trace]);
  const step = trace.steps[index];
  if (!step) return null;
  const scene = sceneAt(step, order);
  if (!scene.classes.length) return null;
  const beat = beatAt(beats, index);
  const spotCls = beat?.kind === "class" || beat?.kind === "refused" ? beat.ref : beat?.kind === "call" ? beat.ownerRef : undefined;
  const spotObj = beat?.kind === "object" || beat?.kind === "call" ? beat.ref : undefined;
  const names = new Map(scene.classes.map((c) => [c.ref, c.name]));
  return (
    <section className="cast" aria-label="Who is on the stage">
      <h3>On the stage</h3>
      <div className="cast-row">
        <span className="cast-kind">Blueprints</span>
        {scene.classes.map((c) => (
          <span key={c.ref} className={`cast-chip cls fam-${c.family % 6}${c.ref === spotCls ? " spot" : ""}${c.abstract.length ? " abstract" : ""}`}>
            {c.name}
            {c.parents.length > 0 && <em> is a {c.parents.map((p) => names.get(p)).join(", ")}</em>}
          </span>
        ))}
      </div>
      <div className="cast-row">
        <span className="cast-kind">Objects</span>
        {scene.objects.length === 0 && <span className="muted cast-none">none yet</span>}
        {scene.objects.map((o) => (
          <span key={o.ref} className={`cast-chip obj fam-${o.family % 6}${o.ref === spotObj ? " spot" : ""}`}>
            {o.tags.length ? o.tags.map((t) => t.name).join(" = ") : "·"}
            <em> a {o.type}</em>
          </span>
        ))}
        {scene.hiddenObjects > 0 && <span className="muted">+{scene.hiddenObjects}</span>}
      </div>
    </section>
  );
}
