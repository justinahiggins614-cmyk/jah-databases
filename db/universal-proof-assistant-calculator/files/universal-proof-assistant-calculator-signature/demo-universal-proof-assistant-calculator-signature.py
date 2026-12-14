"""Demo program for the Universal Proof Assistant Calculator Database (universal-proof-assistant-calculator-signature).
Run: python3 demo-universal-proof-assistant-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-proof-assistant-calculator-signature record 1: What A Universal Proof Assistant Calculator Is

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
    theorems = inp.get("theorems")
    lemmas = inp.get("lemmas")
    tactics = inp.get("tactics")
    steps = inp.get("steps")
    if not _is_whole(theorems) or theorems < 1 or theorems > 100000:
        return {"error": "The theorems must be a whole number from one to one hundred thousand."}
    if not _is_whole(lemmas) or lemmas < 1 or lemmas > 100000:
        return {"error": "The lemmas must be a whole number from one to one hundred thousand."}
    if not _is_whole(tactics) or tactics < 1 or tactics > 100000:
        return {"error": "The tactics must be a whole number from one to one hundred thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 10000:
        return {"error": "The steps must be a whole number from one to ten thousand."}
    total = theorems + lemmas + tactics + steps
    share = _r5(theorems / (theorems + lemmas) * 100)
    product = theorems * tactics
    per = _r5(total / steps)
    return {"theorems": int(theorems), "lemmas": int(lemmas), "tactics": int(tactics), "steps": int(steps),
            "total": total, "share_pct": share, "product": product, "per_unit": per}
def _inputs_phrase(inp):
    return f"a universal proof assistant calculator of {_fmt(inp.get('theorems'))} theorems, {_fmt(inp.get('lemmas'))} lemmas, {_fmt(inp.get('tactics'))} tactics, and {_fmt(inp.get('steps'))} proof steps"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the theorems plus the lemmas plus the tactics plus the proof steps, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the theorems plus the lemmas plus the tactics plus the proof steps, which is {_fmt(res['total'])}.", f"The first share is the theorems over the theorems plus the lemmas times one hundred, which is {_fmt(res['share_pct'])}.", f"The combined product is the theorems times the tactics, which is {_fmt(res['product'])}."]
def alt_line(inp, res):
    return f"Check the first share the other way: one hundred minus the lemmas over the theorems plus the lemmas times one hundred is {_fmt(_r5(100 - res['lemmas'] / (res['theorems'] + res['lemmas']) * 100))}, which is the first share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["lemmas"] / (res["theorems"] + res["lemmas"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"first share {_fmt(res['share_pct'])}", f"combined product {_fmt(res['product'])}", f"work each step {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if a / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded universal proof assistant calculator sets: {over} with a first share over fifty percent and {100 - over} at or under it.'

inputs = {'theorems': 10, 'lemmas': 90, 'tactics': 1000, 'steps': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

