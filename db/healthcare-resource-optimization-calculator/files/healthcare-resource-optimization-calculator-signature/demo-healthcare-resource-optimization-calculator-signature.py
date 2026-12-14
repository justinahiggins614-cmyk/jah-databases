"""Demo program for the Healthcare Resource Optimization Calculator Database (healthcare-resource-optimization-calculator-signature).
Run: python3 demo-healthcare-resource-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# healthcare-resource-optimization-calculator-signature record 1: What A Healthcare Resource Optimization Calculator Is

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
    beds = inp.get("beds")
    staff = inp.get("staff")
    pat = inp.get("patients")
    if not _is_whole(beds) or beds < 1 or beds > 10000:
        return {"error": "The beds must be a whole number from one to ten thousand."}
    if not _is_whole(staff) or staff < 1 or staff > 100000:
        return {"error": "The staff must be a whole number from one to one hundred thousand."}
    if not _is_whole(pat) or pat < 0 or pat > 1000000:
        return {"error": "The patients must be a whole number from zero to one million."}
    ppb = _r5(pat / beds)
    pps = _r5(pat / staff)
    spb = _r5(staff / beds)
    util = _r5(pat / beds * 100)
    return {"beds": int(beds), "staff": int(staff),
            "patients": int(pat), "patients_per_bed": ppb,
            "patients_per_staff": pps, "staff_per_bed": spb,
            "utilization_pct": util}
def _inputs_phrase(inp):
    return f"a hospital with {_fmt(inp.get('beds'))} beds, {_fmt(inp.get('staff'))} staff, and {_fmt(inp.get('patients'))} patients" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The patients per bed are {_fmt(inp.get('patients'))} over {_fmt(inp.get('beds'))}, which is {_fmt(res['patients_per_bed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The patients per bed are {_fmt(inp.get('patients'))} over {_fmt(inp.get('beds'))}, which is {_fmt(res['patients_per_bed'])}." , f"The patients per staff are {_fmt(inp.get('patients'))} over {_fmt(inp.get('staff'))}, which is {_fmt(res['patients_per_staff'])}." , f"The staff per bed are {_fmt(inp.get('staff'))} over {_fmt(inp.get('beds'))}, which is {_fmt(res['staff_per_bed'])}." ]
def alt_line(inp, res):
    return f"Check the utilization the other way: the utilization over one hundred is {_fmt(_r5(res['utilization_pct'] / 100))}, near the patients per bed." 
def alt_agrees(inp, res):
    return abs(res["utilization_pct"] / 100 - res["patients_per_bed"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"patients per bed {_fmt(res['patients_per_bed'])}", f"patients per staff {_fmt(res['patients_per_staff'])}", f"staff per bed {_fmt(res['staff_per_bed'])}", f"utilization in percent {_fmt(res['utilization_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        beds = rng.randrange(1, 10001)
        pat = rng.randrange(0, 1000001)
        if pat / beds > 1:
            over += 1
    return f'100 seeded hospitals: {over} with more than one patient per bed and {100 - over} at or under it.'

inputs = {'beds': 100, 'staff': 200, 'patients': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

