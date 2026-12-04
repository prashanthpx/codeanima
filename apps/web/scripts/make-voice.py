"""Record the spoken stories with Kokoro. Run by `make voice` in the tts container.

Reads voice-lines.json (made by scripts/voice-lines.mjs), records each text that has
no clip yet as public/voice/<key>.mp3, removes the clips that no text uses, and writes
public/voice/index.json: the list of keys that the page can play.
Usage: python scripts/make-voice.py [--only KEY ...] [--sample VOICE TEXT OUT]
"""
import json
import os
import subprocess
import sys
import tempfile

import soundfile as sf
from kokoro_onnx import Kokoro

OUT = "public/voice"


def record(kokoro, text, voice, speed, path):
    samples, rate = kokoro.create(text, voice=voice, speed=speed, lang="en-us")
    with tempfile.NamedTemporaryFile(suffix=".wav") as wav:
        sf.write(wav.name, samples, rate)
        # Mono, 48 kbit/s: a clear voice at about 6 kB a second. A short fade-in removes a click.
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-i", wav.name, "-af", "afade=t=in:d=0.03",
             "-ac", "1", "-ar", "24000", "-b:a", "48k", path],
            check=True,
        )


def main():
    kokoro = Kokoro("/models/kokoro-v1.0.onnx", "/models/voices-v1.0.bin")
    if len(sys.argv) == 5 and sys.argv[1] == "--sample":
        record(kokoro, sys.argv[3], sys.argv[2], 0.94, sys.argv[4])
        return
    spec = json.load(open("voice-lines.json"))
    voice, speed, lines = spec["voice"], spec["speed"], spec["lines"]
    os.makedirs(OUT, exist_ok=True)
    keys = {l["key"] for l in lines}
    made = 0
    for i, line in enumerate(lines):
        path = f"{OUT}/{line['key']}.mp3"
        if os.path.exists(path):
            continue
        record(kokoro, line["text"], voice, speed, path)
        made += 1
        print(f"[{i + 1}/{len(lines)}] {line['text'][:70]}", flush=True)
    removed = 0
    for name in os.listdir(OUT):
        if name.endswith(".mp3") and name[:-4] not in keys:
            os.remove(f"{OUT}/{name}")
            removed += 1
    json.dump({"voice": voice, "clips": sorted(keys)}, open(f"{OUT}/index.json", "w"), indent=0)
    size = sum(os.path.getsize(f"{OUT}/{n}") for n in os.listdir(OUT)) // 1024
    print(f"voice {voice}: {len(keys)} clips ({made} new, {removed} removed), {size} kB")


if __name__ == "__main__":
    main()
