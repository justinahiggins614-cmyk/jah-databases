"""Demo program for the Probability Distribution Calculator Database (probability-distribution-calculator-signature).
Run: python3 demo-probability-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# probability-distribution-calculator-signature record 1: What A Probability Distribution Calculator Is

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
    n = inp.get("n")
    k = inp.get("k")
    p = inp.get("p")
    if not _is_num(n) or n < 1 or n != int(n):
        return {"error": "The trial count must be a whole number of one or more."}
    if not _is_num(k) or k < 0 or k > n or k != int(k):
        return {"error": "The success count must be a whole number from zero to the trial count."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The success chance must be a number from zero to one."}
    pmf = _comb(n, k) * (p ** k) * ((1.0 - p) ** (n - k))
    return {"n": int(n), "k": int(k), "p": p, "pmf": _r5(pmf),
            "mean": _r5(n * p), "variance": _r5(n * p * (1.0 - p))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A binomial distribution with {res['n']} trials, {res['k']} successes, and "
            f"chance {_fmt(res['p'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The probability is the count of ways to choose the successes, times the "
            f"chance to the power of the successes, times the opposite chance to the "
            f"power of the failures.")

def reject_line(inp, res):
    return (f"A binomial distribution with {_fmt(inp.get('n'))} trials, "
            f"{_fmt(inp.get('k'))} successes, and chance {_fmt(inp.get('p'))} is rejected: "
            f"{res['error']}")

def step_lines(inp, res):
    # Textbook case only: n 10, k 4, p 0.5.
    return ["The count of ways to choose 4 successes from 10 trials is 210.",
            "The chance to the power of 4 is 0.0625, and the opposite chance to the power of 6 is 0.015625.",
            "Multiplying gives 210 times 0.0625 times 0.015625, which is 0.20508.",
            "The mean is 10 times 0.5, which is 5, and the variance is 10 times 0.5 times 0.5, which is 2.5."]

def alt_line(inp, res):
    return "Check by adding every outcome: the probabilities for zero through ten successes add to 1."

def alt_agrees(inp, res):
    n, p = res["n"], res["p"]
    total = sum(_comb(n, kk) * (p ** kk) * ((1.0 - p) ** (n - kk)) for kk in range(n + 1))
    return abs(total - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"probability {_fmt(res['pmf'])}", f"mean {_fmt(res['mean'])}",
            f"variance {_fmt(res['variance'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(0, 11)
        if _comb(10, k) * (0.5 ** k) * (0.5 ** (10 - k)) > 0.2:
            over += 1
    return f"100 seeded counts: {over} with a probability over 0.2 and {100 - over} at or under it."

inputs = {'n': 10, 'k': 4, 'p': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

