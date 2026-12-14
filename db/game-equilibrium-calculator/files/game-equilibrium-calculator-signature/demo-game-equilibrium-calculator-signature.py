"""Demo program for the Game Equilibrium Calculator Database (game-equilibrium-calculator-signature).
Run: python3 demo-game-equilibrium-calculator-signature.py
The calculator computes from the numbers given.
"""
# game-equilibrium-calculator-signature record 1: What A Game Equilibrium Calculator Is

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
    rows = inp.get('rows')
    if not _is_whole(rows) or rows < 2 or rows > 100:
        return {"error": 'The rows must be a whole number from two to one hundred.'}
    columns = inp.get('columns')
    if not _is_whole(columns) or columns < 2 or columns > 100:
        return {"error": 'The columns must be a whole number from two to one hundred.'}
    payoff = inp.get('payoff')
    if not _is_num(payoff) or payoff < 0 or payoff > 1000:
        return {"error": 'The payoff must be a number from zero to one thousand.'}
    cells = rows * columns
    pure = rows + columns
    mixed = _r5(1 / rows)
    exp_pay = _r5(payoff / rows)
    return {"rows": int(rows), "columns": int(columns),
            "payoff": payoff, "cells": cells,
            "pure_strategies": pure, "mixed_probability": mixed,
            "expected_payoff": exp_pay}
def _inputs_phrase(inp):
    return f"a game equilibrium of {_fmt(inp.get('rows'))} rows, {_fmt(inp.get('columns'))} columns, and payoff {_fmt(inp.get('payoff'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cells are {_fmt(inp.get('rows'))} times {_fmt(inp.get('columns'))}, which is {_fmt(res['cells'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cells are {_fmt(inp.get('rows'))} times {_fmt(inp.get('columns'))}, which is {_fmt(res['cells'])}." , f"The pure strategies are {_fmt(inp.get('rows'))} plus {_fmt(inp.get('columns'))}, which is {_fmt(res['pure_strategies'])}." , f"The expected payoff is {_fmt(inp.get('payoff'))} over {_fmt(inp.get('rows'))}, which is {_fmt(res['expected_payoff'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the expected payoff times the rows is {_fmt(_r5(res['expected_payoff'] * res['rows']))}, which is the payoff." 
def alt_agrees(inp, res):
    return abs(res["expected_payoff"] * res["rows"] - res["payoff"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cells {_fmt(res['cells'])}", f"pure strategies {_fmt(res['pure_strategies'])}", f"mixed probability {_fmt(res['mixed_probability'])}", f"expected payoff {_fmt(res['expected_payoff'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rows = rng.randrange(2, 101)
        columns = rng.randrange(2, 101)
        payoff = rng.randrange(0, 100001) / 100
        r = calc_compute(dict(rows=rows, columns=columns, payoff=payoff))
        if r.get('cells', 0) > 16:
            over += 1
    return f'100 seeded game Equilibrium Calculators: {over} with a cells over {_fmt(16)} and {100 - over} at or under it.'

inputs = {'rows': 4, 'columns': 4, 'payoff': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

