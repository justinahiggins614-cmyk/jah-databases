"""Demo program for the Internal Control Risk Calculator Database (internal-control-risk-calculator-signature).
Run: python3 demo-internal-control-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# internal-control-risk-calculator-signature record 1: What An Internal Control Risk Calculator Is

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
    inherent_risk = inp.get("inherent_risk")
    if not _is_num(inherent_risk) or inherent_risk < 0.01 or inherent_risk > 1:
        return {"error": "The inherent risk must be a number from one hundredth to one."}
    control_risk = inp.get("control_risk")
    if not _is_num(control_risk) or control_risk < 0.01 or control_risk > 1:
        return {"error": "The control risk must be a number from one hundredth to one."}
    target_audit_risk = inp.get("target_audit_risk")
    if not _is_num(target_audit_risk) or target_audit_risk < 0.01 or target_audit_risk > 0.5:
        return {"error": "The target audit risk must be a number from one hundredth to one half."}
    combined_risk = _r5(inherent_risk * control_risk)
    detection_risk = _r5(target_audit_risk / combined_risk)
    detection_risk_capped = _r5(min(detection_risk, 1))
    reliance = _r5((1 - control_risk) * 100)
    return {"inherent_risk": inherent_risk, "control_risk": control_risk, "target_audit_risk": target_audit_risk, "combined_risk": combined_risk, "detection_risk": detection_risk, "detection_risk_capped": detection_risk_capped, "reliance": reliance}
def _inputs_phrase(inp):
    return f"an audit with an inherent risk of {_fmt(inp.get('inherent_risk'))}, a control risk of {_fmt(inp.get('control_risk'))} and a target audit risk of {_fmt(inp.get('target_audit_risk'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The combined risk is {_fmt(inp.get('inherent_risk'))} times {_fmt(inp.get('control_risk'))}, which is {_fmt(res['combined_risk'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The combined risk is {_fmt(inp.get('inherent_risk'))} times {_fmt(inp.get('control_risk'))}, which is {_fmt(res['combined_risk'])}." , f"The detection risk is {_fmt(inp.get('target_audit_risk'))} over {_fmt(res['combined_risk'])}, which is {_fmt(res['detection_risk'])}." , f"The reliance is one minus {_fmt(inp.get('control_risk'))}, times one hundred, which is {_fmt(res['reliance'])}." ]
def alt_line(inp, res):
    return f"Check the combined risk the other way: the target audit risk over the detection risk is {_fmt(_r5(inp['target_audit_risk'] / res['detection_risk']))}, which is the combined risk." 
def alt_agrees(inp, res):
    return abs(res["combined_risk"] - _r5(inp["target_audit_risk"] / res["detection_risk"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"combined risk {_fmt(res['combined_risk'])}", f"detection risk {_fmt(res['detection_risk'])}", f"capped detection risk {_fmt(res['detection_risk_capped'])}", f"reliance {_fmt(res['reliance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'inherent_risk': 0.4, 'control_risk': 0.25, 'target_audit_risk': 0.05}
        inp2['inherent_risk'] = rng.randrange(1, 100 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['combined_risk'] > 0.1:
            over += 1
    return f'100 seeded internal control risk calculators: {over} above the textbook combined risk and {100 - over} at or under it.'

inputs = {'inherent_risk': 0.4, 'control_risk': 0.25, 'target_audit_risk': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

