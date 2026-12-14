"""Demo program for the Evidence Probability Calculator Database (evidence-probability-calculator-signature).
Run: python3 demo-evidence-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# evidence-probability-calculator-signature record 1: What A Evidence Probability Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("prior_probability")
    if not _is_num(_v) or _v < 0 or _v > 0.99:
        return {"error": "The prior probability must be a number from zero to 0.99."}
    prior_probability = _v
    _v = inp.get("likelihood_ratio")
    if not _is_num(_v) or _v < 0 or _v > 1000:
        return {"error": "The likelihood ratio must be a number from zero to one thousand."}
    likelihood_ratio = _v
    _v = inp.get("evidence_count")
    if not _is_whole(_v) or _v < 0 or _v > 20:
        return {"error": "The evidence count must be a whole number from zero to twenty."}
    evidence_count = int(_v)
    if prior_probability >= 1:
        return {"error": "The prior probability must be less than one."}
    prior_odds = _r5(_div0(prior_probability, 1 - prior_probability))
    combined_likelihood = _r5(math.pow(likelihood_ratio, evidence_count))
    posterior_odds = _r5(prior_odds * combined_likelihood)
    posterior_probability = _r5(_div0(posterior_odds, 1 + posterior_odds))
    return {"prior_probability": prior_probability, "likelihood_ratio": likelihood_ratio, "evidence_count": evidence_count, "prior_odds": prior_odds, "combined_likelihood": combined_likelihood, "posterior_odds": posterior_odds, "posterior_probability": posterior_probability}

def _inputs_phrase(inp):
    return f"prior probability {_fmt(inp.get("prior_probability"))}, likelihood ratio {_fmt(inp.get("likelihood_ratio"))}, evidence count {_fmt(inp.get("evidence_count"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    prior_probability = inp.get("prior_probability")
    likelihood_ratio = inp.get("likelihood_ratio")
    evidence_count = inp.get("evidence_count")
    return f"The posterior probability is the posterior odds over one plus the posterior odds, which is {_fmt(res['posterior_probability'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    prior_probability = inp.get("prior_probability")
    likelihood_ratio = inp.get("likelihood_ratio")
    evidence_count = inp.get("evidence_count")
    return [f"The prior odds are {_fmt(prior_probability)} over one minus {_fmt(prior_probability)}, which is {_fmt(res['prior_odds'])}.", f"The combined likelihood is {_fmt(likelihood_ratio)} raised to {_fmt(evidence_count)}, which is {_fmt(res['combined_likelihood'])}.", f"The posterior odds are {_fmt(res['prior_odds'])} times {_fmt(res['combined_likelihood'])}, which is {_fmt(res['posterior_odds'])}."]

def alt_line(inp, res):
    prior_probability = inp.get("prior_probability")
    likelihood_ratio = inp.get("likelihood_ratio")
    evidence_count = inp.get("evidence_count")
    prior_odds = res["prior_odds"]
    combined_likelihood = res["combined_likelihood"]
    posterior_odds = res["posterior_odds"]
    posterior_probability = res["posterior_probability"]
    return f"Divide the posterior odds by one plus the posterior odds: it gives {_fmt(res['posterior_probability'])}, the posterior probability."

def alt_agrees(inp, res):
    prior_probability = inp.get("prior_probability")
    likelihood_ratio = inp.get("likelihood_ratio")
    evidence_count = inp.get("evidence_count")
    prior_odds = res["prior_odds"]
    combined_likelihood = res["combined_likelihood"]
    posterior_odds = res["posterior_odds"]
    posterior_probability = res["posterior_probability"]
    return abs(_div0(posterior_odds, 1 + posterior_odds) - posterior_probability) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"prior odds {_fmt(res['prior_odds'])}", f"combined likelihood {_fmt(res['combined_likelihood'])}", f"posterior odds {_fmt(res['posterior_odds'])}", f"posterior probability {_fmt(res['posterior_probability'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        prior_probability = rng.randrange(0, 100) / 100.0
        likelihood_ratio = rng.randrange(0, 100001) / 100.0
        evidence_count = rng.randrange(0, 21)
        _r = calc_compute({"prior_probability": prior_probability, "likelihood_ratio": likelihood_ratio, "evidence_count": evidence_count})
        if "error" in _r:
            continue
        if _r["posterior_probability"] > 0.5:
            over += 1
    return f"100 seeded evidence probability calculators: {over} with more than one half and {100 - over} at or under it."

inputs = {'prior_probability': 0.25, 'likelihood_ratio': 4, 'evidence_count': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

