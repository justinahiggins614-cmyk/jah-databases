"""Demo program for the Clinical Risk Calculator Database (clinical-risk-calculator-signature).
Run: python3 demo-clinical-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# clinical-risk-calculator-signature record 1: What A Clinical Risk Calculator Is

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
    base = inp.get("baseline_risk_pct")
    mult = inp.get("risk_multiplier")
    if not _is_num(base) or base < 0 or base > 100:
        return {"error": "The baseline risk must be a number from zero to one hundred."}
    if not _is_num(mult) or mult <= 0 or mult > 10:
        return {"error": "The risk multiplier must be a number greater than zero and no more than ten."}
    ab = _r5(base * mult)
    inc = _r5(ab - base)
    nnh = _r5(100 / inc) if inc > 0 else 0
    return {"baseline_risk_pct": base, "risk_multiplier": mult,
            "absolute_risk_pct": ab, "risk_increase_pct": inc,
            "relative_risk": _r5(mult), "number_needed_to_harm": nnh}
def _inputs_phrase(inp):
    return f"a baseline risk of {_fmt(inp.get('baseline_risk_pct'))} percent with a risk multiplier of {_fmt(inp.get('risk_multiplier'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The absolute risk is {_fmt(inp.get('baseline_risk_pct'))} times {_fmt(inp.get('risk_multiplier'))}, which is {_fmt(res['absolute_risk_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The absolute risk is {_fmt(inp.get('baseline_risk_pct'))} times {_fmt(inp.get('risk_multiplier'))}, which is {_fmt(res['absolute_risk_pct'])}." , f"The risk increase is {_fmt(res['absolute_risk_pct'])} minus {_fmt(inp.get('baseline_risk_pct'))}, which is {_fmt(res['risk_increase_pct'])}." , f"The number needed to harm is one hundred over {_fmt(res['risk_increase_pct'])}, which is {_fmt(res['number_needed_to_harm'])}." ]
def alt_line(inp, res):
    return f"Check the risk the other way: the absolute risk minus the baseline is {_fmt(_r5(res['absolute_risk_pct'] - res['baseline_risk_pct']))}, which is the risk increase." 
def alt_agrees(inp, res):
    return abs((res["absolute_risk_pct"] - res["baseline_risk_pct"]) - res["risk_increase_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"absolute risk {_fmt(res['absolute_risk_pct'])}", f"risk increase {_fmt(res['risk_increase_pct'])}", f"relative risk {_fmt(res['relative_risk'])}", f"number needed to harm {_fmt(res['number_needed_to_harm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(0, 10001) / 100
        m = rng.randrange(1, 1001) / 100
        if b * m > 20:
            over += 1
    return f'100 seeded patients: {over} with an absolute risk over twenty and {100 - over} at or under it.'

inputs = {'baseline_risk_pct': 10, 'risk_multiplier': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

