"""Demo program for the Category Theory Calculator Database (category-theory-calculator-signature).
Run: python3 demo-category-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# category-theory-calculator-signature record 1: What A Category Theory Calculator Is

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
    o = inp.get("objects")
    m = inp.get("morphisms")
    if not _is_whole(o) or o < 0 or o > 100:
        return {"error": "The objects must be a whole number from zero to one hundred."}
    if not _is_whole(m) or m < 0 or m > 10000:
        return {"error": "The morphisms must be a whole number from zero to ten thousand."}
    o = int(o)
    m = int(m)
    if m < o:
        return {"error": "The morphisms cannot be fewer than the objects, since every object carries an identity morphism."}
    return {"objects": o, "morphisms": m, "identity_morphisms": o,
            "non_identity_morphisms": m - o, "morphism_pairs": m * m,
            "morphisms_per_object": _r5(m / o) if o > 0 else 0.0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('objects'))} objects with "
            f"{_fmt(inp.get('morphisms'))} morphisms")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The non-identity morphisms are {_fmt(inp.get('morphisms'))} minus "
            f"{_fmt(inp.get('objects'))}, which is {_fmt(res['non_identity_morphisms'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"Every object carries one identity morphism, so the identity morphisms are {_fmt(res['identity_morphisms'])}.",
            f"The non-identity morphisms are {_fmt(inp.get('morphisms'))} minus {_fmt(inp.get('objects'))}, which is {_fmt(res['non_identity_morphisms'])}.",
            f"The ordered morphism pairs are {_fmt(inp.get('morphisms'))} times {_fmt(inp.get('morphisms'))}, which is {_fmt(res['morphism_pairs'])}."]

def alt_line(inp, res):
    return (f"Add them back: the identity morphisms plus the non-identity morphisms are "
            f"{_fmt(res['identity_morphisms'] + res['non_identity_morphisms'])}, the morphisms.")

def alt_agrees(inp, res):
    return res["identity_morphisms"] + res["non_identity_morphisms"] == res["morphisms"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"identity morphisms {_fmt(res['identity_morphisms'])}",
            f"non-identity morphisms {_fmt(res['non_identity_morphisms'])}",
            f"morphism pairs {_fmt(res['morphism_pairs'])}",
            f"morphisms per object {_fmt(res['morphisms_per_object'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(0, 7)
        m = o + rng.randrange(0, 8)
        if m * m > 25:
            over += 1
    return f"100 seeded categories: {over} with more than twenty-five morphism pairs and {100 - over} at or under it."

inputs = {'objects': 4, 'morphisms': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

