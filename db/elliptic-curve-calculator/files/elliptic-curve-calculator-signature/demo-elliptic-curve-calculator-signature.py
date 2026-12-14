"""Demo program for the Elliptic Curve Calculator Database (elliptic-curve-calculator-signature).
Run: python3 demo-elliptic-curve-calculator-signature.py
The calculator computes from the numbers given.
"""
# elliptic-curve-calculator-signature record 1: What An Elliptic Curve Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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

def _legendre(v, p):
    v = v % p
    if v == 0:
        return 0
    return 1 if pow(v, (p - 1) // 2, p) == 1 else -1

def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    p = inp.get("p")
    if not _is_whole(a) or a < -20 or a > 20:
        return {"error": "The first coefficient must be a whole number from minus twenty to twenty."}
    if not _is_whole(b) or b < -20 or b > 20:
        return {"error": "The second coefficient must be a whole number from minus twenty to twenty."}
    if not _is_whole(p) or int(p) not in (3, 5, 7, 11, 13, 17, 19, 23, 29, 31):
        return {"error": "The prime must be one of three, five, seven, eleven, thirteen, seventeen, nineteen, twenty-three, twenty-nine, or thirty-one."}
    a = int(a)
    b = int(b)
    p = int(p)
    disc = 4 * a ** 3 + 27 * b ** 2
    if disc % p == 0:
        return {"error": "The curve is singular over this field, since the discriminant is a multiple of the prime."}
    affine = 0
    for x in range(p):
        affine += 1 + _legendre(x ** 3 + a * x + b, p)
    return {"a": a, "b": b, "p": p, "discriminant": disc,
            "discriminant_mod_p": disc % p, "affine_points": affine,
            "total_points": affine + 1}

def _inputs_phrase(inp):
    return (f"a curve with coefficients {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} "
            f"over the field of {_fmt(inp.get('p'))} elements")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The discriminant is four times {_fmt(inp.get('a'))} cubed plus twenty-seven "
            f"times {_fmt(inp.get('b'))} squared, which is {_fmt(res['discriminant'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The discriminant is four times {_fmt(inp.get('a'))} cubed plus twenty-seven times {_fmt(inp.get('b'))} squared, which is {_fmt(res['discriminant'])}.",
            f"The discriminant modulo the prime is {_fmt(res['discriminant_mod_p'])}, which is not zero, so the curve is smooth.",
            f"Counting the points over the field gives {_fmt(res['affine_points'])} affine points, and one more with the point at infinity, which is {_fmt(res['total_points'])}."]

def alt_line(inp, res):
    return (f"Count the other way, over the second coordinate: for each value of the "
            f"second coordinate, count the first coordinates that satisfy the curve, "
            f"and the count agrees.")

def alt_agrees(inp, res):
    a = int(inp.get("a"))
    b = int(inp.get("b"))
    p = int(inp.get("p"))
    total = 0
    for y in range(p):
        for x in range(p):
            if (x ** 3 + a * x + b - y * y) % p == 0:
                total += 1
    return total == res["affine_points"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"discriminant {_fmt(res['discriminant'])}",
            f"discriminant modulo the prime {_fmt(res['discriminant_mod_p'])}",
            f"affine points {_fmt(res['affine_points'])}",
            f"total points {_fmt(res['total_points'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(-20, 21)
        b = rng.randrange(-20, 21)
        p = rng.choice([3, 5, 7, 11, 13, 17, 19, 23, 29, 31])
        res = calc_compute({"a": a, "b": b, "p": p})
        if "error" not in res and res["total_points"] > 10:
            over += 1
    return f"100 seeded curves: {over} with more than ten points and {100 - over} at or under it."

inputs = {'a': -2, 'b': 2, 'p': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

