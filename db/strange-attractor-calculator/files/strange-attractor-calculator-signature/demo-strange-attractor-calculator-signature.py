"""Demo program for the Strange Attractor Calculator Database (strange-attractor-calculator-signature).
Run: python3 demo-strange-attractor-calculator-signature.py
The calculator computes from the numbers given.
"""
# strange-attractor-calculator-signature record 1: What A Strange Attractor Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _orbit_window(r, x0, steps):
    x = x0
    window = []
    for i in range(steps):
        x = r * x * (1 - x)
        window.append(x)
    return x, window

def _orbit_expanded_window(r, x0, steps):
    x = x0
    window = []
    for i in range(steps):
        x = r * x - r * x * x
        window.append(x)
    return x, window

def calc_compute(inp):
    r = inp.get("r")
    x0 = inp.get("x0")
    steps = inp.get("steps")
    if not _is_num(r) or r <= 0 or r > 4:
        return {"error": "The rate must be a number larger than zero and no larger than four."}
    if not _is_num(x0) or x0 < 0 or x0 > 1:
        return {"error": "The start must be a number from zero to one."}
    if not _is_whole(steps) or steps < 0 or steps > 1000:
        return {"error": "The steps must be a whole number from zero to one thousand."}
    final, window = _orbit_window(r, x0, int(steps))
    if not window:
        mn = mx = x0
    else:
        tail = window[-50:]
        mn = min(tail)
        mx = max(tail)
    width = mx - mn
    if not (math.isfinite(final) and math.isfinite(mn) and math.isfinite(mx) and math.isfinite(width)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"r": r, "x0": x0, "steps": steps,
            "x_final": _r5(final), "attractor_min": _r5(mn),
            "attractor_max": _r5(mx), "attractor_width": _r5(width)}

def _inputs_phrase(inp):
    return (f"rate {_fmt(inp.get('r'))} from a start of {_fmt(inp.get('x0'))} for "
            f"{_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"After {_fmt(inp.get('steps'))} steps at a rate of {_fmt(inp.get('r'))} from "
            f"{_fmt(inp.get('x0'))}, the attractor runs from {_fmt(res['attractor_min'])} to "
            f"{_fmt(res['attractor_max'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    r = inp.get("r")
    x0 = inp.get("x0")
    steps = inp.get("steps")
    one = _r5(r * x0 * (1 - x0))
    return [f"The rate is {_fmt(r)}, and the start is {_fmt(x0)}.",
            f"One step is {_fmt(r)} times {_fmt(x0)} times one less {_fmt(x0)}, which is {_fmt(one)}.",
            f"After {_fmt(steps)} steps the value is {_fmt(res['x_final'])}.",
            f"The last fifty iterates run from {_fmt(res['attractor_min'])} to {_fmt(res['attractor_max'])}.",
            f"The attractor width is the high less the low, which is {_fmt(res['attractor_width'])}."]

def alt_line(inp, res):
    width_alt = res["attractor_max"] - res["attractor_min"]
    return (f"Work it from the low and the high: {_fmt(res['attractor_max'])} less "
            f"{_fmt(res['attractor_min'])} is {_fmt(_r5(width_alt))}, the same width.")

def alt_agrees(inp, res):
    return abs(_r5(res["attractor_max"] - res["attractor_min"]) - res["attractor_width"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"final value {_fmt(res['x_final'])}",
            f"attractor low {_fmt(res['attractor_min'])}",
            f"attractor high {_fmt(res['attractor_max'])}",
            f"attractor width {_fmt(res['attractor_width'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = 3.5 + rng.randrange(0, 41) / 100.0
        x0 = 0.05 + rng.randrange(0, 91) / 100.0
        final, window = _orbit_window(r, x0, 100)
        tail = window[-50:]
        if max(tail) - min(tail) > 0.5:
            over += 1
    return f"100 seeded attractors: {over} with a width over 0.5 and {100 - over} at or under it."

inputs = {'r': 3.9, 'x0': 0.5, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

