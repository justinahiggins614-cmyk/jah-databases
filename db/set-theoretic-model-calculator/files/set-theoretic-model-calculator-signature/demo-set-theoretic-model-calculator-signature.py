"""Demo program for the Set-Theoretic Model Calculator Database (set-theoretic-model-calculator-signature).
Run: python3 demo-set-theoretic-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# set-theoretic-model-calculator-signature record 1: What A Set-Theoretic Model Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    sets = inp.get("sets")
    elements = inp.get("elements")
    axioms = inp.get("axioms")
    if not _is_whole(sets) or sets < 1 or sets > 1000:
        return {"error": "The sets must be a whole number from one to one thousand."}
    if not _is_whole(elements) or elements < 1 or elements > 10000:
        return {"error": "The elements must be a whole number from one to ten thousand."}
    if not _is_whole(axioms) or axioms < 1 or axioms > 50:
        return {"error": "The axioms must be a whole number from one to fifty."}
    memberships = _r5(sets * elements)
    power_log = _r5(elements * 0.30103)
    union_size = _r5(sets + elements)
    pairs = _r5(sets * elements / 2)
    return {"sets": int(sets), "elements": int(elements), "axioms": int(axioms), "memberships": memberships, "power_log": power_log, "union_size": union_size, "pairs": pairs}
def _inputs_phrase(inp):
    return f"A set theoretic model calculator with sets {_fmt(inp.get('sets'))}, elements {_fmt(inp.get('elements'))}, axioms {_fmt(inp.get('axioms'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The memberships are {_fmt(inp.get('sets'))} times {_fmt(inp.get('elements'))}, which is {_fmt(res['memberships'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The memberships are {_fmt(inp.get('sets'))} times {_fmt(inp.get('elements'))}, which is {_fmt(res['memberships'])}.", f"The power set log size is {_fmt(inp.get('elements'))} times nought point three nought one nought three, which is {_fmt(res['power_log'])}.", f"The union size is {_fmt(inp.get('sets'))} plus {_fmt(inp.get('elements'))}, which is {_fmt(res['union_size'])}."]
def alt_line(inp, res):
    return f"Check the memberships the other way: the sets times the elements is {_fmt(_r5(res['sets'] * res['elements']))}, which is the memberships."
def alt_agrees(inp, res):
    return abs(res['memberships'] - (res['sets'] * res['elements'])) <= 0.00001 * max(1, abs(res['memberships']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"memberships {_fmt(res['memberships'])}", f"power set log size {_fmt(res['power_log'])}", f"union size {_fmt(res['union_size'])}", f"pairs {_fmt(res['pairs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"sets": rng.randrange(1, 1001), "elements": rng.randrange(1, 10001), "axioms": rng.randrange(1, 51)}
        res = calc_compute(inp)
        if "error" not in res and res['memberships'] > 10000:
            over += 1
    return f'100 seeded set theoretic model calculators: {over} with memberships over 10000 and {100 - over} at or under it.'

inputs = {'sets': 50, 'elements': 200, 'axioms': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

