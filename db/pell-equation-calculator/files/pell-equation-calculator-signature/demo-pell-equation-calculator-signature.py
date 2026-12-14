"""Demo program for the Pell Equation Calculator Database (pell-equation-calculator-signature).
Run: python3 demo-pell-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# pell-equation-calculator-signature record 1: What A Pell Equation Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def _pell_period(D):
    a0 = math.isqrt(D)
    m, d, a = 0, 1, a0
    n = 0
    while True:
        m = d * a - m
        d = (D - m * m) // d
        a = (a0 + m) // d
        n += 1
        if a == 2 * a0:
            return n

def _pell_fund(D):
    a0 = math.isqrt(D)
    m, d, a = 0, 1, a0
    p_prev, p = 1, a0
    q_prev, q = 0, 1
    if p * p - D * q * q == 1:
        return (p, q)
    while True:
        m = d * a - m
        d = (D - m * m) // d
        a = (a0 + m) // d
        p_prev, p = p, a * p + p_prev
        q_prev, q = q, a * q + q_prev
        if p * p - D * q * q == 1:
            return (p, q)

def calc_compute(inp):
    d = inp.get("d")
    if not _is_whole(d) or d < 2 or d > 61:
        return {"error": "D must be a whole number from two to sixty-one."}
    d = int(d)
    r = math.isqrt(d)
    if r * r == d:
        return {"error": "D must not be a perfect square."}
    x, y = _pell_fund(d)
    period = _pell_period(d)
    return {"d": d, "x1": x, "y1": y, "check": x * x - d * y * y,
            "cf_period": period, "sum_xy": x + y, "diff_xy": x - y}

def _inputs_phrase(inp):
    return (f"D of {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Pell equation with D {_fmt(inp.get('d'))} has the fundamental solution "
            f"x {_fmt(res['x1'])} and y {_fmt(res['y1'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The fundamental solution has x {_fmt(res['x1'])} and y {_fmt(res['y1'])}, and the check is {_fmt(res['x1'])} squared minus {_fmt(inp.get('d'))} times {_fmt(res['y1'])} squared, which is {_fmt(res['check'])}.",
            f"The continued fraction period of the square root of {_fmt(inp.get('d'))} is {_fmt(res['cf_period'])}.",
            f"The sum of x and y is {_fmt(res['sum_xy'])}, and the difference is {_fmt(res['diff_xy'])}."]

def alt_line(inp, res):
    return (f"Square the solution again: {_fmt(res['x1'])} squared minus {_fmt(inp.get('d'))} times "
            f"{_fmt(res['y1'])} squared is {_fmt(res['check'])}.")

def alt_agrees(inp, res):
    x, y = _pell_fund(int(inp.get("d")))
    return x == res["x1"] and y == res["y1"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first x {_fmt(res['x1'])}",
            f"first y {_fmt(res['y1'])}",
            f"check {_fmt(res['check'])}",
            f"period {_fmt(res['cf_period'])}",
            f"sum {_fmt(res['sum_xy'])}",
            f"difference {_fmt(res['diff_xy'])}"]

def seeded_hundred():
    rng = random.Random(722)
    nonsq = [d for d in range(2, 62) if math.isqrt(d) ** 2 != d]
    over = 0
    for _ in range(100):
        d = rng.choice(nonsq)
        if _pell_period(d) > 1:
            over += 1
    return f"100 seeded Pell values: {over} with a period longer than one and {100 - over} with a period of one."

inputs = {'d': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

