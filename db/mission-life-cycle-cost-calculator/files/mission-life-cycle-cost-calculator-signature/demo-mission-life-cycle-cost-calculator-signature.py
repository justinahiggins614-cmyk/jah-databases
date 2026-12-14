"""Demo program for the Mission Life-Cycle Cost Calculator Database (mission-life-cycle-cost-calculator-signature).
Run: python3 demo-mission-life-cycle-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# mission-life-cycle-cost-calculator-signature record 1: What A Mission Life-Cycle Cost Calculator Is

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
    development = inp.get("development")
    if not _is_whole(development) or development < 1000 or development > 100000000:
        return {"error": "The development cost must be a whole number from one thousand to one hundred million."}
    ops_year = inp.get("ops_year")
    if not _is_whole(ops_year) or ops_year < 1000 or ops_year > 100000000:
        return {"error": "The operations per year must be a whole number from one thousand to one hundred million."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    disposal = inp.get("disposal")
    if not _is_whole(disposal) or disposal < 0 or disposal > 100000000:
        return {"error": "The disposal cost must be a whole number from zero to one hundred million."}
    ops_total = _r5(ops_year * years)
    total = _r5(development + ops_total + disposal)
    per_year = _r5(total / years)
    disposal_share = _r5(disposal / total * 100)
    return {"development": int(development), "ops_year": int(ops_year), "years": int(years), "disposal": int(disposal), "ops_total": ops_total, "total": total, "per_year": per_year, "disposal_share": disposal_share}
def _inputs_phrase(inp):
    return f"a mission life cycle cost calculator with development cost {_fmt(inp.get('development'))} currency, operations per year {_fmt(inp.get('ops_year'))} currency, years {_fmt(inp.get('years'))} years and disposal cost {_fmt(inp.get('disposal'))} currency"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The operations total is the operations per year times the years, which is {_fmt(res['ops_total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The operations total is the operations per year times the years, which is {_fmt(res['ops_total'])}.", f"The total cost is the development cost plus the operations total plus the disposal cost, which is {_fmt(res['total'])}.", f"The cost per year is the total cost over the years, which is {_fmt(res['per_year'])}."]
def alt_line(inp, res):
    return f"Check the total cost the other way: the development cost plus the operations total plus the disposal cost, which is {_fmt(_r5(res['development'] + res['ops_total'] + res['disposal']))}."
def alt_agrees(inp, res):
    return abs(res['total'] - (_r5(res['development'] + res['ops_total'] + res['disposal']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"operations total {_fmt(res['ops_total'])}", f"total cost {_fmt(res['total'])}", f"cost per year {_fmt(res['per_year'])}", f"disposal share {_fmt(res['disposal_share'])}"]
def seeded_hundred():
    rng = random.Random(1369)
    over = 0
    for _ in range(100):
        development = rng.randrange(1000, 100000001)
        ops_year = rng.randrange(1000, 100000001)
        years = rng.randrange(1, 51)
        disposal = rng.randrange(0, 100000001)
        s = calc_compute({'development': development, 'ops_year': ops_year, 'years': years, 'disposal': disposal})
        if s['ops_total'] > 1000000:
            over += 1
    return f'100 seeded mission life cycle cost calculators: {over} with operations total over one million and {100 - over} at or under it.'

inputs = {'development': 1000000, 'ops_year': 200000, 'years': 10, 'disposal': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

