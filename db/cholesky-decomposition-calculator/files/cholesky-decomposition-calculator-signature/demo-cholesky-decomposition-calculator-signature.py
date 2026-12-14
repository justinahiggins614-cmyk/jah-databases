"""Demo program for the Cholesky Decomposition Calculator Database (cholesky-decomposition-calculator-signature).
Run: python3 demo-cholesky-decomposition-calculator-signature.py
The calculator computes from the numbers given.
"""
# cholesky-decomposition-calculator-signature record 1: What A Cholesky Decomposition Calculator Is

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
    d = inp.get("d")
    if not _is_num(a):
        return {"error": "The first entry must be a number."}
    if not _is_num(b):
        return {"error": "The middle entry must be a number."}
    if not _is_num(d):
        return {"error": "The last entry must be a number."}
    if a <= 0:
        return {"error": "The first entry must be larger than zero, since its root is taken."}
    l11 = _r5(math.sqrt(a))
    l21 = _r5(b / l11)
    inner = d - l21 * l21
    if inner < 0:
        return {"error": "The matrix is not positive definite, since the remainder under the root is negative."}
    l22 = _r5(math.sqrt(inner))
    return {"a": a, "b": b, "d": d,
            "l11": l11, "l21": l21, "l22": l22,
            "determinant": _r5(a * d - b * b)}

def _inputs_phrase(inp):
    return (f"A symmetric matrix of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} over "
            f"{_fmt(inp.get('b'))} and {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The l one one is the root of {_fmt(inp.get('a'))}, "
            f"which is {_fmt(res['l11'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The l one one is the root of {_fmt(inp.get('a'))}, which is {_fmt(res['l11'])}.",
            f"The l two one is {_fmt(inp.get('b'))} over {_fmt(res['l11'])}, which is {_fmt(res['l21'])}.",
            f"The l two two is the root of {_fmt(inp.get('d'))} minus the l two one squared, which is {_fmt(res['l22'])}."]

def alt_line(inp, res):
    return (f"The determinant is the first times the last minus the middle squared: "
            f"{_fmt(inp.get('a'))} times {_fmt(inp.get('d'))} minus {_fmt(inp.get('b'))} "
            f"squared is {_fmt(res['determinant'])}, the determinant.")

def alt_agrees(inp, res):
    return _r5(inp["a"] * inp["d"] - inp["b"] * inp["b"]) == res["determinant"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"l one one {_fmt(res['l11'])}",
            f"l two one {_fmt(res['l21'])}",
            f"l two two {_fmt(res['l22'])}",
            f"determinant {_fmt(res['determinant'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.choice([1, 4, 9])
        b = rng.randrange(0, 3)
        d = (b * b) // a + 1 + rng.randrange(0, 3)
        if a * d - b * b > 100:
            over += 1
    return f"100 seeded Cholesky steps: {over} with a determinant above one hundred and {100 - over} at or under it."

inputs = {'a': 4.0, 'b': 2.0, 'd': 5.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

