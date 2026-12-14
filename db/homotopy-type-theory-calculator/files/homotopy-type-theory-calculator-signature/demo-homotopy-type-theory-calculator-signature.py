"""Demo program for the Homotopy Type Theory Calculator Database (homotopy-type-theory-calculator-signature).
Run: python3 demo-homotopy-type-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# homotopy-type-theory-calculator-signature record 1: What A Homotopy Type Theory Calculator Is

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
    paths = inp.get("paths")
    homotopies = inp.get("homotopies")
    levels = inp.get("levels")
    if not _is_whole(paths) or paths < 1 or paths > 1000:
        return {"error": "The paths must be a whole number from one to one thousand."}
    if not _is_whole(homotopies) or homotopies < 1 or homotopies > 1000:
        return {"error": "The homotopies must be a whole number from one to one thousand."}
    if not _is_whole(levels) or levels < 1 or levels > 10:
        return {"error": "The levels must be a whole number from one to ten."}
    path_pairs = _r5(paths * (paths - 1) / 2)
    homotopies_per_path = _r5(homotopies / paths)
    total_cells = _r5(paths + homotopies * levels)
    truncations = _r5(paths / math.pow(2, levels))
    return {"paths": int(paths), "homotopies": int(homotopies), "levels": int(levels), "path_pairs": path_pairs, "homotopies_per_path": homotopies_per_path, "total_cells": total_cells, "truncations": truncations}
def _inputs_phrase(inp):
    return f"A homotopy type theory calculator with paths {_fmt(inp.get('paths'))}, homotopies {_fmt(inp.get('homotopies'))}, levels {_fmt(inp.get('levels'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The path pairs are {_fmt(inp.get('paths'))} times {_fmt(inp.get('paths'))} minus one over two, which is {_fmt(res['path_pairs'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The path pairs are {_fmt(inp.get('paths'))} times {_fmt(inp.get('paths'))} minus one over two, which is {_fmt(res['path_pairs'])}.", f"The homotopies per path are {_fmt(inp.get('homotopies'))} over {_fmt(inp.get('paths'))}, which is {_fmt(res['homotopies_per_path'])}.", f"The total cells are {_fmt(inp.get('paths'))} plus {_fmt(inp.get('homotopies'))} times {_fmt(inp.get('levels'))}, which is {_fmt(res['total_cells'])}."]
def alt_line(inp, res):
    return f"Check the path pairs the other way: the paths times the paths minus one over two is {_fmt(_r5(res['paths'] * (res['paths'] - 1) / 2))}, which is the path pairs."
def alt_agrees(inp, res):
    return abs(res['path_pairs'] - (res['paths'] * (res['paths'] - 1) / 2)) <= 0.00001 * max(1, abs(res['path_pairs']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"path pairs {_fmt(res['path_pairs'])}", f"homotopies per path {_fmt(res['homotopies_per_path'])}", f"total cells {_fmt(res['total_cells'])}", f"truncations {_fmt(res['truncations'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"paths": rng.randrange(1, 1001), "homotopies": rng.randrange(1, 1001), "levels": rng.randrange(1, 11)}
        res = calc_compute(inp)
        if "error" not in res and res['path_pairs'] > 100:
            over += 1
    return f'100 seeded homotopy type theory calculators: {over} with path pairs over 100 and {100 - over} at or under it.'

inputs = {'paths': 20, 'homotopies': 10, 'levels': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

