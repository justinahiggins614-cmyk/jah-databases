"""Demo program for the Systems Threat Modeling Calculator Database (systems-threat-modeling-calculator-signature).
Run: python3 demo-systems-threat-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# systems-threat-modeling-calculator-signature record 1: What A Systems Threat Modeling Calculator Is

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
    assets = inp.get("assets")
    threats = inp.get("threats")
    vulns = inp.get("vulnerabilities")
    controls = inp.get("controls")
    if not _is_whole(assets) or assets < 1 or assets > 100000:
        return {"error": "The assets must be a whole number from one to one hundred thousand."}
    if not _is_whole(threats) or threats < 1 or threats > 100000:
        return {"error": "The threats must be a whole number from one to one hundred thousand."}
    if not _is_whole(vulns) or vulns < 0 or vulns > 100000:
        return {"error": "The vulnerabilities must be a whole number from zero to one hundred thousand."}
    if not _is_whole(controls) or controls < 0 or controls > 100000:
        return {"error": "The controls must be a whole number from zero to one hundred thousand."}
    tpa = _r5(threats / assets)
    vpt = _r5(vulns / threats)
    cov = _r5(controls / vulns * 100) if vulns != 0 else 0.0
    risk = _r5(threats / assets * (vulns / (controls + 1)))
    return {"assets": int(assets), "threats": int(threats),
            "vulnerabilities": int(vulns), "controls": int(controls),
            "threats_per_asset": tpa, "vulnerabilities_per_threat": vpt,
            "coverage_pct": cov, "risk_score": risk}
def _inputs_phrase(inp):
    return f"a threat model of {_fmt(inp.get('threats'))} threats against {_fmt(inp.get('assets'))} assets with {_fmt(inp.get('vulnerabilities'))} vulnerabilities and {_fmt(inp.get('controls'))} controls" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The threats per asset are {_fmt(inp.get('threats'))} over {_fmt(inp.get('assets'))}, which is {_fmt(res['threats_per_asset'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The threats per asset are {_fmt(inp.get('threats'))} over {_fmt(inp.get('assets'))}, which is {_fmt(res['threats_per_asset'])}." , f"The vulnerabilities per threat are {_fmt(inp.get('vulnerabilities'))} over {_fmt(inp.get('threats'))}, which is {_fmt(res['vulnerabilities_per_threat'])}." , f"The coverage is {_fmt(inp.get('controls'))} over {_fmt(inp.get('vulnerabilities'))} times one hundred, which is {_fmt(res['coverage_pct'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: the coverage over one hundred times the vulnerabilities is {_fmt(_r5(res['coverage_pct'] / 100 * res['vulnerabilities']))}, which is the controls." 
def alt_agrees(inp, res):
    return (res["vulnerabilities"] == 0 and abs(_r5(res["coverage_pct"] / 100 * res["vulnerabilities"]) - res["controls"]) <= 0.00001) or abs(_r5(res["coverage_pct"] / 100 * res["vulnerabilities"]) - res["controls"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"threats per asset {_fmt(res['threats_per_asset'])}", f"vulnerabilities per threat {_fmt(res['vulnerabilities_per_threat'])}", f"coverage {_fmt(res['coverage_pct'])}", f"risk score {_fmt(res['risk_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 100001)
        v = rng.randrange(0, 100001)
        if v and c / v * 100 > 50:
            over += 1
    return f'100 seeded models: {over} with a coverage over fifty and {100 - over} at or under it.'

inputs = {'assets': 100, 'threats': 50, 'vulnerabilities': 20, 'controls': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

