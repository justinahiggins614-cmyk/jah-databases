"""Demo program for the Relative Risk Calculator Database (relative-risk-calculator-signature).
Run: python3 demo-relative-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# relative-risk-calculator-signature record 1: What A Relative Risk Calculator Is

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
    ec = inp.get("exposed_cases")
    et = inp.get("exposed_total")
    uc = inp.get("unexposed_cases")
    ut = inp.get("unexposed_total")
    if not _is_whole(ec) or ec < 0 or ec > 1000000:
        return {"error": "The exposed cases must be a whole number from zero to one million."}
    if not _is_whole(et) or et < 1 or et > 1000000:
        return {"error": "The exposed total must be a whole number from one to one million."}
    if not _is_whole(uc) or uc < 0 or uc > 1000000:
        return {"error": "The unexposed cases must be a whole number from zero to one million."}
    if not _is_whole(ut) or ut < 1 or ut > 1000000:
        return {"error": "The unexposed total must be a whole number from one to one million."}
    if ec > et:
        return {"error": "The exposed cases cannot exceed the exposed total."}
    if uc > ut:
        return {"error": "The unexposed cases cannot exceed the unexposed total."}
    re_ = _r5(ec / et * 100)
    ru = _r5(uc / ut * 100)
    rr = _r5(re_ / ru) if ru > 0 else 0
    diff = _r5(re_ - ru)
    return {"exposed_cases": int(ec), "exposed_total": int(et),
            "unexposed_cases": int(uc), "unexposed_total": int(ut),
            "risk_exposed_pct": re_, "risk_unexposed_pct": ru,
            "relative_risk": rr, "risk_difference_pct": diff}
def _inputs_phrase(inp):
    return f"a study with {_fmt(inp.get('exposed_cases'))} cases among {_fmt(inp.get('exposed_total'))} exposed and {_fmt(inp.get('unexposed_cases'))} cases among {_fmt(inp.get('unexposed_total'))} unexposed" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risk among the exposed is {_fmt(inp.get('exposed_cases'))} over {_fmt(inp.get('exposed_total'))} times one hundred, which is {_fmt(res['risk_exposed_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk among the exposed is {_fmt(inp.get('exposed_cases'))} over {_fmt(inp.get('exposed_total'))} times one hundred, which is {_fmt(res['risk_exposed_pct'])}." , f"The risk among the unexposed is {_fmt(inp.get('unexposed_cases'))} over {_fmt(inp.get('unexposed_total'))} times one hundred, which is {_fmt(res['risk_unexposed_pct'])}." , f"The relative risk is {_fmt(res['risk_exposed_pct'])} over {_fmt(res['risk_unexposed_pct'])}, which is {_fmt(res['relative_risk'])}." ]
def alt_line(inp, res):
    return f"Check the relative risk the other way: the relative risk times the unexposed risk is {_fmt(_r5(res['relative_risk'] * res['risk_unexposed_pct']))}, near the exposed risk." 
def alt_agrees(inp, res):
    return abs(res["relative_risk"] * res["risk_unexposed_pct"] - res["risk_exposed_pct"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risk among the exposed {_fmt(res['risk_exposed_pct'])}", f"risk among the unexposed {_fmt(res['risk_unexposed_pct'])}", f"relative risk {_fmt(res['relative_risk'])}", f"risk difference {_fmt(res['risk_difference_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        et = rng.randrange(1, 1000001)
        ec = rng.randrange(0, et + 1)
        ut = rng.randrange(1, 1000001)
        uc = rng.randrange(0, ut + 1)
        re_ = ec / et * 100
        ru = uc / ut * 100
        if ru > 0 and re_ / ru > 2:
            over += 1
    return f'100 seeded studies: {over} with a relative risk over two and {100 - over} at or under it.'

inputs = {'exposed_cases': 20, 'exposed_total': 100, 'unexposed_cases': 10, 'unexposed_total': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

