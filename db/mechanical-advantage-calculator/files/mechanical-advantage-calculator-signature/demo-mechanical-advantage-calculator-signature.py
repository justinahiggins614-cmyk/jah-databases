"""Demo program for the Mechanical Advantage Calculator Database (mechanical-advantage-calculator-signature).
Run: python3 demo-mechanical-advantage-calculator-signature.py
The calculator computes from the numbers given.
"""
# mechanical-advantage-calculator-signature record 1: What A Mechanical Advantage Calculator Is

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
    effort = inp.get("effort")
    load = inp.get("load")
    din = inp.get("din")
    dout = inp.get("dout")
    if not _is_num(effort) or effort < 0.1 or effort > 1000000:
        return {"error": "The effort force must be a number from 0.1 to 1000000."}
    if not _is_num(load) or load < 0.1 or load > 1000000:
        return {"error": "The load force must be a number from 0.1 to 1000000."}
    if not _is_num(din) or din < 0.1 or din > 1000000:
        return {"error": "The effort distance must be a number from 0.1 to 1000000."}
    if not _is_num(dout) or dout < 0.1 or dout > 1000000:
        return {"error": "The load distance must be a number from 0.1 to 1000000."}
    ma_u = load / effort
    mechanical_advantage = _r5(ma_u)
    ima_u = din / dout
    ideal_advantage = _r5(ima_u)
    efficiency = _r5(ma_u / ima_u * 100)
    force_saved = _r5(load - effort)
    return {"effort": effort, "load": load, "din": din, "dout": dout, "mechanical_advantage": mechanical_advantage, "ideal_advantage": ideal_advantage, "efficiency": efficiency, "force_saved": force_saved}
def _inputs_phrase(inp):
    return f"a mechanical advantage calculator with effort force {_fmt(inp.get('effort'))}, load force {_fmt(inp.get('load'))}, effort distance {_fmt(inp.get('din'))} and load distance {_fmt(inp.get('dout'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mechanical advantage is {_fmt(res['mechanical_advantage'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mechanical advantage is {_fmt(res['mechanical_advantage'])}.", f"The ideal mechanical advantage is {_fmt(res['ideal_advantage'])}.", f"The efficiency is {_fmt(res['efficiency'])}."]
def alt_line(inp, res):
    return f"Check the advantage the other way: the mechanical advantage times the effort is {_fmt(_r5(res['mechanical_advantage'] * res['effort']))}, which is the load."
def alt_agrees(inp, res):
    return abs(res["mechanical_advantage"] * res["effort"] - res["load"]) <= 0.01 * max(1.0, abs(res["load"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mechanical advantage {_fmt(res['mechanical_advantage'])}", f"ideal mechanical advantage {_fmt(res['ideal_advantage'])}", f"efficiency {_fmt(res['efficiency'])}", f"force saved {_fmt(res['force_saved'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['effort'] = rng.randrange(10, 100000000 + 1) / 100
        inp['load'] = rng.randrange(10, 100000000 + 1) / 100
        inp['din'] = rng.randrange(10, 100000000 + 1) / 100
        inp['dout'] = rng.randrange(10, 100000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['mechanical_advantage'] > 5:
            over += 1
    return f'100 seeded mechanical advantage calculators: {over} with mechanical advantage over 5 and {100 - over} at or under it.'

inputs = {'effort': 20, 'load': 100, 'din': 5, 'dout': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

