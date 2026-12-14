"""Demo program for the Ratio Table Calculator Database (ratio-table-calculator-signature).
Run: python3 demo-ratio-table-calculator-signature.py
The calculator computes from the numbers given.
"""
# ratio-table-calculator-signature record 1: What A Ratio Table Calculator Is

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
    k = inp.get("k")
    if not _is_whole(a) or a < 1 or a > 1000:
        return {"error": "The first ratio part must be a whole number from 1 to 1000."}
    if not _is_whole(b) or b < 1 or b > 1000:
        return {"error": "The second ratio part must be a whole number from 1 to 1000."}
    if not _is_whole(k) or k < 1 or k > 1000:
        return {"error": "The multiplier must be a whole number from 1 to 1000."}
    scaled_a = _r5(a * k)
    scaled_b = _r5(b * k)
    scaled_total = _r5(a * k + b * k)
    ratio_decimal = _r5(a / b)
    return {"a": a, "b": b, "k": k, "scaled_a": scaled_a, "scaled_b": scaled_b, "scaled_total": scaled_total, "ratio_decimal": ratio_decimal}
def _inputs_phrase(inp):
    return f"a ratio table calculator with first ratio part {_fmt(inp.get('a'))}, second ratio part {_fmt(inp.get('b'))} and multiplier {_fmt(inp.get('k'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scaled first part is {_fmt(res['scaled_a'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scaled first part is {_fmt(res['scaled_a'])}.", f"The scaled second part is {_fmt(res['scaled_b'])}.", f"The scaled total is {_fmt(res['scaled_total'])}."]
def alt_line(inp, res):
    return f"Check the scaled part the other way: the scaled first part over the first part is {_fmt(_r5(res['scaled_a'] / res['a']))}, which is the multiplier."
def alt_agrees(inp, res):
    return abs(res["scaled_a"] / res["a"] - res["k"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scaled first part {_fmt(res['scaled_a'])}", f"scaled second part {_fmt(res['scaled_b'])}", f"scaled total {_fmt(res['scaled_total'])}", f"ratio decimal {_fmt(res['ratio_decimal'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(1, 1000 + 1)
        inp['b'] = rng.randrange(1, 1000 + 1)
        inp['k'] = rng.randrange(1, 1000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['scaled_a'] > 12:
            over += 1
    return f'100 seeded ratio table calculators: {over} with scaled first part over 12 and {100 - over} at or under it.'

inputs = {'a': 2, 'b': 4, 'k': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

