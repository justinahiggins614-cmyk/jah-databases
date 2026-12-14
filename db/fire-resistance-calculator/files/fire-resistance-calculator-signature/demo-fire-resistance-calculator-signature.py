"""Demo program for the Fire Resistance Calculator Database (fire-resistance-calculator-signature).
Run: python3 demo-fire-resistance-calculator-signature.py
The calculator computes from the numbers given.
"""
# fire-resistance-calculator-signature record 1: What A Fire Resistance Calculator Is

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
    th = inp.get("thickness_in")
    fac = inp.get("factor_min_per_in")
    area = inp.get("area_sqft")
    req = inp.get("required_min")
    if not _is_num(th) or th <= 0 or th > 24:
        return {"error": "The thickness must be a number greater than zero and no more than twenty-four."}
    if not _is_num(fac) or fac <= 0 or fac > 120:
        return {"error": "The minutes per inch must be a number greater than zero and no more than one hundred and twenty."}
    if not _is_num(area) or area <= 0 or area > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    if not _is_num(req) or req <= 0 or req > 480:
        return {"error": "The required minutes must be a number greater than zero and no more than four hundred and eighty."}
    rating = _r5(th * fac)
    hrs = _r5(rating / 60)
    ratio = _r5(rating / req)
    excess = _r5(rating - req)
    return {"thickness_in": th, "factor_min_per_in": fac, "area_sqft": area,
            "required_min": req, "rating_minutes": rating, "rating_hours": hrs,
            "rating_ratio": ratio, "excess_minutes": excess}
def _inputs_phrase(inp):
    return f"a thickness of {_fmt(inp.get('thickness_in'))} inches at {_fmt(inp.get('factor_min_per_in'))} minutes per inch, an area of {_fmt(inp.get('area_sqft'))} square feet, and a requirement of {_fmt(inp.get('required_min'))} minutes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rating is {_fmt(inp.get('thickness_in'))} times {_fmt(inp.get('factor_min_per_in'))}, which is {_fmt(res['rating_minutes'])} minutes." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rating is {_fmt(inp.get('thickness_in'))} times {_fmt(inp.get('factor_min_per_in'))}, which is {_fmt(res['rating_minutes'])} minutes." , f"The rating in hours is {_fmt(res['rating_minutes'])} over sixty, which is {_fmt(res['rating_hours'])}." , f"The excess is {_fmt(res['rating_minutes'])} minus {_fmt(inp.get('required_min'))}, which is {_fmt(res['excess_minutes'])}." ]
def alt_line(inp, res):
    return f"Check the rating in hours the other way: the hours times sixty is {_fmt(_r5(res['rating_hours'] * 60))}, which is the rating in minutes." 
def alt_agrees(inp, res):
    return abs(res["rating_minutes"] - res["rating_hours"] * 60) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rating in minutes {_fmt(res['rating_minutes'])}", f"rating in hours {_fmt(res['rating_hours'])}", f"rating ratio {_fmt(res['rating_ratio'])}", f"excess minutes {_fmt(res['excess_minutes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        th = rng.randrange(50, 2401) / 100
        fac = rng.randrange(100, 12001) / 100
        if th * fac > 120:
            over += 1
    return f'100 seeded walls: {over} with a rating over two hours and {100 - over} at or under it.'

inputs = {'thickness_in': 6, 'factor_min_per_in': 20, 'area_sqft': 100, 'required_min': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

