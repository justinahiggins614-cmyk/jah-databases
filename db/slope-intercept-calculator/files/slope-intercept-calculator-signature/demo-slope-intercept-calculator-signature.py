"""Demo program for the Slope-Intercept Calculator Database (slope-intercept-calculator-signature).
Run: python3 demo-slope-intercept-calculator-signature.py
The calculator computes from the numbers given.
"""
# slope-intercept-calculator-signature record 1: What A Slope-Intercept Calculator Is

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
    m = inp.get("m")
    b = inp.get("b")
    x = inp.get("x")
    if not _is_num(m) or m < -100 or m > 100:
        return {"error": "The slope must be a number from -100 to 100."}
    if not _is_num(b) or b < -1000 or b > 1000:
        return {"error": "The intercept must be a number from -1000 to 1000."}
    if not _is_num(x) or x < -1000 or x > 1000:
        return {"error": "The input value must be a number from -1000 to 1000."}
    if m == 0:
        return {"error": "The slope must not be zero."}
    y = _r5(m * x + b)
    x_intercept = _r5(-b / m)
    y_double = _r5(m * (2 * x) + b)
    return {"m": m, "b": b, "x": x, "y": y, "x_intercept": x_intercept, "y_double": y_double}
def _inputs_phrase(inp):
    return f"a slope-intercept calculator with slope {_fmt(inp.get('m'))}, intercept {_fmt(inp.get('b'))} and input value {_fmt(inp.get('x'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The output value is {_fmt(res['y'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The output value is {_fmt(res['y'])}.", f"The x-intercept is {_fmt(res['x_intercept'])}.", f"The output at double input is {_fmt(res['y_double'])}."]
def alt_line(inp, res):
    return f"Check the output the other way: the output minus the slope times the input is {_fmt(_r5(res['y'] - res['m'] * res['x']))}, which is the intercept."
def alt_agrees(inp, res):
    return abs((res["y"] - res["m"] * res["x"]) - res["b"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"output value {_fmt(res['y'])}", f"x-intercept {_fmt(res['x_intercept'])}", f"output at double input {_fmt(res['y_double'])}", f"slope {_fmt(res['m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['m'] = (rng.randrange(-1000, 1001) / 10 or 1)
        inp['b'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['x'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['y'] > 11:
            over += 1
    return f'100 seeded slope-intercept calculators: {over} with output value over 11 and {100 - over} at or under it.'

inputs = {'m': 2, 'b': 3, 'x': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

