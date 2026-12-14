"""Demo program for the Optimal Transport Calculator Database (optimal-transport-calculator-signature).
Run: python3 demo-optimal-transport-calculator-signature.py
The calculator computes from the numbers given.
"""
# optimal-transport-calculator-signature record 1: What An Optimal Transport Calculator Is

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
    mass_a = inp.get("mass_a")
    mass_b = inp.get("mass_b")
    distance = inp.get("distance")
    cost_per = inp.get("cost_per")
    if not _is_num(mass_a) or mass_a < 1 or mass_a > 1000:
        return {"error": "The first mass must be a number in its working range."}
    if not _is_num(mass_b) or mass_b < 1 or mass_b > 1000:
        return {"error": "The second mass must be a number in its working range."}
    if not _is_num(distance) or distance < 0.1 or distance > 1000:
        return {"error": "The distance must be a number in its working range."}
    if not _is_num(cost_per) or cost_per < 0.1 or cost_per > 100:
        return {"error": "The cost per unit must be a number in its working range."}
    moved = _r5((mass_a + mass_b) / 2)
    cost = _r5(moved * distance * cost_per / 100)
    wasserstein1 = _r5(distance * abs(mass_a - mass_b) / 100)
    efficiency = _r5(moved / (cost + 1))
    return {"mass_a": mass_a, "mass_b": mass_b, "distance": distance, "cost_per": cost_per, "moved": moved, "cost": cost, "wasserstein1": wasserstein1, "efficiency": efficiency}
def _inputs_phrase(inp):
    return f"a optimal transport of {_fmt(inp.get('mass_a'))} units, {_fmt(inp.get('mass_b'))} units, {_fmt(inp.get('distance'))} units and {_fmt(inp.get('cost_per'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The efficiency from these inputs is {_fmt(res['efficiency'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The moved mass is {_fmt(inp.get('mass_a'))} plus {_fmt(inp.get('mass_b'))} over two, which is {_fmt(res['moved'])}." , f"The cost is {_fmt(res['moved'])} times {_fmt(inp.get('distance'))} times {_fmt(inp.get('cost_per'))} over one hundred, which is {_fmt(res['cost'])}." , f"The Wasserstein distance is {_fmt(inp.get('distance'))} times the difference of {_fmt(inp.get('mass_a'))} and {_fmt(inp.get('mass_b'))} over one hundred, which is {_fmt(res['wasserstein1'])}." ]
def alt_line(inp, res):
    return f"Check the efficiency the other way: {_fmt(_r5(res['moved'] / (res['cost'] + 1)))} from the rounded measures, which is the efficiency." 
def alt_agrees(inp, res):
    return abs(res["efficiency"] - _r5(res['moved'] / (res['cost'] + 1))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"moved mass {_fmt(res['moved'])}", f"cost {_fmt(res['cost'])}", f"Wasserstein distance {_fmt(res['wasserstein1'])}", f"efficiency {_fmt(res['efficiency'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 100001) / 100
        v1 = rng.randrange(100, 100001) / 100
        v2 = rng.randrange(10, 100001) / 100
        v3 = rng.randrange(10, 10001) / 100
        r = calc_compute({"mass_a": v0, "mass_b": v1, "distance": v2, "cost_per": v3})
        if 'moved' in r and r['moved'] > 50:
            over += 1
    return f'100 seeded optimal transport calculators: {over} with a moved mass over fifty and {100 - over} at or under it.'

inputs = {'mass_a': 100, 'mass_b': 80, 'distance': 10, 'cost_per': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

