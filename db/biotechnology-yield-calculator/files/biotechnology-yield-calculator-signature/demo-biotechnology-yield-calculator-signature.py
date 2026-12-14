"""Demo program for the Biotechnology Yield Calculator Database (biotechnology-yield-calculator-signature).
Run: python3 demo-biotechnology-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# biotechnology-yield-calculator-signature record 1: What A Biotechnology Yield Calculator Is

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
    p = inp.get("product")
    s = inp.get("substrate")
    t = inp.get("theoretical")
    if not _is_whole(p) or p < 0 or p > 100000:
        return {"error": "The product must be a whole number from zero to one hundred thousand."}
    if not _is_whole(s) or s < 1 or s > 100000:
        return {"error": "The substrate must be a whole number from one to one hundred thousand."}
    if not _is_whole(t) or t < 1 or t > 100000:
        return {"error": "The theoretical yield must be a whole number from one to one hundred thousand."}
    p, s, t = int(p), int(s), int(t)
    return {"product": p, "substrate": s, "theoretical": t,
            "yield_fraction": _r5(p / s),
            "efficiency": _r5(p / t)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('product'))} product from {_fmt(inp.get('substrate'))} substrate "
            f"against a theoretical yield of {_fmt(inp.get('theoretical'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The yield is {_fmt(inp.get('product'))} over {_fmt(inp.get('substrate'))}, "
            f"which is {_fmt(res['yield_fraction'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The yield is {_fmt(inp.get('product'))} over {_fmt(inp.get('substrate'))}, which is {_fmt(res['yield_fraction'])}.",
            f"The efficiency is {_fmt(inp.get('product'))} over {_fmt(inp.get('theoretical'))}, which is {_fmt(res['efficiency'])}.",
            f"The product is {_fmt(inp.get('product'))} and the substrate is {_fmt(inp.get('substrate'))}."]

def alt_line(inp, res):
    return (f"Work it the other way: the yield times the substrate is "
            f"{_fmt(res['yield_fraction'])} times {_fmt(inp.get('substrate'))}, which is "
            f"{_fmt(_r5(res['yield_fraction'] * inp.get('substrate')))}, the product.")

def alt_agrees(inp, res):
    return _r5(res["yield_fraction"] * inp.get("substrate")) == inp.get("product")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"yield {_fmt(res['yield_fraction'])}",
            f"efficiency {_fmt(res['efficiency'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(10, 100)
        s = p + rng.randrange(10, 100)
        if p / s > 0.5:
            over += 1
    return f"100 seeded batches: {over} with a yield above one half and {100 - over} at or under it."

inputs = {'product': 80, 'substrate': 100, 'theoretical': 90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

