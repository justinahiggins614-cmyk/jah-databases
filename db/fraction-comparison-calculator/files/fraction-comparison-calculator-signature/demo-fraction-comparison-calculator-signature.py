"""Demo program for the Fraction Comparison Calculator Database (fraction-comparison-calculator-signature).
Run: python3 demo-fraction-comparison-calculator-signature.py
The calculator computes from the numbers given.
"""
# fraction-comparison-calculator-signature record 1: What A Fraction Comparison Calculator Is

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
    d = inp.get("d")
    if not _is_whole(a) or a < 0 or a > 1000:
        return {"error": "The first numerator must be a whole number from 0 to 1000."}
    if not _is_whole(b) or b < 1 or b > 1000:
        return {"error": "The first denominator must be a whole number from 1 to 1000."}
    if not _is_whole(c) or c < 0 or c > 1000:
        return {"error": "The second numerator must be a whole number from 0 to 1000."}
    if not _is_whole(d) or d < 1 or d > 1000:
        return {"error": "The second denominator must be a whole number from 1 to 1000."}
    cross_a = _r5(a * d)
    cross_b = _r5(c * b)
    decimal_a = _r5(a / b)
    decimal_b = _r5(c / d)
    return {"a": a, "b": b, "c": c, "d": d, "cross_a": cross_a, "cross_b": cross_b, "decimal_a": decimal_a, "decimal_b": decimal_b}
def _inputs_phrase(inp):
    return f"a fraction comparison calculator with first numerator {_fmt(inp.get('a'))}, first denominator {_fmt(inp.get('b'))}, second numerator {_fmt(inp.get('c'))} and second denominator {_fmt(inp.get('d'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The first decimal is {_fmt(res['decimal_a'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first cross product is {_fmt(res['cross_a'])}.", f"The second cross product is {_fmt(res['cross_b'])}.", f"The first decimal is {_fmt(res['decimal_a'])}."]
def alt_line(inp, res):
    return f"Check the first fraction the other way: the first decimal times the first denominator is {_fmt(_r5(res['decimal_a'] * res['b']))}, which is the first numerator."
def alt_agrees(inp, res):
    return abs(res["decimal_a"] * res["b"] - res["a"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first cross product {_fmt(res['cross_a'])}", f"second cross product {_fmt(res['cross_b'])}", f"first decimal {_fmt(res['decimal_a'])}", f"second decimal {_fmt(res['decimal_b'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(0, 1000 + 1)
        inp['b'] = rng.randrange(1, 1000 + 1)
        inp['c'] = rng.randrange(0, 1000 + 1)
        inp['d'] = rng.randrange(1, 1000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['decimal_a'] > 0.75:
            over += 1
    return f'100 seeded fraction comparison calculators: {over} with first decimal over 0.75 and {100 - over} at or under it.'

inputs = {'a': 6, 'b': 8, 'c': 4, 'd': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

