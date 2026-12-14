"""Demo program for the Public Sector Risk Calculator Database (public-sector-risk-calculator-signature).
Run: python3 demo-public-sector-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# public-sector-risk-calculator-signature record 1: What A Public Sector Risk Calculator Is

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
    projects = inp.get("projects")
    if not _is_whole(projects) or projects < 1 or projects > 1000:
        return {"error": "The projects must be a whole number from one to one thousand."}
    at_risk = inp.get("at_risk")
    if not _is_whole(at_risk) or at_risk < 0 or at_risk > 1000:
        return {"error": "The at risk projects must be a whole number from zero to one thousand."}
    budget_m = inp.get("budget_m")
    if not _is_num(budget_m) or budget_m < 1 or budget_m > 10000:
        return {"error": "The budget in millions must be a number from one to ten thousand."}
    impact = inp.get("impact")
    if not _is_num(impact) or impact < 1 or impact > 10:
        return {"error": "The impact rating must be a number from one to ten."}
    if at_risk > projects:
        return {"error": "The at risk projects must not exceed the projects."}
    rate = _r5(at_risk / projects)
    pct = _r5(rate * 100)
    exposure = _r5(budget_m * rate)
    reserve = _r5(exposure * impact / 10)
    return {"projects": int(projects), "at_risk": int(at_risk), "budget_m": budget_m, "impact": impact, "risk_rate": rate, "risk_pct": pct, "exposure_m": exposure, "reserve_m": reserve}
def _inputs_phrase(inp):
    return f"a portfolio of {_fmt(inp.get('projects'))} projects with {_fmt(inp.get('at_risk'))} at risk, a budget of {_fmt(inp.get('budget_m'))} million and an impact of {_fmt(inp.get('impact'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risk rate is {_fmt(inp.get('at_risk'))} over {_fmt(inp.get('projects'))}, which is {_fmt(res['risk_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk rate is {_fmt(inp.get('at_risk'))} over {_fmt(inp.get('projects'))}, which is {_fmt(res['risk_rate'])}." , f"The risk percent is the risk rate times one hundred, which is {_fmt(res['risk_pct'])}." , f"The exposure is {_fmt(inp.get('budget_m'))} times {_fmt(res['risk_rate'])}, which is {_fmt(res['exposure_m'])}." ]
def alt_line(inp, res):
    return f"Check the reserve the other way: the exposure times the impact over ten is {_fmt(_r5(res['exposure_m'] * res['impact'] / 10))}, which is the reserve." 
def alt_agrees(inp, res):
    return abs(res["reserve_m"] - res["exposure_m"] * res["impact"] / 10) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risk rate {_fmt(res['risk_rate'])}", f"risk percent {_fmt(res['risk_pct'])}", f"exposure in millions {_fmt(res['exposure_m'])}", f"reserve in millions {_fmt(res['reserve_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 1001)
        a = rng.randrange(0, p + 1)
        if a / p > 0.2:
            over += 1
    return f'100 seeded portfolios: {over} with a risk rate over one fifth and {100 - over} at or under it.'

inputs = {'projects': 120, 'at_risk': 18, 'budget_m': 250, 'impact': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

