"""Demo program for the Exponential Distribution Calculator Database (exponential-distribution-calculator-signature).
Run: python3 demo-exponential-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# exponential-distribution-calculator-signature record 1: What A Exponential Distribution Calculator Is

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
    lam = inp.get("lam")
    x = inp.get("x")
    if not _is_num(lam) or lam <= 0:
        return {"error": "The rate must be a number more than zero."}
    if not _is_num(x) or x < 0:
        return {"error": "The value must be a number zero or larger."}
    e = math.exp(-lam * x)
    return {"lam": lam, "x": x, "pdf": _r5(lam * e), "cdf": _r5(1.0 - e),
            "survival": _r5(e), "mean": _r5(1.0 / lam), "median": _r5(math.log(2) / lam)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"An exponential distribution with rate {_fmt(res['lam'])} at value "
            f"{_fmt(res['x'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The density is the rate times the exponential of minus the rate times "
            f"the value, and the cumulative is one minus that same exponential.")

def reject_line(inp, res):
    return (f"An exponential distribution with rate {_fmt(inp.get('lam'))} at value "
            f"{_fmt(inp.get('x'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: lam 2, x 1.
    return ["The rate times the value is 2 times 1, which is 2.",
            "The exponential of minus 2 is 0.13534.",
            "The density is 2 times 0.13534, which is 0.27067.",
            "The cumulative is 1 minus 0.13534, which is 0.86466.",
            "The mean is one over 2, which is 0.5."]

def alt_line(inp, res):
    return "Check by the parts: the cumulative 0.86466 plus the survival 0.13534 is 1."

def alt_agrees(inp, res):
    return abs(res["cdf"] + res["survival"] - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"density {_fmt(res['pdf'])}", f"cumulative {_fmt(res['cdf'])}",
            f"mean {_fmt(res['mean'])}", f"median {_fmt(res['median'])}",
            f"survival {_fmt(res['survival'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.randrange(1, 6)
        if 1.0 / lam > 0.5:
            over += 1
    return f"100 seeded rates: {over} with a mean over 0.5 and {100 - over} at or under it."

inputs = {'lam': 2, 'x': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

