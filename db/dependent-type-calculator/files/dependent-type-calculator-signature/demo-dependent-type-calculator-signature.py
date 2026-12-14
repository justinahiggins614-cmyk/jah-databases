"""Demo program for the Dependent Type Calculator Database (dependent-type-calculator-signature).
Run: python3 demo-dependent-type-calculator-signature.py
The calculator computes from the numbers given.
"""
# dependent-type-calculator-signature record 1: What A Dependent Type Calculator Is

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
    families = inp.get("families")
    indices = inp.get("indices")
    instances = inp.get("instances")
    if not _is_whole(families) or families < 1 or families > 100:
        return {"error": "The families must be a whole number from one to one hundred."}
    if not _is_whole(indices) or indices < 1 or indices > 1000:
        return {"error": "The indices must be a whole number from one to one thousand."}
    if not _is_whole(instances) or instances < 1 or instances > 10000:
        return {"error": "The instances must be a whole number from one to ten thousand."}
    total_types = _r5(families * indices)
    instances_per_type = _r5(instances / total_types)
    depth = _r5(indices / families)
    elaborations = _r5(families + indices + instances)
    return {"families": int(families), "indices": int(indices), "instances": int(instances), "total_types": total_types, "instances_per_type": instances_per_type, "depth": depth, "elaborations": elaborations}
def _inputs_phrase(inp):
    return f"A dependent type calculator with families {_fmt(inp.get('families'))}, indices {_fmt(inp.get('indices'))}, instances {_fmt(inp.get('instances'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total types are {_fmt(inp.get('families'))} times {_fmt(inp.get('indices'))}, which is {_fmt(res['total_types'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total types are {_fmt(inp.get('families'))} times {_fmt(inp.get('indices'))}, which is {_fmt(res['total_types'])}.", f"The instances per type are {_fmt(inp.get('instances'))} over {_fmt(res['total_types'])}, which is {_fmt(res['instances_per_type'])}.", f"The depth is {_fmt(inp.get('indices'))} over {_fmt(inp.get('families'))}, which is {_fmt(res['depth'])}."]
def alt_line(inp, res):
    return f"Check the total types the other way: the families times the indices is {_fmt(_r5(res['families'] * res['indices']))}, which is the total types."
def alt_agrees(inp, res):
    return abs(res['total_types'] - (res['families'] * res['indices'])) <= 0.00001 * max(1, abs(res['total_types']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total types {_fmt(res['total_types'])}", f"instances per type {_fmt(res['instances_per_type'])}", f"depth {_fmt(res['depth'])}", f"elaborations {_fmt(res['elaborations'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"families": rng.randrange(1, 101), "indices": rng.randrange(1, 1001), "instances": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if "error" not in res and res['total_types'] > 500:
            over += 1
    return f'100 seeded dependent type calculators: {over} with total types over 500 and {100 - over} at or under it.'

inputs = {'families': 10, 'indices': 50, 'instances': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

