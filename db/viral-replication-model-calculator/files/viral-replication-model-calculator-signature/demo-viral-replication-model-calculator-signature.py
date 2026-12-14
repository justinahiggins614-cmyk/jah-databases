"""Demo program for the Viral Replication Model Calculator Database (viral-replication-model-calculator-signature).
Run: python3 demo-viral-replication-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# viral-replication-model-calculator-signature record 1: What A Viral Replication Model Calculator Is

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
    v0 = inp.get("initial")
    burst = inp.get("burst")
    cells = inp.get("cells")
    cycles = inp.get("cycles")
    if not _is_whole(v0) or v0 < 0 or v0 > 100000:
        return {"error": "Each count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(burst) or burst < 0 or burst > 100000:
        return {"error": "Each count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(cells) or cells < 0 or cells > 100000:
        return {"error": "Each count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(cycles) or cycles < 0 or cycles > 100:
        return {"error": "The cycles must be a whole number from zero to one hundred."}
    v0, burst, cells, cycles = int(v0), int(burst), int(cells), int(cycles)
    new = burst * cells * cycles
    return {"initial": v0, "burst": burst, "cells": cells, "cycles": cycles,
            "new_virions": new,
            "total": v0 + new,
            "per_cycle": _r5(new / cycles) if cycles > 0 else 0.0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('initial'))} virions with a burst of {_fmt(inp.get('burst'))} over "
            f"{_fmt(inp.get('cells'))} cells for {_fmt(inp.get('cycles'))} cycles")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total is {_fmt(inp.get('initial'))} plus the burst times the cells times the cycles, "
            f"which is {_fmt(res['total'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The new virions are {_fmt(inp.get('burst'))} times {_fmt(inp.get('cells'))} times {_fmt(inp.get('cycles'))}, which is {_fmt(res['new_virions'])}.",
            f"The total is {_fmt(inp.get('initial'))} plus the new virions, which is {_fmt(res['total'])}.",
            f"The per cycle is the new virions over the cycles, which is {_fmt(res['per_cycle'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the total minus the initial virions is "
            f"{_fmt(res['total'])} minus {_fmt(inp.get('initial'))}, which is "
            f"{_fmt(res['total'] - inp.get('initial'))}, the new virions.")

def alt_agrees(inp, res):
    return res["total"] - inp.get("initial") == res["new_virions"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])}",
            f"new virions {_fmt(res['new_virions'])}",
            f"per cycle {_fmt(res['per_cycle'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 1000)
        burst = rng.randrange(10, 100)
        cells = rng.randrange(10, 100)
        cycles = rng.randrange(1, 10)
        if v0 + burst * cells * cycles > 10000:
            over += 1
    return f"100 seeded models: {over} with a total above ten thousand and {100 - over} at or under it."

inputs = {'initial': 100, 'burst': 50, 'cells': 10, 'cycles': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

