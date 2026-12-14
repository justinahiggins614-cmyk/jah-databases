"""Demo program for the Reliability-Centered Maintenance Calculator Database (reliability-centered-maintenance-calculator-signature).
Run: python3 demo-reliability-centered-maintenance-calculator-signature.py
The calculator computes from the numbers given.
"""
# reliability-centered-maintenance-calculator-signature record 1: What A Reliability-Centered Maintenance Calculator Is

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
    mtbf = inp.get("mtbf")
    mttr = inp.get("mttr")
    cost = inp.get("cost_per_failure")
    if not _is_num(mtbf) or mtbf < 100 or mtbf > 100000:
        return {"error": "The mean time between failures must be a number from one hundred to one hundred thousand."}
    if not _is_num(mttr) or mttr < 0.5 or mttr > 500:
        return {"error": "The mean time to repair must be a number from one half to five hundred."}
    if not _is_whole(cost) or cost < 100 or cost > 100000:
        return {"error": "The cost per failure must be a whole number from one hundred to one hundred thousand."}
    avail = _r5(mtbf / (mtbf + mttr) * 100)
    failures = _r5(8760 / (mtbf + mttr))
    annual = _r5(failures * cost)
    maint = _r5(failures * mttr)
    return {"mtbf": mtbf, "mttr": mttr, "cost_per_failure": cost,
            "availability": avail, "failures_per_year": failures,
            "annual_cost": annual, "maint_hours": maint}
def _inputs_phrase(inp):
    return f"a machine with mean time between failures {_fmt(inp.get('mtbf'))} hours, mean time to repair {_fmt(inp.get('mttr'))} hours, and cost per failure {_fmt(inp.get('cost_per_failure'))} dollars" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The availability is {_fmt(inp.get('mtbf'))} over {_fmt(inp.get('mtbf'))} plus {_fmt(inp.get('mttr'))} times one hundred, which is {_fmt(res['availability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The availability is {_fmt(inp.get('mtbf'))} over {_fmt(inp.get('mtbf'))} plus {_fmt(inp.get('mttr'))} times one hundred, which is {_fmt(res['availability'])}." , f"The failures per year are eight thousand seven hundred and sixty over {_fmt(inp.get('mtbf'))} plus {_fmt(inp.get('mttr'))}, which is {_fmt(res['failures_per_year'])}." , f"The annual cost is {_fmt(res['failures_per_year'])} times {_fmt(inp.get('cost_per_failure'))}, which is {_fmt(res['annual_cost'])}." ]
def alt_line(inp, res):
    return f"Check the repair time the other way: the maintenance hours over the failures per year is {_fmt(_r5(res['maint_hours'] / res['failures_per_year']))}, which is close to the repair time." 
def alt_agrees(inp, res):
    return abs(res["mttr"] - res["maint_hours"] / res["failures_per_year"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"availability {_fmt(res['availability'])}", f"failures per year {_fmt(res['failures_per_year'])}", f"annual cost {_fmt(res['annual_cost'])}", f"maintenance hours {_fmt(res['maint_hours'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"mtbf": rng.randrange(10000, 10000001) / 100, "mttr": rng.randrange(50, 50001) / 100, "cost_per_failure": rng.randrange(100, 100001)}
        res = calc_compute(inp)
        if res["availability"] > 99.9:
            over += 1
    return f'100 seeded reliability-centered maintenance calculators: {over} over ninety-nine point nine percent availability and {100 - over} at or under ninety-nine point nine percent availability.'

inputs = {'mtbf': 5000, 'mttr': 10, 'cost_per_failure': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

