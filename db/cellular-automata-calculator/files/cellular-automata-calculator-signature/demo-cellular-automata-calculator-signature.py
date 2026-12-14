"""Demo program for the Cellular Automata Calculator Database (cellular-automata-calculator-signature).
Run: python3 demo-cellular-automata-calculator-signature.py
The calculator computes from the numbers given.
"""
# cellular-automata-calculator-signature record 1: What A Cellular Automata Calculator Is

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

def _run(rule, width, steps):
    row = [0] * width
    row[width // 2] = 1
    for _ in range(steps):
        new = [0] * width
        for i in range(width):
            nb = (row[i - 1] << 2) | (row[i] << 1) | row[(i + 1) % width]
            new[i] = (rule >> nb) & 1
        row = new
    return row

def calc_compute(inp):
    rule = inp.get("rule")
    width = inp.get("width")
    steps = inp.get("steps")
    if not _is_whole(rule) or rule < 0 or rule > 255:
        return {"error": "The rule must be a whole number from zero to two hundred and fifty-five."}
    if not _is_whole(width) or width < 3 or width > 101:
        return {"error": "The width must be a whole number from three to one hundred and one."}
    if not _is_whole(steps) or steps < 0 or steps > 200:
        return {"error": "The steps must be a whole number from zero to two hundred."}
    row = _run(int(rule), int(width), int(steps))
    live = sum(row)
    density = live / width
    return {"rule": rule, "width": width, "steps": steps,
            "live_cells": live, "density": _r5(density), "total_cells": width}

def _inputs_phrase(inp):
    return (f"rule {_fmt(inp.get('rule'))} on a row of {_fmt(inp.get('width'))} cells for "
            f"{_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Rule {_fmt(inp.get('rule'))} on {_fmt(inp.get('width'))} cells for "
            f"{_fmt(inp.get('steps'))} steps leaves {_fmt(res['live_cells'])} live cells.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    rule = inp.get("rule")
    width = inp.get("width")
    steps = inp.get("steps")
    return [f"The rule is {_fmt(rule)}: its bits say what each neighbourhood becomes.",
            f"The row holds {_fmt(width)} cells in a ring, so the ends join.",
            f"One live cell starts in the middle of the row.",
            f"After {_fmt(steps)} steps, {_fmt(res['live_cells'])} cells are live.",
            f"The density is {_fmt(res['live_cells'])} over {_fmt(width)}, which is {_fmt(res['density'])}."]

def alt_line(inp, res):
    live_alt = _r5(res["density"] * res["total_cells"])
    return (f"Work it from the density: {_fmt(res['density'])} times {_fmt(res['total_cells'])} "
            f"cells is {_fmt(live_alt)} live cells, the same count.")

def alt_agrees(inp, res):
    return abs(_r5(res["density"] * res["total_cells"]) - res["live_cells"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"live cells {_fmt(res['live_cells'])}",
            f"density {_fmt(res['density'])}",
            f"total cells {_fmt(res['total_cells'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rule = rng.randrange(0, 256)
        width = 7 + 2 * rng.randrange(0, 13)
        steps = rng.randrange(0, 16)
        if sum(_run(rule, width, steps)) > 10:
            over += 1
    return f"100 seeded rows: {over} with more than 10 live cells and {100 - over} at or under it."

inputs = {'rule': 30, 'width': 32, 'steps': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

