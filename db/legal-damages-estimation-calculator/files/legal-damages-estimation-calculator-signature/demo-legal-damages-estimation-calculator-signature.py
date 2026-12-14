"""Demo program for the Legal Damages Estimation Calculator Database (legal-damages-estimation-calculator-signature).
Run: python3 demo-legal-damages-estimation-calculator-signature.py
The calculator computes from the numbers given.
"""
# legal-damages-estimation-calculator-signature record 1: What A Legal Damages Estimation Calculator Is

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
    base_amount = inp.get("base_amount")
    if not _is_num(base_amount) or base_amount < 1 or base_amount > 1000000:
        return {"error": "The base amount must be a number from one to one million."}
    multiplier = inp.get("multiplier")
    if not _is_num(multiplier) or multiplier < 1 or multiplier > 10:
        return {"error": "The multiplier must be a number from one to ten."}
    years = inp.get("years")
    if not _is_num(years) or years < 1 or years > 50:
        return {"error": "The years must be a number from one to fifty."}
    damages = _r5(base_amount * multiplier)
    interest = _r5(damages * years / 20)
    total = _r5(damages + interest)
    per_year = _r5(total / years)
    return {"base_amount": base_amount, "multiplier": multiplier, "years": years, "damages": damages, "interest": interest, "total": total, "per_year": per_year}
def _inputs_phrase(inp):
    return f"a legal damages estimation calculator of {_fmt(inp.get('base_amount'))} amount, {_fmt(inp.get('multiplier'))} factor, and {_fmt(inp.get('years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The damages are {_fmt(inp.get('base_amount'))} times {_fmt(inp.get('multiplier'))}, which is {_fmt(res['damages'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The damages are {_fmt(inp.get('base_amount'))} times {_fmt(inp.get('multiplier'))}, which is {_fmt(res['damages'])}." , f"The interest is {_fmt(res['damages'])} times {_fmt(inp.get('years'))} over twenty, which is {_fmt(res['interest'])}." , f"The total is {_fmt(res['damages'])} plus {_fmt(res['interest'])}, which is {_fmt(res['total'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the damages plus the interest is {_fmt(_r5(res['damages'] + res['interest']))}, which is the total." 
def alt_agrees(inp, res):
    return abs(res["damages"] + res["interest"] - res["total"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"damages {_fmt(res['damages'])}", f"interest {_fmt(res['interest'])}", f"total {_fmt(res['total'])}", f"amount per year {_fmt(res['per_year'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        base_amount = rng.randrange(100, 100000001) / 100
        multiplier = rng.randrange(100, 1001) / 100
        years = rng.randrange(100, 5001) / 100
        res = calc_compute({"base_amount": base_amount, "multiplier": multiplier, "years": years})
        if "error" not in res and res["damages"] > 20000.0:
            over += 1
    return f'100 seeded legal damages estimation calculators: {over} with damages over 20000 and {100 - over} at or under it.'

inputs = {'base_amount': 10000, 'multiplier': 2, 'years': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

