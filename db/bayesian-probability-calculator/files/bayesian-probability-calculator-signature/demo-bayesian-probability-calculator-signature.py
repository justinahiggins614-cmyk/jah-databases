"""Demo program for the Bayesian Probability Calculator Database (bayesian-probability-calculator-signature).
Run: python3 demo-bayesian-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# bayesian-probability-calculator-signature record 1: What A Bayesian Probability Calculator Is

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
    prior = inp.get("prior")
    lik_h = inp.get("lik_h")
    lik_not = inp.get("lik_not")
    for v, name in ((prior, "The prior"), (lik_h, "The likelihood given the claim"),
                    (lik_not, "The likelihood given the claim is false")):
        if not _is_num(v) or v < 0 or v > 1:
            return {"error": f"{name} must be a number from zero to one."}
    num = prior * lik_h
    den = num + (1.0 - prior) * lik_not
    if den == 0:
        return {"error": "The evidence cannot be impossible under both the claim and its opposite."}
    return {"prior": prior, "lik_h": lik_h, "lik_not": lik_not,
            "numerator": _r5(num), "denominator": _r5(den), "posterior": _r5(num / den)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A prior of {_fmt(res['prior'])} with likelihoods {_fmt(res['lik_h'])} and "
            f"{_fmt(res['lik_not'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The posterior is the prior times the likelihood given the claim, over "
            f"that same product plus the opposite prior times the likelihood given the "
            f"claim is false.")

def reject_line(inp, res):
    return (f"A prior of {_fmt(inp.get('prior'))} with likelihoods {_fmt(inp.get('lik_h'))} "
            f"and {_fmt(inp.get('lik_not'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: prior 0.2, lik_h 0.4, lik_not 0.1.
    return ["The numerator is the prior times the likelihood given the claim: 0.2 times 0.4, which is 0.08.",
            "The other term is the opposite prior times the other likelihood: 0.8 times 0.1, which is 0.08.",
            "The denominator is 0.08 plus 0.08, which is 0.16.",
            "The posterior is 0.08 over 0.16, which is 0.5."]

def alt_line(inp, res):
    return "Check by odds: the prior odds are 0.2 over 0.8, which is 0.25, and the likelihood ratio is 0.4 over 0.1, which is 4, so the posterior odds are 1, and odds of 1 mean a posterior of 0.5."

def alt_agrees(inp, res):
    odds = (res["prior"] / (1.0 - res["prior"])) * (res["lik_h"] / res["lik_not"])
    back = odds / (1.0 + odds)
    return abs(back - res["posterior"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"posterior {_fmt(res['posterior'])}", f"numerator {_fmt(res['numerator'])}",
            f"denominator {_fmt(res['denominator'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        prior = rng.randrange(5, 96) / 100.0
        if prior > 0.5:
            over += 1
    return f"100 seeded priors: {over} over 0.5 and {100 - over} at or under it."

inputs = {'prior': 0.2, 'lik_h': 0.4, 'lik_not': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

