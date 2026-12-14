"""Demo program for the Mathematical Proof Consistency Calculator Database (mathematical-proof-consistency-calculator-signature).
Run: python3 demo-mathematical-proof-consistency-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-proof-consistency-calculator-signature record 1: What A Mathematical Proof Consistency Calculator Is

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
    _v = inp.get("total_steps")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total steps must be a whole number from zero to one million."}
    total_steps = int(_v)
    _v = inp.get("verified_steps")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The verified steps must be a whole number from zero to one million."}
    verified_steps = int(_v)
    _v = inp.get("contradictions")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The contradictions must be a whole number from zero to one million."}
    contradictions = int(_v)
    if verified_steps > total_steps:
        return {"error": "The verified steps cannot be more than the total steps."}
    if contradictions > total_steps:
        return {"error": "The contradictions cannot be more than the total steps."}
    unverified = total_steps - verified_steps
    verified_pct = _r5(_div0(verified_steps, total_steps) * 100)
    contradiction_rate = _r5(_div0(contradictions, total_steps) * 100)
    consistency_score = _r5(_div0(total_steps - contradictions, total_steps) * 100)
    return {"total_steps": total_steps, "verified_steps": verified_steps, "contradictions": contradictions, "unverified": unverified, "verified_pct": verified_pct, "contradiction_rate": contradiction_rate, "consistency_score": consistency_score}

def _inputs_phrase(inp):
    return f"total steps {_fmt(inp.get("total_steps"))}, verified steps {_fmt(inp.get("verified_steps"))}, contradictions {_fmt(inp.get("contradictions"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_steps = inp.get("total_steps")
    verified_steps = inp.get("verified_steps")
    contradictions = inp.get("contradictions")
    return f"The consistency score is the total steps minus the contradictions over the total steps, times a hundred, which is {_fmt(res['consistency_score'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_steps = inp.get("total_steps")
    verified_steps = inp.get("verified_steps")
    contradictions = inp.get("contradictions")
    return [f"The unverified steps are {_fmt(total_steps)} minus {_fmt(verified_steps)}, which is {_fmt(res['unverified'])}.", f"The verified percent is {_fmt(verified_steps)} over {_fmt(total_steps)} times a hundred, which is {_fmt(res['verified_pct'])}.", f"The consistency score is {_fmt(total_steps)} minus {_fmt(contradictions)} over {_fmt(total_steps)} times a hundred, which is {_fmt(res['consistency_score'])}."]

def alt_line(inp, res):
    total_steps = inp.get("total_steps")
    verified_steps = inp.get("verified_steps")
    contradictions = inp.get("contradictions")
    unverified = res["unverified"]
    verified_pct = res["verified_pct"]
    contradiction_rate = res["contradiction_rate"]
    consistency_score = res["consistency_score"]
    return f"Add the verified and unverified steps: they give {_fmt(verified_steps + res['unverified'])}, the total steps."

def alt_agrees(inp, res):
    total_steps = inp.get("total_steps")
    verified_steps = inp.get("verified_steps")
    contradictions = inp.get("contradictions")
    unverified = res["unverified"]
    verified_pct = res["verified_pct"]
    contradiction_rate = res["contradiction_rate"]
    consistency_score = res["consistency_score"]
    return verified_steps + unverified == total_steps

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"unverified steps {_fmt(res['unverified'])}", f"verified percent {_fmt(res['verified_pct'])}", f"contradiction rate {_fmt(res['contradiction_rate'])}", f"consistency score {_fmt(res['consistency_score'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_steps = rng.randrange(0, 1000001)
        verified_steps = rng.randrange(0, 1000001)
        contradictions = rng.randrange(0, 1000001)
        if verified_steps > total_steps: verified_steps = total_steps
        if contradictions > total_steps: contradictions = total_steps
        _r = calc_compute({"total_steps": total_steps, "verified_steps": verified_steps, "contradictions": contradictions})
        if "error" in _r:
            continue
        if _r["consistency_score"] > 90:
            over += 1
    return f"100 seeded mathematical proof consistency calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_steps': 100, 'verified_steps': 96, 'contradictions': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

