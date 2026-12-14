"""Demo program for the Place Value Calculator Database (place-value-calculator-signature).
Run: python3 demo-place-value-calculator-signature.py
The calculator computes from the numbers given.
"""
# place-value-calculator-signature record 1: What A Place Value Calculator Is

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
    n = inp.get("n")
    place = inp.get("place")
    if not _is_whole(n) or n < 0 or n > 999999:
        return {"error": "The number must be a whole number from 0 to 999999."}
    if place not in (1, 10, 100, 1000, 10000):
        return {"error": "The place value must be one of 1, 10, 100, 1000, 10000."}
    digit = (n // place) % 10
    digit_value = _r5(digit * place)
    remaining = _r5(n - digit * place)
    quotient = n // place
    return {"n": n, "place": place, "digit": digit, "digit_value": digit_value, "remaining": remaining, "quotient": quotient}
def _inputs_phrase(inp):
    return f"a place value calculator with number {_fmt(inp.get('n'))} and place value {_fmt(inp.get('place'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The digit value is {_fmt(res['digit_value'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The digit is {_fmt(res['digit'])}.", f"The digit value is {_fmt(res['digit_value'])}.", f"The remaining is {_fmt(res['remaining'])}."]
def alt_line(inp, res):
    return f"Check the digit value the other way: the digit value plus the remaining part is {_fmt(_r5(res['digit_value'] + res['remaining']))}, which is the number."
def alt_agrees(inp, res):
    return abs((res["digit_value"] + res["remaining"]) - res["n"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"digit {_fmt(res['digit'])}", f"digit value {_fmt(res['digit_value'])}", f"remaining {_fmt(res['remaining'])}", f"quotient {_fmt(res['quotient'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['n'] = rng.randrange(0, 999999 + 1)
        inp['place'] = rng.choice([1, 10, 100, 1000, 10000])
        res = calc_compute(inp)
        if "error" not in res and res['digit_value'] > 700:
            over += 1
    return f'100 seeded place value calculators: {over} with digit value over 700 and {100 - over} at or under it.'

inputs = {'n': 4732, 'place': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

