"""Demo program for the Signature Mathematics Calculator Database (signature-mathematics-calculator-signature).
Run: python3 demo-signature-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-mathematics-calculator-signature record 1: What A Signature Mathematics Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def calc_compute(inp):
    n = inp.get("side")
    o = inp.get("ones")
    a = inp.get("angle")
    if not _is_whole(n) or n < 0:
        return {"error": "The side must be a whole number that is not negative."}
    if not _is_whole(o) or o < 0:
        return {"error": "The ones must be a whole number that is not negative."}
    if not _is_num(a) or a <= 0 or a >= 90:
        return {"error": "The acute angle must be a number above zero and below ninety."}
    cells = int(n) * int(n)
    if o > cells:
        return {"error": "The ones cannot pass the cells of the grid."}
    zeros = cells - int(o)
    share = _r5(int(o) / cells) if cells > 0 else 0.0
    return {"side": int(n), "ones": int(o), "angle": a, "cells": cells, "zeros": zeros,
            "ones_share": share, "angle_acute": _r5(a), "angle_obtuse": _r5(180.0 - a)}

def _inputs_phrase(inp):
    return (f"a side of {_fmt(inp.get('side'))}, {_fmt(inp.get('ones'))} ones, "
            f"and an acute angle of {_fmt(inp.get('angle'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The cells are {_fmt(inp.get('side'))} times {_fmt(inp.get('side'))}, "
            f"which is {_fmt(res['cells'])}, and the zeros are {_fmt(res['cells'])} minus "
            f"{_fmt(inp.get('ones'))}, which is {_fmt(res['zeros'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("side")
    o = inp.get("ones")
    cells = res["cells"]
    lines = [f"The cells are {_fmt(n)} times {_fmt(n)}, which is {_fmt(cells)}.",
             f"The zeros are {_fmt(cells)} minus {_fmt(o)}, which is {_fmt(res['zeros'])}."]
    if cells > 0:
        lines.append(f"The ones share is {_fmt(o)} over {_fmt(cells)}, which is {_fmt(res['ones_share'])}.")
    else:
        lines.append("With no cells there is no share to count.")
    return lines

def alt_line(inp, res):
    return (f"Add the ones and the zeros: {_fmt(inp.get('ones'))} plus {_fmt(res['zeros'])} "
            f"is {_fmt(int(inp.get('ones')) + res['zeros'])}, the cells.")

def alt_agrees(inp, res):
    return int(inp.get("ones")) + res["zeros"] == res["cells"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cells {_fmt(res['cells'])}",
            f"zeros {_fmt(res['zeros'])}",
            f"ones share {_fmt(res['ones_share'])}",
            f"acute angle {_fmt(res['angle_acute'])}",
            f"obtuse angle {_fmt(res['angle_obtuse'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 21)
        o = rng.randrange(0, n * n + 1)
        if o / (n * n) > 0.25:
            over += 1
    return f"100 seeded Signature grids: {over} with a ones share over a quarter and {100 - over} at or under it."

inputs = {'side': 12, 'ones': 13, 'angle': 44.26}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

