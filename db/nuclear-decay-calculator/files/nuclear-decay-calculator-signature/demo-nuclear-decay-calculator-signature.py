"""Demo program for the Nuclear Decay Calculator Database (nuclear-decay-calculator-signature).
Run: python3 demo-nuclear-decay-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-decay-calculator-signature record 1: What A Nuclear Decay Calculator Is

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
    n0 = inp.get("initial_count")
    lam = inp.get("decay_constant")
    t = inp.get("time")
    if not _is_whole(n0) or n0 < 0:
        return {"error": "The initial count must be a whole number that is not negative."}
    if not _is_num(lam) or lam < 0:
        return {"error": "The decay constant must be a number that is not negative."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number that is not negative."}
    n0 = int(n0)
    fraction = _r5(math.exp(-lam * t))
    remaining = _r5(n0 * fraction)
    return {"initial_count": n0, "decay_constant": lam, "time": t,
            "fraction_remaining": fraction,
            "remaining": remaining,
            "decayed": _r5(n0 - remaining),
            "half_lives": _r5(lam * t / math.log(2))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('initial_count'))} atoms with a decay constant of "
            f"{_fmt(inp.get('decay_constant'))} after {_fmt(inp.get('time'))} units of time")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The fraction remaining is the exponential of minus the decay constant times the time, "
            f"which is {_fmt(res['fraction_remaining'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The fraction remaining is the exponential of minus {_fmt(inp.get('decay_constant'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['fraction_remaining'])}.",
            f"The remaining atoms are {_fmt(inp.get('initial_count'))} times {_fmt(res['fraction_remaining'])}, which is {_fmt(res['remaining'])}.",
            f"The decayed atoms are {_fmt(inp.get('initial_count'))} minus {_fmt(res['remaining'])}, which is {_fmt(res['decayed'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the remaining atoms plus the decayed atoms are "
            f"{_fmt(res['remaining'])} plus {_fmt(res['decayed'])}, which is "
            f"{_fmt(_r5(res['remaining'] + res['decayed']))}, the initial count.")

def alt_agrees(inp, res):
    return _r5(res["remaining"] + res["decayed"]) == _r5(inp.get("initial_count"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"fraction remaining {_fmt(res['fraction_remaining'])}",
            f"remaining {_fmt(res['remaining'])}",
            f"decayed {_fmt(res['decayed'])}",
            f"half-lives {_fmt(res['half_lives'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.randrange(1, 10) / 10
        t = rng.randrange(1, 20)
        if math.exp(-lam * t) < 0.5:
            over += 1
    return f"100 seeded decays: {over} with less than half remaining and {100 - over} at or above half."

inputs = {'initial_count': 1000, 'decay_constant': 0.1, 'time': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

