// The narrator. speak() tells a list of cues, one after the other:
//   - a cue that has a recording (public/voice/<key>.mp3, made by `make voice`) plays it:
//     the same warm voice on every computer;
//   - a cue with no recording (the story made from the learner's own code) goes to the
//     browser's voice (Web Speech API), with the most natural female English voice that
//     the system has;
//   - with the voice off, each cue waits for a reading time.
// onCue runs when a cue starts (guided mode moves the program to the line of the cue).
// done runs one time, after the last cue. stop() ends it all without done.
// A new speak() or stop() never cuts a sentence hard: a clip with little time left ends
// first, a longer one fades out, and a story that starts with the sentence that plays
// goes on from it.
import { useCallback, useEffect, useRef, useState } from "react";
import { cueText, toSpeech, voiceKey } from "../lessons/voice";
import type { Cue } from "../lessons/types";

const KEY = "codeanima-voice";
/** A short pause between two cues, as a person takes a breath. */
const GAP = 280;
/** A new story never cuts a sentence: with less than this left, the sentence ends first (ms). */
const FINISH = 4000;
/** Else the sentence fades out in this time (ms). */
const FADE = 250;

function readOn(): boolean {
  try {
    return localStorage.getItem(KEY) === "on";
  } catch {
    return false;
  }
}

/** About how long a person needs to read the text, in ms. */
export function readingTime(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2200, words * 320);
}

// ------------------------------------------------------------------ the recordings

let clips: Promise<Set<string>> | null = null;
function recorded(): Promise<Set<string>> {
  clips ??= fetch(`${import.meta.env.BASE_URL}voice/index.json`)
    .then((r) => (r.ok ? r.json() : { clips: [] }))
    .then((j: { clips?: string[] }) => new Set(j.clips ?? []))
    .catch(() => new Set<string>());
  return clips;
}

// ------------------------------------------------------------------ the browser voice

const FEMALE = /aria|jenny|sonia|libby|michelle|emma|ava|allison|samantha|karen|moira|serena|victoria|tessa|fiona|susan|zira|hazel|joanna|salli|kimberly|ivy|kendra|natasha|clara|female/i;
const MALE = /\b(david|mark|daniel|alex|fred|guy|george|ryan|james|tom|aaron|arthur|oliver|male)\b/i;

/** The best voice of the system for the narrator: English, female, natural. */
export function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  let best: SpeechSynthesisVoice | undefined;
  let top = -Infinity;
  for (const v of voices) {
    if (!/^en/i.test(v.lang)) continue;
    let score = 0;
    if (/natural|neural|online|premium|enhanced/i.test(v.name)) score += 4;
    if (FEMALE.test(v.name)) score += 3;
    if (/google (uk|us) english/i.test(v.name)) score += /female|uk/i.test(v.name) ? 3 : 1;
    if (MALE.test(v.name) && !/female/i.test(v.name)) score -= 6;
    if (/^en[-_](us|gb)/i.test(v.lang)) score += 1;
    if (v.localService === false) score += 1;
    if (score > top) {
      top = score;
      best = v;
    }
  }
  return best;
}

// ------------------------------------------------------------------ the hook

const synth = (): SpeechSynthesis | null => (typeof window !== "undefined" && window.speechSynthesis ? window.speechSynthesis : null);

export function useNarrator() {
  const supported = typeof window !== "undefined" && (!!synth() || typeof Audio !== "undefined");
  const [voice, setVoiceState] = useState(() => supported && readOn());
  const timer = useRef<number | undefined>(undefined);
  const fading = useRef<number | undefined>(undefined);
  const token = useRef(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  /** The text of the clip that plays now. */
  const nowText = useRef<string | null>(null);
  const browserVoice = useRef<SpeechSynthesisVoice | undefined>(undefined);

  useEffect(() => {
    void recorded();
    const tts = synth();
    if (!tts) return;
    const choose = () => (browserVoice.current = pickVoice(tts.getVoices()));
    choose();
    tts.addEventListener?.("voiceschanged", choose);
    return () => tts.removeEventListener?.("voiceschanged", choose);
  }, []);

  /** The clip that plays now, if one plays. */
  const playing = () => {
    const a = audio.current;
    return a && !a.paused && !a.ended ? a : null;
  };

  /** A soft end: the volume goes down in FADE ms, then the clip stops. Never a hard cut. */
  const fadeOut = (a: HTMLAudioElement, then?: () => void) => {
    window.clearInterval(fading.current);
    const v0 = a.volume;
    const t0 = performance.now();
    fading.current = window.setInterval(() => {
      const k = (performance.now() - t0) / FADE;
      if (k < 1) {
        a.volume = v0 * (1 - k);
        return;
      }
      window.clearInterval(fading.current);
      a.pause();
      a.volume = 1;
      then?.();
    }, 25);
  };

  const stop = useCallback(() => {
    token.current++;
    window.clearTimeout(timer.current);
    const a = playing();
    if (a) {
      a.onended = a.onerror = null;
      fadeOut(a);
    }
    nowText.current = null;
    synth()?.cancel();
  }, []);

  const speak = useCallback(
    (what: string | Cue[], opts: { done?: () => void; onCue?: (cue: Cue, i: number) => void } | (() => void) = {}) => {
      const { done, onCue } = typeof opts === "function" ? { done: opts, onCue: undefined } : opts;
      const cues: Cue[] = typeof what === "string" ? [what] : what.filter((c) => cueText(c).trim());
      const prev = voice ? playing() : null;
      const prevText = nowText.current;
      token.current++;
      window.clearTimeout(timer.current);
      const mine = token.current;
      const alive = () => mine === token.current;

      const sayInBrowser = (text: string, next: () => void) => {
        if (!alive()) return;
        const tts = synth();
        if (!tts) {
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(next, readingTime(text));
          return;
        }
        const u = new SpeechSynthesisUtterance(toSpeech(text));
        if (browserVoice.current) u.voice = browserVoice.current;
        u.lang = browserVoice.current?.lang ?? "en-US";
        u.rate = 0.96;
        u.pitch = 1.04;
        u.onend = next;
        u.onerror = next;
        tts.speak(u);
      };

      const play = async (i: number) => {
        if (!alive()) return;
        if (i >= cues.length) {
          done?.();
          return;
        }
        const cue = cues[i];
        const text = cueText(cue);
        onCue?.(cue, i);
        let moved = false;
        const next = () => {
          if (moved || !alive()) return;
          moved = true;
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => void play(i + 1), GAP);
        };
        if (!voice) {
          timer.current = window.setTimeout(next, readingTime(text));
          return;
        }
        // A safety net: some systems never send "end".
        timer.current = window.setTimeout(next, readingTime(text) * 2 + 3000);
        const key = voiceKey(text);
        const has = (await recorded()).has(key);
        if (!alive()) return;
        if (has) {
          const a = (audio.current ??= new Audio());
          window.clearInterval(fading.current);
          a.volume = 1;
          a.onended = next;
          a.onerror = () => sayInBrowser(text, next);
          a.src = `${import.meta.env.BASE_URL}voice/${key}.mp3`;
          nowText.current = text;
          a.play().catch(() => sayInBrowser(text, next));
          return;
        }
        nowText.current = null;
        sayInBrowser(text, next);
      };

      // A clip still plays: never cut it in the middle of a word.
      if (prev) {
        prev.onerror = null;
        const after = (from: number) => () => {
          if (!alive()) return;
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => void play(from), GAP);
        };
        const left = (prev.duration - prev.currentTime) * 1000;
        if (prevText !== null && cues.length && cueText(cues[0]) === prevText) {
          // The new story starts with the sentence that plays: go on from there.
          onCue?.(cues[0], 0);
          prev.onended = after(1);
          timer.current = window.setTimeout(after(1), (Number.isFinite(left) ? left : 8000) + 1500);
        } else if (left <= FINISH) {
          // Almost done: let the sentence end.
          prev.onended = after(0);
          timer.current = window.setTimeout(after(0), left + 1500);
        } else {
          prev.onended = null;
          fadeOut(prev, () => void play(0));
        }
        return;
      }
      synth()?.cancel();
      void play(0);
    },
    [voice],
  );

  const setVoice = useCallback(
    (on: boolean) => {
      setVoiceState(on);
      if (!on) stop();
      try {
        localStorage.setItem(KEY, on ? "on" : "off");
      } catch {
        // The choice holds only for this page.
      }
    },
    [stop],
  );

  useEffect(() => stop, [stop]);
  return { supported, voice, setVoice, speak, stop };
}
