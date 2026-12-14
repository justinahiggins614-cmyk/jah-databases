"""Demo program for the Long Division Calculator Database (long-division-calculator-signature).
Run: python3 demo-long-division-calculator-signature.py
The calculator computes from the numbers given.
"""
# long-division-calculator-signature record 1: What A Long Division Calculator Is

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
    dividend = inp.get("dividend")
    divisor = inp.get("divisor")
    if not _is_whole(dividend) or dividend < 0 or dividend > 1000000:
        return {"error": "The dividend must be a whole number from 0 to 1000000."}
    if not _is_whole(divisor) or divisor < 1 or divisor > 1000000:
        return {"error": "The divisor must be a whole number from 1 to 1000000."}
    quotient = dividend // divisor
    remainder = dividend % divisor
    decimal_quotient = _r5(dividend / divisor)
    check = _r5(quotient * divisor + remainder)
    return {"dividend": dividend, "divisor": divisor, "quotient": quotient, "remainder": remainder, "decimal_quotient": decimal_quotient, "check": check}
def _inputs_phrase(inp):
    return f"a long division calculator with dividend {_fmt(inp.get('dividend'))} and divisor {_fmt(inp.get('divisor'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The decimal quotient is {_fmt(res['decimal_quotient'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The quotient is {_fmt(res['quotient'])}.", f"The remainder is {_fmt(res['remainder'])}.", f"The decimal quotient is {_fmt(res['decimal_quotient'])}."]
def alt_line(inp, res):
    return f"Check the division the other way: the quotient times the divisor plus the remainder is {_fmt(res['check'])}, which is the dividend."
def alt_agrees(inp, res):
    return abs(res["check"] - res["dividend"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"quotient {_fmt(res['quotient'])}", f"remainder {_fmt(res['remainder'])}", f"decimal quotient {_fmt(res['decimal_quotient'])}", f"check {_fmt(res['check'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['dividend'] = rng.randrange(0, 1000000 + 1)
        inp['divisor'] = rng.randrange(1, 1000000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['decimal_quotient'] > 12.5:
            over += 1
    return f'100 seeded long division calculators: {over} with decimal quotient over 12.5 and {100 - over} at or under it.'

inputs = {'dividend': 100, 'divisor': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

