"""Demo program for the Research Funding Allocation Calculator Database (research-funding-allocation-calculator-signature).
Run: python3 demo-research-funding-allocation-calculator-signature.py
The calculator computes from the numbers given.
"""
# research-funding-allocation-calculator-signature record 1: What A Research Funding Allocation Calculator Is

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
    total = inp.get("total_funding")
    projects = inp.get("projects")
    pct = inp.get("overhead_pct")
    if not _is_num(total) or total < 0 or total > 1000000000:
        return {"error": "The total funding must be a number from zero to one billion."}
    if not _is_whole(projects) or projects < 1 or projects > 10000:
        return {"error": "The projects must be a whole number from one to ten thousand."}
    if not _is_num(pct) or pct < 0 or pct > 100:
        return {"error": "The overhead percent must be a number from zero to one hundred."}
    oh = _r5(total * pct / 100)
    net = _r5(total - oh)
    pp = _r5(net / projects)
    return {"total_funding": total, "projects": int(projects), "overhead_pct": pct,
            "overhead_amount": oh, "net_funding": net, "funding_per_project": pp}
def _inputs_phrase(inp):
    return f"a fund of {_fmt(inp.get('total_funding'))} across {_fmt(inp.get('projects'))} projects with overhead {_fmt(inp.get('overhead_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The overhead amount is the total funding times the overhead percent over one hundred, which is {_fmt(res['overhead_amount'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The overhead amount is the total funding {_fmt(inp.get('total_funding'))} times the overhead percent {_fmt(inp.get('overhead_pct'))} over one hundred, which is {_fmt(res['overhead_amount'])}." , f"The net funding is the total funding {_fmt(inp.get('total_funding'))} minus the overhead amount {_fmt(res['overhead_amount'])}, which is {_fmt(res['net_funding'])}." , f"The funding per project is the net funding {_fmt(res['net_funding'])} over the projects {_fmt(inp.get('projects'))}, which is {_fmt(res['funding_per_project'])}." ]
def alt_line(inp, res):
    return f"Check the total funding the other way: the overhead amount plus the net funding is {_fmt(_r5(res['overhead_amount'] + res['net_funding']))}, which is the total funding." 
def alt_agrees(inp, res):
    return abs(res["total_funding"] - _r5(res["overhead_amount"] + res["net_funding"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"overhead amount {_fmt(res['overhead_amount'])}", f"net funding {_fmt(res['net_funding'])}", f"funding per project {_fmt(res['funding_per_project'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.randrange(0, 100000000001) / 100
        projects = rng.randrange(1, 10001)
        pct = rng.randrange(0, 10001) / 100
        if _r5(total * pct / 100) > 100000:
            over += 1
    return f'100 seeded funds: {over} with an overhead over one hundred thousand and {100 - over} at or under it.'

inputs = {'total_funding': 1000000, 'projects': 10, 'overhead_pct': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

