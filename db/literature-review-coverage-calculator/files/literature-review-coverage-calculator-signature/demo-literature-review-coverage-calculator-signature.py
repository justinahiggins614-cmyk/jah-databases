"""Demo program for the Literature Review Coverage Calculator Database (literature-review-coverage-calculator-signature).
Run: python3 demo-literature-review-coverage-calculator-signature.py
The calculator computes from the numbers given.
"""
# literature-review-coverage-calculator-signature record 1: What A Literature Review Coverage Calculator Is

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
    found = inp.get("studies_found")
    screened = inp.get("studies_screened")
    reviewed = inp.get("studies_reviewed")
    included = inp.get("studies_included")
    if not _is_whole(found) or found < 1 or found > 1000000:
        return {"error": "The studies found must be a whole number from one to one million."}
    if not _is_whole(screened) or screened < 0 or screened > 1000000 or screened > found:
        return {"error": "The studies screened must be a whole number from zero to the studies found."}
    if not _is_whole(reviewed) or reviewed < 0 or reviewed > 1000000 or reviewed > screened:
        return {"error": "The studies reviewed must be a whole number from zero to the studies screened."}
    if not _is_whole(included) or included < 0 or included > 1000000 or included > reviewed:
        return {"error": "The studies included must be a whole number from zero to the studies reviewed."}
    scr = _r5(screened / found * 100)
    inc = _r5(included / screened * 100) if screened > 0 else 0.0
    cov = _r5(included / found * 100)
    rev = _r5(reviewed / screened * 100) if screened > 0 else 0.0
    return {"studies_found": int(found), "studies_screened": int(screened),
            "studies_reviewed": int(reviewed), "studies_included": int(included),
            "screening_rate": scr, "inclusion_rate": inc, "coverage_pct": cov,
            "review_rate": rev}
def _inputs_phrase(inp):
    return f"a review with {_fmt(inp.get('studies_found'))} studies found, {_fmt(inp.get('studies_screened'))} screened, {_fmt(inp.get('studies_reviewed'))} reviewed, and {_fmt(inp.get('studies_included'))} included" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The coverage is the included studies over the found studies, times one hundred, which is {_fmt(res['coverage_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The screening rate is the screened studies {_fmt(inp.get('studies_screened'))} over the found studies {_fmt(inp.get('studies_found'))}, times one hundred, which is {_fmt(res['screening_rate'])}." , f"The inclusion rate is the included studies {_fmt(inp.get('studies_included'))} over the screened studies {_fmt(inp.get('studies_screened'))}, times one hundred, which is {_fmt(res['inclusion_rate'])}." , f"The coverage is the included studies {_fmt(inp.get('studies_included'))} over the found studies {_fmt(inp.get('studies_found'))}, times one hundred, which is {_fmt(res['coverage_pct'])}. The review rate is {_fmt(res['review_rate'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: the screening rate times the inclusion rate over one hundred is {_fmt(_r5(res['screening_rate'] * res['inclusion_rate'] / 100))}, which is the coverage." 
def alt_agrees(inp, res):
    return abs(res["coverage_pct"] - _r5(res["screening_rate"] * res["inclusion_rate"] / 100)) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"screening rate {_fmt(res['screening_rate'])}", f"inclusion rate {_fmt(res['inclusion_rate'])}", f"coverage {_fmt(res['coverage_pct'])}", f"review rate {_fmt(res['review_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        found = rng.randrange(1, 1000001)
        screened = rng.randrange(0, found + 1)
        reviewed = rng.randrange(0, screened + 1)
        included = rng.randrange(0, reviewed + 1)
        if _r5(included / found * 100) >= 5:
            over += 1
    return f'100 seeded reviews: {over} with a coverage of five percent or more and {100 - over} below it.'

inputs = {'studies_found': 1000, 'studies_screened': 800, 'studies_reviewed': 100, 'studies_included': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

