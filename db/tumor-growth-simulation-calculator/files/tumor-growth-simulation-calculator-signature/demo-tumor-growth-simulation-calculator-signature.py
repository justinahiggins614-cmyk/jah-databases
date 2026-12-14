"""Demo program for the Tumor Growth Simulation Calculator Database (tumor-growth-simulation-calculator-signature).
Run: python3 demo-tumor-growth-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# tumor-growth-simulation-calculator-signature record 1: What A Tumor Growth Simulation Calculator Is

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
    n0 = inp.get("initial_cells")
    dd = inp.get("doubling_days")
    days = inp.get("days")
    kill = inp.get("kill_pct")
    for k, val, lo, hi in (("initial cells", n0, 100, 1000000), ("doubling days", dd, 1, 30), ("days", days, 1, 30), ("kill percent", kill, 0, 99)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    dbl = _r5(days / dd)
    final = _r5(n0 * math.pow(2, dbl))
    surv = _r5(final * (1 - kill / 100))
    logr = _r5(-math.log10(1 - kill / 100)) if kill > 0 else 0
    return {"initial_cells": n0, "doubling_days": dd, "days": days, "kill_pct": kill,
            "doublings": dbl, "final_cells": final, "surviving_cells": surv, "log_reduction": logr}
def _inputs_phrase(inp):
    return f"start {_fmt(inp.get('initial_cells'))}, doubling days {_fmt(inp.get('doubling_days'))}, days {_fmt(inp.get('days'))}, and kill {_fmt(inp.get('kill_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The doublings are the days over the doubling days, which is {_fmt(res['doublings'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The doublings are the days over the doubling days, which is {_fmt(res['doublings'])}." , f"The final count is the start times two to the doublings, which is {_fmt(res['final_cells'])}." , f"The surviving count is the final count times the share left behind, which is {_fmt(res['surviving_cells'])}." ]
def alt_line(inp, res):
    return f"Check the doublings the other way: the days over the doubling days is {_fmt(res['doublings'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["days"] / res["doubling_days"]) - res["doublings"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"doublings {_fmt(res['doublings'])}", f"final count {_fmt(res['final_cells'])}", f"surviving count {_fmt(res['surviving_cells'])}", f"log reduction {_fmt(res['log_reduction'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(100, 1000001)
        dd = rng.randrange(100, 3001) / 100
        days = rng.randrange(1, 31)
        if n0 * math.pow(2, days / dd) > 100000:
            over += 1
    return f'100 seeded tumours: {over} pass a hundred thousand cells and {100 - over} stay a hundred thousand or under.'

inputs = {'initial_cells': 10000, 'doubling_days': 2, 'days': 10, 'kill_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

