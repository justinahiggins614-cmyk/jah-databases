"""Demo program for the Order Theory Calculator Database (order-theory-calculator-signature).
Run: python3 demo-order-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# order-theory-calculator-signature record 1: What A Order Theory Calculator Is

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
    n = inp.get("elements")
    p = inp.get("comparable_pairs")
    if not _is_whole(n) or n < 0:
        return {"error": "The elements must be a whole number that is not negative."}
    if not _is_whole(p) or p < 0:
        return {"error": "The comparable pairs must be a whole number that is not negative."}
    n = int(n)
    p = int(p)
    total = n * (n - 1) // 2
    if p > total:
        return {"error": "The comparable pairs cannot be more than the pairs of elements."}
    return {"elements": n, "comparable_pairs": p, "total_pairs": total,
            "incomparable_pairs": total - p,
            "comparability_ratio": _r5(p / total) if total > 0 else 0.0,
            "reflexive_pairs": n}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('elements'))} elements with "
            f"{_fmt(inp.get('comparable_pairs'))} comparable pairs")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total pairs are {_fmt(res['total_pairs'])}, so the incomparable "
            f"pairs are {_fmt(res['total_pairs'])} minus {_fmt(inp.get('comparable_pairs'))}, "
            f"which is {_fmt(res['incomparable_pairs'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("elements"))
    return [f"The total pairs are {_fmt(n)} times {_fmt(n - 1)} over two, which is {_fmt(res['total_pairs'])}.",
            f"The incomparable pairs are {_fmt(res['total_pairs'])} minus {_fmt(inp.get('comparable_pairs'))}, which is {_fmt(res['incomparable_pairs'])}.",
            f"The comparability ratio is {_fmt(inp.get('comparable_pairs'))} over {_fmt(res['total_pairs'])}, which is {_fmt(res['comparability_ratio'])}."]

def alt_line(inp, res):
    return (f"Add them back: the comparable pairs plus the incomparable pairs are "
            f"{_fmt(res['comparable_pairs'] + res['incomparable_pairs'])}, the total pairs.")

def alt_agrees(inp, res):
    return res["comparable_pairs"] + res["incomparable_pairs"] == res["total_pairs"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total pairs {_fmt(res['total_pairs'])}",
            f"incomparable pairs {_fmt(res['incomparable_pairs'])}",
            f"comparability ratio {_fmt(res['comparability_ratio'])}",
            f"reflexive pairs {_fmt(res['reflexive_pairs'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 11)
        total = n * (n - 1) // 2
        p = rng.randrange(0, total + 1)
        if total - p > 10:
            over += 1
    return f"100 seeded orders: {over} with more than ten incomparable pairs and {100 - over} at or under it."

inputs = {'elements': 6, 'comparable_pairs': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

