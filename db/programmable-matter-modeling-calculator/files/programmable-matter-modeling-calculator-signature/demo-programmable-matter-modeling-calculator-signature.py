"""Demo program for the Programmable Matter Modeling Calculator Database (programmable-matter-modeling-calculator-signature).
Run: python3 demo-programmable-matter-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# programmable-matter-modeling-calculator-signature record 1: What A Programmable Matter Modeling Calculator Is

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
    units = inp.get("units")
    states = inp.get("states")
    programs = inp.get("programs")
    shapes = inp.get("shapes")
    if not _is_whole(units) or units < 2 or units > 10000:
        return {"error": "The unit count must be a whole number from two to ten thousand."}
    if not _is_whole(states) or states < 2 or states > 100000:
        return {"error": "The state count must be a whole number from two to one hundred thousand."}
    if not _is_whole(programs) or programs < 0 or programs > 10000:
        return {"error": "The program count must be a whole number from zero to ten thousand."}
    if not _is_whole(shapes) or shapes < 0 or shapes > 1000:
        return {"error": "The shape count must be a whole number from zero to one thousand."}
    states_per_unit = _r5(inp.get("states") / inp.get("units") if inp.get("units") > 0 else 0)
    programs_per_unit = _r5(inp.get("programs") / inp.get("units") if inp.get("units") > 0 else 0)
    shapes_per_program = _r5(inp.get("shapes") / inp.get("programs") if inp.get("programs") > 0 else 0)
    total_parts = _r5(inp.get("units") + inp.get("states"))
    return {"units": units, "states": states, "programs": programs, "shapes": shapes, "states_per_unit": states_per_unit, "programs_per_unit": programs_per_unit, "shapes_per_program": shapes_per_program, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('units'))}, {_fmt(inp.get('states'))}, {_fmt(inp.get('programs'))}, and {_fmt(inp.get('shapes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The states per unit is {_fmt(res['states_per_unit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The states per unit are the states over the units, which is {_fmt(res['states_per_unit'])}." , f"The programs per unit are the programs over the units, which is {_fmt(res['programs_per_unit'])}." , f"The shapes per program are the shapes over the programs, which is {_fmt(res['shapes_per_program'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the states per unit times the units gives {_fmt(_r5(res['states_per_unit'] * (inp.get('units'))))} which is the state count." 
def alt_agrees(inp, res):
    return abs(_r5(res['states_per_unit'] * (inp.get('units'))) - (inp.get('states'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"states per unit {_fmt(res['states_per_unit'])}", f"programs per unit {_fmt(res['programs_per_unit'])}", f"shapes per program {_fmt(res['shapes_per_program'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'units': rng.randrange(2, 10001), 'states': rng.randrange(2, 100001), 'programs': rng.randrange(0, 10001), 'shapes': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["states_per_unit"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a states per unit above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'units': 100, 'states': 10000, 'programs': 500, 'shapes': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

