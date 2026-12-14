"""Demo program for the Geographic Vector Calculator Database (geographic-vector-calculator-signature).
Run: python3 demo-geographic-vector-calculator-signature.py
The calculator computes from the numbers given.
"""
# geographic-vector-calculator-signature record 1: What A Geographic Vector Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    x1 = inp.get("x_one")
    y1 = inp.get("y_one")
    x2 = inp.get("x_two")
    y2 = inp.get("y_two")
    for k, v in (("first east", x1), ("first north", y1), ("second east", x2), ("second north", y2)):
        if not _is_num(v) or v < -10000000 or v > 10000000:
            return {"error": "The " + k + " must be a number from minus ten million to ten million."}
    dx = _r5(x2 - x1)
    dy = _r5(y2 - y1)
    length = _r5(math.sqrt(dx * dx + dy * dy))
    mx = _r5((x1 + x2) / 2)
    my = _r5((y1 + y2) / 2)
    bearing = _r5(math.degrees(math.atan2(dx, dy)))
    return {"x_one": x1, "y_one": y1, "x_two": x2, "y_two": y2,
            "length": length, "mid_x": mx, "mid_y": my, "bearing_deg": bearing}
def _inputs_phrase(inp):
    return f"a segment from {_fmt(inp.get('x_one'))} east and {_fmt(inp.get('y_one'))} north to {_fmt(inp.get('x_two'))} east and {_fmt(inp.get('y_two'))} north" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The length is the root of the east step squared plus the north step squared, which is {_fmt(res['length'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The east step is the second east less the first east, and the north step is the second north less the first north." , f"The length is the root of the east step squared plus the north step squared, which is {_fmt(res['length'])}." , f"The bearing is the angle of the east step against the north step, which is {_fmt(res['bearing_deg'])} degrees." ]
def alt_line(inp, res):
    return f"Check the length the other way: the root of the east step squared plus the north step squared is {_fmt(_r5(math.sqrt(_r5(res['x_two'] - res['x_one']) * _r5(res['x_two'] - res['x_one']) + _r5(res['y_two'] - res['y_one']) * _r5(res['y_two'] - res['y_one']))))}, which is the length." 
def alt_agrees(inp, res):
    return abs(res["length"] - _r5(math.sqrt(_r5(res["x_two"] - res["x_one"]) * _r5(res["x_two"] - res["x_one"]) + _r5(res["y_two"] - res["y_one"]) * _r5(res["y_two"] - res["y_one"])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"length {_fmt(res['length'])}", f"middle east {_fmt(res['mid_x'])}", f"middle north {_fmt(res['mid_y'])}", f"bearing in degrees {_fmt(res['bearing_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dx = rng.randrange(-20000000, 20000001) / 100
        if abs(dx) > 100000:
            over += 1
    return f'100 seeded segments: {over} run more than one hundred thousand east and {100 - over} run one hundred thousand or less.'

inputs = {'x_one': 0, 'y_one': 0, 'x_two': 3, 'y_two': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

