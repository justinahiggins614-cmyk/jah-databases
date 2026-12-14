"""Demo program for the Crystal Structure Prediction Calculator Database (crystal-structure-prediction-calculator-signature).
Run: python3 demo-crystal-structure-prediction-calculator-signature.py
The calculator computes from the numbers given.
"""
# crystal-structure-prediction-calculator-signature record 1: What A Crystal Structure Prediction Calculator Is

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
    a = inp.get("a")
    if not _is_num(a) or a < 1 or a > 20:
        return {"error": "The cell edge a must be a number from one to twenty."}
    b = inp.get("b")
    if not _is_num(b) or b < 1 or b > 20:
        return {"error": "The cell edge b must be a number from one to twenty."}
    c = inp.get("c")
    if not _is_num(c) or c < 1 or c > 20:
        return {"error": "The cell edge c must be a number from one to twenty."}
    atoms = inp.get("atoms")
    if not _is_whole(atoms) or atoms < 1 or atoms > 1000:
        return {"error": "The atoms must be a whole number from one to one thousand."}
    volume = _r5(a * b * c)
    surface = _r5(2 * (a * b + b * c + a * c))
    volume_nm = _r5(volume / 1000)
    atoms_per_nm = _r5(atoms / volume_nm)
    return {"a": a, "b": b, "c": c, "atoms": int(atoms), "volume": volume, "surface": surface, "volume_nm": volume_nm, "atoms_per_nm": atoms_per_nm}
def _inputs_phrase(inp):
    return f"a crystal structure prediction calculator with cell edge a {_fmt(inp.get('a'))} angstroms, cell edge b {_fmt(inp.get('b'))} angstroms, cell edge c {_fmt(inp.get('c'))} angstroms and atoms {_fmt(inp.get('atoms'))} atoms"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cell volume is the three cell edges times each other, which is {_fmt(res['volume'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cell volume is the three cell edges times each other, which is {_fmt(res['volume'])}.", f"The cell surface is twice the sum of the three face areas, which is {_fmt(res['surface'])}.", f"The volume in cubic nanometres is the cell volume over one thousand, which is {_fmt(res['volume_nm'])}."]
def alt_line(inp, res):
    return f"Check the cell surface the other way: twice the sum of the three face areas, which is {_fmt(_r5(2 * (res['a'] * res['b'] + res['b'] * res['c'] + res['a'] * res['c'])))}."
def alt_agrees(inp, res):
    return abs(res['surface'] - (_r5(2 * (res['a'] * res['b'] + res['b'] * res['c'] + res['a'] * res['c'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cell volume {_fmt(res['volume'])}", f"cell surface {_fmt(res['surface'])}", f"volume in cubic nanometres {_fmt(res['volume_nm'])}", f"atoms per cubic nanometre {_fmt(res['atoms_per_nm'])}"]
def seeded_hundred():
    rng = random.Random(1374)
    over = 0
    for _ in range(100):
        a = rng.randrange(100, 2001) / 100
        b = rng.randrange(100, 2001) / 100
        c = rng.randrange(100, 2001) / 100
        atoms = rng.randrange(1, 1001)
        s = calc_compute({'a': a, 'b': b, 'c': c, 'atoms': atoms})
        if s['volume'] > 50:
            over += 1
    return f'100 seeded crystal structure prediction calculators: {over} with cell volume over fifty and {100 - over} at or under it.'

inputs = {'a': 5, 'b': 5, 'c': 5, 'atoms': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

