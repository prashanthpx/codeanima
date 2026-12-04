// The story of a run, shared by the lesson page and the playground:
//   - which scene holds the current step, and a jump to the start of a scene;
//   - "guess first" scenes: the scene asks a question, and its text shows after the answer;
//   - guided mode: tell a scene (aloud when the voice is on), play its steps, stop at the
//     next scene, and wait there for an answer when that scene asks a question;
//   - the narrator tells the spoken story of a scene (Scene.say), cue by cue. In guided mode
//     a cue with a line moves the program to that line, so the voice and the code go together;
//   - keys: Shift+→ / Shift+← scene, G guided, 1–4 answer the question of the scene.
import { useEffect, useRef, useState } from "react";
import { sceneIndexAt } from "../lessons/scenes";
import type { Cue, Scene } from "../lessons/types";
import { answerCues, askCues, cueLine, sceneCues, spokenFromCode } from "../lessons/voice";
import type { Trace } from "../trace/types";
import { useNarrator } from "./useNarrator";
import type { usePlayer } from "./usePlayer";

type Player = ReturnType<typeof usePlayer>;

/** The answer of a "guess first" scene: an option index, or "skip". */
export type Guess = number | "skip";

export function useStory({
  scenes,
  starts,
  player,
  active,
  trace,
}: {
  scenes: Scene[];
  starts: (number | null)[];
  player: Player;
  /** The run: a cue with a line looks for that line in the steps of its scene. */
  trace: Trace | null;
  /** The story is on the screen (the keys and the voice work only then). */
  active: boolean;
}) {
  const { index } = player;
  const sceneIdx = active ? sceneIndexAt(starts, index) : 0;
  const narrator = useNarrator();
  const [guided, setGuided] = useState(false);
  const [guesses, setGuesses] = useState<Record<number, Guess>>({});
  const narrated = useRef(-1);
  const askedAloud = useRef(-1);

  // A new set of scenes (another program) starts with no answers.
  useEffect(() => {
    setGuesses({});
    narrated.current = -1;
    askedAloud.current = -1;
  }, [scenes]);

  const pending = (i: number) => !!scenes[i]?.ask && guesses[i] === undefined;

  const goScene = (i: number) => {
    setGuided(false);
    narrator.stop();
    const at = starts[Math.max(0, Math.min(scenes.length - 1, i))];
    if (at !== null && at !== undefined) player.seek(at);
  };

  const toggleGuided = () => {
    if (guided) {
      setGuided(false);
      narrator.stop();
      if (player.playing) player.togglePlay();
      return;
    }
    narrated.current = -1;
    askedAloud.current = -1;
    if (player.atEnd) player.reset(0);
    else if (player.playing) player.togglePlay();
    setGuided(true);
  };

  const guess = (scene: number, g: Guess) => {
    if (guesses[scene] !== undefined) return;
    setGuesses((all) => ({ ...all, [scene]: g }));
  };

  /** The words for the narrator: the answer of the question first, then the scene. */
  const tell = (i: number): Cue[] => {
    const s = scenes[i];
    if (!s) return [];
    const g = guesses[i];
    // With the voice off, the learner reads the panel: wait for the time to read it.
    if (!narrator.voice) return [spokenFromCode(`${s.title}. ${s.body}`)];
    return [...(g !== undefined ? answerCues(s, g) : []), ...sceneCues(s)];
  };

  // Guided mode: a cue with a line moves the program to the next step of this scene on
  // that line. The voice says "look at line 9", and line 9 lights up.
  const at = useRef(index);
  at.current = index;
  const follow = (scene: number) => (cue: Cue) => {
    const line = cueLine(cue);
    if (line === undefined || !trace) return;
    const nextStart = starts.slice(scene + 1).find((x) => x !== null && x !== undefined);
    const end = (nextStart ?? trace.steps.length) - 1;
    for (let j = Math.max(at.current, starts[scene] ?? 0); j <= end; j++) {
      if (trace.steps[j].line === line) {
        if (j !== at.current) player.seek(j);
        return;
      }
    }
  };

  // Guided mode.
  useEffect(() => {
    if (!guided || !active) return;
    if (player.playing) {
      // seek() pauses in place. togglePlay() at the last step would start again from step 1.
      if (starts[sceneIdx] === index && narrated.current !== sceneIdx) player.seek(index);
      return;
    }
    if (narrated.current === sceneIdx) return;
    if (pending(sceneIdx)) {
      // Wait for the answer. Read the question one time.
      if (askedAloud.current !== sceneIdx) {
        askedAloud.current = sceneIdx;
        narrator.speak(askCues(scenes[sceneIdx]));
      }
      return;
    }
    narrated.current = sceneIdx;
    narrator.speak(tell(sceneIdx), {
      onCue: follow(sceneIdx),
      done: () => {
        if (at.current >= (trace?.steps.length ?? 1) - 1) setGuided(false);
        else player.togglePlay();
      },
    });
    // tell and pending read scenes and guesses, which are in the list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guided, active, player.playing, index, sceneIdx, starts, player.atEnd, guesses]);

  // Read aloud without guided mode: tell each new scene (or its question) when the learner reaches it.
  const told = useRef("");
  useEffect(() => {
    if (!active || guided || !narrator.voice) return;
    const key = `${sceneIdx}:${pending(sceneIdx) ? "ask" : "body"}`;
    if (told.current === key) return;
    told.current = key;
    narrator.speak(pending(sceneIdx) ? askCues(scenes[sceneIdx]) : tell(sceneIdx));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, guided, narrator.voice, sceneIdx, guesses]);

  // When the story leaves the screen, it stops.
  useEffect(() => {
    if (!active) {
      setGuided(false);
      narrator.stop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(".cm-editor, input, textarea, select, [role=separator]")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const ask = pending(sceneIdx) ? scenes[sceneIdx].ask : undefined;
      const n = Number(e.key);
      if (e.shiftKey && e.key === "ArrowRight") goScene(sceneIdx + 1);
      else if (e.shiftKey && e.key === "ArrowLeft") goScene(sceneIdx - 1);
      else if (e.key === "g" || e.key === "G") toggleGuided();
      else if (ask && n >= 1 && n <= ask.options.length) guess(sceneIdx, n - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const asked = scenes.filter((s) => s.ask).length;
  const right = scenes.filter((s, i) => s.ask && guesses[i] === s.ask.answer).length;
  const answered = scenes.filter((s, i) => s.ask && typeof guesses[i] === "number").length;

  return {
    sceneIdx,
    goScene,
    guided,
    toggleGuided,
    narrator,
    guesses,
    guess,
    pending,
    score: { asked, answered, right },
  };
}

export type Story = ReturnType<typeof useStory>;
