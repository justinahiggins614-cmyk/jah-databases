"""Demo program for the Measure Theory Calculator Database (measure-theory-calculator-signature).
Run: python3 demo-measure-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# measure-theory-calculator-signature record 1: What A Measure Theory Calculator Is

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
    total = inp.get("total")
    subset = inp.get("subset")
    part = inp.get("part")
    if not _is_num(total) or total < 1 or total > 1000000:
        return {"error": "The total measure must be a number from 1 to 1000000."}
    if not _is_num(subset) or subset < 0 or subset > 1000000:
        return {"error": "The subset measure must be a number from 0 to 1000000."}
    if not _is_num(part) or part < 0 or part > 1000000:
        return {"error": "The disjoint part must be a number from 0 to 1000000."}
    complement = _r5(total - subset)
    subset_ratio = _r5(subset / total)
    union_measure = _r5(subset + part)
    return {"total": total, "subset": subset, "part": part, "complement": complement, "subset_ratio": subset_ratio, "union_measure": union_measure}
def _inputs_phrase(inp):
    return f"a measure theory calculator with total measure {_fmt(inp.get('total'))}, subset measure {_fmt(inp.get('subset'))} and disjoint part {_fmt(inp.get('part'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The complement is {_fmt(res['complement'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The complement is {_fmt(res['complement'])}.", f"The subset ratio is {_fmt(res['subset_ratio'])}.", f"The union measure is {_fmt(res['union_measure'])}."]
def alt_line(inp, res):
    return f"Check the complement the other way: the complement plus the subset is {_fmt(_r5(res['complement'] + res['subset']))}, which is the total measure."
def alt_agrees(inp, res):
    return abs(res["complement"] + res["subset"] - res["total"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"complement {_fmt(res['complement'])}", f"subset ratio {_fmt(res['subset_ratio'])}", f"union measure {_fmt(res['union_measure'])}", f"disjoint part {_fmt(res['part'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['total'] = rng.randrange(100, 100000000 + 1) / 100
        inp['subset'] = rng.randrange(0, int(inp['total']) + 1)
        inp['part'] = rng.randrange(0, 100000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['complement'] > 70:
            over += 1
    return f'100 seeded measure theory calculators: {over} with complement over 70 and {100 - over} at or under it.'

inputs = {'total': 100, 'subset': 30, 'part': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

