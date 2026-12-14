"""Demo program for the Activity-Based Costing Calculator Database (activity-based-costing-calculator-signature).
Run: python3 demo-activity-based-costing-calculator-signature.py
The calculator computes from the numbers given.
"""
# activity-based-costing-calculator-signature record 1: What An Activity-Based Costing Calculator Is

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
    pool_cost = inp.get("pool_cost")
    if not _is_num(pool_cost) or pool_cost < 0.01 or pool_cost > 100000000:
        return {"error": "The pool cost must be a number from one hundredth to one hundred million."}
    driver_units = inp.get("driver_units")
    if not _is_whole(driver_units) or driver_units < 1 or driver_units > 1000000:
        return {"error": "The driver units must be a whole number from one to one million."}
    activity_units = inp.get("activity_units")
    if not _is_whole(activity_units) or activity_units < 0 or activity_units > 1000000:
        return {"error": "The activity units must be a whole number from zero to one million."}
    rate_per_driver = _r5(pool_cost / driver_units)
    allocated_cost = _r5(rate_per_driver * activity_units)
    unallocated_cost = _r5(pool_cost - allocated_cost)
    allocation_pct = _r5(allocated_cost / pool_cost * 100)
    return {"pool_cost": pool_cost, "driver_units": int(driver_units), "activity_units": int(activity_units), "rate_per_driver": rate_per_driver, "allocated_cost": allocated_cost, "unallocated_cost": unallocated_cost, "allocation_pct": allocation_pct}
def _inputs_phrase(inp):
    return f"a cost pool of {_fmt(inp.get('pool_cost'))} over {_fmt(inp.get('driver_units'))} driver units with {_fmt(inp.get('activity_units'))} activity units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The allocated cost is the rate per driver times {_fmt(inp.get('activity_units'))}, which is {_fmt(res['allocated_cost'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rate per driver is {_fmt(inp.get('pool_cost'))} over {_fmt(inp.get('driver_units'))}, which is {_fmt(res['rate_per_driver'])}." , f"The allocated cost is {_fmt(res['rate_per_driver'])} times {_fmt(inp.get('activity_units'))}, which is {_fmt(res['allocated_cost'])}." , f"The unallocated cost is {_fmt(inp.get('pool_cost'))} minus {_fmt(res['allocated_cost'])}, which is {_fmt(res['unallocated_cost'])}." ]
def alt_line(inp, res):
    return f"Check the allocated cost the other way: the pool minus the unallocated is {_fmt(_r5(res['pool_cost'] - res['unallocated_cost']))}, which is the allocated cost." 
def alt_agrees(inp, res):
    return abs(res["allocated_cost"] - _r5(res["pool_cost"] - res["unallocated_cost"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rate per driver {_fmt(res['rate_per_driver'])}", f"allocated cost {_fmt(res['allocated_cost'])}", f"unallocated cost {_fmt(res['unallocated_cost'])}", f"allocation percent {_fmt(res['allocation_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'pool_cost': 50000, 'driver_units': 10000, 'activity_units': 2000}
        inp2['pool_cost'] = rng.randrange(1, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['rate_per_driver'] > 5.0:
            over += 1
    return f'100 seeded activity-based costing calculators: {over} above the textbook rate per driver and {100 - over} at or under it.'

inputs = {'pool_cost': 50000, 'driver_units': 10000, 'activity_units': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

