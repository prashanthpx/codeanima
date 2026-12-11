"""codeanima_tracer: run Python code and record every execution step.

The same file runs in two places:

* in normal CPython (tests, build-time traces for lessons), and
* in the browser with Pyodide (the Visualize playground).

So it must only use the standard library and must stay a single module.

Output format (version 1)::

    {
      "version": 1,
      "python": "3.12.7",
      "code": "<source>",
      "steps": [Step, ...],
      "stdout": "<all output>",
      "error": null | {"type", "message", "line"},
      "truncated": false,
      "concepts": [Concept, ...]
    }

    Concept = {"id": "for-loop", "line": 3, ...}   # see concepts(): the Python ideas in the code

    Step = {
      "event": "call" | "line" | "return" | "exception",
      "line": <line number in the user code>,
      "frames": [ {"id", "name", "line", "generator", "locals": {name: ref}} ],  # outermost first
      "heap": { ref: Object },
      "out": <length of stdout at this step>,
      "elided": true,                      # only when the heap walk hit max_heap
      "return": ref,                       # only for "return"
      "exception": {"type", "message"},    # only for "exception"
      "tests": true                        # only while the small pytest runs the tests
    }

A "line" step is recorded BEFORE that line runs (this is how sys.settrace works).
"""

from __future__ import annotations

import ast
import builtins
import collections
import contextlib
import inspect
import io
import itertools
import re
import sys
import types
from typing import Any

USER_FILE = "<codeanima>"
TRACE_VERSION = 1
DEFAULT_MAX_STEPS = 5000
MAX_ITEMS = 50  # items shown per container; the rest is counted in "more"
MAX_REPR = 200  # characters of a repr
MAX_HEAP_OBJECTS = 400  # objects walked per step; the rest are "elided" (cost guard)

_PRIMITIVE_TYPES = (bool, int, float, complex, str, bytes, type(None))
_SEQUENCE_TYPES = (list, tuple)
_SET_TYPES = (set, frozenset)
# Code flags for generator and coroutine functions (their frames pause and resume).
_GENERATOR_FLAGS = inspect.CO_GENERATOR | inspect.CO_COROUTINE | inspect.CO_ASYNC_GENERATOR


class _DefaultMark:
    """Stands for a default value in a shown signature: (item, bag=…)."""

    def __repr__(self) -> str:
        return "…"


_DEFAULT_MARK = _DefaultMark()


class StepLimitReached(BaseException):
    """Raised from the trace function to stop a program that runs too long.

    It is a BaseException so that ``except Exception`` in user code does not catch it.
    """


def _short(text: str) -> str:
    if len(text) > MAX_REPR:
        return text[: MAX_REPR - 1] + "…"
    return text


def _safe_repr(obj: Any) -> str:
    try:
        return _short(repr(obj))
    except Exception:  # noqa: BLE001 - user objects can raise anything
        return f"<{type(obj).__name__} object>"


def _is_dunder(name: str) -> bool:
    return name.startswith("__") and name.endswith("__")


class Tracer:
    def __init__(
        self,
        max_steps: int = DEFAULT_MAX_STEPS,
        stdin: list[str] | None = None,
        max_heap: int = MAX_HEAP_OBJECTS,
    ):
        self.max_steps = max_steps
        self.max_heap = max_heap
        self._elided = False
        self.steps: list[dict] = []
        self.stdout = io.StringIO()
        self.stdin = list(stdin or [])
        # Object ids: we keep a reference to every object we label, so CPython cannot
        # reuse its id() for a new object. Labels are stable for the whole trace.
        self._obj_labels: dict[int, str] = {}
        self._keep_alive: list[Any] = []
        self._frame_labels: dict[int, str] = {}
        self._frames_alive: list[types.FrameType] = []
        # The frame of the program itself. Tests run after it ends (see _run_tests), and
        # the views need the global frame under them, so _snapshot puts it back.
        self.module_frame: types.FrameType | None = None
        self.in_tests = False

    # ------------------------------------------------------------------ labels
    def _obj_label(self, obj: Any) -> str:
        key = id(obj)
        label = self._obj_labels.get(key)
        if label is None:
            label = f"o{len(self._obj_labels) + 1}"
            self._obj_labels[key] = label
            self._keep_alive.append(obj)
        return label

    def _frame_label(self, frame: types.FrameType) -> str:
        key = id(frame)
        label = self._frame_labels.get(key)
        if label is None:
            label = f"f{len(self._frame_labels) + 1}"
            self._frame_labels[key] = label
            self._frames_alive.append(frame)
        return label

    # ------------------------------------------------------------------ heap
    def _ref(self, obj: Any, heap: dict, queue: list) -> str:
        label = self._obj_label(obj)
        if label not in heap:
            if len(heap) >= self.max_heap:
                # Cost guard: the snapshot of every step walks the reachable heap.
                # Without a limit, big programs are O(steps x heap).
                self._elided = True
                return label
            heap[label] = None  # placeholder: stops cycles
            queue.append((label, obj))
        return label

    def _drain(self, heap: dict, queue: list) -> None:
        # Iterative breadth-first walk: a long linked list does not hit the recursion
        # limit, and objects near the frames are kept first when the limit is hit.
        while queue:
            label, obj = queue.popleft()
            heap[label] = self._encode(obj, heap, queue)

    def _locals_of(self, mapping: dict, heap: dict, queue: list) -> dict:
        out = {}
        for name, value in list(mapping.items()):
            if _is_dunder(name):
                continue
            out[name] = self._ref(value, heap, queue)
        return out

    def _encode(self, obj: Any, heap: dict, queue: list) -> dict:
        ref = lambda value: self._ref(value, heap, queue)  # noqa: E731
        tname = type(obj).__name__

        if isinstance(obj, _PRIMITIVE_TYPES):
            return {"kind": "primitive", "type": tname, "repr": _safe_repr(obj)}

        if isinstance(obj, _SEQUENCE_TYPES) or type(obj).__name__ == "deque":
            items = list(obj)
            return {
                "kind": "sequence",
                "type": tname,
                "items": [ref(v) for v in items[:MAX_ITEMS]],
                "more": max(0, len(items) - MAX_ITEMS),
            }

        if isinstance(obj, _SET_TYPES):
            items = list(obj)
            return {
                "kind": "set",
                "type": tname,
                "items": [ref(v) for v in items[:MAX_ITEMS]],
                "more": max(0, len(items) - MAX_ITEMS),
            }

        if isinstance(obj, dict):
            entries = list(obj.items())
            return {
                "kind": "dict",
                "type": tname,
                "entries": [[ref(k), ref(v)] for k, v in entries[:MAX_ITEMS]],
                "more": max(0, len(entries) - MAX_ITEMS),
            }

        if isinstance(obj, types.FunctionType) and obj.__code__.co_filename != USER_FILE:
            # A library function (abc.abstractmethod ...): a small value, not a card.
            return {"kind": "builtin", "type": "function", "repr": f"<function {obj.__qualname__}>"}

        if isinstance(obj, types.FunctionType):
            out: dict[str, Any] = {
                "kind": "function",
                "type": "function",
                "name": obj.__qualname__,
                "params": "(...)",
                "defaults": {},
                "closure": {},
            }
            try:
                sig = inspect.signature(obj)
                # Show "bag=…": the default value is drawn as an arrow (and it can change
                # in place, which must not look like a change of the function).
                shown = [
                    p if p.default is inspect.Parameter.empty else p.replace(default=_DEFAULT_MARK)
                    for p in sig.parameters.values()
                ]
                out["params"] = str(sig.replace(parameters=shown))
                for pname, param in sig.parameters.items():
                    if param.default is not inspect.Parameter.empty:
                        out["defaults"][pname] = ref(param.default)
            except (TypeError, ValueError):
                pass
            if getattr(obj, "__isabstractmethod__", False):
                out["abstract"] = True
            if obj.__closure__:
                for name, cell in zip(obj.__code__.co_freevars, obj.__closure__):
                    try:
                        out["closure"][name] = ref(cell.cell_contents)
                    except ValueError:  # empty cell
                        pass
            return out

        if isinstance(obj, types.MethodType):
            return {
                "kind": "method",
                "type": "method",
                "name": getattr(obj.__func__, "__qualname__", "?"),
                "self": ref(obj.__self__),
            }

        if isinstance(obj, types.GeneratorType):
            frame = obj.gi_frame
            return {
                "kind": "generator",
                "type": "generator",
                "name": obj.__qualname__,
                "state": inspect.getgeneratorstate(obj),
                "line": frame.f_lineno if frame is not None else None,
                "locals": self._locals_of(frame.f_locals, heap, queue) if frame is not None else {},
            }

        if isinstance(obj, types.ModuleType):
            return {"kind": "module", "type": "module", "name": obj.__name__}

        if isinstance(obj, type):
            if obj.__module__ == "__main__":
                attrs = {}
                for name, value in list(vars(obj).items()):
                    # Keep user-written dunder methods (__init__, __add__ ...);
                    # hide the dunder data that Python adds (__module__, __dict__ ...).
                    if _is_dunder(name) and not isinstance(value, types.FunctionType):
                        continue
                    if name.startswith("_abc_"):
                        continue  # the bookkeeping of abc.ABC
                    attrs[name] = ref(value)
                bases = [b for b in obj.__bases__ if b is not object]
                return {
                    "kind": "class",
                    "type": "type",
                    "name": obj.__qualname__,
                    "bases": [b.__name__ for b in bases],
                    # The user classes among the bases: the view draws an arrow to them.
                    "baseRefs": [ref(b) for b in bases if b.__module__ == "__main__"],
                    "abstract": sorted(getattr(obj, "__abstractmethods__", ()) or ()),
                    "attrs": attrs,
                }
            return {"kind": "builtin", "type": "type", "repr": f"<class '{obj.__name__}'>"}

        if isinstance(obj, (types.BuiltinFunctionType, types.BuiltinMethodType)):
            return {"kind": "builtin", "type": tname, "repr": f"<built-in {obj.__name__}>"}

        cls = type(obj)
        if getattr(cls, "__module__", None) == "__main__":
            attrs = {}
            if hasattr(obj, "__dict__"):
                attrs.update(self._locals_of(vars(obj), heap, queue))
            for slot in getattr(cls, "__slots__", ()):
                if hasattr(obj, slot):
                    attrs[slot] = ref(getattr(obj, slot))
            return {"kind": "instance", "type": cls.__qualname__, "cls": ref(cls), "attrs": attrs}

        # Built-in or library object: show its repr only.
        return {"kind": "other", "type": tname, "repr": _safe_repr(obj)}

    # ------------------------------------------------------------------ steps
    def _snapshot(self, frame: types.FrameType, event: str, arg: Any) -> dict:
        stack = []
        f: types.FrameType | None = frame
        while f is not None:
            if f.f_code.co_filename == USER_FILE:
                stack.append(f)
            f = f.f_back
        stack.reverse()
        if self.in_tests and self.module_frame is not None and (not stack or stack[0] is not self.module_frame):
            stack.insert(0, self.module_frame)

        heap: dict = {}
        queue: collections.deque = collections.deque()
        frames = []
        self._elided = False
        for f in stack:
            is_module = f.f_code.co_name == "<module>"
            mapping = f.f_globals if is_module else f.f_locals
            entry = {
                "id": self._frame_label(f),
                "name": "<module>" if is_module else f.f_code.co_qualname,
                "generator": bool(f.f_code.co_flags & _GENERATOR_FLAGS),
                "line": f.f_lineno,
                "locals": self._locals_of(mapping, heap, queue),
            }
            # A class body runs like a function, but its names become the class attributes.
            if not is_module and not f.f_code.co_flags & inspect.CO_OPTIMIZED:
                entry["classBody"] = True
            frames.append(entry)

        step: dict[str, Any] = {
            "event": event,
            "line": frame.f_lineno,
            "frames": frames,
            "heap": heap,
            "out": len(self.stdout.getvalue()),
        }
        if event == "return":
            step["return"] = self._ref(arg, heap, queue)
        elif event == "exception":
            exc_type, exc_value, _tb = arg
            step["exception"] = {"type": exc_type.__name__, "message": _short(str(exc_value))}
        self._drain(heap, queue)
        if self._elided:
            step["elided"] = True
        if self.in_tests:
            step["tests"] = True  # the small pytest runs this step (see _run_tests)
        return step

    def _record(self, frame: types.FrameType, event: str, arg: Any) -> None:
        if len(self.steps) >= self.max_steps:
            raise StepLimitReached
        self.steps.append(self._snapshot(frame, event, arg))

    def global_trace(self, frame: types.FrameType, event: str, arg: Any):
        if frame.f_code.co_filename != USER_FILE:
            return None  # do not trace library code
        if self.module_frame is None and frame.f_code.co_name == "<module>":
            self.module_frame = frame
        self._record(frame, "call", None)
        return self.local_trace

    def local_trace(self, frame: types.FrameType, event: str, arg: Any):
        if event in ("line", "return", "exception"):
            self._record(frame, event, arg)
        return self.local_trace

    # ------------------------------------------------------------------ builtins
    def make_builtins(self) -> dict:
        b = dict(vars(builtins))

        def _input(prompt: object = "") -> str:
            self.stdout.write(str(prompt))
            if not self.stdin:
                raise EOFError("no more input: add lines in the Input box")
            line = self.stdin.pop(0)
            self.stdout.write(line + "\n")
            return line

        b["input"] = _input
        return b


# ---------------------------------------------------------------------- pytest
# A small pytest for the browser. Pyodide in codeanima has no pytest package, and a
# test file only defines functions: pytest calls them. So "import pytest" gets this
# module, and after the program ends, _run_tests calls each test function with its
# fixtures. The fixtures and the tests are user code, so every step of them is traced.


class _Outcome(Exception):
    """pytest.skip(), pytest.fail() and pytest.xfail() raise this."""

    def __init__(self, kind: str, reason: str = ""):
        super().__init__(reason)
        self.kind = kind
        self.reason = reason


def _fixture(func=None, *, scope="function", params=None, autouse=False, name=None, ids=None):
    def mark(f):
        f._ca_fixture = {"name": name or f.__name__, "scope": scope, "autouse": autouse}
        return f

    return mark(func) if callable(func) else mark


class _Raises:
    def __init__(self, expected, match=None):
        self.expected = expected
        self.match = match
        self.value = None
        self.type = None

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        if exc_type is None:
            name = getattr(self.expected, "__name__", str(self.expected))
            raise _Outcome("failed", f"DID NOT RAISE {name}")
        if not issubclass(exc_type, self.expected):
            return False
        if self.match is not None and not re.search(self.match, str(exc)):
            raise _Outcome("failed", f"Regex {self.match!r} does not match {str(exc)!r}")
        self.value, self.type = exc, exc_type
        return True


def _raises(expected, *args, match=None, **kwargs):
    if not args:
        return _Raises(expected, match)
    with _Raises(expected, match) as info:
        args[0](*args[1:], **kwargs)
    return info


class _Approx:
    def __init__(self, expected, rel=None, abs=None):
        self.expected = expected
        self.rel = 1e-6 if rel is None else rel
        self.abs = 1e-12 if abs is None else abs

    def _close(self, a, b) -> bool:
        if isinstance(b, dict):
            return isinstance(a, dict) and a.keys() == b.keys() and all(self._close(a[k], b[k]) for k in b)
        if isinstance(b, (list, tuple)):
            return isinstance(a, (list, tuple)) and len(a) == len(b) and all(map(self._close, a, b))
        try:
            return a == b or builtins.abs(a - b) <= max(self.rel * builtins.abs(b), self.abs)
        except TypeError:
            return False

    def __eq__(self, other) -> bool:
        return self._close(other, self.expected)

    def __repr__(self) -> str:
        return f"approx({self.expected!r})"


class _Mark:
    """pytest.mark.<name>(...): the marks are kept on the function."""

    def __init__(self, name: str, args=(), kwargs=None):
        self.name, self.args, self.kwargs = name, args, kwargs or {}

    def __call__(self, *args, **kwargs):
        if len(args) == 1 and not kwargs and callable(args[0]):
            f = args[0]
            f._ca_marks = [*getattr(f, "_ca_marks", []), self]
            return f
        return _Mark(self.name, args, kwargs)


class _MarkSpace:
    def __getattr__(self, name: str) -> _Mark:
        return _Mark(name)


def _param(*values, id=None, marks=()):
    return values[0] if len(values) == 1 else values


def _skip(reason: str = "") -> None:
    raise _Outcome("skipped", reason)


def _fail(reason: str = "") -> None:
    raise _Outcome("failed", reason)


def _xfail(reason: str = "") -> None:
    raise _Outcome("xfailed", reason)


def _make_pytest_module() -> types.ModuleType:
    mod = types.ModuleType("pytest", "codeanima's small pytest (fixtures, raises, approx, marks).")
    mod.fixture = _fixture
    mod.raises = _raises
    mod.approx = _Approx
    mod.mark = _MarkSpace()
    mod.param = _param
    mod.skip = _skip
    mod.fail = _fail
    mod.xfail = _xfail
    mod.__version__ = "codeanima"
    return mod


def _cases(func) -> list[tuple[str, dict]]:
    """One (id, arguments) case for each combination of the parametrize marks."""
    groups = []
    for m in reversed(getattr(func, "_ca_marks", [])):
        if m.name != "parametrize" or len(m.args) < 2:
            continue
        names = m.args[0]
        names = [n.strip() for n in names.split(",")] if isinstance(names, str) else list(names)
        rows = []
        for value in m.args[1]:
            values = value if len(names) > 1 else (value,)
            rows.append(dict(zip(names, values)))
        groups.append(rows)
    if not groups:
        return [("", {})]
    out = []
    for combo in itertools.product(*groups):
        args: dict = {}
        for part in combo:
            args.update(part)
        out.append(("[" + "-".join(_short(repr(v))[:20] for v in args.values()) + "]", args))
    return out


def _run_tests(tracer: Tracer, user_globals: dict) -> None:
    """Call the test functions that the program defined but did not call itself."""
    called = {step["frames"][-1]["name"] for step in tracer.steps if step["event"] == "call" and step["frames"]}
    fixtures = {}
    tests = []
    for name, obj in list(user_globals.items()):
        if isinstance(obj, types.FunctionType) and obj.__code__.co_filename == USER_FILE:
            if hasattr(obj, "_ca_fixture"):
                fixtures[obj._ca_fixture["name"]] = obj
            elif name.startswith("test"):
                tests.append((name, obj, None))
        elif isinstance(obj, type) and name.startswith("Test") and obj.__module__ == "__main__":
            for mname, meth in vars(obj).items():
                if mname.startswith("test") and isinstance(meth, types.FunctionType):
                    tests.append((f"{name}::{mname}", meth, obj))
    tests = [t for t in tests if t[1].__qualname__ not in called]
    if not tests:
        return

    out = tracer.stdout
    out.write(f"pytest: collected {len(tests)} test{'s' * (len(tests) != 1)}\n")
    wide: dict = {}  # fixtures with a scope wider than one test
    counts: collections.Counter = collections.Counter()
    tracer.in_tests = True
    for label, func, cls in tests:
        marks = {m.name: m for m in getattr(func, "_ca_marks", [])}
        for case_id, params in _cases(func):
            name = label + case_id
            if "skip" in marks or ("skipif" in marks and marks["skipif"].args and marks["skipif"].args[0]):
                counts["skipped"] += 1
                out.write(f"{name} SKIPPED\n")
                continue
            local: dict = {}
            teardown: list = []

            def get(fname: str, need: tuple = ()):
                if fname in params:
                    return params[fname]
                if fname == "request":
                    return types.SimpleNamespace(param=None, node=types.SimpleNamespace(name=name))
                cache = local
                fx = fixtures.get(fname)
                if fx is None:
                    raise _Outcome("error", f"fixture '{fname}' not found")
                if fx._ca_fixture["scope"] != "function":
                    cache = wide
                if fname in cache:
                    return cache[fname]
                if fname in need:
                    raise _Outcome("error", f"fixture '{fname}' depends on itself")
                args = {p: get(p, (*need, fname)) for p in inspect.signature(fx).parameters}
                value = fx(**args)
                if inspect.isgenerator(value):
                    gen, value = value, next(value)
                    (teardown if cache is local else wide.setdefault("__teardown__", [])).append(gen)
                cache[fname] = value
                return value

            status, reason = "passed", ""
            try:
                for fx in fixtures.values():
                    if fx._ca_fixture["autouse"]:
                        get(fx._ca_fixture["name"])
                target = func.__get__(cls()) if cls is not None else func
                args = {p: get(p) for p in inspect.signature(target).parameters}
                target(**args)
            except StepLimitReached:
                raise
            except _Outcome as exc:
                status, reason = exc.kind, exc.reason
            except AssertionError as exc:
                status, reason = "failed", f"AssertionError: {exc}" if str(exc) else "AssertionError"
            except Exception as exc:  # noqa: BLE001 - a test can raise anything
                status, reason = "failed", f"{type(exc).__name__}: {exc}"
            for gen in reversed(teardown):
                with contextlib.suppress(StopIteration):
                    next(gen)
            if status == "failed" and "xfail" in marks:
                status = "xfailed"
            counts[status] += 1
            out.write(f"{name} {status.upper()}" + (f" - {_short(reason)}" if reason else "") + "\n")
    for gen in reversed(wide.get("__teardown__", [])):
        with contextlib.suppress(StopIteration):
            next(gen)
    order = ("passed", "failed", "error", "skipped", "xfailed")
    out.write("pytest: " + ", ".join(f"{counts[k]} {k}" for k in order if counts[k]) + "\n")


def _user_line(exc: BaseException) -> int | None:
    line = None
    tb = exc.__traceback__
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == USER_FILE:
            line = tb.tb_lineno
        tb = tb.tb_next
    return line


# --------------------------------------------------------------------- concepts
# The Python ideas in the source: a fixture, a loop, a comprehension, a closure, ...
# The story of the page explains each idea at the step where it runs. The scan reads the
# syntax tree only (it runs nothing), and it never fails: bad code gives no concepts.

MAX_CONCEPTS = 300
_MUTATORS = {"append", "extend", "insert", "pop", "remove", "clear", "sort", "reverse", "update", "add", "discard", "setdefault", "popitem"}


def _src(node: ast.AST, n: int = 40) -> str:
    try:
        text = ast.unparse(node)
    except Exception:  # noqa: BLE001 - unparse of odd trees
        return ""
    if isinstance(node, ast.Tuple) and text.startswith("(") and text.endswith(")"):
        text = text[1:-1]  # "a, b" as the code has it, not "(a, b)"
    return text if len(text) <= n else text[: n - 1] + "…"


def _dotted(node: ast.AST) -> str:
    """The dotted name of a decorator or a call: "pytest.mark.parametrize"."""
    if isinstance(node, ast.Call):
        node = node.func
    parts = []
    while isinstance(node, ast.Attribute):
        parts.append(node.attr)
        node = node.value
    if isinstance(node, ast.Name):
        parts.append(node.id)
    return ".".join(reversed(parts))


def _own(fn: ast.AST):
    """The nodes of a function body, without the bodies of nested functions and classes."""
    stack = list(ast.iter_child_nodes(fn))
    while stack:
        node = stack.pop()
        yield node
        if not isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda, ast.ClassDef)):
            stack.extend(ast.iter_child_nodes(node))


def _params(fn: ast.FunctionDef | ast.AsyncFunctionDef | ast.Lambda) -> list[str]:
    a = fn.args
    names = [x.arg for x in (*a.posonlyargs, *a.args, *a.kwonlyargs)]
    if a.vararg:
        names.append(a.vararg.arg)
    if a.kwarg:
        names.append(a.kwarg.arg)
    return names


def _assigned(fn: ast.AST) -> set[str]:
    out = set(_params(fn)) if isinstance(fn, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)) else set()
    for node in _own(fn):
        if isinstance(node, ast.Name) and isinstance(node.ctx, (ast.Store, ast.Del)):
            out.add(node.id)
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            out.add(node.name)
    return out


def concepts(code: str) -> list[dict]:
    """The Python ideas in ``code``, in the order of the lines."""
    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError, RecursionError):
        return []
    out: list[dict] = []
    seen: set = set()

    def add(cid: str, node: ast.AST, **extra: Any) -> None:
        line = getattr(node, "lineno", None)
        key = (cid, line, extra.get("name"))
        if line is None or key in seen or len(out) >= MAX_CONCEPTS:
            return
        seen.add(key)
        out.append({"id": cid, "line": line, **extra})

    def function(fn, parent, cls) -> None:
        decs = [_dotted(d) for d in fn.decorator_list]
        first = min([d.lineno for d in fn.decorator_list] + [fn.lineno])
        own = list(_own(fn))
        yields = any(isinstance(n, (ast.Yield, ast.YieldFrom)) for n in own)
        params = [p for p in _params(fn) if p not in ("self", "cls")]
        is_fixture = any(d.split(".")[-1] == "fixture" for d in decs)
        if is_fixture:
            add("pytest-fixture", fn, name=fn.name, first=first, yields=yields, uses=params)
        for d, node in zip(decs, fn.decorator_list):
            if d.endswith("mark.parametrize") and isinstance(node, ast.Call) and node.args:
                add("pytest-parametrize", fn, name=fn.name, first=first, args=_src(node.args[0]), cases=_src(node.args[1], 60) if len(node.args) > 1 else "")
        others = [d for d in decs if d and d.split(".")[-1] != "fixture" and ".mark." not in f".{d}."]
        if others:
            add("decorator", fn, name=fn.name, first=first, decorators=others)
        if fn.name.startswith("test") and parent is None and (cls is None or cls.name.startswith("Test")):
            add("pytest-test", fn, name=fn.name, uses=params, cls=cls.name if cls else None)
        if yields and not is_fixture:
            add("generator", fn, name=fn.name)
        if any(isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == fn.name for n in own):
            add("recursion", fn, name=fn.name)
        a = fn.args
        pos = [*a.posonlyargs, *a.args]
        for arg, default in [*zip(pos[len(pos) - len(a.defaults):], a.defaults), *zip(a.kwonlyargs, a.kw_defaults)]:
            if default is None:
                continue
            mutable = isinstance(default, (ast.List, ast.Dict, ast.Set)) or (isinstance(default, ast.Call) and _dotted(default) in ("list", "dict", "set"))
            add("mutable-default" if mutable else "default-arg", fn, name=fn.name, first=first, param=arg.arg, value=_src(default))
            break
        if a.vararg or a.kwarg:
            add("star-args", fn, name=fn.name, args=a.vararg.arg if a.vararg else None, kwargs=a.kwarg.arg if a.kwarg else None)
        if isinstance(parent, (ast.FunctionDef, ast.AsyncFunctionDef)):
            shared = {name for n in own if isinstance(n, ast.Nonlocal) for name in n.names}
            mine = _assigned(fn) - shared
            outer = _assigned(parent)
            loads = {n.id for n in own if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)}
            free = sorted(((loads - mine) | shared) & outer)
            if free:
                add("closure", fn, name=fn.name, outer=parent.name, uses=free)

    def visit(node: ast.AST, parent, cls) -> None:
        for child in ast.iter_child_nodes(node):
            if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef)):
                function(child, parent, cls)
                visit(child, child, None)
                continue
            if isinstance(child, ast.ClassDef):
                add("class", child, name=child.name, bases=[_src(b) for b in child.bases])
                decs = [_dotted(d) for d in child.decorator_list]
                if decs:
                    add("decorator", child, name=child.name, first=min(d.lineno for d in child.decorator_list), decorators=decs)
                visit(child, parent, child)
                continue
            one(child)
            visit(child, parent, cls)

    def one(node: ast.AST) -> None:
        if isinstance(node, ast.For):
            it = node.iter
            kind = "items"
            fn = _dotted(it) if isinstance(it, ast.Call) else ""
            if fn == "range":
                kind = "range"
            elif fn in ("enumerate", "zip", "reversed", "sorted"):
                kind = fn
            elif isinstance(it, ast.Call) and isinstance(it.func, ast.Attribute) and it.func.attr in ("items", "keys", "values"):
                kind = "dict-" + it.func.attr
            add("for-loop", node, kind=kind, target=_src(node.target), iter=_src(it), unpack=isinstance(node.target, (ast.Tuple, ast.List)))
        elif isinstance(node, ast.While):
            add("while-loop", node, test=_src(node.test), forever=isinstance(node.test, ast.Constant) and bool(node.test.value))
        elif isinstance(node, ast.Break):
            add("break", node)
        elif isinstance(node, ast.Continue):
            add("continue", node)
        elif isinstance(node, ast.If):
            chain = 0
            cur = node
            while len(cur.orelse) == 1 and isinstance(cur.orelse[0], ast.If):
                chain += 1
                cur = cur.orelse[0]
            add("if", node, test=_src(node.test), elifs=chain, orelse=bool(cur.orelse), body=node.body[0].lineno)
        elif isinstance(node, ast.Try) or type(node).__name__ == "TryStar":
            add("try", node, handlers=[_src(h.type) if h.type is not None else "" for h in node.handlers], final=bool(node.finalbody), orelse=bool(node.orelse))
        elif isinstance(node, ast.Raise):
            add("raise", node, exc=_src(node.exc) if node.exc is not None else "")
        elif isinstance(node, (ast.With, ast.AsyncWith)):
            for item in node.items:
                if _dotted(item.context_expr).split(".")[-1] == "raises":
                    expr = item.context_expr
                    add("pytest-raises", node, exc=_src(expr.args[0]) if isinstance(expr, ast.Call) and expr.args else "")
                    break
            else:
                add("with", node, ctx=_src(node.items[0].context_expr), alias=_src(node.items[0].optional_vars) if node.items[0].optional_vars else None)
        elif isinstance(node, ast.Assert):
            add("assert", node, test=_src(node.test))
        elif isinstance(node, (ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp)):
            kind = {ast.ListComp: "list", ast.SetComp: "set", ast.DictComp: "dict", ast.GeneratorExp: "generator"}[type(node)]
            add("comprehension", node, kind=kind, src=_src(node, 50))
        elif isinstance(node, ast.Lambda):
            add("lambda", node, src=_src(node))
        elif isinstance(node, ast.JoinedStr):
            add("fstring", node, src=_src(node))
        elif isinstance(node, ast.Assign):
            target = node.targets[0]
            if isinstance(target, (ast.Tuple, ast.List)):
                add("unpacking", node, target=_src(target), value=_src(node.value))
            elif isinstance(target, ast.Name) and isinstance(node.value, ast.Name) and len(node.targets) == 1:
                add("alias", node, name=target.id, source=node.value.id)
            elif isinstance(target, ast.Subscript):
                add("item-assign", node, target=_src(target.value), key=_src(target.slice))
        elif isinstance(node, ast.AugAssign):
            add("aug-assign", node, target=_src(node.target), op=_src(node).split(" ")[1] if " " in _src(node) else "")
        elif isinstance(node, ast.Subscript) and isinstance(node.slice, ast.Slice):
            add("slice", node, src=_src(node))
        elif isinstance(node, ast.Call):
            f = node.func
            if isinstance(f, ast.Attribute) and f.attr in _MUTATORS and isinstance(f.value, ast.Name):
                add("mutation", node, name=f.value.id, method=f.attr)
            elif isinstance(f, ast.Name) and f.id == "input":
                add("input", node)
        elif isinstance(node, (ast.Import, ast.ImportFrom)):
            mods = [a.name for a in node.names] if isinstance(node, ast.Import) else [node.module or "."]
            add("import", node, modules=mods)
        elif isinstance(node, (ast.Global, ast.Nonlocal)):
            add("global" if isinstance(node, ast.Global) else "nonlocal", node, names=list(node.names))

    try:
        visit(tree, None, None)
    except RecursionError:
        pass
    out.sort(key=lambda c: c["line"])
    return out


def run(
    code: str,
    stdin: list[str] | None = None,
    max_steps: int = DEFAULT_MAX_STEPS,
    max_heap: int = MAX_HEAP_OBJECTS,
) -> dict:
    """Run ``code`` and return the trace (a JSON-ready dict)."""
    tracer = Tracer(max_steps=max_steps, stdin=stdin, max_heap=max_heap)
    result: dict[str, Any] = {
        "version": TRACE_VERSION,
        "python": sys.version.split()[0],
        "code": code,
        "steps": tracer.steps,
        "stdout": "",
        "error": None,
        "truncated": False,
        "concepts": concepts(code),
    }
    try:
        compiled = compile(code, USER_FILE, "exec")
    except SyntaxError as exc:
        result["error"] = {"type": type(exc).__name__, "message": exc.msg, "line": exc.lineno}
        return result

    user_globals = {"__name__": "__main__", "__builtins__": tracer.make_builtins()}
    old_stdout, old_trace = sys.stdout, sys.gettrace()
    old_pytest = sys.modules.get("pytest")
    sys.modules["pytest"] = _make_pytest_module()
    sys.stdout = tracer.stdout
    try:
        sys.settrace(tracer.global_trace)
        exec(compiled, user_globals)  # noqa: S102 - running user code is the purpose
        _run_tests(tracer, user_globals)
    except StepLimitReached:
        result["truncated"] = True
    except SystemExit:
        pass
    except BaseException as exc:  # noqa: BLE001 - report every user error
        result["error"] = {
            "type": type(exc).__name__,
            "message": _short(str(exc)),
            "line": _user_line(exc),
        }
    finally:
        sys.settrace(old_trace)
        sys.stdout = old_stdout
        if old_pytest is None:
            sys.modules.pop("pytest", None)
        else:
            sys.modules["pytest"] = old_pytest
    result["stdout"] = tracer.stdout.getvalue()
    return result
