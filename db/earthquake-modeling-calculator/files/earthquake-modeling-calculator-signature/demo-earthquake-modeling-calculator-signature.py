"""Demo program for the Earthquake Modeling Calculator Database (earthquake-modeling-calculator-signature).
Run: python3 demo-earthquake-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# earthquake-modeling-calculator-signature record 1: What An Earthquake Modeling Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    M = inp.get("M")
    if not _is_num(a):
        return {"error": "The activity must be a number."}
    if not _is_num(b):
        return {"error": "The b value must be a number."}
    if not _is_num(M):
        return {"error": "The magnitude must be a number."}
    if b <= 0:
        return {"error": "The b value must be larger than zero."}
    if M < 0:
        return {"error": "The magnitude cannot be negative."}
    ln = _r5(a - b * M)
    return {"a": a, "b": b, "M": M, "log_n": ln, "n": _r5(10 ** (a - b * M)),
            "n_next": _r5(10 ** (a - b * (M + 1))), "ratio": _r5(10 ** b)}

def _inputs_phrase(inp):
    return (f"An activity of {_fmt(inp.get('a'))}, a b value of {_fmt(inp.get('b'))}, "
            f"and a magnitude of {_fmt(inp.get('M'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The log count is the activity minus the b value times the magnitude, "
            f"which is {_fmt(res['log_n'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The log count is {_fmt(res['log_n'])} and the count is {_fmt(res['n'])}.",
            f"The count above the next magnitude is {_fmt(res['n_next'])}.",
            f"The ratio of the two counts is ten raised to the b value, which is {_fmt(res['ratio'])}."]

def alt_line(inp, res):
    return (f"Work the ratio straight from the b value: ten raised to {_fmt(inp.get('b'))} "
            f"is {_fmt(res['ratio'])}, the ratio.")

def alt_agrees(inp, res):
    return _r5(10 ** res["b"]) == res["ratio"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"log count {_fmt(res['log_n'])}",
            f"count {_fmt(res['n'])}",
            f"next count {_fmt(res['n_next'])}",
            f"ratio {_fmt(res['ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10)
        b = rng.randrange(1, 3)
        M = rng.randrange(1, 6)
        if 10 ** (a - b * M) > 100:
            over += 1
    return f"100 seeded faults: {over} with a count above one hundred and {100 - over} at or under it."

inputs = {'a': 5.0, 'b': 1.0, 'M': 3.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

