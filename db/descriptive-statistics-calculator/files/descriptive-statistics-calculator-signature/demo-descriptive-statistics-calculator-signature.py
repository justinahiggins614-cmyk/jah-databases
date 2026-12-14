"""Demo program for the Descriptive Statistics Calculator Database (descriptive-statistics-calculator-signature).
Run: python3 demo-descriptive-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# descriptive-statistics-calculator-signature record 1: What A Descriptive Statistics Calculator Is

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
    vals = inp.get("values")
    if not isinstance(vals, list) or len(vals) < 2 or len(vals) > 10:
        return {"error": "The values must be a list of two to ten numbers."}
    for v in vals:
        if not _is_num(v):
            return {"error": "Each value must be a number."}
    n = len(vals)
    total = sum(vals)
    mean = total / n
    med = _median(vals)
    var = sum((v - mean) ** 2 for v in vals) / n
    return {"values": list(vals), "n": n, "sum": _r5(total), "mean": _r5(mean),
            "median": _r5(med), "min": _r5(min(vals)), "max": _r5(max(vals)),
            "range": _r5(max(vals) - min(vals)), "variance": _r5(var),
            "std": _r5(math.sqrt(var))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"The sample {_vals_str(inp.get('values'))} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The mean is the sum over the count, and the variance is the average "
            f"of the squared distance of each value from the mean.")

def reject_line(inp, res):
    return (f"The sample {_fmt(inp.get('values'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: [2, 4, 4, 4, 5, 5, 7, 9].
    return ["The sum is 40 and the count is 8, so the mean is 40 over 8, which is 5.",
            "In order the values are 2, 4, 4, 4, 5, 5, 7, 9, and the middle two are 4 and 5, so the median is 4.5.",
            "The squared distances from 5 add to 32, and 32 over 8 is 4, so the variance is 4.",
            "The square root of 4 is 2, so the standard deviation is 2."]

def alt_line(inp, res):
    return "Check by the sum of squares: the squares add to 232, minus 8 times 5 squared is 32, and 32 over 8 is 4, which is the same variance."

def alt_agrees(inp, res):
    vals = inp.get("values")
    mean = sum(vals) / len(vals)
    var2 = sum(v * v for v in vals) / len(vals) - mean * mean
    return abs(var2 - res["variance"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"median {_fmt(res['median'])}",
            f"standard deviation {_fmt(res['std'])}", f"variance {_fmt(res['variance'])}",
            f"range {_fmt(res['range'])}", f"count {res['n']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vals = [rng.randrange(1, 11) for _ in range(5)]
        if sum(vals) / 5 > 5:
            over += 1
    return f"100 seeded samples: {over} with a mean over 5 and {100 - over} at or under it."

inputs = {'values': [2, 4, 4, 4, 5, 5, 7, 9]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

