"""Demo program for the Historical Currency Conversion Calculator Database (historical-currency-conversion-calculator-signature).
Run: python3 demo-historical-currency-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# historical-currency-conversion-calculator-signature record 1: What A Historical Currency Conversion Calculator Is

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
    amount = inp.get("amount")
    if not _is_num(amount) or amount < 1 or amount > 100000:
        return {"error": "The amount must be a number from one to one hundred thousand."}
    old_rate = inp.get("old_rate")
    if not _is_num(old_rate) or old_rate < 0.01 or old_rate > 1000:
        return {"error": "The old rate must be a number from one hundredth to one thousand."}
    new_rate = inp.get("new_rate")
    if not _is_num(new_rate) or new_rate < 0.01 or new_rate > 1000:
        return {"error": "The new rate must be a number from one hundredth to one thousand."}
    old_v = _r5(amount * old_rate)
    new_v = _r5(amount * new_rate)
    ratio = _r5(new_rate / old_rate)
    conv = _r5(old_v / new_rate)
    return {"amount": amount, "old_rate": old_rate, "new_rate": new_rate, "old_value": old_v, "new_value": new_v, "rate_ratio": ratio, "converted": conv}
def _inputs_phrase(inp):
    return f"an amount of {_fmt(inp.get('amount'))} at an old rate of {_fmt(inp.get('old_rate'))} and a new rate of {_fmt(inp.get('new_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rate ratio is {_fmt(inp.get('new_rate'))} over {_fmt(inp.get('old_rate'))}, which is {_fmt(res['rate_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The old value is {_fmt(inp.get('amount'))} times {_fmt(inp.get('old_rate'))}, which is {_fmt(res['old_value'])}." , f"The new value is {_fmt(inp.get('amount'))} times {_fmt(inp.get('new_rate'))}, which is {_fmt(res['new_value'])}." , f"The converted amount is {_fmt(res['old_value'])} over {_fmt(inp.get('new_rate'))}, which is {_fmt(res['converted'])}." ]
def alt_line(inp, res):
    return f"Check the old value the other way: the converted amount times the new rate is {_fmt(_r5(res['converted'] * res['new_rate']))}, which is the old value." 
def alt_agrees(inp, res):
    return abs(res["converted"] * res["new_rate"] - res["old_value"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"old value {_fmt(res['old_value'])}", f"new value {_fmt(res['new_value'])}", f"rate ratio {_fmt(res['rate_ratio'])}", f"converted {_fmt(res['converted'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(1, 100001) / 100.0
        n = rng.randrange(1, 100001) / 100.0
        if n / o > 1.25:
            over += 1
    return f'100 seeded conversions: {over} with a rate ratio over one and one quarter and {100 - over} at or under it.'

inputs = {'amount': 100, 'old_rate': 4, 'new_rate': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

