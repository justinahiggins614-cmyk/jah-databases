"""Demo program for the Metamaterial Design Calculator Database (metamaterial-design-calculator-signature).
Run: python3 demo-metamaterial-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# metamaterial-design-calculator-signature record 1: What A Metamaterial Design Calculator Is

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
    cell_mm = inp.get("cell_mm")
    if not _is_num(cell_mm) or cell_mm < 0.1 or cell_mm > 100:
        return {"error": "The unit cell must be a number from one tenth to one hundred."}
    wavelength_mm = inp.get("wavelength_mm")
    if not _is_num(wavelength_mm) or wavelength_mm < 0.1 or wavelength_mm > 1000:
        return {"error": "The wavelength must be a number from one tenth to one thousand."}
    cells = inp.get("cells")
    if not _is_whole(cells) or cells < 1 or cells > 10000:
        return {"error": "The cells must be a whole number from one to ten thousand."}
    index = inp.get("index")
    if not _is_num(index) or index < 0.1 or index > 10:
        return {"error": "The refractive index must be a number from one tenth to ten."}
    ratio = _r5(wavelength_mm / cell_mm)
    total_size = _r5(cell_mm * cells)
    effective_wavelength = _r5(wavelength_mm / index)
    phase_shift = _r5(2 * math.pi * total_size / wavelength_mm)
    return {"cell_mm": cell_mm, "wavelength_mm": wavelength_mm, "cells": int(cells), "index": index, "ratio": ratio, "total_size": total_size, "effective_wavelength": effective_wavelength, "phase_shift": phase_shift}
def _inputs_phrase(inp):
    return f"a metamaterial design calculator with unit cell {_fmt(inp.get('cell_mm'))} millimetres, wavelength {_fmt(inp.get('wavelength_mm'))} millimetres, cells {_fmt(inp.get('cells'))} cells and refractive index {_fmt(inp.get('index'))} index"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength ratio is the wavelength over the unit cell, which is {_fmt(res['ratio'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength ratio is the wavelength over the unit cell, which is {_fmt(res['ratio'])}.", f"The total size is the unit cell times the cells, which is {_fmt(res['total_size'])}.", f"The effective wavelength is the wavelength over the refractive index, which is {_fmt(res['effective_wavelength'])}."]
def alt_line(inp, res):
    return f"Check the total size the other way: the unit cell times the cells, which is {_fmt(_r5(res['cell_mm'] * res['cells']))}."
def alt_agrees(inp, res):
    return abs(res['total_size'] - (_r5(res['cell_mm'] * res['cells']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength ratio {_fmt(res['ratio'])}", f"total size {_fmt(res['total_size'])}", f"effective wavelength {_fmt(res['effective_wavelength'])}", f"phase shift {_fmt(res['phase_shift'])}"]
def seeded_hundred():
    rng = random.Random(1376)
    over = 0
    for _ in range(100):
        cell_mm = rng.randrange(10, 10001) / 100
        wavelength_mm = rng.randrange(10, 100001) / 100
        cells = rng.randrange(1, 10001)
        index = rng.randrange(10, 1001) / 100
        s = calc_compute({'cell_mm': cell_mm, 'wavelength_mm': wavelength_mm, 'cells': cells, 'index': index})
        if s['ratio'] > 1:
            over += 1
    return f'100 seeded metamaterial design calculators: {over} with wavelength ratio over one and {100 - over} at or under it.'

inputs = {'cell_mm': 5, 'wavelength_mm': 10, 'cells': 100, 'index': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

