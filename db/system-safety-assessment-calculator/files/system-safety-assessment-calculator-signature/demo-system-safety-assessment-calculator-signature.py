"""Demo program for the System Safety Assessment Calculator Database (system-safety-assessment-calculator-signature).
Run: python3 demo-system-safety-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# system-safety-assessment-calculator-signature record 1: What A System Safety Assessment Calculator Is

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
    haz = inp.get("hazards")
    mit = inp.get("mitigated")
    sev = inp.get("severity")
    prob = inp.get("probability")
    for k, val, lo, hi in (("hazards", haz, 1, 1000), ("mitigated", mit, 0, 1000), ("severity", sev, 1, 10), ("probability", prob, 0.001, 1)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    resid = _r5(haz - mit)
    risk = _r5(sev * prob * resid)
    mitpct = _r5(mit / haz * 100)
    resid_risk = _r5(sev * prob * (1 - mitpct / 100))
    return {"hazards": haz, "mitigated": mit, "severity": sev, "probability": prob,
            "residual_hazards": resid, "risk_index": risk, "mitigation_pct": mitpct, "residual_risk": resid_risk}
def _inputs_phrase(inp):
    return f"dangers {_fmt(inp.get('hazards'))}, answered {_fmt(inp.get('mitigated'))}, weight {_fmt(inp.get('severity'))}, and chance {_fmt(inp.get('probability'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dangers left are the dangers less the answered, which is {_fmt(res['residual_hazards'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dangers left are the dangers less the answered, which is {_fmt(res['residual_hazards'])}." , f"The risk is the weight times the chance times the dangers left, which is {_fmt(res['risk_index'])}." , f"The cover is the answered over the dangers times one hundred, which is {_fmt(res['mitigation_pct'])}." ]
def alt_line(inp, res):
    return f"Check the cover the other way: the answered over the dangers times one hundred is {_fmt(res['mitigation_pct'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["mitigated"] / res["hazards"] * 100) - res["mitigation_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dangers left {_fmt(res['residual_hazards'])}", f"risk {_fmt(res['risk_index'])}", f"cover {_fmt(res['mitigation_pct'])}", f"risk left {_fmt(res['residual_risk'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        haz = rng.randrange(1, 1001)
        mit = rng.randrange(0, haz + 1)
        sev = rng.randrange(100, 1001) / 100
        prob = rng.randrange(1, 1001) / 1000
        if sev * prob * (haz - mit) > 5:
            over += 1
    return f'100 seeded systems: {over} carry a risk above five and {100 - over} carry five or less.'

inputs = {'hazards': 100, 'mitigated': 80, 'severity': 5, 'probability': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

