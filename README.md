# codeanima — see your code run

codeanima animates real programs, step by step. Python works today; Go is planned (it shows
grayed out on the landing page and in the course tree).

- **Landing page** (`#/`): what codeanima is, a live demo that plays by itself (the
  inheritance example in the 3D concept view), a course search, the course in numbers, one
  card for each language, and one card for each level with its lessons.
- **Learn** (`#/python`): lessons in 5 beats — Hook, Predict, Watch, Tweak, Check. 23 lessons in
  Levels 1–5 now. Watch can be told as a **story**: 3 to 8 written scenes (a tag, a title,
  short text, a key idea, "what changed in this scene" and "up next"), a named scene bar above
  the step slider, and **Guided** mode (`G`), which tells a scene, plays its steps and stops at
  the next scene. **Read aloud** turns on the narrator (key `codeanima-voice`). The narrator
  does not read the panel: each scene has a **spoken story** (`say`), told to the listener,
  that points at the code and the stage. In guided mode a cue with a line (`[9, "Look at
  line nine…"]`) moves the program to that line when the voice starts it, so the voice and
  the highlighted line go together. The program walks to that line one step at a time (no
  jump), and after the last cue the rest of the scene walks at the same pace (0.45 s a step).
  The voice never cuts a sentence hard: a sentence with less than 4 s left ends first, a
  longer one fades out. The voice never talks over a still program: turning on Read aloud starts
  guided mode from the current scene, and with Read aloud on, **Play** is guided mode too.
  **Stop guide**, **Pause** (or Space) and Read aloud off stop the voice and the steps
  together. (`research/voice-timeline.mjs` logs each clip and step with real
  audio, to check this.) The voice is recorded with **Kokoro** (`af_heart`, a warm
  female voice; offline, in a container) by `make voice`, so it sounds the same on every
  computer. Text with no recording (a story made from the learner's own code) goes to the
  browser's most natural female English voice. A scene can also:
  - **guess first** (`ask`): the scene shows a question and hides its text until the learner
    answers (a click, or the keys `1`–`4`) or skips. Guided mode waits for the answer. The panel
    counts the right guesses, and the scene bar marks these scenes with `?`;
  - give the exact Python words (`python`, "In Python terms");
  - switch the stage to the Concept or the Memory view (`lens`).

  A lesson can list the words of its story (`glossary`, in scene 1) and what the learner can
  now explain (`takeaways`, in the last scene). Scenes are written for `two-names-one-list`,
  `shallow-and-deep-copy`, `recursion` and the 5 lessons of Level 5. The other lessons use the
  step text.
- **Level 5, Objects and classes**: blueprints and objects, inheritance and the search ladder,
  contracts and `super()`, polymorphism, and the shared class attribute. One set of story words
  for all of OOP: a class is a **blueprint**, an object is **built** from it, a method call is a
  **message**, `self` is the object that got the message, and Python finds a method with a
  **search ladder** up the family tree. For code with classes, the explain panel has two live
  cards (`components/OopLive.tsx`), made from the trace:
  - **Python, right now**: the current OOP moment in plain words. For a message, it shows the
    ladder: each class that Python asks, ✗ or ✓, up to the class that has the method
    (`super()` shows the skipped class). For a new object, it shows where `__init__` comes from.
  - **On the stage**: the blueprints (with "is a") and the objects with their name tags.
- **A still page and a live dock** (`components/Story.tsx`): the scene panel has a still
  part and a live part. The text of the scene is a page that scrolls by itself, and it changes
  only at a new scene. Under it, the **dock** holds what changes at each step (**Right now**,
  **On the stage**, **Changes**, as tabs), at a fixed height. So a step never moves the text
  that the learner reads. While a question waits, the dock folds to one line: the question gets
  the room, and the live card cannot give the answer away. Drag the handle on top of the dock
  to make it taller or shorter (`↑` and `↓` also work; a double-click resets it; key
  `codeanima-dock`). From 821 px to 960 px wide the dock is to the right of the page.
- **Three texts, three jobs**: the caption under the animation tells **what** Python does at
  this step. The **Right now** card gives the detail (the search ladder). The story text tells
  **what to watch for and why**. While the story panel is open with the Right now card, the
  caption is one short line (`conceptCaption(…, brief)` in `trace/concept.ts`), for example
  "`self.speak()` → `Dog.speak` runs.", so the same sentence is not in two places. The
  scenes of a story made from the run have their own text; they do not copy the caption.
- **Playground** (`#/python/play`, also `?ex=<example id>`): paste any Python program and watch it run step by step:
  frames, objects, arrows from names to objects, and a plain-English caption for every
  step. Every example opens a **Story** panel on the right with its written story (with classes
  or not; the OOP tour has 10 scenes). The learner's own code with classes gets a story made
  from the run (`trace/autoStory.ts`). All other code gets a basic story made from the run
  (`trace/basicStory.ts`). **Both stories explain the Python ideas of the code**: the tracer
  finds them in the syntax tree (`concepts()` in `tracer.py`, field `concepts` of the trace),
  and `trace/concepts.ts` explains each one at the step where it first runs, with the names
  and values of the program: pytest (fixture, yield fixture, test, `assert`, `parametrize`,
  `pytest.raises`), functions (decorator, default and mutable default, `*args`, `lambda`,
  closure, recursion, generator, `global`, `nonlocal`), data (aliasing, `append` and other
  in-place changes, item assignment, `+=`, unpacking, slice, comprehension, f-string,
  `input`, `import`) and flow (`for` with the count of passes, `while`, `break`,
  `continue`, `if` with the branch taken, `try`, `raise`, `with`). Two ideas on one line share
  one scene. Between the ideas, the basic story also stops when a name gets a new list, dict,
  set or tuple (the first 3), at the first call of each function and what it returns, at the
  first output and the first exception, and it ends with a result scene (done, the error, or
  the step limit, with the pytest result). At most 12 scenes stay between the setup and the
  result; the OOP story gets at most 6 idea scenes. Each scene has a spoken text
  without code marks, so **Read aloud** works for all code (with the browser voice). `make
  lessons` checks the basic story of every example, every lesson and 6 more programs. The
  **Story** switch in the top bar closes it (key `codeanima-story`).
- **Your program stays in the browser**: the playground keeps the code in `localStorage` (key
  `codeanima-draft`), so a reload keeps it, and the address bar stays short. Only **Share**
  makes a link with the code (`?code=<base64>&step=N`). A shared link loads its code, then
  the address bar goes back to `#/python/play`.
- **Resizable columns**: drag the handle between the code and the stage, or between the stage
  and the panel. A focused handle also takes `←` and `→` (24 px), and Enter or a double-click
  resets it. The widths are kept in `localStorage` (key `codeanima-cols`). Below 961 px wide the
  panel goes above the code and the stage, and below 820 px the columns stack.
- **Course tree**: Language → Level → Lesson, then the Playground and its examples, with ✓ for
  a lesson that is done, "x/y complete" for each level, minutes for each lesson, a progress bar
  and a search box (`/`). It is an open column on the course page. On the lesson and playground
  pages it is open by default on a screen 1600 px or wider; on a smaller screen it is a 44 px
  rail (the stage keeps its width): ☰ or `[` opens it over the page, `/` opens it with the
  cursor in the search box, and **Pin** keeps it open as a column (kept in `localStorage`, key
  `codeanima-tree`).
- Old links (`#/learn/<id>`, `#/play`, `#code=…`) still work: they move to the `#/python/…` routes.

Python runs in the browser (Pyodide), so there is no server that executes code.

Design notes and the roadmap: [BRAINSTORM.md](BRAINSTORM.md).

## Build philosophy: everything in containers

The host needs only **Docker (with Compose v2)** and **make**. No Python, Node or
browsers on the host. Every tool runs in a container, and containers run as your
user, so the files they write in this folder belong to you. To move codeanima to another
machine, copy this folder (or clone it) and run `make setup`.

## Quick start

```sh
make setup     # build the dev images, install web dependencies (in a container)
make dev       # start the playground
```

Open `http://<this-host>:5173` (landing page), `#/python` (lessons) or `#/python/play` (playground). To use a different port: `CODEANIMA_PORT=5200 make dev`.

## Commands

| Command | What it does |
|---|---|
| `make setup` | Build the dev images and install web dependencies |
| `make dev` | Start the dev server (foreground). `make dev-bg` starts it in the background |
| `make stop` | Stop all codeanima containers |
| `make test` | Run the tracer tests (pytest, Python 3.12) |
| `make typecheck` | TypeScript check |
| `make build` | Production build into `apps/web/dist` |
| `make smoke` | Run the tracer inside real Pyodide (Node) |
| `make captions LESSON=<id>` | Print the caption of every step of a lesson (all lessons without `LESSON`) |
| `make voice` | Record the narrator's voice for the written stories into `apps/web/public/voice/` (only new or changed texts; the clips are in git). Set the voice in `apps/web/src/lessons/voice.ts` |
| `make lessons` | Run every lesson in Pyodide. Fails when a lesson answer, a tweak solution or a note line does not match what Python does |
| `make check` | `test` + `typecheck` + `build` + `smoke` + `lessons` |
| `make e2e` | Browser test in headless Chromium (Playwright container). Screenshots go to `apps/e2e/screenshots/` |
| `make trace FILE=x.py` | Print the trace JSON of a program |
| `make prod` / `make prod-down` | Build and run the production image (nginx) on port 8380 (`CODEANIMA_PROD_PORT` changes it) |
| `make shell-py` / `make shell-node` | Open a shell in a dev container |
| `make clean` | Remove `node_modules`, build output and copied assets |

## How it works

```
CodeMirror editor ──► Web Worker: Pyodide (CPython 3.12) + codeanima_tracer (sys.settrace)
                                   │ one step per line / call / return / exception
                                   ▼
                      trace JSON (frames, heap objects, output per step)
                                   │
                                   ▼
          React + SVG + Framer Motion: animate the difference between two steps
```

- The program runs to the end (or to the step limit) first. The trace is stored, so
  step back and the timeline slider are free.
- The same `codeanima_tracer` runs in CPython (tests, build-time traces) and in Pyodide.
- Captions are rule-based (from the trace diff), so they cannot invent behaviour.

## Layout

```
codeanima/
├── Makefile, compose.yaml     # every command runs in a container
├── docker/                    # dev images (Python, Node), production image (nginx)
├── packages/tracer/           # codeanima_tracer (Python) + pytest tests
└── apps/
    ├── web/                   # Vite + React + TypeScript app (lessons + playground)
    │   ├── public/pyodide-worker.js
    │   ├── scripts/           # sync-assets (Pyodide + tracer into public/), Pyodide smoke test
    │   └── src/
    │       ├── lessons/       # lesson data (one file per level), schema, outcome check
    │       ├── pages/         # Landing, Home (Python course), Lesson (5 beats), Playground
    │       ├── viz/           # player hook, shared view parts, share links
    │       ├── trace/         # types, worker client + runner context, captions, heap layout
    │       └── components/    # CodePane, MemoryView, Arrows, Timeline
    └── e2e/                   # Playwright browser smoke test
```

## Limits (current version)

| Limit | Value | Where |
|---|---|---|
| Steps per run | 5,000 | `MAX_STEPS` in `apps/web/src/App.tsx` |
| Heap objects per step | 400 (the rest show as `…`) | `MAX_HEAP_OBJECTS` in `tracer.py` |
| Items per container | 50 (the rest are counted) | `MAX_ITEMS` in `tracer.py` |
| Run time | 15 s, then the worker is stopped and restarted | `PyRunner.run` in `runner.ts` |

- Only the standard library is available in the playground. NumPy and other Pyodide
  packages are not loaded yet.
- `import pytest` gets a small pytest that is built into the tracer. After the program
  ends, the tracer calls each `test_*` function (and each `test_*` method of a `Test*`
  class) that the program did not call. It gives the fixtures to the test by parameter
  name. Fixtures, yield fixtures, `pytest.raises`, `pytest.approx`,
  `mark.parametrize`, `mark.skip`, `mark.skipif` and `mark.xfail` work. Each fixture
  and test step is animated, and the Output shows `PASSED` or `FAILED` for each test.
  Plugins, `conftest.py` and built-in fixtures such as `tmp_path` and `capsys` do not work.
- Threads are limited in Pyodide.
- Library code is not traced, but user callbacks from library code are (for example a
  `key=` lambda that `sorted` calls).
- The tracer keeps a reference to every object that it shows, so `id()` values stay
  unique in the trace. Objects that the program releases stay alive until the run
  ends. This can change behaviour only for code that uses `__del__` or `weakref`.

## Add a lesson

1. Add an object to a level file in `apps/web/src/lessons/` (`level1.ts` … `level5.ts`).
   The fields are documented in `apps/web/src/lessons/types.ts`.
2. Give `expect` (what the lesson code prints or raises) and a tweak `solution`.
3. Run `make lessons`. It runs the code and the solution in Pyodide and checks:
   - the code meets `expect`, and the solution meets the tweak `goal`;
   - the starter code does NOT already meet the goal;
   - every `notes` line runs, and every `answer` index is a real option;
   - every scene starts at a step (`after` = the line that has just run, `nth` = which run of
     that line, `0` = the first step, `"end"` = the last step), the scenes go forward, and
     there are 3 to 8 of them. The output shows the step where each scene starts. A scene
     question (`ask`) must be a valid choice, and `lens` is `"concept"` or `"memory"`.
     The written story of a playground example (`story` in `examples.ts`) gets the same
     checks, with up to 10 scenes.
   - every written scene has a spoken story (`say`; a question also needs `sayAsk` and
     `sayAnswer`). The spoken text has no code marks (no backticks, underscores, brackets or
     `a.b`), each cue has 60 words or fewer, a cue line runs in its scene in the order of
     the cues, at most 3 steps of a scene come after its last line cue (no long silence),
     and every spoken text has its recording (`make voice`).
   - uniform stories: every lesson and every example has a written story with the same parts
     as `classes-and-objects`: 2 or 3 `goals`, a `glossary`, scenes with `say`, 1 or more
     "guess first" scenes (`ask`), a last scene with the tag `result`, and `takeaways`.
     A program with no story fails the check.
   To find the steps, run `make captions LESSON=<id>` (or `EXAMPLE=<id>`): it prints every
   step with its event and line.
4. Run `make e2e` to check the lesson flow in a browser.

The order of the lessons is the order in `apps/web/src/lessons/index.ts`. Learner progress
is kept in the browser only (`localStorage`, key `codeanima.progress.v1`).

## Motion rules

The picture sits on a lit **stage**: a dark floor with two slow glows and a dot grid. A
**camera** centers the picture and scales it to fit (0.85x to 1.3x). The scale changes only
when the picture no longer fits, or when it could be 18% larger; then the stage crossfades.
A big picture (a long program) never gets smaller than 0.85x, so its text stays readable:
the stage scrolls in both directions instead, in all three views (Memory, Concept flat and
3D). After each step the stage follows the part that changed, when it is off the screen.
A long value in a slot (a big string) ends with "…"; the tooltip shows all of it.
`research/shot-big.mjs` and `research/scales.mjs` show the views of a long program and the
scale of each example.

**Long names** stay inside their boxes (`components/names.tsx`). In the Flat view and the
Story panel, a name wraps only between its word parts: the humps of CamelCase and the words
of snake_case (`EnvironmentVariable⏎ConfigurationProvider`). SVG text cannot wrap, so in 3D
a block name first gets a smaller font, then goes on two lines, then keeps its start and its
end (`Var…Provider`). A card row shares its room between the name and the value, so they
never overlap. A shortened name has the full name as its tooltip.
`research/shot-names.mjs` reports each name that runs past its box.

One motion engine (`apps/web/src/components/fx.ts`) and one motion language
(`apps/web/src/components/motion.ts`): things that travel take 600 ms with
`cubic-bezier(0.25, 1, 0.5, 1)`, text comes in over 360 ms, and a ring marks a new object
for 1.2 s. Only a single step forward animates; a jump (slider, Home, End, back) shows the
new state with a short fade and stops running effects. Autoplay holds each step 1.5 s at 1x.
`prefers-reduced-motion` turns the motion off.

| What happens in Python | What moves |
|---|---|
| Anything changes the layout | Every frame and card glides from its old place to its new place (FLIP) |
| A name points to a different object | The end of its arrow slides to the new object |
| A new name or a new arrow | The arrow grows out of its dot |
| A call | The new frame slides in; the argument values fly from the caller into it |
| A return | The return value flies back to the name that gets it; the frame fades out |
| `y = x` with a small value | The value flies from `x` to `y` (only if `x` is in the line that ran) |
| A list grows / a dict gets a key | The new cell grows in / the new row slides down |
| A slot or a value changes | The new value rolls in; a green highlight stays for the whole step |
| Nothing points to an object any more | Its card shrinks, blurs and fades |
| An error in a frame | The frame turns red and shakes |
| The next line changes | A band in the code pane slides to it |

On the stage: the counters (line, calls, stack depth, objects, output lines) at the top, and
the caption as a pill at the bottom. A new caption crossfades with the old one. The caption
also explains decisions, for example "`n < 0` → `-1 < 0` is True → run the `if` block".
Under the stage: the teacher note (in lessons) and the "What changed" list.

`make captions LESSON=<id>` prints the caption of every step of a lesson, for review.
`apps/e2e/research/filmstrip.mjs` films the motion of a program (frames at 60, 200, 400
and 900 ms after each step) into `apps/e2e/screenshots/film-<name>.png`.

## Classes and objects

- A class is one card: `class Dog(Animal)`, then one row for each method (`def speak(self)`). Methods do not get their own function cards. A method with defaults or a closure is the exception: it keeps a card, because its arrows matter.
- A subclass also lists the methods that it inherits, dimmed, with `from Animal`. A method that replaces a base method has the `overrides Animal` tag. A method marked with `@abstractmethod` has the `abstract` tag, and its class has the `abstract class` tag.
- Dashed amber arrows mean "is a": a class to its base class, and an object (`__class__`) to its class. When a step has more than 4 objects, the object arrows show only on hover.
- While a method runs, its row is lit. The caption says where Python found the method: in the class of the object, or in a base class.
- A class body runs in a dashed amber frame, `class Dog body`. Its names become the class attributes when the frame closes.
- Library values (`ABC`, `abstractmethod`, `print`) are small grey chips in their slot, not cards. The tracer hides the `_abc_*` bookkeeping of `abc.ABC`.

## Theme

Dark is the default. The moon/sun button in the top bar switches to light. The choice is kept in `localStorage` (`codeanima-theme`), and `index.html` applies it before the first paint. All colors are tokens in `styles.css`: `:root` is light, `:root[data-theme="dark"]` is dark.

The look (2026-12-02), inspired by designed-to-scale but with its own hues: dark is warm charcoal with cream text; light is warm paper. Accents are pastel: lavender (the accent), sage (changed), peach, sky. The UI font is JetBrains Mono and prose (captions, lesson text) is Inter; both come from npm (`@fontsource-variable/*`) and are bundled by Vite, so no font CDN is needed. Ligatures are off, so `<=` shows as two characters. In the 3D Concept view, blocks use six pastel hues (`.fam-0` to `.fam-5`, each with a deep `--edge` color).

**Dark grading** (2026-12-09, after the dark theme of designed-to-scale): in the dark theme a box keeps the hue that it has in the light theme, but its lightness is inverted. A 3D block gets a deep, muted gradient (about 30% saturation, 15-33% lightness, set as `--h<i>-t0` ... `--h<i>-s1` on `.i-scene`), a cream label, a weak sheen and an almost black shadow. In the Memory view a card gets `hsl(<hue> 30% 21%)` with an edge in the same hue and a hard drop shadow: lists are blue, dicts teal, functions pink, classes amber, objects and frames neutral. Pills, beat dots, idea ticks and ladder chips get deep fills with light marks. The light theme does not change. The cream text has a contrast of 7:1 or more on each fill (`research/contrast.mjs`); `research/shot-dark.mjs` takes a dark screenshot of each example.

## Concept view (OOP)

For code with classes, the stage has a `Concept | Memory` switch. Concept shows what the code is trying to achieve; Memory shows how Python runs it. Both show the same step. Design: OOP_CONCEPT_VIEW.md.

- Classes are blueprint tiles in a family tree ("is a" edges). Abstract classes are dashed contracts with empty slots. A tall tree (3 levels or more) puts the objects to the right of it.
- Objects stand on the floor, "built from" their blueprint, with name tags (`self` while a method runs). `_private` names sit in an "inside" box.
- A method call sends a message token: into the object, up the tree, to the class that answers. A dot loops along that path while the method runs.
- The story timeline (top) lists the beats of the program; a click jumps to one. The ideas checklist ticks each idea when the run reaches it. The caption has an idea tag (Inheritance, Polymorphism, ...).
- Everything comes from the trace (`trace/concept.ts`), so it also works for the learner's own code. Try the "OOP tour" example.
- A `3D | Flat` switch picks the style. 3D (`components/IsoView.tsx`, the default on wide screens) follows a close study of designed-to-scale (2026-12-03): soft 2:1 isometric blocks with rounded corners, gradient faces, one cream outline, a white rim, a blurred shadow and a sheen. All text is flat. A class block carries its name; its own methods are rows in a flat card next to it. The family tree lies on a diamond-grid floor, with "is a" links on the iso axes (one rounded bend, an arrowhead, a label pill). Objects are smaller blocks in the color of their class, with name tags above and an attribute card below. A method call sends an orange token along the links, up the tree, to the row that answers, and a green ring pops there; Python refusing an abstract class gives a red burst and a "can't build" pill. A legend and a Replay button sit at the top of the stage. Flat is the default below 720 px width. The choice is kept in localStorage (`codeanima-concept-dim`).
