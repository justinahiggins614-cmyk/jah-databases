"""Demo program for the Homological Algebra Calculator Database (homological-algebra-calculator-signature).
Run: python3 demo-homological-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# homological-algebra-calculator-signature record 1: What A Homological Algebra Calculator Is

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
    d0 = inp.get("dimension_0")
    d1 = inp.get("dimension_1")
    d2 = inp.get("dimension_2")
    r1 = inp.get("rank_1")
    r2 = inp.get("rank_2")
    for key, val in (("dimension_0", d0), ("dimension_1", d1), ("dimension_2", d2),
                     ("rank_1", r1), ("rank_2", r2)):
        if not _is_whole(val) or val < 0:
            return {"error": "Every dimension and every rank must be a whole number that is not negative."}
    d0, d1, d2, r1, r2 = int(d0), int(d1), int(d2), int(r1), int(r2)
    if r1 > d0 or r1 > d1:
        return {"error": "The first rank cannot be larger than the dimensions it maps between."}
    if r2 > d2 or r2 > d1 - r1:
        return {"error": "The second rank cannot be larger than the kernel it maps into."}
    b0 = d0 - r1
    b1 = d1 - r1 - r2
    b2 = d2 - r2
    return {"dimension_0": d0, "dimension_1": d1, "dimension_2": d2,
            "rank_1": r1, "rank_2": r2,
            "betti_0": b0, "betti_1": b1, "betti_2": b2,
            "euler_characteristic": d0 - d1 + d2}

def _inputs_phrase(inp):
    return (f"dimensions {_fmt(inp.get('dimension_0'))}, {_fmt(inp.get('dimension_1'))}, "
            f"{_fmt(inp.get('dimension_2'))} with ranks {_fmt(inp.get('rank_1'))} and {_fmt(inp.get('rank_2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first Betti number is {_fmt(inp.get('dimension_0'))} minus "
            f"{_fmt(inp.get('rank_1'))}, which is {_fmt(res['betti_0'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first Betti number is {_fmt(inp.get('dimension_0'))} minus {_fmt(inp.get('rank_1'))}, which is {_fmt(res['betti_0'])}.",
            f"The second Betti number is {_fmt(inp.get('dimension_1'))} minus {_fmt(inp.get('rank_1'))} minus {_fmt(inp.get('rank_2'))}, which is {_fmt(res['betti_1'])}.",
            f"The third Betti number is {_fmt(inp.get('dimension_2'))} minus {_fmt(inp.get('rank_2'))}, which is {_fmt(res['betti_2'])}."]

def alt_line(inp, res):
    return (f"Check the Euler characteristic both ways: {_fmt(res['betti_0'])} minus "
            f"{_fmt(res['betti_1'])} plus {_fmt(res['betti_2'])} is {_fmt(res['euler_characteristic'])}, the same Euler characteristic.")

def alt_agrees(inp, res):
    return res["betti_0"] - res["betti_1"] + res["betti_2"] == res["euler_characteristic"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Betti numbers {_fmt(res['betti_0'])}, {_fmt(res['betti_1'])}, {_fmt(res['betti_2'])}",
            f"Euler characteristic {_fmt(res['euler_characteristic'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d0 = rng.randrange(0, 11)
        d1 = rng.randrange(0, 11)
        d2 = rng.randrange(0, 11)
        r1 = rng.randrange(0, min(d0, d1) + 1)
        r2 = rng.randrange(0, min(d2, d1 - r1) + 1)
        if (d0 - d1 + d2) != 0:
            over += 1
    return f"100 seeded complexes: {over} with an Euler characteristic other than zero and {100 - over} with zero."

inputs = {'dimension_0': 6, 'dimension_1': 8, 'dimension_2': 4, 'rank_1': 2, 'rank_2': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

