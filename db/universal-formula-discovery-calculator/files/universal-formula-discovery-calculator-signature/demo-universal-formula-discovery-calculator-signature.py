"""Demo program for the Universal Formula Discovery Calculator Database (universal-formula-discovery-calculator-signature).
Run: python3 demo-universal-formula-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-formula-discovery-calculator-signature record 1: What An Universal Formula Discovery Calculator Is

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
    c = inp.get("candidates")
    t = inp.get("tested")
    k = inp.get("confirmed")
    if not _is_whole(c) or c < 1 or c > 10000:
        return {"error": "The candidates must be a whole number from one to ten thousand."}
    if not _is_whole(t) or t < 0 or t > 10000:
        return {"error": "The tested must be a whole number from zero to ten thousand."}
    if not _is_whole(k) or k < 0 or k > 10000:
        return {"error": "The confirmed must be a whole number from zero to ten thousand."}
    c = int(c)
    t = int(t)
    k = int(k)
    if t > c:
        return {"error": "The tested cannot be more than the candidates."}
    if k > t:
        return {"error": "The confirmed cannot be more than the tested."}
    return {"candidates": c, "tested": t, "confirmed": k,
            "confirmation_rate": _r5(k / t) if t > 0 else 0.0,
            "candidates_per_confirmation": _r5(c / k) if k > 0 else 0.0,
            "test_coverage": _r5(t / c),
            "discovery_score": _r5(k / c * 100)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('candidates'))} candidates with {_fmt(inp.get('tested'))} tested "
            f"and {_fmt(inp.get('confirmed'))} confirmed")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The confirmation rate is {_fmt(inp.get('confirmed'))} over "
            f"{_fmt(inp.get('tested'))}, which is {_fmt(res['confirmation_rate'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The confirmation rate is {_fmt(inp.get('confirmed'))} over {_fmt(inp.get('tested'))}, which is {_fmt(res['confirmation_rate'])}.",
            f"The candidates per confirmation are {_fmt(inp.get('candidates'))} over {_fmt(inp.get('confirmed'))}, which is {_fmt(res['candidates_per_confirmation'])}.",
            f"The discovery score is {_fmt(inp.get('confirmed'))} over {_fmt(inp.get('candidates'))}, as a share of one hundred, which is {_fmt(res['discovery_score'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the confirmation rate times the tested are "
            f"{_fmt(res['confirmation_rate'])} times {_fmt(inp.get('tested'))}, which is "
            f"{_fmt(_r5(res['confirmation_rate'] * int(inp.get('tested'))))}, the confirmed.")

def alt_agrees(inp, res):
    return _r5(res["confirmation_rate"] * int(inp.get("tested"))) == _r5(inp.get("confirmed"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"confirmation rate {_fmt(res['confirmation_rate'])}",
            f"candidates per confirmation {_fmt(res['candidates_per_confirmation'])}",
            f"test coverage {_fmt(res['test_coverage'])}",
            f"discovery score {_fmt(res['discovery_score'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1001)
        t = rng.randrange(0, c + 1)
        k = rng.randrange(0, t + 1)
        if k / c * 100 > 5:
            over += 1
    return f"100 seeded discoveries: {over} with a discovery score over five and {100 - over} at or under it."

inputs = {'candidates': 1000, 'tested': 200, 'confirmed': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

