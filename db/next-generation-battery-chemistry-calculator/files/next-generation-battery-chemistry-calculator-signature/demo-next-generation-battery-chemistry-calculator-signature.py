"""Demo program for the Next-Generation Battery Chemistry Calculator Database (next-generation-battery-chemistry-calculator-signature).
Run: python3 demo-next-generation-battery-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# next-generation-battery-chemistry-calculator-signature record 1: What A Next-Generation Battery Chemistry Calculator Is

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
    cells = inp.get("cells")
    cycles = inp.get("cycles")
    capacity = inp.get("capacity")
    losses = inp.get("losses")
    if not _is_whole(cells) or cells < 2 or cells > 10000:
        return {"error": "The cell count must be a whole number from two to ten thousand."}
    if not _is_whole(cycles) or cycles < 2 or cycles > 100000:
        return {"error": "The cycle count must be a whole number from two to one hundred thousand."}
    if not _is_whole(capacity) or capacity < 2 or capacity > 1000000:
        return {"error": "The capacity count must be a whole number from two to one million."}
    if not _is_whole(losses) or losses < 0 or losses > 100000:
        return {"error": "The loss count must be a whole number from zero to one hundred thousand."}
    cycles_per_cell = _r5(inp.get("cycles") / inp.get("cells") if inp.get("cells") > 0 else 0)
    capacity_per_cycle = _r5(inp.get("capacity") / inp.get("cycles") if inp.get("cycles") > 0 else 0)
    loss_rate = _r5(inp.get("losses") / inp.get("capacity") * 100 if inp.get("capacity") > 0 else 0)
    total_units = _r5(inp.get("cells") + inp.get("cycles"))
    return {"cells": cells, "cycles": cycles, "capacity": capacity, "losses": losses, "cycles_per_cell": cycles_per_cell, "capacity_per_cycle": capacity_per_cycle, "loss_rate": loss_rate, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('cells'))}, {_fmt(inp.get('cycles'))}, {_fmt(inp.get('capacity'))}, and {_fmt(inp.get('losses'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cycles per cell is {_fmt(res['cycles_per_cell'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cycles per cell are the cycles over the cells, which is {_fmt(res['cycles_per_cell'])}." , f"The capacity per cycle are the capacity over the cycles, which is {_fmt(res['capacity_per_cycle'])}." , f"The loss rate is the losses over the capacity, times one hundred, which is {_fmt(res['loss_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cycles per cell times the cells gives {_fmt(_r5(res['cycles_per_cell'] * (inp.get('cells'))))} which is the cycle count." 
def alt_agrees(inp, res):
    return abs(_r5(res['cycles_per_cell'] * (inp.get('cells'))) - (inp.get('cycles'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cycles per cell {_fmt(res['cycles_per_cell'])}", f"capacity per cycle {_fmt(res['capacity_per_cycle'])}", f"loss rate {_fmt(res['loss_rate'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'cells': rng.randrange(2, 10001), 'cycles': rng.randrange(2, 100001), 'capacity': rng.randrange(2, 1000001), 'losses': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["cycles_per_cell"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a cycles per cell above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'cells': 100, 'cycles': 10000, 'capacity': 500000, 'losses': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

