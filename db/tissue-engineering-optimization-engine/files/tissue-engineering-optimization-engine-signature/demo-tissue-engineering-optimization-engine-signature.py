"""Demo program for the Tissue Engineering Optimization Engine Database (tissue-engineering-optimization-engine-signature).
Run: python3 demo-tissue-engineering-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# tissue-engineering-optimization-engine-signature record 1: What A Tissue Engineering Optimization Engine Is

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
    scaffolds = inp.get("scaffolds")
    cells = inp.get("cells")
    days = inp.get("days")
    growth = inp.get("growth")
    if not _is_whole(scaffolds) or scaffolds < 2 or scaffolds > 1000:
        return {"error": "The scaffold count must be a whole number from two to one thousand."}
    if not _is_whole(cells) or cells < 2 or cells > 100000:
        return {"error": "The cell count must be a whole number from two to one hundred thousand."}
    if not _is_whole(days) or days < 2 or days > 1000:
        return {"error": "The day count must be a whole number from two to one thousand."}
    if not _is_whole(growth) or growth < 2 or growth > 100000:
        return {"error": "The growth count must be a whole number from two to one hundred thousand."}
    cells_per_scaffold = _r5(inp.get("cells") / inp.get("scaffolds") if inp.get("scaffolds") > 0 else 0)
    growth_per_day = _r5(inp.get("growth") / inp.get("days") if inp.get("days") > 0 else 0)
    days_per_scaffold = _r5(inp.get("days") / inp.get("scaffolds") if inp.get("scaffolds") > 0 else 0)
    total_culture = _r5(inp.get("cells") + inp.get("growth"))
    return {"scaffolds": scaffolds, "cells": cells, "days": days, "growth": growth, "cells_per_scaffold": cells_per_scaffold, "growth_per_day": growth_per_day, "days_per_scaffold": days_per_scaffold, "total_culture": total_culture}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('scaffolds'))}, {_fmt(inp.get('cells'))}, {_fmt(inp.get('days'))}, and {_fmt(inp.get('growth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cells per scaffold is {_fmt(res['cells_per_scaffold'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cells per scaffold are the cells over the scaffolds, which is {_fmt(res['cells_per_scaffold'])}." , f"The growth per day are the growth over the days, which is {_fmt(res['growth_per_day'])}." , f"The days per scaffold are the days over the scaffolds, which is {_fmt(res['days_per_scaffold'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cells per scaffold times the scaffolds gives {_fmt(_r5(res['cells_per_scaffold'] * (inp.get('scaffolds'))))} which is the cell count." 
def alt_agrees(inp, res):
    return abs(_r5(res['cells_per_scaffold'] * (inp.get('scaffolds'))) - (inp.get('cells'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cells per scaffold {_fmt(res['cells_per_scaffold'])}", f"growth per day {_fmt(res['growth_per_day'])}", f"days per scaffold {_fmt(res['days_per_scaffold'])}", f"total culture {_fmt(res['total_culture'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'scaffolds': rng.randrange(2, 1001), 'cells': rng.randrange(2, 100001), 'days': rng.randrange(2, 1001), 'growth': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["cells_per_scaffold"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a cells per scaffold above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'scaffolds': 10, 'cells': 1000, 'days': 20, 'growth': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

