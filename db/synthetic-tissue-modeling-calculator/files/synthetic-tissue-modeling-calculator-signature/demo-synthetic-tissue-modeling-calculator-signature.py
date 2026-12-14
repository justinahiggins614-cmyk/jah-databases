"""Demo program for the Synthetic Tissue Modeling Calculator Database (synthetic-tissue-modeling-calculator-signature).
Run: python3 demo-synthetic-tissue-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# synthetic-tissue-modeling-calculator-signature record 1: What A Synthetic Tissue Modeling Calculator Is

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
    v = inp.get("volume")
    d = inp.get("cell_density")
    t = inp.get("days")
    r = inp.get("rate")
    if not _is_num(v) or v <= 0 or v > 1000:
        return {"error": "The volume must be a number greater than zero and no more than one thousand."}
    if not _is_whole(d) or d < 1 or d > 100000000:
        return {"error": "The cell density must be a whole number from one to one hundred million."}
    if not _is_num(t) or t <= 0 or t > 30:
        return {"error": "The days must be a number greater than zero and no more than thirty."}
    if not _is_num(r) or r <= 0 or r > 1:
        return {"error": "The growth rate must be a number greater than zero and no more than one."}
    init = _r5(v * d)
    final = _r5(init * math.exp(r * t))
    dbl = _r5(r * t / math.log(2))
    fdens = _r5(final / v)
    return {"volume": v, "cell_density": int(d), "days": t, "rate": r,
            "initial_cells": init, "final_cells": final,
            "doublings": dbl, "final_density": fdens}
def _inputs_phrase(inp):
    return f"a scaffold of volume {_fmt(inp.get('volume'))} with a cell density of {_fmt(inp.get('cell_density'))} growing for {_fmt(inp.get('days'))} days at {_fmt(inp.get('rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The initial cells are {_fmt(inp.get('volume'))} times {_fmt(inp.get('cell_density'))}, which is {_fmt(res['initial_cells'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The initial cells are {_fmt(inp.get('volume'))} times {_fmt(inp.get('cell_density'))}, which is {_fmt(res['initial_cells'])}." , f"The final cells are {_fmt(res['initial_cells'])} times e to the {_fmt(inp.get('rate'))} times {_fmt(inp.get('days'))}, which is {_fmt(res['final_cells'])}." , f"The doublings are {_fmt(inp.get('rate'))} times {_fmt(inp.get('days'))} over the log of two, which is {_fmt(res['doublings'])}." ]
def alt_line(inp, res):
    return f"Check the doublings the other way: the rate times the days over the log of two is {_fmt(_r5(res['rate'] * res['days'] / math.log(2)))}, which is the doublings." 
def alt_agrees(inp, res):
    return abs(res["doublings"] - res["rate"] * res["days"] / math.log(2)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"initial cells {_fmt(res['initial_cells'])}", f"final cells {_fmt(res['final_cells'])}", f"doublings {_fmt(res['doublings'])}", f"final density {_fmt(res['final_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 101) / 100
        t = rng.randrange(1, 31)
        if math.exp(r * t) > 10:
            over += 1
    return f'100 seeded scaffolds: {over} with a growth factor over ten and {100 - over} at or under it.'

inputs = {'volume': 10, 'cell_density': 1000000, 'days': 7, 'rate': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

