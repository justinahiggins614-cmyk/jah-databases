"""Demo program for the Ramsey Theory Calculator Database (ramsey-theory-calculator-signature).
Run: python3 demo-ramsey-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# ramsey-theory-calculator-signature record 1: What A Ramsey Theory Calculator Is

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
    s = inp.get("first_size")
    t = inp.get("second_size")
    if not _is_whole(s) or s < 1 or s > 12:
        return {"error": "The first size must be a whole number from one to twelve."}
    if not _is_whole(t) or t < 1 or t > 12:
        return {"error": "The second size must be a whole number from one to twelve."}
    s, t = int(s), int(t)
    upper = math.comb(s + t - 2, s - 1)
    lower = math.floor(2 ** (min(s, t) / 2))
    return {"first_size": s, "second_size": t, "upper_bound": upper,
            "lower_bound": lower, "gap": upper - lower}

def _inputs_phrase(inp):
    return (f"Ramsey sizes {_fmt(inp.get('first_size'))} and "
            f"{_fmt(inp.get('second_size'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The upper bound is the count of ways to choose "
            f"{_fmt(int(inp.get('first_size')) - 1)} from "
            f"{_fmt(int(inp.get('first_size')) + int(inp.get('second_size')) - 2)}, which is "
            f"{_fmt(res['upper_bound'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    s = int(inp.get("first_size"))
    t = int(inp.get("second_size"))
    return [f"The upper bound is the count of ways to choose {_fmt(s - 1)} from {_fmt(s + t - 2)}, which is {_fmt(res['upper_bound'])}.",
            f"The lower bound is two to the power of half the smaller size, rounded down, which is {_fmt(res['lower_bound'])}.",
            f"The gap is {_fmt(res['upper_bound'])} minus {_fmt(res['lower_bound'])}, which is {_fmt(res['gap'])}."]

def alt_line(inp, res):
    return (f"Add them back: the lower bound plus the gap is "
            f"{_fmt(res['lower_bound'] + res['gap'])}, the upper bound.")

def alt_agrees(inp, res):
    return res["lower_bound"] + res["gap"] == res["upper_bound"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"upper bound {_fmt(res['upper_bound'])}",
            f"lower bound {_fmt(res['lower_bound'])}",
            f"gap {_fmt(res['gap'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 7)
        t = rng.randrange(1, 7)
        upper = math.comb(s + t - 2, s - 1)
        lower = math.floor(2 ** (min(s, t) / 2))
        if upper - lower > 10:
            over += 1
    return f"100 seeded Ramsey pairs: {over} with a gap over ten and {100 - over} at or under it."

inputs = {'first_size': 4, 'second_size': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

