"""Demo program for the Autonomous Experiment Design Calculator Database (autonomous-experiment-design-calculator-signature).
Run: python3 demo-autonomous-experiment-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-experiment-design-calculator-signature record 1: What An Autonomous Experiment Design Calculator Is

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
    f = inp.get("factors")
    l = inp.get("levels")
    r = inp.get("replicates")
    if not _is_whole(f) or f < 1 or f > 8:
        return {"error": "The factors must be a whole number from one to eight."}
    if not _is_whole(l) or l < 2 or l > 8:
        return {"error": "The levels must be a whole number from two to eight."}
    if not _is_whole(r) or r < 1 or r > 10:
        return {"error": "The replicates must be a whole number from one to ten."}
    f = int(f)
    l = int(l)
    r = int(r)
    runs = l ** f
    return {"factors": f, "levels": l, "replicates": r,
            "runs": runs, "total_trials": runs * r, "cells": runs,
            "runs_per_factor": _r5(runs / f)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('factors'))} factors at {_fmt(inp.get('levels'))} levels "
            f"with {_fmt(inp.get('replicates'))} replicates")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The runs are {_fmt(inp.get('levels'))} to the power of "
            f"{_fmt(inp.get('factors'))}, which is {_fmt(res['runs'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The runs are {_fmt(inp.get('levels'))} to the power of {_fmt(inp.get('factors'))}, which is {_fmt(res['runs'])}.",
            f"The total trials are {_fmt(res['runs'])} times {_fmt(inp.get('replicates'))}, which is {_fmt(res['total_trials'])}.",
            f"The runs per factor are {_fmt(res['runs'])} over {_fmt(inp.get('factors'))}, which is {_fmt(res['runs_per_factor'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the runs times the replicates are {_fmt(res['runs'])} times "
            f"{_fmt(inp.get('replicates'))}, which is {_fmt(res['total_trials'])}, the total trials.")

def alt_agrees(inp, res):
    return res["runs"] * int(inp.get("replicates")) == res["total_trials"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"runs {_fmt(res['runs'])}",
            f"total trials {_fmt(res['total_trials'])}",
            f"cells {_fmt(res['cells'])}",
            f"runs per factor {_fmt(res['runs_per_factor'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 5)
        l = rng.randrange(2, 6)
        r = rng.randrange(1, 7)
        if l ** f > 100:
            over += 1
    return f"100 seeded designs: {over} with more than a hundred runs and {100 - over} at or under it."

inputs = {'factors': 2, 'levels': 4, 'replicates': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

