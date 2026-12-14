"""Demo program for the LU Decomposition Calculator Database (lu-decomposition-calculator-signature).
Run: python3 demo-lu-decomposition-calculator-signature.py
The calculator computes from the numbers given.
"""
# lu-decomposition-calculator-signature record 1: What A LU Decomposition Calculator Is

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
    if a == 0:
        return {"error": "The first entry cannot be zero, since the method divides by it."}
    l21 = _r5(c / a)
    u22 = _r5(d - l21 * b)
    return {"a": a, "b": b, "c": c, "d": d,
            "l21": l21, "u11": a, "u12": b, "u22": u22,
            "determinant": _r5(a * u22)}

def _inputs_phrase(inp):
    return (f"A matrix of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} over "
            f"{_fmt(inp.get('c'))} and {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The l two one is {_fmt(inp.get('c'))} over {_fmt(inp.get('a'))}, "
            f"which is {_fmt(res['l21'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The l two one is {_fmt(inp.get('c'))} over {_fmt(inp.get('a'))}, which is {_fmt(res['l21'])}.",
            f"The u one one is {_fmt(res['u11'])} and the u one two is {_fmt(res['u12'])}.",
            f"The u two two is {_fmt(inp.get('d'))} minus {_fmt(res['l21'])} times {_fmt(inp.get('b'))}, which is {_fmt(res['u22'])}."]

def alt_line(inp, res):
    return (f"Multiply the u one one by the u two two: {_fmt(res['u11'])} times "
            f"{_fmt(res['u22'])} is {_fmt(res['determinant'])}, the determinant.")

def alt_agrees(inp, res):
    return _r5(res["u11"] * res["u22"]) == res["determinant"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"l two one {_fmt(res['l21'])}",
            f"u one one {_fmt(res['u11'])}",
            f"u one two {_fmt(res['u12'])}",
            f"u two two {_fmt(res['u22'])}",
            f"determinant {_fmt(res['determinant'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        b = rng.randrange(0, 4)
        c = rng.randrange(0, 6)
        d = rng.randrange(0, 6)
        if a * (d - c / a * b) < 0:
            over += 1
    return f"100 seeded LU steps: {over} with a negative determinant and {100 - over} at or above zero."

inputs = {'a': 2.0, 'b': 1.0, 'c': 4.0, 'd': 3.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

