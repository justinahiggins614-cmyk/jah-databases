"""Demo program for the Representation Theory Calculator Database (representation-theory-calculator-signature).
Run: python3 demo-representation-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# representation-theory-calculator-signature record 1: What A Representation Theory Calculator Is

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
    g = inp.get("group_order")
    k = inp.get("conjugacy_classes")
    d = inp.get("dimension")
    if not _is_whole(g) or g < 1:
        return {"error": "The group order must be a whole number of one or more."}
    if not _is_whole(k) or k < 1:
        return {"error": "The conjugacy classes must be a whole number of one or more."}
    if not _is_whole(d) or d < 1:
        return {"error": "The dimension must be a whole number of one or more."}
    g, k, d = int(g), int(k), int(d)
    if k > g:
        return {"error": "The conjugacy classes cannot be more than the group order."}
    if d * d > g:
        return {"error": "The dimension squared cannot be larger than the group order."}
    if g % d != 0:
        return {"error": "The dimension must divide the group order."}
    return {"group_order": g, "conjugacy_classes": k, "dimension": d,
            "irreducible_representations": k, "regular_dimension": g,
            "dimension_squared": d * d,
            "max_dimension": math.isqrt(g),
            "dimension_share": _r5(d * d / g)}

def _inputs_phrase(inp):
    return (f"a group of order {_fmt(inp.get('group_order'))} with "
            f"{_fmt(inp.get('conjugacy_classes'))} classes and dimension {_fmt(inp.get('dimension'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The dimension squared is {_fmt(inp.get('dimension'))} times "
            f"{_fmt(inp.get('dimension'))}, which is {_fmt(res['dimension_squared'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The irreducible representations are the conjugacy classes, which are {_fmt(res['irreducible_representations'])}.",
            f"The regular representation has dimension {_fmt(res['regular_dimension'])}, the group order.",
            f"The dimension squared is {_fmt(inp.get('dimension'))} times {_fmt(inp.get('dimension'))}, which is {_fmt(res['dimension_squared'])}, a share of {_fmt(res['dimension_share'])} of the group order."]

def alt_line(inp, res):
    return (f"Check the share the other way: the dimension squared over the group order is "
            f"{_fmt(res['dimension_squared'])} over {_fmt(res['group_order'])}, which is {_fmt(res['dimension_share'])}.")

def alt_agrees(inp, res):
    return abs(res["dimension_share"] - _r5(res["dimension_squared"] / res["group_order"])) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"irreducible representations {_fmt(res['irreducible_representations'])}",
            f"regular dimension {_fmt(res['regular_dimension'])}",
            f"dimension squared {_fmt(res['dimension_squared'])}",
            f"largest dimension {_fmt(res['max_dimension'])}",
            f"dimension share {_fmt(res['dimension_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = rng.choice([6, 8, 12, 24, 60])
        divs = [x for x in range(1, g + 1) if g % x == 0 and x * x <= g]
        d = rng.choice(divs)
        if d * d / g > 0.5:
            over += 1
    return f"100 seeded groups: {over} with a dimension share over one half and {100 - over} at or under it."

inputs = {'group_order': 12, 'conjugacy_classes': 6, 'dimension': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

