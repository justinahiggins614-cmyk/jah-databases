"""Demo program for the Structural Failure Investigation Calculator Database (structural-failure-investigation-calculator-signature).
Run: python3 demo-structural-failure-investigation-calculator-signature.py
The calculator computes from the numbers given.
"""
# structural-failure-investigation-calculator-signature record 1: What A Structural Failure Investigation Calculator Is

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
    load = inp.get("load")
    if not _is_num(load) or load < 1 or load > 100000:
        return {"error": "The load must be a number from one to one hundred thousand."}
    capacity = inp.get("capacity")
    if not _is_num(capacity) or capacity < 1 or capacity > 100000:
        return {"error": "The capacity must be a number from one to one hundred thousand."}
    cracks = inp.get("cracks")
    if not _is_whole(cracks) or cracks < 1 or cracks > 1000:
        return {"error": "The cracks must be a whole number from one to one thousand."}
    cracks = int(cracks)
    utilization = _r5(load / capacity * 100)
    margin = _r5(capacity - load)
    margin_pct = _r5(100 - utilization)
    load_per_crack = _r5(load / cracks)
    return {"load": load, "capacity": capacity, "cracks": cracks, "utilization": utilization, "margin": margin, "margin_pct": margin_pct, "load_per_crack": load_per_crack}
def _inputs_phrase(inp):
    return f"a structural failure investigation calculator of {_fmt(inp.get('load'))} load, {_fmt(inp.get('capacity'))} capacity, and {_fmt(inp.get('cracks'))} cracks"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The utilization is {_fmt(inp.get('load'))} over {_fmt(inp.get('capacity'))} times one hundred, which is {_fmt(res['utilization'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The utilization is {_fmt(inp.get('load'))} over {_fmt(inp.get('capacity'))} times one hundred, which is {_fmt(res['utilization'])}." , f"The margin is {_fmt(inp.get('capacity'))} minus {_fmt(inp.get('load'))}, which is {_fmt(res['margin'])}." , f"The margin share is one hundred minus {_fmt(res['utilization'])}, which is {_fmt(res['margin_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the margin plus the load is {_fmt(_r5(res['margin'] + res['load']))}, which is the capacity." 
def alt_agrees(inp, res):
    return abs(res["margin"] + res["load"] - res["capacity"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"utilization {_fmt(res['utilization'])}", f"margin {_fmt(res['margin'])}", f"margin share {_fmt(res['margin_pct'])}", f"load per crack {_fmt(res['load_per_crack'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        load = rng.randrange(100, 10000001) / 100
        capacity = rng.randrange(100, 10000001) / 100
        cracks = rng.randrange(1, 1001)
        res = calc_compute({"load": load, "capacity": capacity, "cracks": cracks})
        if "error" not in res and res["utilization"] > 40.0:
            over += 1
    return f'100 seeded structural failure investigation calculators: {over} with utilization over 40 and {100 - over} at or under it.'

inputs = {'load': 20000, 'capacity': 50000, 'cracks': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

