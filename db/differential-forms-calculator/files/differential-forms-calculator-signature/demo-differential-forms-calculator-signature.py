"""Demo program for the Differential Forms Calculator Database (differential-forms-calculator-signature).
Run: python3 demo-differential-forms-calculator-signature.py
The calculator computes from the numbers given.
"""
# differential-forms-calculator-signature record 1: What A Differential Forms Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    x = inp.get("x")
    y = inp.get("y")
    if not _is_num(a) or a < -1000 or a > 1000:
        return {"error": "The first component must be a number from -1000 to 1000."}
    if not _is_num(b) or b < -1000 or b > 1000:
        return {"error": "The second component must be a number from -1000 to 1000."}
    if not _is_num(x) or x < -1000 or x > 1000:
        return {"error": "The first coordinate must be a number from -1000 to 1000."}
    if not _is_num(y) or y < -1000 or y > 1000:
        return {"error": "The second coordinate must be a number from -1000 to 1000."}
    form_value = _r5(a * x + b * y)
    form_norm = _r5(math.sqrt(a * a + b * b))
    first_contrib = _r5(a * x)
    second_contrib = _r5(b * y)
    return {"a": a, "b": b, "x": x, "y": y, "form_value": form_value, "form_norm": form_norm, "first_contrib": first_contrib, "second_contrib": second_contrib}
def _inputs_phrase(inp):
    return f"a differential forms calculator with first component {_fmt(inp.get('a'))}, second component {_fmt(inp.get('b'))}, first coordinate {_fmt(inp.get('x'))} and second coordinate {_fmt(inp.get('y'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The form value is {_fmt(res['form_value'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The form value is {_fmt(res['form_value'])}.", f"The form norm is {_fmt(res['form_norm'])}.", f"The first contribution is {_fmt(res['first_contrib'])}."]
def alt_line(inp, res):
    return f"Check the form the other way: the form value minus the first contribution is {_fmt(_r5(res['form_value'] - res['first_contrib']))}, which is the second contribution."
def alt_agrees(inp, res):
    return abs((res["form_value"] - res["first_contrib"]) - res["second_contrib"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"form value {_fmt(res['form_value'])}", f"form norm {_fmt(res['form_norm'])}", f"first contribution {_fmt(res['first_contrib'])}", f"second contribution {_fmt(res['second_contrib'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['x'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['y'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['form_value'] > 23:
            over += 1
    return f'100 seeded differential forms calculators: {over} with form value over 23 and {100 - over} at or under it.'

inputs = {'a': 2, 'b': 3, 'x': 4, 'y': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

