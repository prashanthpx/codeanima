import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CodePane } from "../components/CodePane";
import { CourseRail } from "../components/CourseNav";
import { Cast, OopNow } from "../components/OopLive";
import { Splitter, useColumns } from "../components/Splitter";
import { Stage, type Lens } from "../components/Stage";
import { SceneBar, ScenePanel, StoryControls } from "../components/Story";
import { Timeline } from "../components/Timeline";
import { EXAMPLES } from "../examples";
import { href } from "../router";
import { sceneStarts } from "../lessons/scenes";
import { autoStory } from "../trace/autoStory";
import { basicStory } from "../trace/basicStory";
import { addConcepts } from "../trace/concepts";
import { conceptBeats, hasUserClasses } from "../trace/concept";
import { MAX_STEPS, useRunner } from "../trace/RunnerContext";
import type { Ref, Trace } from "../trace/types";
import { OutputBox, TopBar, codeMarks } from "../viz/parts";
import { StepChanges } from "../viz/StepInfo";
import { usePlayer } from "../viz/usePlayer";
import { useStory } from "../viz/useStory";
import { decodeCode, encodeCode } from "../viz/share";

const STORY_KEY = "codeanima-story";

function readStoryOn(): boolean {
  try {
    return localStorage.getItem(STORY_KEY) !== "off";
  } catch {
    return true;
  }
}

/** The learner's program is kept in this browser, not in the address bar: a reload keeps it. */
const DRAFT_KEY = "codeanima-draft";
type Draft = { code: string; stdin: string; example: string };

function readDraft(): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as Draft | null;
    return d && typeof d.code === "string" ? d : null;
  } catch {
    return null;
  }
}

export function Playground({ params }: { params: URLSearchParams }) {
  // The first program: a shared link (code=), an example link (ex=), the draft of this
  // browser, or the first example.
  const initial = useMemo((): { code: string; stdin: string; example: string; step?: number } => {
    const code = params.get("code");
    const step = params.get("step");
    const at = step ? Number(step) - 1 : undefined;
    const shared = code ? decodeCode(code) : null;
    if (shared !== null) return { code: shared, stdin: "", example: "", step: at };
    const linked = EXAMPLES.find((e) => e.id === params.get("ex"));
    const draft = linked ? null : readDraft();
    if (draft) return { code: draft.code, stdin: draft.stdin ?? "", example: EXAMPLES.some((e) => e.id === draft.example) ? draft.example : "" };
    const ex = linked ?? EXAMPLES[0];
    return { code: ex.code, stdin: ex.stdin ?? "", example: ex.id, step: at };
    // Read the link one time, when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const { status, failure, run: runCode } = useRunner();
  const [code, setCode] = useState(initial.code);
  const [stdin, setStdin] = useState(initial.stdin);
  const [exampleId, setExampleId] = useState(initial.example);

  // Keep the program in this browser. The address bar stays short: only Share makes a link
  // with the code. A shared link loads its code, then the address bar goes back to short.
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ code, stdin, example: exampleId } satisfies Draft));
    } catch {
      // The draft holds only for this page.
    }
  }, [code, stdin, exampleId]);
  useEffect(() => {
    if (params.has("code") || params.has("step")) window.history.replaceState(null, "", href.play());
    // One time, when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [trace, setTrace] = useState<Trace | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [inline, setInline] = useState(true);
  const [hovered, setHovered] = useState<Ref | null>(null);
  const [notice, setNotice] = useState("");
  const autoRan = useRef(false);

  const run = useCallback(async () => {
    setRunError(null);
    try {
      const t = await runCode(code, stdin);
      setTrace(t);
      player.reset(0);
      return t;
    } catch (err) {
      setTrace(null);
      setRunError(err instanceof Error ? err.message : String(err));
      return null;
    }
    // player.reset is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, stdin, runCode]);

  const player = usePlayer(trace, { onRun: () => void run() });
  const { index } = player;
  const steps = trace?.steps ?? [];
  const step = steps[index];
  const prev = index > 0 ? steps[index - 1] : undefined;
  const stale = trace !== null && trace.code !== code;

  // The story panel: the written story of an example, or a story made from the trace
  // (the learner's own code).
  const [storyOn, setStoryOnState] = useState(readStoryOn);
  const setStoryOn = (on: boolean) => {
    setStoryOnState(on);
    try {
      localStorage.setItem(STORY_KEY, on ? "on" : "off");
    } catch {
      // The choice holds only for this page.
    }
  };
  const beats = useMemo(() => (trace && hasUserClasses(trace) ? conceptBeats(trace) : []), [trace]);
  const tale = useMemo(() => {
    if (!trace) return null;
    // Every example has a written story, with classes or not.
    const ex = EXAMPLES.find((e) => e.story && e.code === trace.code);
    if (ex?.story) {
      const starts = sceneStarts(ex.story.scenes, trace);
      if (starts.every((x) => x !== null)) return { written: true, ...ex.story, starts };
    }
    // The learner's own code: a story made from the trace. Code with classes gets the OOP
    // story. A class that only holds data (a linked-list Node) has no OOP story to tell,
    // so that code, and all code without classes, gets the basic story.
    const oop = beats.some((b) => b.kind === "call" || b.kind === "refused" || (b.kind === "class" && (trace.steps[b.step].heap[b.ref!] as { baseRefs?: string[] }).baseRefs?.length));
    const made = oop ? autoStory(trace, beats) : null;
    const auto = (made && addConcepts(made, trace)) || basicStory(trace);
    return auto ? { written: false, ...auto, goals: undefined, glossary: undefined } : null;
  }, [trace, beats]);
  const showStory = !!tale && storyOn;
  const NONE = useMemo(() => [], []);
  const story = useStory({ scenes: tale?.scenes ?? NONE, starts: tale?.starts ?? NONE, player, active: showStory, trace });
  const [lensPick, setLensPick] = useState<{ scene: number; lens: Lens } | null>(null);
  const sceneLens = showStory ? tale!.scenes[story.sceneIdx]?.lens : undefined;
  const lens = lensPick && lensPick.scene === story.sceneIdx && sceneLens ? lensPick.lens : sceneLens;
  const cols = useColumns();

  // Run the first program as soon as Python is ready, so the page is never empty.
  useEffect(() => {
    if (status === "ready" && !autoRan.current) {
      autoRan.current = true;
      void run().then((t) => {
        if (t && initial.step !== undefined) player.reset(Math.min(initial.step, t.steps.length - 1));
      });
    }
  }, [status, run, initial.step, player]);

  const chooseExample = (id: string) => {
    const ex = EXAMPLES.find((e) => e.id === id);
    if (!ex) return;
    setExampleId(id);
    setCode(ex.code);
    setStdin(ex.stdin ?? "");
    setTrace(null);
    setRunError(null);
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}${href.play(`code=${encodeCode(code)}&step=${index + 1}`)}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied.");
    } catch {
      window.prompt("Copy this link:", url);
    }
    window.setTimeout(() => setNotice(""), 2000);
  };

  return (
    <div className="app">
      <TopBar current="play">
        <select value={exampleId} onChange={(e) => chooseExample(e.target.value)} aria-label="Examples">
          <option value="" disabled>
            Examples…
          </option>
          {EXAMPLES.map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.title}
            </option>
          ))}
        </select>
        <label className="toggle" title="Show small immutable values (int, str, ...) inside the slots">
          <input type="checkbox" checked={inline} onChange={(e) => setInline(e.target.checked)} />
          Inline small values
        </label>
        {tale && (
          <label className="toggle" title="The story panel: the written story of an example, or a story made from the run of your code">
            <input type="checkbox" checked={storyOn} onChange={(e) => setStoryOn(e.target.checked)} />
            Story
          </label>
        )}
        <button onClick={share} disabled={!trace}>
          Share
        </button>
      </TopBar>

      <div className="shell">
      <CourseRail lang="python" here={{ kind: "play", example: exampleId || undefined }} />
      <main className={`grid${showStory ? " has-story" : ""}`} style={cols.style}>
        <section className="left" data-col="code">
          <div className="pane-head">
            <h2>Code</h2>
            <button className="run" onClick={run} disabled={status !== "ready"} title="Run (Ctrl+Enter)">
              {stale || !trace ? "▶ Run" : "↻ Run again"}
            </button>
          </div>
          <CodePane code={code} onChange={setCode} marks={stale ? {} : codeMarks(trace, index)} />
          {stale && <div className="note">The code changed. Press Run to trace it again.</div>}
          <details className="stdin" open={stdin.length > 0}>
            <summary>Input for input() — one line per call</summary>
            <textarea
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              rows={3}
              spellCheck={false}
              aria-label="Program input"
            />
          </details>
          <OutputBox trace={trace} index={index} />
        </section>
        <Splitter col="code" area="s1" set={cols.set} label="Resize the code column" />

        <section className="right">
          {(runError || failure) && <div className="banner error">{runError ?? failure}</div>}
          {trace?.truncated && (
            <div className="banner">
              The program ran more than {MAX_STEPS.toLocaleString()} steps. codeanima shows the first{" "}
              {MAX_STEPS.toLocaleString()}.
            </div>
          )}
          {step && trace ? (
            <Stage
              trace={trace}
              index={index}
              step={step}
              prev={prev}
              inline={inline}
              hovered={hovered}
              setHovered={setHovered}
              seek={player.seek}
              lens={lens}
              brief={showStory}
              onLens={(l) => setLensPick({ scene: story.sceneIdx, lens: l })}
            />
          ) : (
            <div className="placeholder">
              {status === "loading" ? "Loading Python in your browser…" : "Press Run to watch the program."}
            </div>
          )}
        </section>
        {showStory && trace && tale && (
          <>
            <Splitter col="panel" area="s2" set={cols.set} label="Resize the story panel" />
            <aside className="story-panel" aria-label="Story" data-col="panel">
              <div className="story-panel-head">
                <h2>Story</h2>
                <span className="badge" title={tale.written ? "Scenes written for this example" : "Scenes made from the run of this code"}>
                  {tale.written ? "Written for this example" : "Made from your run"}
                </span>
              </div>
              <ScenePanel
                scenes={tale.scenes}
                starts={tale.starts}
                story={story}
                trace={trace}
                index={index}
                goals={tale.goals}
                glossary={tale.glossary}
                takeaways={tale.takeaways}
                now={beats.length ? <OopNow trace={trace} index={index} beats={beats} /> : undefined}
                cast={beats.length ? <Cast trace={trace} index={index} beats={beats} /> : undefined}
                controls={<StoryControls story={story} />}
              />
            </aside>
          </>
        )}
      </main>
      </div>

      <footer className="bottom">
        {showStory && tale ? (
          <SceneBar scenes={tale.scenes} starts={tale.starts} current={story.sceneIdx} onScene={story.goScene} />
        ) : (
          <StepChanges trace={trace} index={index} />
        )}
        <Timeline
          index={index}
          count={player.count}
          playing={showStory ? story.playing : player.playing}
          speed={player.speed}
          onSeek={player.seek}
          onTogglePlay={showStory ? story.togglePlay : player.togglePlay}
          onSpeed={player.setSpeed}
        />
        {notice && <div className="toast">{notice}</div>}
      </footer>
    </div>
  );
}
