"""Demo program for the Signature-Line Calculator Database (signature-line-calculator-signature).
Run: python3 demo-signature-line-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-line-calculator-signature record 1: What A Signature-Line Calculator Is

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
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    for v in (x1, y1, x2, y2):
        if not _is_num(v):
            return {"error": "Every coordinate must be a number."}
    dx = x2 - x1
    dy = y2 - y1
    if dx == 0 and dy == 0:
        return {"error": "The two points are the same: no line runs between them."}
    if dx == 0:
        return {"error": "A vertical line has no finite slope: this calculator refuses it."}
    slope = _r5(dy / dx)
    intercept = _r5(y1 - slope * x1)
    length = _r5(math.sqrt(dx * dx + dy * dy))
    angle = _r5(math.degrees(math.atan2(dy, dx)))
    return {"x1": x1, "y1": y1, "x2": x2, "y2": y2, "slope": slope,
            "intercept": intercept, "length": length, "angle": angle}

def _inputs_phrase(inp):
    return (f"the points ({_fmt(inp.get('x1'))}, {_fmt(inp.get('y1'))}) and "
            f"({_fmt(inp.get('x2'))}, {_fmt(inp.get('y2'))})")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    dx = inp.get("x2") - inp.get("x1")
    dy = inp.get("y2") - inp.get("y1")
    return (f"The slope is {_fmt(dy)} over {_fmt(dx)}, which is {_fmt(res['slope'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    dx = x2 - x1
    dy = y2 - y1
    return [f"The run is {_fmt(x2)} minus {_fmt(x1)}, which is {_fmt(dx)}, and the rise is {_fmt(y2)} minus {_fmt(y1)}, which is {_fmt(dy)}.",
            f"The slope is {_fmt(dy)} over {_fmt(dx)}, which is {_fmt(res['slope'])}.",
            f"The length is the square root of {_fmt(dx)} squared plus {_fmt(dy)} squared, which is {_fmt(res['length'])}."]

def alt_line(inp, res):
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    dx = x2 - x1
    dy = y2 - y1
    return (f"Square the length: {_fmt(res['length'])} squared is "
            f"{_fmt(_r5(res['length'] * res['length']))}, and {_fmt(dx)} squared plus "
            f"{_fmt(dy)} squared is {_fmt(_r5(dx * dx + dy * dy))}, the same to within "
            f"the rounding of the length.")

def alt_agrees(inp, res):
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    dx = x2 - x1
    dy = y2 - y1
    # Tolerance scaled to the rounding of the length: squaring a value
    # rounded to five decimals drifts by about 1e-5 * |length|.
    return abs(res["length"] * res["length"] - (dx * dx + dy * dy)) <= 0.00002 * abs(res["length"]) + 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"slope {_fmt(res['slope'])}",
            f"intercept {_fmt(res['intercept'])}",
            f"length {_fmt(res['length'])}",
            f"angle {_fmt(res['angle'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x1 = rng.randrange(0, 11)
        x2 = rng.randrange(0, 11)
        while x2 == x1:
            x2 = rng.randrange(0, 11)
        y1 = rng.randrange(0, 11)
        y2 = rng.randrange(0, 11)
        if (y2 - y1) / (x2 - x1) > 1:
            over += 1
    return f"100 seeded lines: {over} with a slope over one and {100 - over} at or under it."

inputs = {'x1': 0, 'y1': 0, 'x2': 4, 'y2': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

