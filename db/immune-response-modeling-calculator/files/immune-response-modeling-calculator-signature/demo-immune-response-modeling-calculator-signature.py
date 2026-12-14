"""Demo program for the Immune Response Modeling Calculator Database (immune-response-modeling-calculator-signature).
Run: python3 demo-immune-response-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# immune-response-modeling-calculator-signature record 1: What An Immune Response Modeling Calculator Is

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
    g = inp.get("growth_rate")
    days = inp.get("days")
    d = inp.get("death_rate")
    for k, val, lo, hi in (("initial cells", n0, 100, 1000000), ("growth rate", g, 0.05, 0.5), ("days", days, 1, 30), ("death rate", d, 0.01, 0.5)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    net = _r5(g - d)
    expv = math.exp(net * days)
    final = _r5(n0 * expv)
    dbl = _r5(math.log(2) / net) if net > 0 else 0
    tcd = _r5(n0 * (expv - 1) / net) if net != 0 else _r5(n0 * days)
    return {"initial_cells": n0, "growth_rate": g, "days": days, "death_rate": d,
            "net_rate": net, "final_cells": final, "doubling_time": dbl, "total_cell_days": tcd}
def _inputs_phrase(inp):
    return f"start {_fmt(inp.get('initial_cells'))}, growth {_fmt(inp.get('growth_rate'))}, days {_fmt(inp.get('days'))}, and death {_fmt(inp.get('death_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The net rate is the growth less the death, which is {_fmt(res['net_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The net rate is the growth less the death, which is {_fmt(res['net_rate'])}." , f"The final count is the start times the growth over the days, which is {_fmt(res['final_cells'])}." , f"The doubling time is the logarithm of two over the net rate, which is {_fmt(res['doubling_time'])}." ]
def alt_line(inp, res):
    return f"Check the doubling time the other way: the logarithm of two over the net rate is {_fmt(res['doubling_time'])}." 
def alt_agrees(inp, res):
    return abs((_r5(math.log(2) / res["net_rate"]) if res["net_rate"] > 0 else 0) - res["doubling_time"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"net rate {_fmt(res['net_rate'])}", f"final count {_fmt(res['final_cells'])}", f"doubling time {_fmt(res['doubling_time'])}", f"cell days {_fmt(res['total_cell_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(100, 1000001)
        g = rng.randrange(5, 51) / 100
        days = rng.randrange(1, 31)
        d = rng.randrange(1, 51) / 100
        if n0 * math.exp((g - d) * days) > n0 * 2:
            over += 1
    return f'100 seeded cultures: {over} more than double their start and {100 - over} double it or less.'

inputs = {'initial_cells': 1000, 'growth_rate': 0.2, 'days': 10, 'death_rate': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

