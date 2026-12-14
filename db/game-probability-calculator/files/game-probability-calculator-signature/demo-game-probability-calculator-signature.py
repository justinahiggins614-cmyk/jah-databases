"""Demo program for the Game Probability Calculator Database (game-probability-calculator-signature).
Run: python3 demo-game-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# game-probability-calculator-signature record 1: What A Game Probability Calculator Is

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

def calc_compute(inp):
    favorable = inp.get("favorable")
    if not _is_whole(favorable) or favorable < 0 or favorable > 100:
        return {"error": "The favorable outcomes must be a whole number from zero to one hundred."}
    favorable = int(favorable)
    total = inp.get("total")
    if not _is_whole(total) or total < 1 or total > 100:
        return {"error": "The total outcomes must be a whole number from one to one hundred."}
    total = int(total)
    trials = inp.get("trials")
    if not _is_whole(trials) or trials < 0 or trials > 10000:
        return {"error": "The trials must be a whole number from zero to ten thousand."}
    trials = int(trials)
    if favorable > total:
        return {"error": "The favorable outcomes cannot be more than the total outcomes."}
    probability = _r5(favorable / total)
    percent = _r5(100 * favorable / total)
    expected_successes = _r5(trials * favorable / total)
    expected_failures = _r5(trials - expected_successes)
    return {"favorable": favorable, "total": total, "trials": trials, "probability": probability, "percent": percent, "expected_successes": expected_successes, "expected_failures": expected_failures}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('favorable'))} of {_fmt(inp.get('total'))} outcomes over {_fmt(inp.get('trials'))} trials"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The probability is {_fmt(inp.get('favorable'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['probability'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The probability is {_fmt(inp.get('favorable'))} over {_fmt(inp.get('total'))}, which is {_fmt(res['probability'])}.",
            f"The percent is the probability times one hundred, which is {_fmt(res['percent'])}.",
            f"The expected successes are {_fmt(inp.get('trials'))} times the probability, which is {_fmt(res['expected_successes'])}."]

def alt_line(inp, res):
    return f"Work it again from the percent: the trials times the percent over one hundred are {_fmt(res['expected_successes'])} successes."

def alt_agrees(inp, res):
    return _r5(int(inp.get("trials")) * res["percent"] / 100) == res["expected_successes"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"probability {_fmt(res['probability'])}",
            f"percent {_fmt(res['percent'])}",
            f"expected successes {_fmt(res['expected_successes'])}",
            f"expected failures {_fmt(res['expected_failures'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(0, 9)
        t = rng.randrange(8, 17)
        if f * 100 // t > 50:
            over += 1
    return f"100 seeded games: {over} over fifty percent and {100 - over} at or under it."

inputs = {'favorable': 4, 'total': 8, 'trials': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

