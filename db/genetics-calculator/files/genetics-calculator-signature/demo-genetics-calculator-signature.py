"""Demo program for the Genetics Calculator Database (genetics-calculator-signature).
Run: python3 demo-genetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# genetics-calculator-signature record 1: What A Genetics Calculator Is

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
    a1 = inp.get("parent_a_dominant")
    a2 = inp.get("parent_a_recessive")
    b1 = inp.get("parent_b_dominant")
    b2 = inp.get("parent_b_recessive")
    for key, val in (("parent_a_dominant", a1), ("parent_a_recessive", a2),
                     ("parent_b_dominant", b1), ("parent_b_recessive", b2)):
        if not _is_whole(val) or val < 0 or val > 10:
            return {"error": "Each parent count must be a whole number from zero to ten."}
    a1, a2, b1, b2 = int(a1), int(a2), int(b1), int(b2)
    if a1 + a2 == 0 or b1 + b2 == 0:
        return {"error": "Each parent must carry at least one gamete."}
    aa = a1 * b1
    ar = a1 * b2 + a2 * b1
    rr = a2 * b2
    total = aa + ar + rr
    return {"parent_a_dominant": a1, "parent_a_recessive": a2,
            "parent_b_dominant": b1, "parent_b_recessive": b2,
            "dominant_offspring": aa, "mixed_offspring": ar,
            "recessive_offspring": rr,
            "dominant_fraction": _r5(aa / total),
            "mixed_fraction": _r5(ar / total),
            "recessive_fraction": _r5(rr / total)}

def _inputs_phrase(inp):
    return (f"Parents carrying {_fmt(inp.get('parent_a_dominant'))} and {_fmt(inp.get('parent_a_recessive'))} "
            f"against {_fmt(inp.get('parent_b_dominant'))} and {_fmt(inp.get('parent_b_recessive'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The dominant offspring are the dominant counts multiplied, "
            f"which is {_fmt(res['dominant_offspring'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The dominant offspring are {_fmt(inp.get('parent_a_dominant'))} times {_fmt(inp.get('parent_b_dominant'))}, which is {_fmt(res['dominant_offspring'])}.",
            f"The mixed offspring are {_fmt(inp.get('parent_a_dominant'))} times {_fmt(inp.get('parent_b_recessive'))} plus {_fmt(inp.get('parent_a_recessive'))} times {_fmt(inp.get('parent_b_dominant'))}, which is {_fmt(res['mixed_offspring'])}.",
            f"The recessive offspring are {_fmt(inp.get('parent_a_recessive'))} times {_fmt(inp.get('parent_b_recessive'))}, which is {_fmt(res['recessive_offspring'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the dominant, mixed, and recessive offspring add to "
            f"{_fmt(res['dominant_offspring'])} plus {_fmt(res['mixed_offspring'])} plus {_fmt(res['recessive_offspring'])}, which is "
            f"{_fmt(res['dominant_offspring'] + res['mixed_offspring'] + res['recessive_offspring'])}, the squares in the cross.")

def alt_agrees(inp, res):
    return (res["dominant_offspring"] + res["mixed_offspring"] + res["recessive_offspring"]
            == (inp.get("parent_a_dominant") + inp.get("parent_a_recessive"))
            * (inp.get("parent_b_dominant") + inp.get("parent_b_recessive")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"dominant offspring {_fmt(res['dominant_offspring'])}",
            f"mixed offspring {_fmt(res['mixed_offspring'])}",
            f"recessive offspring {_fmt(res['recessive_offspring'])}",
            f"dominant fraction {_fmt(res['dominant_fraction'])}",
            f"mixed fraction {_fmt(res['mixed_fraction'])}",
            f"recessive fraction {_fmt(res['recessive_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a1 = rng.randrange(0, 3)
        b1 = rng.randrange(0, 3)
        if a1 * b1 >= 2:
            over += 1
    return f"100 seeded crosses: {over} with at least two dominant offspring and {100 - over} with fewer."

inputs = {'parent_a_dominant': 2, 'parent_a_recessive': 2, 'parent_b_dominant': 2, 'parent_b_recessive': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

