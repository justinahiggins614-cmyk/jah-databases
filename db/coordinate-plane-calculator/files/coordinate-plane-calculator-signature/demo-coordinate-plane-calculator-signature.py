"""Demo program for the Coordinate Plane Calculator Database (coordinate-plane-calculator-signature).
Run: python3 demo-coordinate-plane-calculator-signature.py
The calculator computes from the numbers given.
"""
# coordinate-plane-calculator-signature record 1: What A Coordinate Plane Calculator Is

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

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    if not _is_num(x1) or x1 < -1000 or x1 > 1000:
        return {"error": "The first x must be a number from -1000 to 1000."}
    if not _is_num(y1) or y1 < -1000 or y1 > 1000:
        return {"error": "The first y must be a number from -1000 to 1000."}
    if not _is_num(x2) or x2 < -1000 or x2 > 1000:
        return {"error": "The second x must be a number from -1000 to 1000."}
    if not _is_num(y2) or y2 < -1000 or y2 > 1000:
        return {"error": "The second y must be a number from -1000 to 1000."}
    if x1 == x2:
        return {"error": "The two x values must differ."}
    dx = _r5(x2 - x1)
    dy = _r5(y2 - y1)
    distance = _r5(math.sqrt(math.pow(x2 - x1, 2) + math.pow(y2 - y1, 2)))
    slope = _r5((y2 - y1) / (x2 - x1))
    return {"x1": x1, "y1": y1, "x2": x2, "y2": y2, "distance": distance, "dx": dx, "dy": dy, "slope": slope}
def _inputs_phrase(inp):
    return f"a coordinate plane calculator with first x {_fmt(inp.get('x1'))}, first y {_fmt(inp.get('y1'))}, second x {_fmt(inp.get('x2'))} and second y {_fmt(inp.get('y2'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The distance is {_fmt(res['distance'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The distance is {_fmt(res['distance'])}.", f"The horizontal change is {_fmt(res['dx'])}.", f"The vertical change is {_fmt(res['dy'])}."]
def alt_line(inp, res):
    return f"Check the distance the other way: the distance squared is {_fmt(_r5(res['distance'] * res['distance']))}, which is the horizontal change squared plus the vertical change squared."
def alt_agrees(inp, res):
    return abs(res["distance"] ** 2 - (res["dx"] ** 2 + res["dy"] ** 2)) <= 0.01 * max(1.0, res["distance"] ** 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"distance {_fmt(res['distance'])}", f"horizontal change {_fmt(res['dx'])}", f"vertical change {_fmt(res['dy'])}", f"slope {_fmt(res['slope'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['x1'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['y1'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['x2'] = inp['x1'] + 1 + rng.randrange(0, 10)
        inp['y2'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['distance'] > 5:
            over += 1
    return f'100 seeded coordinate plane calculators: {over} with distance over 5 and {100 - over} at or under it.'

inputs = {'x1': 1, 'y1': 2, 'x2': 4, 'y2': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

