"""Demo program for the Cellular System Simulation Engine Database (cellular-system-simulation-engine-signature).
Run: python3 demo-cellular-system-simulation-engine-signature.py
The calculator computes from the numbers given.
"""
# cellular-system-simulation-engine-signature record 1: What A Cellular System Simulation Engine Is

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
    organelles = inp.get("organelles")
    signals = inp.get("signals")
    divisions = inp.get("divisions")
    if not _is_whole(cells) or cells < 2 or cells > 100000:
        return {"error": "The cell count must be a whole number from two to one hundred thousand."}
    if not _is_whole(organelles) or organelles < 2 or organelles > 10000:
        return {"error": "The organelle count must be a whole number from two to ten thousand."}
    if not _is_whole(signals) or signals < 2 or signals > 100000:
        return {"error": "The signal count must be a whole number from two to one hundred thousand."}
    if not _is_whole(divisions) or divisions < 2 or divisions > 10000:
        return {"error": "The division count must be a whole number from two to ten thousand."}
    organelles_per_cell = _r5(inp.get("organelles") / inp.get("cells") if inp.get("cells") > 0 else 0)
    signals_per_cell = _r5(inp.get("signals") / inp.get("cells") if inp.get("cells") > 0 else 0)
    divisions_per_cell = _r5(inp.get("divisions") / inp.get("cells") if inp.get("cells") > 0 else 0)
    total_events = _r5(inp.get("signals") + inp.get("divisions"))
    return {"cells": cells, "organelles": organelles, "signals": signals, "divisions": divisions, "organelles_per_cell": organelles_per_cell, "signals_per_cell": signals_per_cell, "divisions_per_cell": divisions_per_cell, "total_events": total_events}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('cells'))}, {_fmt(inp.get('organelles'))}, {_fmt(inp.get('signals'))}, and {_fmt(inp.get('divisions'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The organelles per cell is {_fmt(res['organelles_per_cell'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The organelles per cell are the organelles over the cells, which is {_fmt(res['organelles_per_cell'])}." , f"The signals per cell are the signals over the cells, which is {_fmt(res['signals_per_cell'])}." , f"The divisions per cell are the divisions over the cells, which is {_fmt(res['divisions_per_cell'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the organelles per cell times the cells gives {_fmt(_r5(res['organelles_per_cell'] * (inp.get('cells'))))} which is the organelle count." 
def alt_agrees(inp, res):
    return abs(_r5(res['organelles_per_cell'] * (inp.get('cells'))) - (inp.get('organelles'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"organelles per cell {_fmt(res['organelles_per_cell'])}", f"signals per cell {_fmt(res['signals_per_cell'])}", f"divisions per cell {_fmt(res['divisions_per_cell'])}", f"total events {_fmt(res['total_events'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'cells': rng.randrange(2, 100001), 'organelles': rng.randrange(2, 10001), 'signals': rng.randrange(2, 100001), 'divisions': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["organelles_per_cell"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a organelles per cell above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'cells': 100, 'organelles': 200, 'signals': 1000, 'divisions': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

