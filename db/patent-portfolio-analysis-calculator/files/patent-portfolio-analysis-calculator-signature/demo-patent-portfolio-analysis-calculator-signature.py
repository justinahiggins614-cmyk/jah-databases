"""Demo program for the Patent Portfolio Analysis Calculator Database (patent-portfolio-analysis-calculator-signature).
Run: python3 demo-patent-portfolio-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# patent-portfolio-analysis-calculator-signature record 1: What A Patent Portfolio Analysis Calculator Is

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
    patents = inp.get("patents")
    if not _is_whole(patents) or patents < 1 or patents > 100000:
        return {"error": "The patents must be a whole number from one to one hundred thousand."}
    patents = int(patents)
    avg_value = inp.get("avg_value")
    if not _is_num(avg_value) or avg_value < 1 or avg_value > 1000000:
        return {"error": "The average value must be a number from one to one million."}
    maintenance_per_patent = inp.get("maintenance_per_patent")
    if not _is_num(maintenance_per_patent) or maintenance_per_patent < 1 or maintenance_per_patent > 10000:
        return {"error": "The maintenance per patent must be a number from one to ten thousand."}
    portfolio_value = _r5(patents * avg_value)
    maintenance_total = _r5(patents * maintenance_per_patent)
    net_value = _r5(portfolio_value - maintenance_total)
    maintenance_pct = _r5(maintenance_total / portfolio_value * 100)
    return {"patents": patents, "avg_value": avg_value, "maintenance_per_patent": maintenance_per_patent, "portfolio_value": portfolio_value, "maintenance_total": maintenance_total, "net_value": net_value, "maintenance_pct": maintenance_pct}
def _inputs_phrase(inp):
    return f"a patent portfolio analysis calculator of {_fmt(inp.get('patents'))} patents, {_fmt(inp.get('avg_value'))} amount, and {_fmt(inp.get('maintenance_per_patent'))} amount"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The portfolio value is {_fmt(inp.get('patents'))} times {_fmt(inp.get('avg_value'))}, which is {_fmt(res['portfolio_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The portfolio value is {_fmt(inp.get('patents'))} times {_fmt(inp.get('avg_value'))}, which is {_fmt(res['portfolio_value'])}." , f"The maintenance total is {_fmt(inp.get('patents'))} times {_fmt(inp.get('maintenance_per_patent'))}, which is {_fmt(res['maintenance_total'])}." , f"The net value is {_fmt(res['portfolio_value'])} minus {_fmt(res['maintenance_total'])}, which is {_fmt(res['net_value'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the net value plus the maintenance total is {_fmt(_r5(res['net_value'] + res['maintenance_total']))}, which is the portfolio value." 
def alt_agrees(inp, res):
    return abs(res["net_value"] + res["maintenance_total"] - res["portfolio_value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"portfolio value {_fmt(res['portfolio_value'])}", f"maintenance total {_fmt(res['maintenance_total'])}", f"net value {_fmt(res['net_value'])}", f"maintenance share {_fmt(res['maintenance_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        patents = rng.randrange(1, 100001)
        avg_value = rng.randrange(100, 100000001) / 100
        maintenance_per_patent = rng.randrange(100, 1000001) / 100
        res = calc_compute({"patents": patents, "avg_value": avg_value, "maintenance_per_patent": maintenance_per_patent})
        if "error" not in res and res["portfolio_value"] > 1000000.0:
            over += 1
    return f'100 seeded patent portfolio analysis calculators: {over} with portfolio value over 1000000 and {100 - over} at or under it.'

inputs = {'patents': 100, 'avg_value': 10000, 'maintenance_per_patent': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

