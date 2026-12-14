"""Demo program for the Organ-on-Chip Simulation Calculator Database (organ-on-chip-simulation-calculator-signature).
Run: python3 demo-organ-on-chip-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# organ-on-chip-simulation-calculator-signature record 1: What An Organ-on-Chip Simulation Calculator Is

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
    chips = inp.get("chips")
    channels = inp.get("channels")
    cells = inp.get("cells")
    assays = inp.get("assays")
    if not _is_whole(chips) or chips < 2 or chips > 1000:
        return {"error": "The chip count must be a whole number from two to one thousand."}
    if not _is_whole(channels) or channels < 2 or channels > 10000:
        return {"error": "The channel count must be a whole number from two to ten thousand."}
    if not _is_whole(cells) or cells < 2 or cells > 100000:
        return {"error": "The cell count must be a whole number from two to one hundred thousand."}
    if not _is_whole(assays) or assays < 2 or assays > 10000:
        return {"error": "The assay count must be a whole number from two to ten thousand."}
    channels_per_chip = _r5(inp.get("channels") / inp.get("chips") if inp.get("chips") > 0 else 0)
    cells_per_channel = _r5(inp.get("cells") / inp.get("channels") if inp.get("channels") > 0 else 0)
    assays_per_chip = _r5(inp.get("assays") / inp.get("chips") if inp.get("chips") > 0 else 0)
    total_tests = _r5(inp.get("assays") + inp.get("cells"))
    return {"chips": chips, "channels": channels, "cells": cells, "assays": assays, "channels_per_chip": channels_per_chip, "cells_per_channel": cells_per_channel, "assays_per_chip": assays_per_chip, "total_tests": total_tests}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('chips'))}, {_fmt(inp.get('channels'))}, {_fmt(inp.get('cells'))}, and {_fmt(inp.get('assays'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The channels per chip is {_fmt(res['channels_per_chip'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The channels per chip are the channels over the chips, which is {_fmt(res['channels_per_chip'])}." , f"The cells per channel are the cells over the channels, which is {_fmt(res['cells_per_channel'])}." , f"The assays per chip are the assays over the chips, which is {_fmt(res['assays_per_chip'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the channels per chip times the chips gives {_fmt(_r5(res['channels_per_chip'] * (inp.get('chips'))))} which is the channel count." 
def alt_agrees(inp, res):
    return abs(_r5(res['channels_per_chip'] * (inp.get('chips'))) - (inp.get('channels'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"channels per chip {_fmt(res['channels_per_chip'])}", f"cells per channel {_fmt(res['cells_per_channel'])}", f"assays per chip {_fmt(res['assays_per_chip'])}", f"total tests {_fmt(res['total_tests'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'chips': rng.randrange(2, 1001), 'channels': rng.randrange(2, 10001), 'cells': rng.randrange(2, 100001), 'assays': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["channels_per_chip"] > 4.0:
            over += 1
    return f'100 seeded sets: {over} have a channels per chip above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'chips': 10, 'channels': 40, 'cells': 1000, 'assays': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

