"""Demo program for the Drilling Engineering Calculator Database (drilling-engineering-calculator-signature).
Run: python3 demo-drilling-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# drilling-engineering-calculator-signature record 1: What A Drilling Engineering Calculator Is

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
    dep = inp.get("depth")
    rate = inp.get("rate")
    rig = inp.get("rig_rate")
    if not _is_whole(dep) or dep < 100 or dep > 30000:
        return {"error": "The depth must be a whole number from one hundred to thirty thousand."}
    if not _is_num(rate) or rate < 1 or rate > 500:
        return {"error": "The rate must be a number from one to five hundred."}
    if not _is_whole(rig) or rig < 100 or rig > 10000:
        return {"error": "The rig rate must be a whole number from one hundred to ten thousand."}
    hours = _r5(dep / rate)
    days = _r5(hours / 24)
    cost = _r5(hours * rig)
    per_foot = _r5(cost / dep)
    return {"depth": dep, "rate": rate, "rig_rate": rig,
            "drilling_hours": hours, "drilling_days": days,
            "drilling_cost": cost, "cost_per_foot": per_foot}
def _inputs_phrase(inp):
    return f"a well {_fmt(inp.get('depth'))} feet deep drilled at {_fmt(inp.get('rate'))} feet per hour with a rig rate of {_fmt(inp.get('rig_rate'))} dollars per hour" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The drilling hours are {_fmt(inp.get('depth'))} over {_fmt(inp.get('rate'))}, which is {_fmt(res['drilling_hours'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The drilling hours are {_fmt(inp.get('depth'))} over {_fmt(inp.get('rate'))}, which is {_fmt(res['drilling_hours'])}." , f"The drilling days are {_fmt(res['drilling_hours'])} over twenty-four, which is {_fmt(res['drilling_days'])}." , f"The drilling cost is {_fmt(res['drilling_hours'])} times {_fmt(inp.get('rig_rate'))}, which is {_fmt(res['drilling_cost'])}." ]
def alt_line(inp, res):
    return f"Check the cost per foot the other way: the drilling cost over the depth is {_fmt(_r5(res['drilling_cost'] / res['depth']))}, which is the cost per foot." 
def alt_agrees(inp, res):
    return abs(res["cost_per_foot"] - res["drilling_cost"] / res["depth"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"drilling hours {_fmt(res['drilling_hours'])}", f"drilling days {_fmt(res['drilling_days'])}", f"drilling cost {_fmt(res['drilling_cost'])}", f"cost per foot {_fmt(res['cost_per_foot'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"depth": rng.randrange(100, 30001), "rate": rng.randrange(100, 50001) / 100, "rig_rate": rng.randrange(100, 10001)}
        res = calc_compute(inp)
        if res["drilling_cost"] > 300000:
            over += 1
    return f'100 seeded drilling engineering calculators: {over} over three hundred thousand dollars of drilling cost and {100 - over} at or under three hundred thousand dollars of drilling cost.'

inputs = {'depth': 10000, 'rate': 100, 'rig_rate': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

