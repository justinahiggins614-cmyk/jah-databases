"""Demo program for the Matrix Decomposition Calculator Database (matrix-decomposition-calculator-signature).
Run: python3 demo-matrix-decomposition-calculator-signature.py
The calculator computes from the numbers given.
"""
# matrix-decomposition-calculator-signature record 1: What A Matrix Decomposition Calculator Is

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
    tr = _r5(a + d)
    det = _r5(a * d - b * c)
    disc = tr * tr - 4 * det
    if disc < 0:
        return {"error": "The matrix has no real eigenvalues, since the discriminant is negative."}
    sq = math.sqrt(disc)
    return {"a": a, "b": b, "c": c, "d": d,
            "trace": tr, "determinant": det,
            "eigenvalue_one": _r5((tr + sq) / 2),
            "eigenvalue_two": _r5((tr - sq) / 2),
            "frobenius_norm": _r5(math.sqrt(a * a + b * b + c * c + d * d))}

def _inputs_phrase(inp):
    return (f"A matrix of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} over "
            f"{_fmt(inp.get('c'))} and {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The trace is {_fmt(inp.get('a'))} plus {_fmt(inp.get('d'))}, "
            f"which is {_fmt(res['trace'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The trace is {_fmt(inp.get('a'))} plus {_fmt(inp.get('d'))}, which is {_fmt(res['trace'])}.",
            f"The determinant is {_fmt(inp.get('a'))} times {_fmt(inp.get('d'))} minus {_fmt(inp.get('b'))} times {_fmt(inp.get('c'))}, which is {_fmt(res['determinant'])}.",
            f"The eigenvalues are the trace plus and minus the root of the discriminant, over two."]

def alt_line(inp, res):
    return (f"Add the eigenvalues: {_fmt(res['eigenvalue_one'])} plus "
            f"{_fmt(res['eigenvalue_two'])} is {_fmt(res['trace'])}, the trace.")

def alt_agrees(inp, res):
    return _r5(res["eigenvalue_one"] + res["eigenvalue_two"]) == res["trace"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"trace {_fmt(res['trace'])}",
            f"determinant {_fmt(res['determinant'])}",
            f"largest eigenvalue {_fmt(res['eigenvalue_one'])}",
            f"smallest eigenvalue {_fmt(res['eigenvalue_two'])}",
            f"frobenius norm {_fmt(res['frobenius_norm'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 4)
        b = rng.randrange(0, 4)
        c = rng.randrange(0, 4)
        d = rng.randrange(0, 4)
        if a * d - b * c < 0:
            over += 1
    return f"100 seeded matrices: {over} with a negative determinant and {100 - over} at or above zero."

inputs = {'a': 2.0, 'b': 1.0, 'c': 1.0, 'd': 2.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

