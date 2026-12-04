// The story of a lesson run: the scene card in the explain panel and the scene bar
// above the timeline. The scenes are written in the lesson data (lessons/types.ts).
import type { ReactNode } from "react";
import type { Choice, Glossary, Lesson, Scene, SceneTag } from "../lessons/types";
import { changesAt, type Change } from "../trace/changes";
import type { Trace } from "../trace/types";
import { href } from "../router";
import { Prose, Rich } from "../viz/parts";
import type { Guess, Story } from "../viz/useStory";

const TAG_TEXT: Record<SceneTag, string> = {
  setup: "Setup",
  concept: "Concept",
  flow: "Flow",
  surprise: "Surprise",
  result: "Result",
};

/** The changes from the start of the scene up to this step, without repeats. */
function sceneChanges(trace: Trace, from: number, to: number): Change[] {
  const out: Change[] = [];
  const seen = new Set<string>();
  for (let i = Math.max(1, from); i <= to; i++) {
    for (const c of changesAt(trace, i)) {
      const key = c.mark + c.text;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(c);
    }
  }
  return out.slice(-6);
}

export function ChangeList({ changes, empty }: { changes: Change[]; empty: string }) {
  if (changes.length === 0) return <span className="muted">{empty}</span>;
  return (
    <ul>
      {changes.map((c, i) => (
        <li key={i} className={`chg chg-${c.mark === "+" ? "add" : c.mark === "~" ? "mod" : c.mark === "!" ? "err" : "del"}`}>
          <span className="chg-mark" aria-hidden="true">
            {c.mark}
          </span>
          <span>
            <Rich text={c.text} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function AskBox({ ask, guess, onGuess }: { ask: Choice; guess: Guess | undefined; onGuess: (g: Guess) => void }) {
  const answered = typeof guess === "number";
  return (
    <div className={`scene-ask${guess === undefined ? " open" : ""}`}>
      <h3>
        <span aria-hidden="true">?</span> Guess first
      </h3>
      <p className="ask-q">
        <Rich text={ask.question} />
      </p>
      <div className="options">
        {ask.options.map((opt, i) => {
          let cls = "option";
          if (answered && i === guess) cls += " picked";
          if (guess !== undefined && i === ask.answer) cls += " is-right";
          if (answered && i === guess && i !== ask.answer) cls += " is-wrong";
          return (
            <button key={i} className={cls} onClick={() => onGuess(i)} disabled={guess !== undefined} aria-pressed={i === guess}>
              <kbd>{i + 1}</kbd>
              <span>
                <Rich text={opt} />
              </span>
            </button>
          );
        })}
      </div>
      {guess === undefined ? (
        <button className="ask-skip" onClick={() => onGuess("skip")}>
          Show me without a guess
        </button>
      ) : (
        <p className={`explain ${guess === ask.answer ? "is-right" : answered ? "is-wrong" : ""}`}>
          {answered && <strong>{guess === ask.answer ? "Correct. " : "Not quite. "}</strong>}
          <Rich text={ask.explain} />
        </p>
      )}
    </div>
  );
}

export function ScenePanel(props: {
  scenes: Scene[];
  starts: (number | null)[];
  story: Story;
  trace: Trace;
  index: number;
  /** Scene 1: "In this lesson you will…". */
  goals?: string[];
  /** Scene 1: the words of the story and the Python words. */
  glossary?: Glossary;
  /** The last scene: "What you can now explain". */
  takeaways?: string[];
  /** The last scene: a link to the next lesson. */
  next?: Lesson;
  /** Live cards under the text, for example the OOP cards (OopLive.tsx). */
  live?: ReactNode;
  /** The guided-mode and read-aloud buttons. */
  controls: ReactNode;
  /** The prediction verdict, after the last step. */
  children?: ReactNode;
}) {
  const { scenes, starts, story, trace, index, goals, glossary, takeaways, next, live, controls, children } = props;
  const current = story.sceneIdx;
  const scene = scenes[current];
  const from = starts[current] ?? 0;
  const last = current === scenes.length - 1;
  const hidden = story.pending(current);
  const { asked, answered, right } = story.score;
  return (
    <div className="scene" aria-live="polite">
      <div className="scene-head">
        <span className={`scene-tag tag-${scene.tag}`}>{TAG_TEXT[scene.tag]}</span>
        <span className="scene-count">
          {asked > 0 && answered > 0 && (
            <span className="scene-score" title="Your guesses in this story: right / answered">
              {right}/{answered} guesses right ·{" "}
            </span>
          )}
          Scene {current + 1} / {scenes.length}
        </span>
      </div>
      <h2 key={`t${current}`} className="scene-title">
        <Rich text={scene.title} />
      </h2>
      {scene.ask && <AskBox key={`a${current}`} ask={scene.ask} guess={story.guesses[current]} onGuess={(g) => story.guess(current, g)} />}
      {!hidden && (
        <>
          <div key={`b${current}`} className="scene-body">
            <Prose text={scene.body} />
          </div>
          {scene.python && (
            <div className="scene-python">
              <h3>In Python terms</h3>
              <p>
                <Rich text={scene.python} />
              </p>
            </div>
          )}
        </>
      )}
      {live}
      {current === 0 && goals && (
        <div className="scene-goals">
          <h3>In this lesson you will</h3>
          <ol>
            {goals.map((g) => (
              <li key={g}>
                <Rich text={g} />
              </li>
            ))}
          </ol>
        </div>
      )}
      {current === 0 && glossary && (
        <div className="scene-glossary">
          <h3>The words of this story</h3>
          <dl>
            {glossary.map(([word, py]) => (
              <div key={word}>
                <dt>
                  <Rich text={word} />
                </dt>
                <dd>
                  <Rich text={py} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {scene.key && !hidden && (
        <div className="scene-key">
          <h3>
            <span aria-hidden="true">◆</span> Key idea
          </h3>
          <p>
            <Rich text={scene.key} />
          </p>
        </div>
      )}
      {last && takeaways && (
        <div className="scene-takeaways">
          <h3>What you can now explain</h3>
          <ul>
            {takeaways.map((t) => (
              <li key={t}>
                <span aria-hidden="true">✓</span>
                <span>
                  <Rich text={t} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {last && next && (
        <a className="scene-next" href={href.lesson(next.id)}>
          <span className="scene-next-tag">Up next</span>
          <strong>{next.title}</strong>
          <span>
            <Rich text={next.summary} />
          </span>
        </a>
      )}
      {children}
      <div className="changes scene-changes" aria-label="What changed in this scene">
        <h3>What changed in this scene</h3>
        <ChangeList changes={sceneChanges(trace, from, index)} empty="No change in memory yet." />
      </div>
      <div className="scene-nav">
        <button onClick={() => story.goScene(current - 1)} disabled={current === 0}>
          ← Previous
        </button>
        <button className="primary" onClick={() => story.goScene(current + 1)} disabled={last}>
          Next scene →
        </button>
      </div>
      <div className="scene-controls">{controls}</div>
      <p className="scene-keys muted">
        <kbd>→</kbd> step · <kbd>Shift</kbd>+<kbd>→</kbd> scene · <kbd>G</kbd> guided
        {scene.ask && hidden ? (
          <>
            {" "}
            · <kbd>1</kbd>–<kbd>{scene.ask.options.length}</kbd> answer
          </>
        ) : null}
      </p>
    </div>
  );
}

/** The guided-mode button and the read-aloud switch. */
export function StoryControls({ story }: { story: Story }) {
  return (
    <>
      <button className={story.guided ? "on" : ""} onClick={story.toggleGuided} aria-pressed={story.guided}>
        {story.guided ? "❚❚ Stop guide" : "▶ Guided"}
      </button>
      {story.narrator.supported && (
        <label className="toggle">
          <input type="checkbox" checked={story.narrator.voice} onChange={(e) => story.narrator.setVoice(e.target.checked)} />
          Read aloud
        </label>
      )}
    </>
  );
}

/** The named scenes above the step slider. A click goes to the start of a scene. */
export function SceneBar({
  scenes,
  starts,
  current,
  onScene,
}: {
  scenes: Scene[];
  starts: (number | null)[];
  current: number;
  onScene: (scene: number) => void;
}) {
  return (
    <ol className="scene-bar" aria-label="Scenes">
      {scenes.map((s, i) => (
        <li key={i} className={`${i < current ? "past" : ""}${i === current ? " on" : ""}`}>
          <button
            onClick={() => onScene(i)}
            disabled={starts[i] === null}
            aria-current={i === current ? "step" : undefined}
            title={s.title.replace(/`/g, "")}
          >
            <span className={`scene-dot${s.ask ? " has-ask" : ""}`}>{i < current ? "✓" : s.ask ? "?" : i + 1}</span>
            <span className="scene-label">{s.label}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
