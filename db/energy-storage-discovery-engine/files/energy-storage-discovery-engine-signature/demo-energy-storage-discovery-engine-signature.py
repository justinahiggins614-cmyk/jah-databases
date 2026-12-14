"""Demo program for the Energy Storage Discovery Engine Database (energy-storage-discovery-engine-signature).
Run: python3 demo-energy-storage-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# energy-storage-discovery-engine-signature record 1: What An Energy Storage Discovery Engine Is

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
    systems = inp.get("systems")
    cells = inp.get("cells")
    capacity = inp.get("capacity")
    cycles = inp.get("cycles")
    if not _is_whole(systems) or systems < 2 or systems > 1000:
        return {"error": "The system count must be a whole number from two to one thousand."}
    if not _is_whole(cells) or cells < 2 or cells > 100000:
        return {"error": "The cell count must be a whole number from two to one hundred thousand."}
    if not _is_whole(capacity) or capacity < 2 or capacity > 1000000:
        return {"error": "The capacity count must be a whole number from two to one million."}
    if not _is_whole(cycles) or cycles < 2 or cycles > 10000:
        return {"error": "The cycle count must be a whole number from two to ten thousand."}
    cells_per_system = _r5(inp.get("cells") / inp.get("systems") if inp.get("systems") > 0 else 0)
    capacity_per_cell = _r5(inp.get("capacity") / inp.get("cells") if inp.get("cells") > 0 else 0)
    cycles_per_system = _r5(inp.get("cycles") / inp.get("systems") if inp.get("systems") > 0 else 0)
    total_units = _r5(inp.get("systems") + inp.get("cells"))
    return {"systems": systems, "cells": cells, "capacity": capacity, "cycles": cycles, "cells_per_system": cells_per_system, "capacity_per_cell": capacity_per_cell, "cycles_per_system": cycles_per_system, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('systems'))}, {_fmt(inp.get('cells'))}, {_fmt(inp.get('capacity'))}, and {_fmt(inp.get('cycles'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cells per system is {_fmt(res['cells_per_system'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cells per system are the cells over the systems, which is {_fmt(res['cells_per_system'])}." , f"The capacity per cell are the capacity over the cells, which is {_fmt(res['capacity_per_cell'])}." , f"The cycles per system are the cycles over the systems, which is {_fmt(res['cycles_per_system'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cells per system times the systems gives {_fmt(_r5(res['cells_per_system'] * (inp.get('systems'))))} which is the cell count." 
def alt_agrees(inp, res):
    return abs(_r5(res['cells_per_system'] * (inp.get('systems'))) - (inp.get('cells'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cells per system {_fmt(res['cells_per_system'])}", f"capacity per cell {_fmt(res['capacity_per_cell'])}", f"cycles per system {_fmt(res['cycles_per_system'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'systems': rng.randrange(2, 1001), 'cells': rng.randrange(2, 100001), 'capacity': rng.randrange(2, 1000001), 'cycles': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["cells_per_system"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a cells per system above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'systems': 10, 'cells': 10000, 'capacity': 500000, 'cycles': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

