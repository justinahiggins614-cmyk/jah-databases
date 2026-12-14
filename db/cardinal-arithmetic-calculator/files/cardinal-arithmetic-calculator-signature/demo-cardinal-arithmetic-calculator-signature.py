"""Demo program for the Cardinal Arithmetic Calculator Database (cardinal-arithmetic-calculator-signature).
Run: python3 demo-cardinal-arithmetic-calculator-signature.py
The calculator computes from the numbers given.
"""
# cardinal-arithmetic-calculator-signature record 1: What A Cardinal Arithmetic Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    n = inp.get("n")
    if not _is_whole(a) or a < 0 or a > 1000:
        return {"error": "The first cardinal must be a whole number from zero to one thousand."}
    if not _is_whole(b) or b < 0 or b > 1000:
        return {"error": "The second cardinal must be a whole number from zero to one thousand."}
    if not _is_whole(n) or n < 0 or n > 10:
        return {"error": "The aleph index must be a whole number from zero to ten."}
    card_sum = _r5(a + b)
    card_product = _r5(a * b)
    power_log = _r5(b * math.log10(a + 1))
    aleph_size = _r5(math.pow(2, n))
    return {"a": int(a), "b": int(b), "n": int(n), "card_sum": card_sum, "card_product": card_product, "power_log": power_log, "aleph_size": aleph_size}
def _inputs_phrase(inp):
    return f"A cardinal arithmetic calculator with first cardinal {_fmt(inp.get('a'))}, second cardinal {_fmt(inp.get('b'))}, aleph index {_fmt(inp.get('n'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cardinal sum is {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))}, which is {_fmt(res['card_sum'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cardinal sum is {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))}, which is {_fmt(res['card_sum'])}.", f"The cardinal product is {_fmt(inp.get('a'))} times {_fmt(inp.get('b'))}, which is {_fmt(res['card_product'])}.", f"The power log is {_fmt(inp.get('b'))} times the log of {_fmt(inp.get('a'))} plus one, which is {_fmt(res['power_log'])}."]
def alt_line(inp, res):
    return f"Check the cardinal sum the other way: the first cardinal plus the second cardinal is {_fmt(_r5(res['a'] + res['b']))}, which is the cardinal sum."
def alt_agrees(inp, res):
    return abs(res['card_sum'] - (res['a'] + res['b'])) <= 0.00001 * max(1, abs(res['card_sum']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cardinal sum {_fmt(res['card_sum'])}", f"cardinal product {_fmt(res['card_product'])}", f"power log {_fmt(res['power_log'])}", f"aleph power {_fmt(res['aleph_size'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"a": rng.randrange(0, 1001), "b": rng.randrange(0, 1001), "n": rng.randrange(0, 11)}
        res = calc_compute(inp)
        if "error" not in res and res['card_sum'] > 100:
            over += 1
    return f'100 seeded cardinal arithmetic calculators: {over} with cardinal sum over 100 and {100 - over} at or under it.'

inputs = {'a': 100, 'b': 50, 'n': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

