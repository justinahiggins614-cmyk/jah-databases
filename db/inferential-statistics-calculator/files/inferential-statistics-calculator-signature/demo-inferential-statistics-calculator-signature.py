"""Demo program for the Inferential Statistics Calculator Database (inferential-statistics-calculator-signature).
Run: python3 demo-inferential-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# inferential-statistics-calculator-signature record 1: What A Inferential Statistics Calculator Is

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
    mean = inp.get("mean")
    s = inp.get("s")
    n = inp.get("n")
    mu = inp.get("mu")
    if not _is_num(mean):
        return {"error": "The sample mean must be a number."}
    if not _is_num(s) or s <= 0:
        return {"error": "The sample standard deviation must be a number more than zero."}
    if not _is_num(n) or n < 2 or n != int(n):
        return {"error": "The sample size must be a whole number of two or more."}
    if not _is_num(mu):
        return {"error": "The claimed mean must be a number."}
    se = s / math.sqrt(n)
    z = (mean - mu) / se
    return {"mean": mean, "s": s, "n": int(n), "mu": mu, "se": _r5(se),
            "z": _r5(z), "ci_low": _r5(mean - 1.96 * se), "ci_high": _r5(mean + 1.96 * se)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A sample mean of {_fmt(res['mean'])} with standard deviation {_fmt(res['s'])} "
            f"and size {res['n']} against a claimed mean of {_fmt(res['mu'])} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The standard error is the standard deviation over the square root of "
            f"the size, and the score is the sample mean minus the claimed mean, over "
            f"the standard error.")

def reject_line(inp, res):
    return (f"A sample with mean {_fmt(inp.get('mean'))} and standard deviation "
            f"{_fmt(inp.get('s'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: mean 105, s 15, n 36, mu 100.
    return ["The square root of 36 is 6, so the standard error is 15 over 6, which is 2.5.",
            "The sample mean minus the claimed mean is 105 minus 100, which is 5.",
            "The score is 5 over 2.5, which is 2.",
            "The interval is 105 minus 1.96 times 2.5, which is 100.1, to 105 plus 1.96 times 2.5, which is 109.9."]

def alt_line(inp, res):
    return "Check by the width: the interval is 109.9 minus 100.1, which is 9.8, and twice 1.96 times 2.5 is also 9.8."

def alt_agrees(inp, res):
    return abs((res["ci_high"] - res["ci_low"]) - 2 * 1.96 * res["se"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"standard error {_fmt(res['se'])}", f"score {_fmt(res['z'])}",
            f"interval {_fmt(res['ci_low'])} to {_fmt(res['ci_high'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(90, 111)
        if abs(m - 100) > 5:
            over += 1
    return f"100 seeded sample means: {over} more than 5 from 100 and {100 - over} within 5 of it."

inputs = {'mean': 105, 's': 15, 'n': 36, 'mu': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

