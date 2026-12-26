// One lesson: Hook -> Predict -> Watch -> Tweak -> Check (BRAINSTORM.md section 7).
// The Watch and Tweak beats use the same engine as the playground.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CodePane } from "../components/CodePane";
import { CourseRail } from "../components/CourseNav";
import { Cast, OopNow } from "../components/OopLive";
import { Splitter, useColumns } from "../components/Splitter";
import { Stage, type Lens } from "../components/Stage";
import { SceneBar, ScenePanel, StoryControls } from "../components/Story";
import { Timeline } from "../components/Timeline";
import { LESSONS, LEVELS, findLesson, levelStart } from "../lessons";
import { missOutcome } from "../lessons/outcome";
import { lessonMinutes, sceneStarts } from "../lessons/scenes";
import type { Choice, Fix, Glossary, Lesson as LessonData, SampleKind, Scene } from "../lessons/types";
import { useProgress } from "../progress";
import { href } from "../router";
import { conceptBeats, hasUserClasses } from "../trace/concept";
import { MAX_STEPS, useRunner } from "../trace/RunnerContext";
import type { Ref, Trace } from "../trace/types";
import { OutputBox, Prose, Rich, TopBar, codeMarks } from "../viz/parts";
import { StepChanges } from "../viz/StepInfo";
import { encodeCode } from "../viz/share";
import { usePlayer } from "../viz/usePlayer";
import { useStory } from "../viz/useStory";

const BEATS = ["Hook", "Predict", "Watch", "Tweak", "Check"] as const;
const HOOK = 0;
const PREDICT = 1;
const WATCH = 2;
const TWEAK = 3;
const CHECK = 4;
const NO_SCENES: Scene[] = [];

/** The programs of a lesson: the lesson code (the right way), then its samples. */
type Program = {
  kind: "right" | SampleKind;
  title: string;
  intro: string;
  code: string;
  stdin?: string;
  scenes?: Scene[];
  goals?: string[];
  glossary?: Glossary;
  takeaways?: string[];
  fix?: Fix;
};
const PROGRAM_TAB: Record<Program["kind"], [string, string]> = {
  right: ["✓", "The right way"],
  pitfall: ["✗", "The pitfall"],
  deeper: ["★", "Going deeper"],
};

export function LessonPage({ id }: { id: string }) {
  const found = findLesson(id);
  if (!found) {
    return (
      <div className="app">
        <TopBar current="learn" />
        <main className="page">
          <p>
            There is no lesson with the name <code>{id}</code>. <a href={href.lang()}>Go to the lesson list.</a>
          </p>
        </main>
      </div>
    );
  }
  return <LessonView key={found.lesson.id} {...found} />;
}

function LessonView({
  lesson,
  next,
  prev: prevLesson,
}: {
  lesson: LessonData;
  prev?: LessonData;
  next?: LessonData;
  number: number;
}) {
  const { status, failure, run: runCode } = useRunner();
  const { store, update } = useProgress();

  // Alt+Left and Alt+Right go to the previous and the next lesson.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const to = e.key === "ArrowLeft" ? prevLesson : e.key === "ArrowRight" ? next : undefined;
      if (!to) return;
      e.preventDefault();
      window.location.hash = href.lesson(to.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prevLesson, next]);
  const [beat, setBeat] = useState(HOOK);
  const [reached, setReached] = useState(HOOK);
  const [code, setCode] = useState(lesson.code);
  const [trace, setTrace] = useState<Trace | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [sawEnd, setSawEnd] = useState(false);
  const [tweakRun, setTweakRun] = useState<Trace | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() => lesson.check.map(() => null));
  const [hovered, setHovered] = useState<Ref | null>(null);
  const ranStarter = useRef(false);
  const [prog, setProg] = useState(0);
  // "Fix the bug": the learner edits the code of a pitfall program.
  const [fixing, setFixing] = useState(false);
  const [fixRun, setFixRun] = useState<Trace | null>(null);
  const programs = useMemo<Program[]>(
    () => [
      {
        kind: "right",
        title: lesson.title,
        intro: "",
        code: lesson.code,
        stdin: lesson.stdin,
        scenes: lesson.scenes,
        goals: lesson.goals,
        glossary: lesson.glossary,
        takeaways: lesson.takeaways,
      },
      ...(lesson.samples ?? []),
    ],
    [lesson],
  );
  const cur = programs[prog];

  const go = (b: number) => {
    // Only Watch shows the other programs. The other beats work on the lesson code.
    if (b !== WATCH && prog !== 0) showProgram(0);
    setBeat(b);
    setReached((r) => Math.max(r, b));
  };

  const run = useCallback(
    async (source: string, stdin = lesson.stdin) => {
      setRunError(null);
      try {
        const t = await runCode(source, stdin ?? "");
        setTrace(t);
        return t;
      } catch (err) {
        setTrace(null);
        setRunError(err instanceof Error ? err.message : String(err));
        return null;
      }
    },
    [runCode, lesson.stdin],
  );

  const runTweak = useCallback(async () => {
    const t = await run(code);
    player.reset(0);
    if (!t) return;
    setTweakRun(t);
    if (t.code !== lesson.code && !missOutcome(lesson.tweak.goal, t)) update(lesson.id, { tweakDone: true });
    // player.reset is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, code, lesson, update]);

  const runFix = useCallback(async () => {
    const t = await run(code, cur.stdin);
    player.reset(0);
    if (t) setFixRun(t);
    // player.reset is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, code, cur]);

  const watching = beat >= WATCH;
  const player = usePlayer(trace, {
    enabled: watching,
    onRun: beat === TWEAK ? () => void runTweak() : fixing ? () => void runFix() : undefined,
  });
  const { index } = player;

  /** Show program i of the lesson in the editor, and run it. */
  const showProgram = (i: number) => {
    const p = programs[i];
    setProg(i);
    setFixing(false);
    setFixRun(null);
    setCode(p.code);
    void run(p.code, p.stdin).then(() => player.reset(0));
  };

  // The story: written scenes over the run of the program (not over a tweak).
  const story = !!cur.scenes && trace !== null && trace.code === cur.code;
  const scenes = cur.scenes ?? NO_SCENES;
  const nextProgram = programs[prog + 1];
  // The story plays in Watch, but not while the learner fixes a pitfall.
  const storyOn = story && beat === WATCH && !fixing;
  const resetFix = () => {
    setCode(cur.code);
    setFixRun(null);
    void run(cur.code, cur.stdin).then(() => player.reset(0));
  };
  const fixMiss = fixRun && cur.fix ? missOutcome(cur.fix.goal, fixRun) : null;
  const fixDone = !!fixRun && fixRun.code !== cur.code && !fixMiss;
  const starts = useMemo(() => (story && trace ? sceneStarts(scenes, trace) : []), [story, trace, scenes]);
  const tale = useStory({ scenes, starts, player, active: storyOn, trace });

  // Play works in every beat. Before Watch, it opens Watch and starts the story there:
  // the guess in Predict is optional.
  const [autoPlay, setAutoPlay] = useState(false);
  useEffect(() => {
    if (!autoPlay || beat !== WATCH || trace?.code !== cur.code) return;
    setAutoPlay(false);
    if (storyOn) {
      if (!tale.playing) tale.togglePlay();
    } else if (!player.playing) player.togglePlay();
  }, [autoPlay, beat, trace, cur.code, storyOn, tale, player]);
  const playNow = () => {
    if (beat < WATCH) {
      go(WATCH);
      setAutoPlay(true);
    } else if (storyOn) tale.togglePlay();
    else player.togglePlay();
  };
  const seekNow = (i: number) => {
    if (beat < WATCH) go(WATCH);
    player.seek(i);
  };
  const sceneIdx = tale.sceneIdx;
  // Code with classes: the live OOP cards, and the view that a scene asks for.
  const beats = useMemo(() => (trace && hasUserClasses(trace) ? conceptBeats(trace) : []), [trace]);
  const [lensPick, setLensPick] = useState<{ scene: number; lens: Lens } | null>(null);
  const sceneLens = storyOn ? scenes[sceneIdx]?.lens : undefined;
  const lens = lensPick && lensPick.scene === sceneIdx && sceneLens ? lensPick.lens : sceneLens;
  const cols = useColumns();

  // Trace the lesson code as soon as Python is ready, so Watch starts at once.
  useEffect(() => {
    if (status === "ready" && !ranStarter.current) {
      ranStarter.current = true;
      void run(lesson.code);
    }
  }, [status, run, lesson.code]);

  useEffect(() => {
    if (beat === WATCH && player.atEnd && trace?.code === lesson.code) setSawEnd(true);
  }, [beat, player.atEnd, trace, lesson.code]);

  const steps = trace?.steps ?? [];
  const step = steps[index];
  const prevStep = index > 0 ? steps[index - 1] : undefined;
  const stale = trace !== null && trace.code !== code;
  // Teacher notes match the lesson's own line numbers, so show them only for the lesson code.
  const note =
    watching && trace?.code === lesson.code && prevStep && prevStep.event !== "call"
      ? lesson.notes?.[prevStep.line]
      : undefined;

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    update(lesson.id, { predicted: i, predictedRight: i === lesson.predict.answer });
  };

  const answer = (q: number, i: number) => {
    if (answers[q] !== null) return;
    const nextAnswers = answers.map((a, j) => (j === q ? i : a));
    setAnswers(nextAnswers);
    if (nextAnswers.every((a) => a !== null)) {
      const right = nextAnswers.filter((a, j) => a === lesson.check[j].answer).length;
      update(lesson.id, { checkRight: right, checkTotal: lesson.check.length, done: true });
    }
  };

  const resetCode = () => {
    setCode(lesson.code);
    setTweakRun(null);
    void run(lesson.code).then(() => player.reset(0));
  };

  const level = LEVELS.find((l) => l.level === lesson.level);
  const inLevel = LESSONS.filter((l) => l.level === lesson.level);
  const posInLevel = inLevel.findIndex((l) => l.id === lesson.id);
  const start = levelStart(lesson.level, (id) => !!store[id]?.done) ?? lesson;
  const tweakMiss = tweakRun ? missOutcome(lesson.tweak.goal, tweakRun) : null;
  const tweakSame = tweakRun?.code === lesson.code;

  return (
    <div className="app">
      <TopBar current="learn" />

      <div className="shell">
      <CourseRail lang="python" here={{ kind: "lesson", id: lesson.id }} />
      <main className={`lesson-grid${storyOn ? " is-story" : ""}`} style={cols.style}>
        <header className="lesson-head">
          <div>
            <div className="crumbs">
              <a href={href.lang()}>Python</a> · <a href={href.lesson(start.id)}>Level {lesson.level}</a> · {level?.title} ·{" "}
              {lessonMinutes(lesson)} min
            </div>
            <h1>{lesson.title}</h1>
          </div>
          <nav className="lesson-steps" aria-label="Lessons of this level">
            {prevLesson ? (
              <a className="step-arrow" href={href.lesson(prevLesson.id)} title={`Previous: ${prevLesson.title}  (Alt+←)`}>
                ← Previous
              </a>
            ) : (
              <span className="step-arrow off">← Previous</span>
            )}
            <span className="step-where">
              Lesson {posInLevel + 1} of {inLevel.length}
              <span className="step-dots">
                {inLevel.map((l, i) => (
                  <a
                    key={l.id}
                    href={href.lesson(l.id)}
                    className={`step-dot${l.id === lesson.id ? " current" : ""}${store[l.id]?.done ? " done" : ""}`}
                    title={`${i + 1}. ${l.title}`}
                    aria-label={`Lesson ${i + 1}: ${l.title}`}
                    aria-current={l.id === lesson.id ? "page" : undefined}
                  >
                    {store[l.id]?.done ? "✓" : i + 1}
                  </a>
                ))}
              </span>
            </span>
            {next ? (
              <a className="step-arrow next" href={href.lesson(next.id)} title={`Next: ${next.title}  (Alt+→)`}>
                Next: {next.title} →
              </a>
            ) : (
              <span className="step-arrow off">Next →</span>
            )}
          </nav>
        </header>
        <section className={`lesson-panel${storyOn && trace ? " has-scenes" : ""}`} aria-label="Lesson" data-col="panel">
          <ol className="beats" aria-label="Lesson steps">
            {BEATS.map((name, i) => {
              // Hook, Predict and Watch are always open: the guess is optional. The end of the lesson
              // program opens Tweak: the other programs are optional.
              const locked = i > WATCH && i > reached && !(i === TWEAK && sawEnd);
              return (
                <li key={name}>
                  <button
                    className={`beat${i === beat ? " on" : ""}${i < reached || (i === reached && i !== beat) ? " seen" : ""}`}
                    onClick={() => go(i)}
                    disabled={locked}
                    aria-current={i === beat ? "step" : undefined}
                  >
                    <span className="beat-n">{i + 1}</span> {name}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="beat-body">
            {beat === HOOK && (
              <>
                <Prose text={lesson.hook} />
                <button className="primary" onClick={() => go(PREDICT)}>
                  Next: predict →
                </button>
              </>
            )}

            {beat === PREDICT && (
              <>
                <p className="lead">Read the code. Before you watch it run, make a prediction.</p>
                <ChoiceBox choice={lesson.predict} picked={picked} onPick={choose} reveal={false} />
                {picked === null && (
                  <button className="link-button skip-guess" onClick={() => go(WATCH)}>
                    Skip the guess and watch →
                  </button>
                )}
                {picked !== null && (
                  <>
                    <p className="muted">Your prediction is saved. Now watch the program to check it.</p>
                    <button className="primary" onClick={() => go(WATCH)}>
                      Watch it run →
                    </button>
                  </>
                )}
              </>
            )}

            {beat === WATCH && picked === null && prog === 0 && (
              <p className="guess-first">
                Guess first?{" "}
                <button className="link-button" onClick={() => go(PREDICT)}>
                  Predict the output
                </button>{" "}
                before you watch.
              </p>
            )}

            {beat === WATCH && programs.length > 1 && (
              <div className="programs" role="tablist" aria-label="Examples for this idea">
                {programs.map((p, i) => (
                  <button
                    key={p.kind}
                    role="tab"
                    aria-selected={i === prog}
                    className={`program-tab is-${p.kind}${i === prog ? " on" : ""}`}
                    onClick={() => i !== prog && showProgram(i)}
                    disabled={status !== "ready"}
                    title={p.title}
                  >
                    <span className="program-n">{i + 1}</span>
                    <span className="program-mark" aria-hidden="true">
                      {PROGRAM_TAB[p.kind][0]}
                    </span>{" "}
                    {PROGRAM_TAB[p.kind][1]}
                  </button>
                ))}
              </div>
            )}
            {beat === WATCH && prog > 0 && !fixing && (
              <div className={`program-intro is-${cur.kind}`}>
                <strong>{cur.title}.</strong> <Rich text={cur.intro} />
              </div>
            )}

            {storyOn && trace && (
              <>
                <ScenePanel
                  scenes={scenes}
                  starts={starts}
                  story={tale}
                  trace={trace}
                  index={index}
                  goals={cur.goals}
                  glossary={cur.glossary}
                  takeaways={cur.takeaways}
                  next={nextProgram ? undefined : next}
                  now={beats.length > 0 ? <OopNow trace={trace} index={index} beats={beats} /> : undefined}
                  cast={beats.length > 0 ? <Cast trace={trace} index={index} beats={beats} /> : undefined}
                  controls={<StoryControls story={tale} />}
                  foot={
                    cur.fix ? (
                      <button className="primary" onClick={() => setFixing(true)}>
                        Fix the bug →
                      </button>
                    ) : nextProgram ? (
                      <button className={prog > 0 || sawEnd ? "primary" : ""} onClick={() => showProgram(prog + 1)}>
                        Next: {PROGRAM_TAB[nextProgram.kind][1].toLowerCase()} →
                      </button>
                    ) : (
                      <button className={sawEnd ? "primary" : ""} onClick={() => go(TWEAK)}>
                        Next: change the code →
                      </button>
                    )
                  }
                >
                  {prog === 0 && sawEnd && picked !== null && (
<div className={`verdict ${picked === lesson.predict.answer ? "is-right" : "is-wrong"}`}>
                    <p>
                      <strong>{picked === lesson.predict.answer ? "Your prediction was correct." : "Not this time."}</strong>{" "}
                      You chose <Rich text={lesson.predict.options[picked]} />. The answer is{" "}
                      <Rich text={lesson.predict.options[lesson.predict.answer]} />.
                    </p>
                    <p>
                      <Rich text={lesson.predict.explain} />
                    </p>
                  </div>
)}
                </ScenePanel>
              </>
            )}

            {beat === WATCH && !story && !fixing && (
              <>
                <p className="lead">
                  Step with <kbd>→</kbd> or press <strong>Play</strong>. Read the text below the picture at each
                  step.
                </p>
                {sawEnd && picked !== null ? (
                  <div className={`verdict ${picked === lesson.predict.answer ? "is-right" : "is-wrong"}`}>
                    <p>
                      <strong>{picked === lesson.predict.answer ? "Your prediction was correct." : "Not this time."}</strong>{" "}
                      You chose <Rich text={lesson.predict.options[picked]} />. The answer is{" "}
                      <Rich text={lesson.predict.options[lesson.predict.answer]} />.
                    </p>
                    <p>
                      <Rich text={lesson.predict.explain} />
                    </p>
                  </div>
                ) : (
                  <p className="muted">Go to the last step to see if your prediction was correct.</p>
                )}
                <button className={sawEnd ? "primary" : ""} onClick={() => go(TWEAK)}>
                  Next: change the code →
                </button>
              </>
            )}

            {beat === WATCH && fixing && cur.fix && (
              <>
                <p className="lead">
                  <strong>Fix the bug.</strong> <Rich text={cur.fix.task} />
                </p>
                <p className="goal">
                  Goal: <Rich text={cur.fix.goalText} />
                </p>
                <p className="muted">Edit the code, then press Run (Ctrl+Enter). The picture shows YOUR program.</p>
                {fixRun && fixRun.code !== cur.code && (
                  <div className={`verdict ${fixMiss ? "is-wrong" : "is-right"}`} role="status">
                    {fixMiss ? (
                      <p>
                        <strong>Not yet.</strong> {fixMiss}
                      </p>
                    ) : (
                      <p>
                        <strong>Bug fixed.</strong> Step through your program to see the difference.
                      </p>
                    )}
                  </div>
                )}
                {cur.fix.hint && (
                  <details className="hint">
                    <summary>Hint</summary>
                    <p>
                      <Rich text={cur.fix.hint} />
                    </p>
                  </details>
                )}
                <details className="hint">
                  <summary>Show a solution</summary>
                  <pre className="solution">{cur.fix.solution}</pre>
                  <button onClick={() => setCode(cur.fix!.solution)}>Put it in the editor</button>
                </details>
                <div className="fix-actions">
                  <button onClick={() => showProgram(prog)}>← Back to the story</button>
                  {nextProgram ? (
                    <button className={fixDone ? "primary" : ""} onClick={() => showProgram(prog + 1)}>
                      Next: {PROGRAM_TAB[nextProgram.kind][1].toLowerCase()} →
                    </button>
                  ) : (
                    <button className={fixDone ? "primary" : ""} onClick={() => go(TWEAK)}>
                      Next: change the code →
                    </button>
                  )}
                </div>
              </>
            )}

            {beat === TWEAK && (
              <>
                <p className="lead">
                  <Rich text={lesson.tweak.task} />
                </p>
                <p className="goal">
                  Goal: <Rich text={lesson.tweak.goalText} />
                </p>
                <p className="muted">Edit the code, then press Run (Ctrl+Enter). The picture shows YOUR program.</p>
                {tweakRun && !tweakSame && (
                  <div className={`verdict ${tweakMiss ? "is-wrong" : "is-right"}`} role="status">
                    {tweakMiss ? (
                      <p>
                        <strong>Not yet.</strong> {tweakMiss}
                      </p>
                    ) : (
                      <p>
                        <strong>Goal met.</strong> Step through your program to see how it works.
                      </p>
                    )}
                  </div>
                )}
                {lesson.tweak.hint && (
                  <details className="hint">
                    <summary>Hint</summary>
                    <p>
                      <Rich text={lesson.tweak.hint} />
                    </p>
                  </details>
                )}
                <details className="hint">
                  <summary>Show a solution</summary>
                  <pre className="solution">{lesson.tweak.solution}</pre>
                  <button onClick={() => setCode(lesson.tweak.solution)}>Put it in the editor</button>
                </details>
                <button className={tweakRun && !tweakMiss && !tweakSame ? "primary" : ""} onClick={() => go(CHECK)}>
                  Next: check →
                </button>
              </>
            )}

            {beat === CHECK && (
              <>
                <p className="lead">Answer these questions to finish the lesson.</p>
                {lesson.check.map((c, q) => (
                  <ChoiceBox key={q} choice={c} picked={answers[q]} onPick={(i) => answer(q, i)} reveal />
                ))}
                {answers.every((a) => a !== null) && (
                  <div className="finish">
                    <p>
                      <strong>Lesson done.</strong>{" "}
                      {answers.filter((a, j) => a === lesson.check[j].answer).length} of {lesson.check.length} answers
                      correct.
                    </p>
                    {next ? (
                      <a className="button primary" href={href.lesson(next.id)}>
                        Next lesson: {next.title} →
                      </a>
                    ) : (
                      <a className="button primary" href={href.lang()}>
                        Back to the lesson list
                      </a>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="lesson-nav">
            {prevLesson ? <a href={href.lesson(prevLesson.id)}>← {prevLesson.title}</a> : <span />}
            {next && <a href={href.lesson(next.id)}>{next.title} →</a>}
          </div>
        </section>

        <Splitter col="panel" area="s2" set={cols.set} label="Resize the lesson panel" />
        <section className="left lesson-code" data-col="code">
          <div className="pane-head">
            <h2>
              {beat === WATCH && programs.length > 1
                ? `Example ${prog + 1} of ${programs.length}`
                : "Code"}
              {beat < TWEAK && !fixing ? " (read only)" : ""}
            </h2>
            <div className="head-actions">
              <a
                className="button try-play"
                href={href.play(`code=${encodeCode(code)}`)}
                target="_blank"
                rel="noopener"
                title="Open this code in the Playground in a new tab. Change it and run it there."
              >
                Playground ↗
              </a>
            {(beat === TWEAK || fixing) && (
              <>
                <button
                  onClick={fixing ? resetFix : resetCode}
                  disabled={fixing ? code === cur.code && trace?.code === cur.code : code === lesson.code && trace?.code === lesson.code}
                >
                  Reset
                </button>
                <button className="run" onClick={fixing ? runFix : runTweak} disabled={status !== "ready"} title="Run (Ctrl+Enter)">
                  ▶ Run
                </button>
              </>
            )}
            </div>
          </div>
          <CodePane
            code={code}
            onChange={setCode}
            readOnly={beat !== TWEAK && !fixing}
            marks={!watching || stale ? {} : codeMarks(trace, index)}
          />
          {stale && (beat === TWEAK || fixing) && <div className="note">The code changed. Press Run to watch it.</div>}
          {watching && <OutputBox trace={trace} index={index} />}
        </section>
        <Splitter col="code" area="s1" set={cols.set} label="Resize the code column" />

        <section className="right">
          {(runError || failure) && <div className="banner error">{runError ?? failure}</div>}
          {trace?.truncated && watching && (
            <div className="banner">
              The program ran more than {MAX_STEPS.toLocaleString()} steps. codeanima shows the first{" "}
              {MAX_STEPS.toLocaleString()}.
            </div>
          )}
          {watching && step && trace ? (
            <Stage
              trace={trace}
              index={index}
              step={step}
              prev={prevStep}
              inline={!lesson.cards}
              hovered={hovered}
              setHovered={setHovered}
              seek={player.seek}
              lens={lens}
              brief={storyOn && beats.length > 0}
              onLens={(l) => setLensPick({ scene: sceneIdx, lens: l })}
            />
          ) : (
            <div className="placeholder">
              {status === "loading"
                ? "Loading Python in your browser…"
                : watching
                  ? "Press Run to watch the program."
                  : "Press Play to watch the program run. Or make a prediction first."}
            </div>
          )}
        </section>
      </main>
      </div>

      <footer className="bottom">
        {storyOn ? (
          <SceneBar scenes={scenes} starts={starts} current={sceneIdx} onScene={tale.goScene} />
        ) : (
          <StepChanges trace={watching ? trace : null} index={index} note={note} />
        )}
        <Timeline
          index={index}
          count={trace ? player.count : 0}
          playing={storyOn ? tale.playing : player.playing}
          speed={player.speed}
          onSeek={seekNow}
          onTogglePlay={playNow}
          onSpeed={player.setSpeed}
        />
      </footer>
    </div>
  );
}

function ChoiceBox({
  choice,
  picked,
  onPick,
  reveal,
}: {
  choice: Choice;
  picked: number | null;
  onPick: (i: number) => void;
  /** Show right / wrong and the explanation at once (Check). Predict waits for Watch. */
  reveal: boolean;
}) {
  const answered = picked !== null;
  return (
    <fieldset className="choice">
      <legend>
        <Rich text={choice.question} />
      </legend>
      <div className="options">
        {choice.options.map((opt, i) => {
          let cls = "option";
          if (answered && i === picked) cls += " picked";
          if (answered && reveal && i === choice.answer) cls += " is-right";
          if (answered && reveal && i === picked && i !== choice.answer) cls += " is-wrong";
          return (
            <button key={i} className={cls} onClick={() => onPick(i)} disabled={answered} aria-pressed={i === picked}>
              <Rich text={opt} />
            </button>
          );
        })}
      </div>
      {answered && reveal && (
        <p className={`explain ${picked === choice.answer ? "is-right" : "is-wrong"}`}>
          <strong>{picked === choice.answer ? "Correct." : "Not quite."}</strong> <Rich text={choice.explain} />
        </p>
      )}
    </fieldset>
  );
}
