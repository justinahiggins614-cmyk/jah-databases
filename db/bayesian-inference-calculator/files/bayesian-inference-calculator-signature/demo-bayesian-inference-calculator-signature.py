"""Demo program for the Bayesian Inference Calculator Database (bayesian-inference-calculator-signature).
Run: python3 demo-bayesian-inference-calculator-signature.py
The calculator computes from the numbers given.
"""
# bayesian-inference-calculator-signature record 1: What A Bayesian Inference Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    prior = inp.get('prior')
    if not _is_num(prior) or prior < 0.01 or prior > 0.99:
        return {"error": 'The prior must be a number from one hundredth to ninety-nine hundredths.'}
    likelihood = inp.get('likelihood')
    if not _is_num(likelihood) or likelihood < 0.01 or likelihood > 1:
        return {"error": 'The likelihood must be a number from one hundredth to one.'}
    evidence = inp.get('evidence')
    if not _is_num(evidence) or evidence < 0.01 or evidence > 1:
        return {"error": 'The evidence must be a number from one hundredth to one.'}
    post = _r5(min(1, prior * likelihood / evidence))
    po = _r5(prior / (1 - prior))
    bf = _r5(likelihood / evidence)
    post_odds = _r5(po * bf)
    return {"prior": prior, "likelihood": likelihood,
            "evidence": evidence, "posterior": post,
            "prior_odds": po, "bayes_factor": bf,
            "posterior_odds": post_odds}
def _inputs_phrase(inp):
    return f"a bayesian inference of prior {_fmt(inp.get('prior'))}, likelihood {_fmt(inp.get('likelihood'))}, and evidence {_fmt(inp.get('evidence'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The posterior is the prior times the likelihood over the evidence, which is {_fmt(res['posterior'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The posterior is {_fmt(inp.get('prior'))} times {_fmt(inp.get('likelihood'))} over {_fmt(inp.get('evidence'))}, which is {_fmt(res['posterior'])}." , f"The prior odds are {_fmt(inp.get('prior'))} over one minus {_fmt(inp.get('prior'))}, which is {_fmt(res['prior_odds'])}." , f"The posterior odds are the prior odds times the bayes factor, which is {_fmt(res['posterior_odds'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the posterior odds over the bayes factor is {_fmt(_r5(res['posterior_odds'] / res['bayes_factor']))}, which is the prior odds." 
def alt_agrees(inp, res):
    return abs(res["posterior_odds"] / res["bayes_factor"] - res["prior_odds"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"posterior {_fmt(res['posterior'])}", f"prior odds {_fmt(res['prior_odds'])}", f"bayes factor {_fmt(res['bayes_factor'])}", f"posterior odds {_fmt(res['posterior_odds'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        prior = rng.randrange(1, 100) / 100
        likelihood = rng.randrange(1, 101) / 100
        evidence = rng.randrange(1, 101) / 100
        r = calc_compute(dict(prior=prior, likelihood=likelihood, evidence=evidence))
        if r.get('posterior', 0) > 0.08:
            over += 1
    return f'100 seeded bayesian Inference Calculators: {over} with a posterior over {_fmt(0.08)} and {100 - over} at or under it.'

inputs = {'prior': 0.04, 'likelihood': 0.08, 'evidence': 0.04}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

