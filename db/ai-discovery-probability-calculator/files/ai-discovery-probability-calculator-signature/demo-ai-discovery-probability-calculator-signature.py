"""Demo program for the AI Discovery Probability Calculator Database (ai-discovery-probability-calculator-signature).
Run: python3 demo-ai-discovery-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-discovery-probability-calculator-signature record 1: What An AI Discovery Probability Calculator Is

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
    p = inp.get("prior")
    tpr = inp.get("true_positive_rate")
    fpr = inp.get("false_positive_rate")
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The prior must be a number more than zero and less than one."}
    if not _is_num(tpr) or tpr <= 0 or tpr >= 1:
        return {"error": "The true positive rate must be a number more than zero and less than one."}
    if not _is_num(fpr) or fpr <= 0 or fpr >= 1:
        return {"error": "The false positive rate must be a number more than zero and less than one."}
    p = float(p)
    tpr = float(tpr)
    fpr = float(fpr)
    evidence = _r5(p * tpr + (1 - p) * fpr)
    posterior = _r5(p * tpr / evidence)
    return {"prior": p, "true_positive_rate": tpr, "false_positive_rate": fpr,
            "evidence": evidence, "posterior": posterior,
            "prior_odds": _r5(p / (1 - p)),
            "likelihood_ratio": _r5(tpr / fpr)}

def _inputs_phrase(inp):
    return (f"prior {_fmt(inp.get('prior'))} with true positive rate "
            f"{_fmt(inp.get('true_positive_rate'))} and false positive rate {_fmt(inp.get('false_positive_rate'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The posterior is {_fmt(_r5(float(inp.get('prior')) * float(inp.get('true_positive_rate'))))} "
            f"over {_fmt(res['evidence'])}, which is {_fmt(res['posterior'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = float(inp.get("prior"))
    tpr = float(inp.get("true_positive_rate"))
    fpr = float(inp.get("false_positive_rate"))
    return [f"The evidence is {_fmt(_r5(p * tpr))} plus {_fmt(_r5((1 - p) * fpr))}, which is {_fmt(res['evidence'])}.",
            f"The posterior is {_fmt(_r5(p * tpr))} over {_fmt(res['evidence'])}, which is {_fmt(res['posterior'])}.",
            f"The likelihood ratio is {_fmt(tpr)} over {_fmt(fpr)}, which is {_fmt(res['likelihood_ratio'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the prior odds times the likelihood ratio are "
            f"{_fmt(res['prior_odds'])} times {_fmt(res['likelihood_ratio'])}, which is "
            f"{_fmt(_r5(res['prior_odds'] * res['likelihood_ratio']))}, the posterior odds.")

def alt_agrees(inp, res):
    post = res["posterior"]
    return _r5(res["prior_odds"] * res["likelihood_ratio"]) == _r5(post / (1 - post))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"evidence {_fmt(res['evidence'])}",
            f"posterior {_fmt(res['posterior'])}",
            f"prior odds {_fmt(res['prior_odds'])}",
            f"likelihood ratio {_fmt(res['likelihood_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 100) / 100.0
        tpr = rng.randrange(1, 100) / 100.0
        fpr = rng.randrange(1, 100) / 100.0
        ev = p * tpr + (1 - p) * fpr
        if p * tpr / ev > 0.5:
            over += 1
    return f"100 seeded discoveries: {over} with a posterior over one half and {100 - over} at or under it."

inputs = {'prior': 0.2, 'true_positive_rate': 0.4, 'false_positive_rate': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

