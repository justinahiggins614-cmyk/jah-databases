"""Demo program for the Metrology Uncertainty Calculator Database (metrology-uncertainty-calculator-signature).
Run: python3 demo-metrology-uncertainty-calculator-signature.py
The calculator computes from the numbers given.
"""
# metrology-uncertainty-calculator-signature record 1: What A Metrology Uncertainty Calculator Is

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
    unc = inp.get("std_uncertainty")
    kfac = inp.get("coverage_factor")
    comps = inp.get("components")
    df = inp.get("degrees_freedom")
    if not _is_num(unc) or unc < 0 or unc > 1000000:
        return {"error": "The standard uncertainty must be a number from zero to one million."}
    if not _is_num(kfac) or kfac < 0 or kfac > 10:
        return {"error": "The coverage factor must be a number from zero to ten."}
    if not _is_whole(comps) or comps < 1 or comps > 1000:
        return {"error": "The components must be a whole number from one to one thousand."}
    if not _is_whole(df) or df < 1 or df > 100000:
        return {"error": "The degrees of freedom must be a whole number from one to one hundred thousand."}
    exp = _r5(kfac * unc)
    comb = _r5(unc * math.sqrt(comps))
    per = _r5(comb / comps)
    ratio = _r5(kfac / math.sqrt(comps))
    return {"std_uncertainty": unc, "coverage_factor": kfac,
            "components": int(comps), "degrees_freedom": int(df),
            "expanded_uncertainty": exp, "combined_uncertainty": comb,
            "per_component": per, "ratio": ratio}
def _inputs_phrase(inp):
    return f"a metrology uncertainty of {_fmt(inp.get('std_uncertainty'))} standard with coverage factor {_fmt(inp.get('coverage_factor'))} over {_fmt(inp.get('components'))} components and {_fmt(inp.get('degrees_freedom'))} degrees of freedom" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expanded uncertainty is {_fmt(inp.get('coverage_factor'))} times {_fmt(inp.get('std_uncertainty'))}, which is {_fmt(res['expanded_uncertainty'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expanded uncertainty is {_fmt(inp.get('coverage_factor'))} times {_fmt(inp.get('std_uncertainty'))}, which is {_fmt(res['expanded_uncertainty'])}." , f"The combined uncertainty is {_fmt(inp.get('std_uncertainty'))} times the square root of {_fmt(inp.get('components'))}, which is {_fmt(res['combined_uncertainty'])}." , f"The per component is {_fmt(res['combined_uncertainty'])} over {_fmt(inp.get('components'))}, which is {_fmt(res['per_component'])}." ]
def alt_line(inp, res):
    return f"Check the combined the other way: the per component times the components is {_fmt(_r5(res['per_component'] * res['components']))}, which is the combined uncertainty." 
def alt_agrees(inp, res):
    return abs(_r5(res["per_component"] * res["components"]) - res["combined_uncertainty"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expanded uncertainty {_fmt(res['expanded_uncertainty'])}", f"combined uncertainty {_fmt(res['combined_uncertainty'])}", f"per component {_fmt(res['per_component'])}", f"ratio {_fmt(res['ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1001)
        if math.sqrt(c) > 10:
            over += 1
    return f'100 seeded uncertainties: {over} with a root over ten and {100 - over} at or under it.'

inputs = {'std_uncertainty': 2, 'coverage_factor': 2, 'components': 4, 'degrees_freedom': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

