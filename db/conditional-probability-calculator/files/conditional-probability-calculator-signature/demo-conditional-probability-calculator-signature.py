"""Demo program for the Conditional Probability Calculator Database (conditional-probability-calculator-signature).
Run: python3 demo-conditional-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# conditional-probability-calculator-signature record 1: What A Conditional Probability Calculator Is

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
    pab = inp.get("p_ab")
    pb = inp.get("p_b")
    if not _is_num(pab) or pab < 0 or pab > 1:
        return {"error": "The joint probability must be a number from zero to one."}
    if not _is_num(pb) or pb <= 0 or pb > 1:
        return {"error": "The given probability must be a number more than zero and up to one."}
    if pab > pb:
        return {"error": "The joint probability cannot be more than the given probability."}
    cond = pab / pb
    return {"p_ab": pab, "p_b": pb, "cond": _r5(cond), "complement": _r5(1.0 - cond)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Given a joint probability of {_fmt(res['p_ab'])} and a given probability "
            f"of {_fmt(res['p_b'])}, the conditional probability gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The conditional probability is the joint probability over the given "
            f"probability: {_fmt(res['p_ab'])} over {_fmt(res['p_b'])}.")

def reject_line(inp, res):
    return (f"A joint probability of {_fmt(inp.get('p_ab'))} with a given probability "
            f"of {_fmt(inp.get('p_b'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: p_ab 0.2, p_b 0.5.
    return ["The joint probability is 0.2 and the given probability is 0.5.",
            "Divide them: 0.2 over 0.5 is 0.4.",
            "The conditional probability is 0.4, and its complement is 0.6."]

def alt_line(inp, res):
    return "Check by multiplying back: 0.4 times 0.5 is 0.2, which is the joint probability it started from."

def alt_agrees(inp, res):
    return abs(res["cond"] * res["p_b"] - res["p_ab"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"conditional probability {_fmt(res['cond'])}",
            f"complement {_fmt(res['complement'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pb = rng.randrange(10, 100) / 100.0
        pab = pb * rng.randrange(0, 101) / 100.0
        if pab / pb > 0.5:
            over += 1
    return f"100 seeded pairs: {over} with a conditional probability over 0.5 and {100 - over} at or under it."

inputs = {'p_ab': 0.2, 'p_b': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

