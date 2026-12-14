"""Demo program for the Cellular Neural Network Calculator Database (cellular-neural-network-calculator-signature).
Run: python3 demo-cellular-neural-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# cellular-neural-network-calculator-signature record 1: What A Cellular Neural Network Calculator Is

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
    rows = inp.get("rows")
    cols = inp.get("cols")
    states_per_cell = inp.get("states_per_cell")
    time_steps = inp.get("time_steps")
    if not _is_whole(rows) or rows < 1 or rows > 1000:
        return {"error": "The rows must be a whole number from one to one thousand."}
    if not _is_whole(cols) or cols < 1 or cols > 1000:
        return {"error": "The columns must be a whole number from one to one thousand."}
    if not _is_whole(states_per_cell) or states_per_cell < 1 or states_per_cell > 10:
        return {"error": "The states each cell must be a whole number from one to ten."}
    if not _is_whole(time_steps) or time_steps < 1 or time_steps > 10000:
        return {"error": "The time steps must be a whole number from one to ten thousand."}
    cells = rows * cols
    total_states = cells * states_per_cell
    updates = cells * time_steps
    work = updates * states_per_cell
    return {"rows": int(rows), "cols": int(cols), "states_per_cell": int(states_per_cell), "time_steps": int(time_steps),
            "total_cells": cells, "total_states": total_states, "updates": updates, "work_units": work}
def _inputs_phrase(inp):
    return f"a cellular neural network calculator of {_fmt(inp.get('rows'))} rows, {_fmt(inp.get('cols'))} columns, {_fmt(inp.get('states_per_cell'))} states each cell, and {_fmt(inp.get('time_steps'))} time steps"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cells is the rows times the columns, which is {_fmt(res['total_cells'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cells is the rows times the columns, which is {_fmt(res['total_cells'])}.", f"The total states is the cells times the states each cell, which is {_fmt(res['total_states'])}.", f"The updates is the cells times the time steps, which is {_fmt(res['updates'])}."]
def alt_line(inp, res):
    return f"Check the total states the other way: the updates over the time steps times the states each cell is {_fmt(_r5(res['updates'] / res['time_steps'] * res['states_per_cell']))}, which is the total states."
def alt_agrees(inp, res):
    return abs(res["total_states"] - res["updates"] / res["time_steps"] * res["states_per_cell"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cells {_fmt(res['total_cells'])}", f"total states {_fmt(res['total_states'])}", f"updates {_fmt(res['updates'])}", f"work {_fmt(res['work_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 1001)
        c = rng.randrange(1, 1001)
        if r * c > 10000:
            over += 1
    return f'100 seeded cellular networks: {over} with over ten thousand cells and {100 - over} at or under it.'

inputs = {'rows': 10, 'cols': 10, 'states_per_cell': 4, 'time_steps': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

