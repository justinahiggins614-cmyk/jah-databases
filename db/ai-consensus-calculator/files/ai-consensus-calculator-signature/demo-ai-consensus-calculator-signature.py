"""Demo program for the AI Consensus Calculator Database (ai-consensus-calculator-signature).
Run: python3 demo-ai-consensus-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-consensus-calculator-signature record 1: What A AI Consensus Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    models = inp.get("models")
    if not _is_whole(models) or models < 0 or models > 1000:
        return {"error": "The models must be a whole number from zero to one thousand."}
    models = int(models)
    agreeing_models = inp.get("agreeing_models")
    if not _is_whole(agreeing_models) or agreeing_models < 0 or agreeing_models > 1000:
        return {"error": "The agreeing models must be a whole number from zero to one thousand."}
    agreeing_models = int(agreeing_models)
    total_votes = inp.get("total_votes")
    if not _is_whole(total_votes) or total_votes < 0 or total_votes > 100000:
        return {"error": "The total votes must be a whole number from zero to one hundred thousand."}
    total_votes = int(total_votes)
    if agreeing_models > models:
        return {"error": "The agreeing models cannot be more than the models."}
    agreement_percent = _r5(100 * agreeing_models / models) if models > 0 else 0.0
    dissent = models - agreeing_models
    votes_per_model = _r5(total_votes / models) if models > 0 else 0.0
    agreement_per_vote = _r5(agreeing_models / total_votes) if total_votes > 0 else 0.0
    return {"models": models, "agreeing_models": agreeing_models, "total_votes": total_votes, "agreement_percent": agreement_percent, "dissent": dissent, "votes_per_model": votes_per_model, "agreement_per_vote": agreement_per_vote}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('models'))} models, {_fmt(inp.get('agreeing_models'))} agreeing, {_fmt(inp.get('total_votes'))} total votes"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The agreement percent is {_fmt(inp.get('agreeing_models'))} over {_fmt(inp.get('models'))}, times one hundred, which is {_fmt(res['agreement_percent'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The agreement percent is {_fmt(inp.get('agreeing_models'))} over {_fmt(inp.get('models'))}, times one hundred, which is {_fmt(res['agreement_percent'])}.",
            f"The dissent is {_fmt(inp.get('models'))} minus {_fmt(inp.get('agreeing_models'))}, which is {_fmt(res['dissent'])}.",
            f"The votes per model are {_fmt(inp.get('total_votes'))} over {_fmt(inp.get('models'))}, which is {_fmt(res['votes_per_model'])}."]

def alt_line(inp, res):
    return f"Add them back: the agreeing models plus the dissent are {_fmt(inp.get('models'))} models in all."

def alt_agrees(inp, res):
    return int(inp.get("agreeing_models")) + res["dissent"] == int(inp.get("models"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"agreement percent {_fmt(res['agreement_percent'])}",
            f"dissent {_fmt(res['dissent'])}",
            f"votes per model {_fmt(res['votes_per_model'])}",
            f"agreement per vote {_fmt(res['agreement_per_vote'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 21)
        a = rng.randrange(0, m + 1)
        if a * 100 // m > 50:
            over += 1
    return f"100 seeded councils: {over} over fifty percent agreement and {100 - over} at or under it."

inputs = {'models': 10, 'agreeing_models': 8, 'total_votes': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

