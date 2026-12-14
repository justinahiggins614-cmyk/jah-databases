"""Demo program for the Least Squares Fitting Calculator Database (least-squares-fitting-calculator-signature).
Run: python3 demo-least-squares-fitting-calculator-signature.py
The calculator computes from the numbers given.
"""
# least-squares-fitting-calculator-signature record 1: What A Least Squares Fitting Calculator Is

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
    n = inp.get("points")
    sx = inp.get("sum_x")
    sy = inp.get("sum_y")
    sxx = inp.get("sum_xx")
    sxy = inp.get("sum_xy")
    if not _is_whole(n) or n < 2 or n > 100000:
        return {"error": "The points must be a whole number from two to one hundred thousand."}
    if not _is_num(sx) or sx < -1000000 or sx > 1000000:
        return {"error": "The sum x must be a number from negative one million to one million."}
    if not _is_num(sy) or sy < -1000000 or sy > 1000000:
        return {"error": "The sum y must be a number from negative one million to one million."}
    if not _is_num(sxx) or sxx < 0 or sxx > 1000000:
        return {"error": "The sum xx must be a number from zero to one million."}
    if not _is_num(sxy) or sxy < -1000000 or sxy > 1000000:
        return {"error": "The sum xy must be a number from negative one million to one million."}
    denom = n * sxx - sx * sx
    if denom == 0:
        return {"error": "The points times the sum xx minus the sum x squared must not be zero."}
    slope = _r5((n * sxy - sx * sy) / denom)
    inter = _r5((sy - slope * sx) / n)
    mx = _r5(sx / n)
    my = _r5(sy / n)
    return {"points": int(n), "sum_x": sx, "sum_y": sy,
            "sum_xx": sxx, "sum_xy": sxy,
            "slope": slope, "intercept": inter,
            "mean_x": mx, "mean_y": my}
def _inputs_phrase(inp):
    return f"a least squares fit of {_fmt(inp.get('points'))} points with sum x {_fmt(inp.get('sum_x'))}, sum y {_fmt(inp.get('sum_y'))}, sum xx {_fmt(inp.get('sum_xx'))}, and sum xy {_fmt(inp.get('sum_xy'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The slope is {_fmt(inp.get('points'))} times {_fmt(inp.get('sum_xy'))} minus {_fmt(inp.get('sum_x'))} times {_fmt(inp.get('sum_y'))} over the denominator, which is {_fmt(res['slope'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The slope is {_fmt(inp.get('points'))} times {_fmt(inp.get('sum_xy'))} minus {_fmt(inp.get('sum_x'))} times {_fmt(inp.get('sum_y'))} over the denominator, which is {_fmt(res['slope'])}." , f"The intercept is {_fmt(inp.get('sum_y'))} minus the slope times {_fmt(inp.get('sum_x'))} over {_fmt(inp.get('points'))}, which is {_fmt(res['intercept'])}." , f"The mean x is {_fmt(inp.get('sum_x'))} over {_fmt(inp.get('points'))}, which is {_fmt(res['mean_x'])}." ]
def alt_line(inp, res):
    return f"Check the fit the other way: the slope times the mean x plus the intercept is {_fmt(_r5(res['slope'] * res['mean_x'] + res['intercept']))}, which is the mean y." 
def alt_agrees(inp, res):
    return abs(_r5(res["slope"] * res["mean_x"] + res["intercept"]) - res["mean_y"]) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"slope {_fmt(res['slope'])}", f"intercept {_fmt(res['intercept'])}", f"mean x {_fmt(res['mean_x'])}", f"mean y {_fmt(res['mean_y'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 100001)
        sxx = rng.randrange(0, 100000001) / 100
        if n * sxx > 1000000:
            over += 1
    return f'100 seeded fits: {over} with a denominator over one million and {100 - over} at or under it.'

inputs = {'points': 4, 'sum_x': 8, 'sum_y': 12, 'sum_xx': 24, 'sum_xy': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

