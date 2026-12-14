"""Demo program for the Biomechanics Calculator Database (biomechanics-calculator-signature).
Run: python3 demo-biomechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# biomechanics-calculator-signature record 1: What A Biomechanics Calculator Is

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
    F = inp.get("force")
    A = inp.get("area")
    L = inp.get("length")
    if not _is_num(F) or F <= 0 or F > 10000:
        return {"error": "The force must be a number greater than zero and no more than ten thousand."}
    if not _is_num(A) or A <= 0 or A > 0.001:
        return {"error": "The area must be a number greater than zero and no more than one thousandth."}
    if not _is_num(L) or L <= 0 or L > 10:
        return {"error": "The length must be a number greater than zero and no more than ten."}
    stress = _r5(F / A)
    strain = _r5(stress / 100000000)
    kpa = _r5(stress / 1000)
    elong = _r5(strain * L)
    return {"force": F, "area": A, "length": L,
            "stress": stress, "strain": strain,
            "stress_kpa": kpa, "elongation": elong}
def _inputs_phrase(inp):
    return f"a force of {_fmt(inp.get('force'))} newtons on an area of {_fmt(inp.get('area'))} square metres over a length of {_fmt(inp.get('length'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stress is {_fmt(inp.get('force'))} over {_fmt(inp.get('area'))}, which is {_fmt(res['stress'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stress is {_fmt(inp.get('force'))} over {_fmt(inp.get('area'))}, which is {_fmt(res['stress'])}." , f"The strain is {_fmt(res['stress'])} over one hundred million, which is {_fmt(res['strain'])}." , f"The elongation is {_fmt(res['strain'])} times {_fmt(inp.get('length'))}, which is {_fmt(res['elongation'])}." ]
def alt_line(inp, res):
    return f"Check the kilopascals the other way: the stress over one thousand is {_fmt(_r5(res['stress'] / 1000))}, which is the stress in kilopascals." 
def alt_agrees(inp, res):
    return abs(res["stress_kpa"] - res["stress"] / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stress {_fmt(res['stress'])}", f"strain {_fmt(res['strain'])}", f"stress in kilopascals {_fmt(res['stress_kpa'])}", f"elongation {_fmt(res['elongation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        F = rng.randrange(1, 10001)
        A = rng.choice([0.00001, 0.00005, 0.0001, 0.0002, 0.0005, 0.001])
        if F / A > 1000000:
            over += 1
    return f'100 seeded pulls: {over} with a stress over one million and {100 - over} at or under it.'

inputs = {'force': 500, 'area': 0.0001, 'length': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

