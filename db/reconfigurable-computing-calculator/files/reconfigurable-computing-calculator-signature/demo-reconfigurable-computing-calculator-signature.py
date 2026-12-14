"""Demo program for the Reconfigurable Computing Calculator Database (reconfigurable-computing-calculator-signature).
Run: python3 demo-reconfigurable-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# reconfigurable-computing-calculator-signature record 1: What A Reconfigurable Computing Calculator Is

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
    cells = inp.get("logic_cells")
    used = inp.get("cells_used")
    clock = inp.get("clock_mhz")
    ops = inp.get("operations_per_cycle")
    if not _is_whole(cells) or cells < 1 or cells > 10000000:
        return {"error": "The cells must be a whole number from one to ten million."}
    if not _is_whole(used) or used < 0 or used > cells:
        return {"error": "The cells used must be a whole number from zero to the cells."}
    if not _is_num(clock) or clock <= 0 or clock > 10000:
        return {"error": "The megahertz must be a number greater than zero and no more than ten thousand."}
    if not _is_whole(ops) or ops < 1 or ops > 1000:
        return {"error": "The operations each cycle must be a whole number from one to one thousand."}
    util = _r5(used / cells * 100)
    thru = _r5(clock * ops)
    free = _r5(cells - used)
    gops = _r5(clock * ops / 1000)
    return {"logic_cells": int(cells), "cells_used": int(used),
            "clock_mhz": clock, "operations_per_cycle": int(ops),
            "utilization_pct": util, "throughput_mops": thru,
            "free_cells": free, "throughput_gops": gops}
def _inputs_phrase(inp):
    return f"a reconfigurable computing calculator of {_fmt(inp.get('logic_cells'))} cells, {_fmt(inp.get('cells_used'))} cells used, {_fmt(inp.get('clock_mhz'))} megahertz, and {_fmt(inp.get('operations_per_cycle'))} operations each cycle"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The utilization is the cells used over the cells times one hundred, which is {_fmt(res['utilization_pct'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The utilization is the cells used over the cells times one hundred, which is {_fmt(res['utilization_pct'])}.", f"The throughput is the megahertz times the operations each cycle, which is {_fmt(res['throughput_mops'])}.", f"The free cells is the cells minus the cells used, which is {_fmt(res['free_cells'])}."]
def alt_line(inp, res):
    return f"Check the throughput the other way: the gigaoperations times one thousand is {_fmt(_r5(res['throughput_gops'] * 1000))}, which is the throughput in millions of operations a second."
def alt_agrees(inp, res):
    return abs(res["throughput_mops"] - res["throughput_gops"] * 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"utilization {_fmt(res['utilization_pct'])}", f"throughput {_fmt(res['throughput_mops'])}", f"free cells {_fmt(res['free_cells'])}", f"throughput in gigaoperations {_fmt(res['throughput_gops'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 10000001)
        u = rng.randrange(0, c + 1)
        if u / c * 100 > 50:
            over += 1
    return f'100 seeded fabrics: {over} with more than half the cells used and {100 - over} at or under it.'

inputs = {'logic_cells': 100000, 'cells_used': 60000, 'clock_mhz': 200, 'operations_per_cycle': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

