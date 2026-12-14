"""Demo program for the Cohomology Calculator Database (cohomology-calculator-signature).
Run: python3 demo-cohomology-calculator-signature.py
The calculator computes from the numbers given.
"""
# cohomology-calculator-signature record 1: What A Cohomology Calculator Is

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
    cocycles = inp.get('cocycles')
    if not _is_whole(cocycles) or cocycles < 0 or cocycles > 100:
        return {"error": 'The cocycles must be a whole number from zero to one hundred.'}
    coboundaries = inp.get('coboundaries')
    if not _is_whole(coboundaries) or coboundaries < 0 or coboundaries > 100:
        return {"error": 'The coboundaries must be a whole number from zero to one hundred.'}
    forms = inp.get('forms')
    if not _is_whole(forms) or forms < 1 or forms > 1000:
        return {"error": 'The forms must be a whole number from one to one thousand.'}
    rank = max(0, cocycles - coboundaries)
    euler = forms - cocycles + coboundaries
    share = _r5(coboundaries / forms * 100)
    per = _r5(cocycles / forms)
    return {"cocycles": int(cocycles), "coboundaries": int(coboundaries),
            "forms": int(forms), "cohomology_rank": rank,
            "dual_euler_sum": euler, "coboundary_share_pct": share,
            "cocycles_per_form": per}
def _inputs_phrase(inp):
    return f"a cohomology of {_fmt(inp.get('cocycles'))} cocycles, {_fmt(inp.get('coboundaries'))} coboundaries, and {_fmt(inp.get('forms'))} forms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cohomology rank is {_fmt(inp.get('cocycles'))} minus {_fmt(inp.get('coboundaries'))}, floored at zero, which is {_fmt(res['cohomology_rank'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cohomology rank is {_fmt(inp.get('cocycles'))} minus {_fmt(inp.get('coboundaries'))}, floored at zero, which is {_fmt(res['cohomology_rank'])}." , f"The dual euler sum is {_fmt(inp.get('forms'))} minus {_fmt(inp.get('cocycles'))} plus {_fmt(inp.get('coboundaries'))}, which is {_fmt(res['dual_euler_sum'])}." , f"The coboundary share is {_fmt(inp.get('coboundaries'))} over {_fmt(inp.get('forms'))} times one hundred, which is {_fmt(res['coboundary_share_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the dual euler sum plus the cocycles minus the coboundaries is {_fmt(_r5(res['dual_euler_sum'] + inp.get('cocycles') - inp.get('coboundaries')))}, which is the forms." 
def alt_agrees(inp, res):
    return abs((res["dual_euler_sum"] + inp.get("cocycles") - inp.get("coboundaries")) - res["forms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cohomology rank {_fmt(res['cohomology_rank'])}", f"dual euler sum {_fmt(res['dual_euler_sum'])}", f"coboundary share {_fmt(res['coboundary_share_pct'])}", f"cocycles per form {_fmt(res['cocycles_per_form'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cocycles = rng.randrange(0, 101)
        coboundaries = rng.randrange(0, 101)
        forms = rng.randrange(1, 1001)
        r = calc_compute(dict(cocycles=cocycles, coboundaries=coboundaries, forms=forms))
        if r.get('cohomology_rank', 0) > 6:
            over += 1
    return f'100 seeded cohomology Calculators: {over} with a cohomology rank over {_fmt(6)} and {100 - over} at or under it.'

inputs = {'cocycles': 10, 'coboundaries': 4, 'forms': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

