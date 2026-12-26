// The list of texts for `make voice`: every spoken text of the written stories, with its key.
// Writes voice-lines.json (not in git). The tts container records the missing clips.
import { writeFileSync } from "node:fs";
import { EXAMPLES } from "../src/examples.ts";
import { LESSONS } from "../src/lessons/index.ts";
import { lessonStories } from "../src/lessons/types.ts";
import { recordedTexts, toSpeech, VOICE, VOICE_SPEED, voiceKey } from "../src/lessons/voice.ts";

const stories = [...LESSONS.flatMap(lessonStories), ...EXAMPLES.filter((e) => e.story).map((e) => e.story.scenes)];
const lines = recordedTexts(stories).map((text) => ({ key: voiceKey(text), text: toSpeech(text) }));
writeFileSync("voice-lines.json", JSON.stringify({ voice: VOICE, speed: VOICE_SPEED, lines }, null, 1));
console.log(`${lines.length} spoken texts for the voice ${VOICE}`);
