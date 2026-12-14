"""Demo program for the Algorithmic Randomness Calculator Database (algorithmic-randomness-calculator-signature).
Run: python3 demo-algorithmic-randomness-calculator-signature.py
The calculator computes from the numbers given.
"""
# algorithmic-randomness-calculator-signature record 1: What An Algorithmic Randomness Calculator Is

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
    ones = inp.get("ones")
    symbols = inp.get("symbols")
    runs = inp.get("runs")
    alphabet = inp.get("alphabet")
    if not _is_whole(ones) or ones < 1 or ones > 100000:
        return {"error": "The ones must be a whole number from one to one hundred thousand."}
    if not _is_whole(symbols) or symbols < 1 or symbols > 100000:
        return {"error": "The symbols must be a whole number from one to one hundred thousand."}
    if not _is_whole(runs) or runs < 1 or runs > 10000:
        return {"error": "The runs must be a whole number from one to ten thousand."}
    if not _is_whole(alphabet) or alphabet < 1 or alphabet > 1000:
        return {"error": "The alphabet must be a whole number from one to one thousand."}
    total = ones + symbols + runs + alphabet
    share = _r5(ones / (ones + symbols) * 100)
    product = ones * runs
    per = _r5(total / alphabet)
    return {"ones": int(ones), "symbols": int(symbols), "runs": int(runs), "alphabet": int(alphabet),
            "total": total, "share_pct": share, "product": product, "per_unit": per}
def _inputs_phrase(inp):
    return f"a algorithmic randomness calculator of {_fmt(inp.get('ones'))} ones, {_fmt(inp.get('symbols'))} symbols, {_fmt(inp.get('runs'))} runs, and {_fmt(inp.get('alphabet'))} letters"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the ones plus the symbols plus the runs plus the letters, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the ones plus the symbols plus the runs plus the letters, which is {_fmt(res['total'])}.", f"The first share is the ones over the ones plus the symbols times one hundred, which is {_fmt(res['share_pct'])}.", f"The combined product is the ones times the runs, which is {_fmt(res['product'])}."]
def alt_line(inp, res):
    return f"Check the first share the other way: one hundred minus the symbols over the ones plus the symbols times one hundred is {_fmt(_r5(100 - res['symbols'] / (res['ones'] + res['symbols']) * 100))}, which is the first share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["symbols"] / (res["ones"] + res["symbols"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"first share {_fmt(res['share_pct'])}", f"combined product {_fmt(res['product'])}", f"work each letter {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if a / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded algorithmic randomness calculator sets: {over} with a first share over fifty percent and {100 - over} at or under it.'

inputs = {'ones': 60, 'symbols': 40, 'runs': 30, 'alphabet': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

