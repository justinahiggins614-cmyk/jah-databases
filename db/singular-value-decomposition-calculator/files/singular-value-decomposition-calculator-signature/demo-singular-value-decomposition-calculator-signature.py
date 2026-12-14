"""Demo program for the Singular Value Decomposition Calculator Database (singular-value-decomposition-calculator-signature).
Run: python3 demo-singular-value-decomposition-calculator-signature.py
The calculator computes from the numbers given.
"""
# singular-value-decomposition-calculator-signature record 1: What A Singular Value Decomposition Calculator Is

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
    T = a * a + b * b + c * c + d * d
    D = (a * d - b * c) ** 2
    disc = T * T - 4 * D
    if disc < 0:
        disc = 0.0
    sq = math.sqrt(disc)
    lam1 = (T + sq) / 2
    lam2 = (T - sq) / 2
    s1 = _r5(math.sqrt(lam1)) if lam1 > 0 else 0.0
    s2 = _r5(math.sqrt(lam2)) if lam2 > 0 else 0.0
    return {"a": a, "b": b, "c": c, "d": d,
            "sigma_one": s1, "sigma_two": s2,
            "condition_number": _r5(s1 / s2) if s2 != 0 else 0.0,
            "rank": (1 if lam1 > 0 else 0) + (1 if lam2 > 0 else 0),
            "frobenius_norm": _r5(math.sqrt(T))}

def _inputs_phrase(inp):
    return (f"A matrix of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} over "
            f"{_fmt(inp.get('c'))} and {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The largest singular value is the root of the larger eigenvalue "
            f"of the transpose product, which is {_fmt(res['sigma_one'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The largest singular value is {_fmt(res['sigma_one'])}.",
            f"The smallest singular value is {_fmt(res['sigma_two'])}.",
            f"The condition number is the largest over the smallest, which is {_fmt(res['condition_number'])}."]

def alt_line(inp, res):
    return (f"Square each entry, add them, and take the root: the root of the sum "
            f"is {_fmt(res['frobenius_norm'])}, the Frobenius norm.")

def alt_agrees(inp, res):
    return _r5(math.sqrt(inp["a"] * inp["a"] + inp["b"] * inp["b"] + inp["c"] * inp["c"] + inp["d"] * inp["d"])) == res["frobenius_norm"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"largest singular value {_fmt(res['sigma_one'])}",
            f"smallest singular value {_fmt(res['sigma_two'])}",
            f"condition number {_fmt(res['condition_number'])}",
            f"rank {_fmt(res['rank'])}",
            f"frobenius norm {_fmt(res['frobenius_norm'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 6)
        b = rng.randrange(0, 3)
        c = rng.randrange(0, 3)
        d = rng.randrange(0, 6)
        T = a * a + b * b + c * c + d * d
        D = (a * d - b * c) ** 2
        disc = T * T - 4 * D
        sq = math.sqrt(max(disc, 0.0))
        lam1 = (T + sq) / 2
        lam2 = (T - sq) / 2
        s1 = math.sqrt(lam1) if lam1 > 0 else 0.0
        s2 = math.sqrt(lam2) if lam2 > 0 else 0.0
        if s2 != 0 and s1 / s2 > 2:
            over += 1
    return f"100 seeded decompositions: {over} with a condition number above two and {100 - over} at or under it."

inputs = {'a': 3.0, 'b': 0.0, 'c': 0.0, 'd': 4.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

