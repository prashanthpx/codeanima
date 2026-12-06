// The story of a run, shared by the lesson page and the playground:
//   - which scene holds the current step, and a jump to the start of a scene;
//   - "guess first" scenes: the scene asks a question, and its text shows after the answer;
//   - guided mode: tell a scene (aloud when the voice is on), play its steps, stop at the
//     next scene, and wait there for an answer when that scene asks a question;
//   - the narrator tells the spoken story of a scene (Scene.say), cue by cue. In guided mode
//     a cue with a line moves the program to that line, so the voice and the code go together;
//   - the voice never talks over a still program: Read aloud on starts guided mode, and
//     Stop (the guide button, Pause, Space, or Read aloud off) stops the voice and the steps;
//   - keys: Shift+→ / Shift+← scene, G guided, 1–4 answer the question of the scene.
import { useEffect, useRef, useState } from "react";
import { sceneIndexAt } from "../lessons/scenes";
import type { Cue, Scene } from "../lessons/types";
import { answerCues, askCues, cueLine, sceneCues, spokenFromCode } from "../lessons/voice";
import type { Trace } from "../trace/types";
import { useNarrator } from "./useNarrator";
import type { usePlayer } from "./usePlayer";

type Player = ReturnType<typeof usePlayer>;

/** Guided mode with the voice: the time for one step, in ms. */
const WALK = 450;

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
    stopWalk();
    cueAt.current = null;
    narrator.stop();
    const at = starts[Math.max(0, Math.min(scenes.length - 1, i))];
    if (at !== null && at !== undefined) player.seek(at);
  };

  const toggleGuided = () => {
    if (guided) {
      setGuided(false);
      stopWalk();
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

  /** Read aloud: the voice and the program go together. On starts guided mode; off stops both. */
  const setReadAloud = (on: boolean) => {
    narrator.setVoice(on);
    if (on && !guided) {
      cueAt.current = null;
      narrated.current = -1;
      askedAloud.current = -1;
      if (player.atEnd) player.reset(0);
      else if (player.playing) player.seek(index);
      setGuided(true);
    } else if (!on && guided) toggleGuided();
  };

  /** The Play / Pause button of the timeline: in guided mode it is a Stop for the voice and the steps. */
  const playing = player.playing || guided;
  const togglePlay = () => (guided ? toggleGuided() : player.togglePlay());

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

  // Guided mode with the voice: the program walks with the voice, one step at a time.
  //   - a cue with a line walks to the next step of this scene on that line: the voice says
  //     "look at line 9", and the program goes there, step by step (no jump);
  //   - after the last cue, the rest of the scene walks at the same pace, and the next scene
  //     starts. So there is no long silence, and no step is skipped.
  const at = useRef(index);
  at.current = index;
  const walker = useRef<number | undefined>(undefined);
  const stopWalk = () => window.clearInterval(walker.current);
  const walkTo = (to: number, then?: () => void) => {
    stopWalk();
    let cur = at.current;
    if (cur >= to) {
      then?.();
      return;
    }
    // The first step comes at once, so the code moves when the voice starts the cue.
    const one = () => {
      cur = Math.max(cur, at.current) + 1;
      at.current = cur;
      player.seek(cur);
      if (cur >= to) {
        stopWalk();
        then?.();
        return true;
      }
      return false;
    };
    if (!one()) walker.current = window.setInterval(one, WALK);
  };
  const sceneEnd = (scene: number) => {
    const nextStart = starts.slice(scene + 1).find((x) => x !== null && x !== undefined);
    return { nextStart, end: (nextStart ?? trace?.steps.length ?? 1) - 1 };
  };
  const follow = (scene: number) => (cue: Cue, i: number) => {
    cueAt.current = { scene, i };
    const line = cueLine(cue);
    if (line === undefined || !trace) return;
    const { end } = sceneEnd(scene);
    for (let j = Math.max(at.current, starts[scene] ?? 0); j <= end; j++) {
      if (trace.steps[j].line === line) return walkTo(j);
    }
  };
  /** The cue that the voice tells now, in manual mode too: guided mode goes on from it. */
  const cueAt = useRef<{ scene: number; i: number } | null>(null);

  // Guided mode.
  useEffect(() => {
    if (!guided || !active) return;
    if (player.playing && narrator.voice) {
      // Space (or a Play button) during the guided voice: stop the voice and the steps.
      setGuided(false);
      stopWalk();
      narrator.stop();
      player.togglePlay();
      return;
    }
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
    const cues = tell(sceneIdx);
    // The voice already tells this scene (Read aloud): go on from the sentence that plays.
    const from = cueAt.current?.scene === sceneIdx && narrator.voice ? Math.min(cueAt.current.i, cues.length - 1) : 0;
    narrator.speak(cues.slice(from), {
      onCue: (cue, i) => follow(sceneIdx)(cue, i + from),
      done: () => {
        cueAt.current = null;
        const { nextStart, end } = sceneEnd(sceneIdx);
        if (!narrator.voice) {
          if (at.current >= (trace?.steps.length ?? 1) - 1) setGuided(false);
          else player.togglePlay();
          return;
        }
        walkTo(nextStart ?? end, () => {
          if (nextStart === undefined) setGuided(false);
        });
      },
    });
    // tell and pending read scenes and guesses, which are in the list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guided, active, player.playing, index, sceneIdx, starts, player.atEnd, guesses]);

  // Guided mode ends (the last step, a click, a scene jump): the walk ends too.
  useEffect(() => {
    if (!guided) stopWalk();
  }, [guided]);

  // With the voice on, Play is guided mode: the program waits for the voice at each scene,
  // so a new scene never cuts the voice in the middle of a sentence.
  useEffect(() => {
    if (!active || guided || !narrator.voice || !player.playing) return;
    player.seek(index);
    narrated.current = -1;
    askedAloud.current = -1;
    setGuided(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, guided, narrator.voice, player.playing]);

  // When the story leaves the screen, it stops.
  useEffect(() => {
    if (!active) {
      setGuided(false);
      narrator.stop();
    }
    return stopWalk;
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
    setReadAloud,
    playing,
    togglePlay,
    guesses,
    guess,
    pending,
    score: { asked, answered, right },
  };
}

export type Story = ReturnType<typeof useStory>;
