"""Demo program for the Significant Measurement Calculator Database (significant-measurement-calculator-signature).
Run: python3 demo-significant-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# significant-measurement-calculator-signature record 1: What A Significant Measurement Calculator Is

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
    value = inp.get("value")
    digits = inp.get("digits")
    if not _is_num(value) or value < -1000000 or value > 1000000:
        return {"error": "The value must be a number from -1000000 to 1000000."}
    if not _is_whole(digits) or digits < 1 or digits > 6:
        return {"error": "The significant digits must be a whole number from 1 to 6."}
    if value == 0:
        return {"value": value, "digits": digits, "rounded": 0.0, "change": 0.0, "rel_change_pct": 0.0}
    exp_u = math.floor(math.log10(abs(value))) - digits + 1
    factor = math.pow(10, exp_u)
    rounded_u = math.floor(value / factor + 0.5) * factor
    rounded = _r5(rounded_u)
    change_u = value - rounded_u
    change = _r5(change_u)
    rel_change_pct = _r5(abs(change_u) / abs(value) * 100)
    return {"value": value, "digits": digits, "rounded": rounded, "change": change, "rel_change_pct": rel_change_pct}
def _inputs_phrase(inp):
    return f"a significant measurement calculator with value {_fmt(inp.get('value'))} and significant digits {_fmt(inp.get('digits'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rounded value is {_fmt(res['rounded'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rounded value is {_fmt(res['rounded'])}.", f"The change is {_fmt(res['change'])}.", f"The relative change is {_fmt(res['rel_change_pct'])}."]
def alt_line(inp, res):
    return f"Check the rounding the other way: the rounded value plus the change is {_fmt(_r5(res['rounded'] + res['change']))}, which is the value."
def alt_agrees(inp, res):
    return abs(res["rounded"] + res["change"] - res["value"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rounded value {_fmt(res['rounded'])}", f"change {_fmt(res['change'])}", f"relative change {_fmt(res['rel_change_pct'])}", f"significant digits {_fmt(res['digits'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['value'] = rng.randrange(-100000000, 100000000 + 1) / 100
        inp['digits'] = rng.randrange(1, 6 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['rounded'] > 120:
            over += 1
    return f'100 seeded significant measurement calculators: {over} with rounded value over 120 and {100 - over} at or under it.'

inputs = {'value': 123.456, 'digits': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

