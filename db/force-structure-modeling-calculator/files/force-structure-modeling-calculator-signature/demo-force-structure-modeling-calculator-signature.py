"""Demo program for the Force Structure Modeling Calculator Database (force-structure-modeling-calculator-signature).
Run: python3 demo-force-structure-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# force-structure-modeling-calculator-signature record 1: What A Force Structure Modeling Calculator Is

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
    u = inp.get("units")
    P = inp.get("personnel_per_unit")
    E = inp.get("equipment_per_unit")
    if not _is_whole(u) or u < 1 or u > 1000:
        return {"error": "The units must be a whole number from one to one thousand."}
    if not _is_whole(P) or P < 1 or P > 1000:
        return {"error": "The personnel per unit must be a whole number from one to one thousand."}
    if not _is_whole(E) or E < 1 or E > 1000:
        return {"error": "The equipment per unit must be a whole number from one to one thousand."}
    pers = _r5(u * P)
    equip = _r5(u * E)
    ratio = _r5(E / P)
    load = _r5(u * (P + E))
    return {"units": int(u), "personnel_per_unit": int(P), "equipment_per_unit": int(E),
            "personnel": pers, "equipment": equip,
            "ratio": ratio, "load": load}
def _inputs_phrase(inp):
    return f"a structure of {_fmt(inp.get('units'))} units with {_fmt(inp.get('personnel_per_unit'))} personnel and {_fmt(inp.get('equipment_per_unit'))} equipment per unit" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The personnel are {_fmt(inp.get('units'))} times {_fmt(inp.get('personnel_per_unit'))}, which is {_fmt(res['personnel'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The personnel are {_fmt(inp.get('units'))} times {_fmt(inp.get('personnel_per_unit'))}, which is {_fmt(res['personnel'])}." , f"The equipment is {_fmt(inp.get('units'))} times {_fmt(inp.get('equipment_per_unit'))}, which is {_fmt(res['equipment'])}." , f"The load is {_fmt(inp.get('units'))} times {_fmt(inp.get('personnel_per_unit'))} plus {_fmt(inp.get('equipment_per_unit'))}, which is {_fmt(res['load'])}." ]
def alt_line(inp, res):
    return f"Check the load the other way: the units times the personnel per unit plus the equipment per unit is {_fmt(_r5(res['units'] * (res['personnel_per_unit'] + res['equipment_per_unit'])))}, which is the load." 
def alt_agrees(inp, res):
    return abs(res["load"] - res["units"] * (res["personnel_per_unit"] + res["equipment_per_unit"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"personnel {_fmt(res['personnel'])}", f"equipment {_fmt(res['equipment'])}", f"ratio {_fmt(res['ratio'])}", f"load {_fmt(res['load'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 1001)
        P = rng.randrange(1, 1001)
        if u * P > 100000:
            over += 1
    return f'100 seeded structures: {over} with personnel over one hundred thousand and {100 - over} at or under it.'

inputs = {'units': 10, 'personnel_per_unit': 100, 'equipment_per_unit': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

