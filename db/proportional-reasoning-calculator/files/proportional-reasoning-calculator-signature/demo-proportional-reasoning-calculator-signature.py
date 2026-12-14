"""Demo program for the Proportional Reasoning Calculator Database (proportional-reasoning-calculator-signature).
Run: python3 demo-proportional-reasoning-calculator-signature.py
The calculator computes from the numbers given.
"""
# proportional-reasoning-calculator-signature record 1: What A Proportional Reasoning Calculator Is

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
    c = inp.get("c")
    if not _is_whole(a) or a < 1 or a > 1000:
        return {"error": "The first term must be a whole number from 1 to 1000."}
    if not _is_whole(b) or b < 1 or b > 1000:
        return {"error": "The second term must be a whole number from 1 to 1000."}
    if not _is_whole(c) or c < 1 or c > 1000:
        return {"error": "The third term must be a whole number from 1 to 1000."}
    x_u = b * c / a
    missing_value = _r5(x_u)
    cross_product = _r5(a * x_u)
    ratio = _r5(a / b)
    scale_factor = _r5(c / a)
    return {"a": a, "b": b, "c": c, "missing_value": missing_value, "cross_product": cross_product, "ratio": ratio, "scale_factor": scale_factor}
def _inputs_phrase(inp):
    return f"a proportional reasoning calculator with first term {_fmt(inp.get('a'))}, second term {_fmt(inp.get('b'))} and third term {_fmt(inp.get('c'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The missing value is {_fmt(res['missing_value'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The missing value is {_fmt(res['missing_value'])}.", f"The cross product is {_fmt(res['cross_product'])}.", f"The ratio is {_fmt(res['ratio'])}."]
def alt_line(inp, res):
    return f"Check the missing value the other way: the missing value times the first term is {_fmt(_r5(res['missing_value'] * res['a']))}, which is the second term times the third term."
def alt_agrees(inp, res):
    return abs(res["missing_value"] * res["a"] - res["b"] * res["c"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"missing value {_fmt(res['missing_value'])}", f"cross product {_fmt(res['cross_product'])}", f"ratio {_fmt(res['ratio'])}", f"scale factor {_fmt(res['scale_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(1, 1000 + 1)
        inp['b'] = rng.randrange(1, 1000 + 1)
        inp['c'] = rng.randrange(1, 1000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['missing_value'] > 20:
            over += 1
    return f'100 seeded proportional reasoning calculators: {over} with missing value over 20 and {100 - over} at or under it.'

inputs = {'a': 2, 'b': 4, 'c': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

