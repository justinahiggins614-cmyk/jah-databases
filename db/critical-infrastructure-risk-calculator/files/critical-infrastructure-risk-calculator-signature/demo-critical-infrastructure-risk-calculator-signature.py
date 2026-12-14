"""Demo program for the Critical Infrastructure Risk Calculator Database (critical-infrastructure-risk-calculator-signature).
Run: python3 demo-critical-infrastructure-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# critical-infrastructure-risk-calculator-signature record 1: What A Critical Infrastructure Risk Calculator Is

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
    T = inp.get("threat")
    V = inp.get("vulnerability")
    C = inp.get("consequence")
    A = inp.get("assets")
    if not _is_whole(T) or T < 1 or T > 5:
        return {"error": "The threat must be a whole number from one to five."}
    if not _is_whole(V) or V < 1 or V > 5:
        return {"error": "The vulnerability must be a whole number from one to five."}
    if not _is_whole(C) or C < 1 or C > 5:
        return {"error": "The consequence must be a whole number from one to five."}
    if not _is_whole(A) or A < 1 or A > 1000:
        return {"error": "The assets must be a whole number from one to one thousand."}
    risk = _r5(T * V * C)
    pct = _r5(risk / 125 * 100)
    prio = _r5(risk / 125)
    loss = _r5(prio * A)
    return {"threat": int(T), "vulnerability": int(V), "consequence": int(C), "assets": int(A),
            "risk_score": risk, "risk_percent": pct,
            "priority": prio, "expected_loss": loss}
def _inputs_phrase(inp):
    return f"a site with a threat of {_fmt(inp.get('threat'))}, a vulnerability of {_fmt(inp.get('vulnerability'))}, a consequence of {_fmt(inp.get('consequence'))}, and assets of {_fmt(inp.get('assets'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risk is {_fmt(inp.get('threat'))} times {_fmt(inp.get('vulnerability'))} times {_fmt(inp.get('consequence'))}, which is {_fmt(res['risk_score'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk is {_fmt(inp.get('threat'))} times {_fmt(inp.get('vulnerability'))} times {_fmt(inp.get('consequence'))}, which is {_fmt(res['risk_score'])}." , f"The percent is {_fmt(res['risk_score'])} over one hundred twenty-five times one hundred, which is {_fmt(res['risk_percent'])}." , f"The loss is {_fmt(res['priority'])} times {_fmt(inp.get('assets'))}, which is {_fmt(res['expected_loss'])}." ]
def alt_line(inp, res):
    return f"Check the priority the other way: the risk score over one hundred twenty-five is {_fmt(_r5(res['risk_score'] / 125))}, which is the priority." 
def alt_agrees(inp, res):
    return abs(res["priority"] - res["risk_score"] / 125) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risk score {_fmt(res['risk_score'])}", f"risk percent {_fmt(res['risk_percent'])}", f"priority {_fmt(res['priority'])}", f"expected loss {_fmt(res['expected_loss'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(1, 6)
        V = rng.randrange(1, 6)
        C = rng.randrange(1, 6)
        if T * V * C > 25:
            over += 1
    return f'100 seeded sites: {over} with a risk score over twenty-five and {100 - over} at or under it.'

inputs = {'threat': 2, 'vulnerability': 2, 'consequence': 2, 'assets': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

