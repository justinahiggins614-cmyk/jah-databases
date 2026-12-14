"""Demo program for the Mixed Number Calculator Database (mixed-number-calculator-signature).
Run: python3 demo-mixed-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# mixed-number-calculator-signature record 1: What A Mixed Number Calculator Is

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
    whole = inp.get("whole")
    num = inp.get("num")
    den = inp.get("den")
    if not _is_whole(whole) or whole < 0 or whole > 1000000:
        return {"error": "The whole part must be a whole number from 0 to 1000000."}
    if not _is_whole(num) or num < 0 or num > 1000000:
        return {"error": "The numerator must be a whole number from 0 to 1000000."}
    if not _is_whole(den) or den < 1 or den > 1000000:
        return {"error": "The denominator must be a whole number from 1 to 1000000."}
    improper_numerator = _r5(whole * den + num)
    decimal_value = _r5(improper_numerator / den)
    fractional_part = _r5(num / den)
    return {"whole": whole, "num": num, "den": den, "improper_numerator": improper_numerator, "decimal_value": decimal_value, "fractional_part": fractional_part}
def _inputs_phrase(inp):
    return f"a mixed number calculator with whole part {_fmt(inp.get('whole'))}, numerator {_fmt(inp.get('num'))} and denominator {_fmt(inp.get('den'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The decimal value is {_fmt(res['decimal_value'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The improper numerator is {_fmt(res['improper_numerator'])}.", f"The decimal value is {_fmt(res['decimal_value'])}.", f"The whole part is {_fmt(res['whole'])}."]
def alt_line(inp, res):
    return f"Check the decimal the other way: the decimal value times the denominator is {_fmt(_r5(res['decimal_value'] * res['den']))}, which is the improper numerator."
def alt_agrees(inp, res):
    return abs(res["decimal_value"] * res["den"] - res["improper_numerator"]) <= 0.01 * max(1.0, abs(res["improper_numerator"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"improper numerator {_fmt(res['improper_numerator'])}", f"decimal value {_fmt(res['decimal_value'])}", f"whole part {_fmt(res['whole'])}", f"fractional part {_fmt(res['fractional_part'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['whole'] = rng.randrange(0, 1000000 + 1)
        inp['num'] = rng.randrange(0, 1000000 + 1)
        inp['den'] = rng.randrange(1, 1000000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['decimal_value'] > 2.5:
            over += 1
    return f'100 seeded mixed number calculators: {over} with decimal value over 2.5 and {100 - over} at or under it.'

inputs = {'whole': 2, 'num': 2, 'den': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

