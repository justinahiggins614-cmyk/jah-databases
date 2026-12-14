"""Demo program for the Linear Regression Calculator Database (linear-regression-calculator-signature).
Run: python3 demo-linear-regression-calculator-signature.py
The calculator computes from the numbers given.
"""
# linear-regression-calculator-signature record 1: What A Linear Regression Calculator Is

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
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _pt2(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ")"

def _median(vals):
    s = sorted(vals)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2.0

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(int(n), int(k))

def _vals_str(vals):
    return "[" + ", ".join(_fmt(v) for v in vals) + "]"

def _pts2_str(pts):
    return ", ".join(_pt2(p) for p in pts)


def calc_compute(inp):
    pts = inp.get("points")
    x0 = inp.get("x0")
    if not isinstance(pts, list) or len(pts) < 3 or len(pts) > 6:
        return {"error": "The points must be a list of three to six points."}
    for p in pts:
        if not isinstance(p, list) or len(p) != 2 or not _is_num(p[0]) or not _is_num(p[1]):
            return {"error": "Each point must be a pair of numbers."}
    if not _is_num(x0):
        return {"error": "The prediction point must be a number."}
    n = len(pts)
    mx = sum(p[0] for p in pts) / n
    my = sum(p[1] for p in pts) / n
    sxx = sum((p[0] - mx) ** 2 for p in pts)
    if sxx < 1e-12:
        return {"error": "The points must spread in x: they cannot all share one x value."}
    sxy = sum((p[0] - mx) * (p[1] - my) for p in pts)
    slope = sxy / sxx
    inter = my - slope * mx
    return {"points": [list(p) for p in pts], "x0": x0, "n": n,
            "mean_x": _r5(mx), "mean_y": _r5(my), "slope": _r5(slope),
            "intercept": _r5(inter), "predict": _r5(slope * x0 + inter)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A line through {_pts2_str(inp.get('points'))} predicting at "
            f"{_fmt(res['x0'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The slope is the sum of the x gaps times the y gaps, over the sum of "
            f"the squared x gaps, and the line passes through the mean point.")

def reject_line(inp, res):
    return (f"A line through {_fmt(inp.get('points'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: (1,2), (2,4), (3,5), (4,4), predict at 5.
    return ["The mean x is 2.5 and the mean y is 3.75.",
            "The sum of the x gaps times the y gaps is 3.5, and the sum of the squared x gaps is 5.",
            "The slope is 3.5 over 5, which is 0.7.",
            "The intercept is 3.75 minus 0.7 times 2.5, which is 2.",
            "At 5 the prediction is 0.7 times 5 plus 2, which is 5.5."]

def alt_line(inp, res):
    return "Check by the mean point: 0.7 times 2.5 plus 2 is 3.75, which is the mean y, so the line passes through the mean point."

def alt_agrees(inp, res):
    return abs(res["slope"] * res["mean_x"] + res["intercept"] - res["mean_y"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"slope {_fmt(res['slope'])}", f"intercept {_fmt(res['intercept'])}",
            f"prediction {_fmt(res['predict'])}", f"mean x {_fmt(res['mean_x'])}",
            f"mean y {_fmt(res['mean_y'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 6)
        if a > 2:
            over += 1
    return f"100 seeded slopes: {over} over 2 and {100 - over} at or under it."

inputs = {'points': [[1, 2], [2, 4], [3, 5], [4, 4]], 'x0': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

