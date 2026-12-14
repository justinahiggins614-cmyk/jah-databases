"""Demo program for the QR Decomposition Calculator Database (qr-decomposition-calculator-signature).
Run: python3 demo-qr-decomposition-calculator-signature.py
The calculator computes from the numbers given.
"""
# qr-decomposition-calculator-signature record 1: What A QR Decomposition Calculator Is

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
    c = inp.get("c")
    d = inp.get("d")
    if not _is_num(a):
        return {"error": "The first entry must be a number."}
    if not _is_num(b):
        return {"error": "The second entry must be a number."}
    if not _is_num(c):
        return {"error": "The third entry must be a number."}
    if not _is_num(d):
        return {"error": "The fourth entry must be a number."}
    if a * a + c * c == 0:
        return {"error": "The first column cannot be zero, since its length would have no base."}
    r11u = math.sqrt(a * a + c * c)
    r12u = (a * b + c * d) / r11u
    r11 = _r5(r11u)
    r12 = _r5(r12u)
    fac = r12u / r11u
    w1 = b - fac * a
    w2 = d - fac * c
    if w1 * w1 + w2 * w2 < 1e-18:
        return {"error": "The columns are dependent, so no QR step is possible."}
    r22 = _r5(math.sqrt(w1 * w1 + w2 * w2))
    return {"a": a, "b": b, "c": c, "d": d,
            "r11": r11, "r12": r12, "r22": r22,
            "det_r": _r5(r11 * r22), "det_a": _r5(a * d - b * c)}

def _inputs_phrase(inp):
    return (f"A matrix of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} over "
            f"{_fmt(inp.get('c'))} and {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The r one one is the root of {_fmt(inp.get('a'))} squared plus "
            f"{_fmt(inp.get('c'))} squared, which is {_fmt(res['r11'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The r one one is the root of {_fmt(inp.get('a'))} squared plus {_fmt(inp.get('c'))} squared, which is {_fmt(res['r11'])}.",
            f"The r one two is the overlap of the columns over the r one one, which is {_fmt(res['r12'])}.",
            f"The r two two is the length of the remainder, which is {_fmt(res['r22'])}."]

def alt_line(inp, res):
    return (f"Multiply the r one one by the r two two: {_fmt(res['r11'])} times "
            f"{_fmt(res['r22'])} is {_fmt(res['det_r'])}, the size of the determinant.")

def alt_agrees(inp, res):
    return _r5(res["r11"] * res["r22"]) == res["det_r"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"r one one {_fmt(res['r11'])}",
            f"r one two {_fmt(res['r12'])}",
            f"r two two {_fmt(res['r22'])}",
            f"determinant of r {_fmt(res['det_r'])}",
            f"determinant of a {_fmt(res['det_a'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        b = 0
        c = rng.randrange(0, 4)
        d = rng.randrange(1, 6)
        r11 = math.sqrt(a * a + c * c)
        r12 = (a * b + c * d) / r11
        fac = r12 / r11
        w1 = b - fac * a
        w2 = d - fac * c
        r22 = math.sqrt(w1 * w1 + w2 * w2)
        if r11 * r22 > 5:
            over += 1
    return f"100 seeded QR steps: {over} with a determinant of r above five and {100 - over} at or under it."

inputs = {'a': 3.0, 'b': 1.0, 'c': 4.0, 'd': 2.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

