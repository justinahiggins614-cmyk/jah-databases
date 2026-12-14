"""Demo program for the Bioavailability Calculator Database (bioavailability-calculator-signature).
Run: python3 demo-bioavailability-calculator-signature.py
The calculator computes from the numbers given.
"""
# bioavailability-calculator-signature record 1: What A Bioavailability Calculator Is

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
    ao = inp.get("auc_oral")
    do = inp.get("dose_oral")
    ai = inp.get("auc_iv")
    di = inp.get("dose_iv")
    if not _is_num(ao) or ao <= 0 or ao > 10000:
        return {"error": "The oral area under the curve must be a number greater than zero and no more than ten thousand."}
    if not _is_num(do) or do <= 0 or do > 10000:
        return {"error": "The oral dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(ai) or ai <= 0 or ai > 10000:
        return {"error": "The vein area under the curve must be a number greater than zero and no more than ten thousand."}
    if not _is_num(di) or di <= 0 or di > 10000:
        return {"error": "The vein dose must be a number greater than zero and no more than ten thousand."}
    opd = _r5(ao / do)
    ipd = _r5(ai / di)
    f = _r5(opd / ipd * 100) if ipd > 0 else 0
    ratio = _r5(ao / ai)
    return {"auc_oral": ao, "dose_oral": do, "auc_iv": ai, "dose_iv": di,
            "oral_per_dose": opd, "iv_per_dose": ipd,
            "bioavailability_pct": f, "auc_ratio": ratio}
def _inputs_phrase(inp):
    return f"an oral area of {_fmt(inp.get('auc_oral'))} with an oral dose of {_fmt(inp.get('dose_oral'))}, and a vein area of {_fmt(inp.get('auc_iv'))} with a vein dose of {_fmt(inp.get('dose_iv'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The oral exposure per dose is {_fmt(inp.get('auc_oral'))} over {_fmt(inp.get('dose_oral'))}, which is {_fmt(res['oral_per_dose'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The oral exposure per dose is {_fmt(inp.get('auc_oral'))} over {_fmt(inp.get('dose_oral'))}, which is {_fmt(res['oral_per_dose'])}." , f"The vein exposure per dose is {_fmt(inp.get('auc_iv'))} over {_fmt(inp.get('dose_iv'))}, which is {_fmt(res['iv_per_dose'])}." , f"The bioavailability is {_fmt(res['oral_per_dose'])} over {_fmt(res['iv_per_dose'])} times one hundred, which is {_fmt(res['bioavailability_pct'])}." ]
def alt_line(inp, res):
    return f"Check the bioavailability the other way: the bioavailability over one hundred times the vein exposure per dose is {_fmt(_r5(res['bioavailability_pct'] / 100 * res['iv_per_dose']))}, which is the oral exposure per dose." 
def alt_agrees(inp, res):
    return abs(res["bioavailability_pct"] / 100 * res["iv_per_dose"] - res["oral_per_dose"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"oral exposure per dose {_fmt(res['oral_per_dose'])}", f"vein exposure per dose {_fmt(res['iv_per_dose'])}", f"bioavailability {_fmt(res['bioavailability_pct'])}", f"area ratio {_fmt(res['auc_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ao = rng.randrange(1, 1000001) / 100
        do = rng.randrange(1, 1000001) / 100
        ai = rng.randrange(1, 1000001) / 100
        di = rng.randrange(1, 1000001) / 100
        if (ao / do) / (ai / di) * 100 > 80:
            over += 1
    return f'100 seeded doses: {over} with a bioavailability over eighty and {100 - over} at or under it.'

inputs = {'auc_oral': 80, 'dose_oral': 100, 'auc_iv': 100, 'dose_iv': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

