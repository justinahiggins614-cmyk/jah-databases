"""Demo program for the Risk-Informed Design Calculator Database (risk-informed-design-calculator-signature).
Run: python3 demo-risk-informed-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# risk-informed-design-calculator-signature record 1: What A Risk-Informed Design Calculator Is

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
    failure_probability = inp.get("failure_probability")
    if not _is_num(failure_probability) or failure_probability < 0 or failure_probability > 1:
        return {"error": "The failure probability must be a number from zero to one."}
    consequence = inp.get("consequence")
    if not _is_num(consequence) or consequence < 1 or consequence > 1000000:
        return {"error": "The consequence must be a number from one to one million."}
    mitigation_factor = inp.get("mitigation_factor")
    if not _is_num(mitigation_factor) or mitigation_factor < 0.01 or mitigation_factor > 1:
        return {"error": "The mitigation factor must be a number from one hundredth to one."}
    risk = _r5(failure_probability * consequence)
    mitigated_risk = _r5(risk * mitigation_factor)
    risk_reduction = _r5(risk - mitigated_risk)
    residual_risk_pct = _r5(mitigated_risk / consequence * 100)
    return {"failure_probability": failure_probability, "consequence": consequence, "mitigation_factor": mitigation_factor, "risk": risk, "mitigated_risk": mitigated_risk, "risk_reduction": risk_reduction, "residual_risk_pct": residual_risk_pct}
def _inputs_phrase(inp):
    return f"a design with a failure probability of {_fmt(inp.get('failure_probability'))}, a consequence of {_fmt(inp.get('consequence'))} and a mitigation factor of {_fmt(inp.get('mitigation_factor'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risk is {_fmt(inp.get('failure_probability'))} times {_fmt(inp.get('consequence'))}, which is {_fmt(res['risk'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk is {_fmt(inp.get('failure_probability'))} times {_fmt(inp.get('consequence'))}, which is {_fmt(res['risk'])}." , f"The mitigated risk is {_fmt(res['risk'])} times {_fmt(inp.get('mitigation_factor'))}, which is {_fmt(res['mitigated_risk'])}." , f"The risk reduction is {_fmt(res['risk'])} minus {_fmt(res['mitigated_risk'])}, which is {_fmt(res['risk_reduction'])}." ]
def alt_line(inp, res):
    return f"Check the risk the other way: the mitigated risk plus the reduction is {_fmt(_r5(res['mitigated_risk'] + res['risk_reduction']))}, which is the risk." 
def alt_agrees(inp, res):
    return abs(res["risk"] - _r5(res["mitigated_risk"] + res["risk_reduction"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risk {_fmt(res['risk'])}", f"mitigated risk {_fmt(res['mitigated_risk'])}", f"risk reduction {_fmt(res['risk_reduction'])}", f"residual risk {_fmt(res['residual_risk_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'failure_probability': 0.01, 'consequence': 10000, 'mitigation_factor': 0.5}
        inp2['failure_probability'] = rng.randrange(0, 100 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['risk'] > 100.0:
            over += 1
    return f'100 seeded risk-informed design calculators: {over} above the textbook risk and {100 - over} at or under it.'

inputs = {'failure_probability': 0.01, 'consequence': 10000, 'mitigation_factor': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

