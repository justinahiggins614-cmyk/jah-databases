"""Demo program for the Spacecraft Mass Budget Calculator Database (spacecraft-mass-budget-calculator-signature).
Run: python3 demo-spacecraft-mass-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-mass-budget-calculator-signature record 1: What A Spacecraft Mass Budget Calculator Is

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
    structure_kg = inp.get("structure_kg")
    if not _is_whole(structure_kg) or structure_kg < 10 or structure_kg > 10000:
        return {"error": "The structure mass must be a whole number from ten to ten thousand."}
    payload_kg = inp.get("payload_kg")
    if not _is_whole(payload_kg) or payload_kg < 1 or payload_kg > 10000:
        return {"error": "The payload mass must be a whole number from one to ten thousand."}
    propellant_kg = inp.get("propellant_kg")
    if not _is_whole(propellant_kg) or propellant_kg < 1 or propellant_kg > 10000:
        return {"error": "The propellant mass must be a whole number from one to ten thousand."}
    margin_pct = inp.get("margin_pct")
    if not _is_num(margin_pct) or margin_pct < 0 or margin_pct > 50:
        return {"error": "The margin must be a number from zero to fifty."}
    dry_mass = _r5(structure_kg + payload_kg)
    wet_mass = _r5(dry_mass + propellant_kg)
    margin_mass = _r5(wet_mass * margin_pct / 100)
    total_mass = _r5(wet_mass + margin_mass)
    return {"structure_kg": int(structure_kg), "payload_kg": int(payload_kg), "propellant_kg": int(propellant_kg), "margin_pct": margin_pct, "dry_mass": dry_mass, "wet_mass": wet_mass, "margin_mass": margin_mass, "total_mass": total_mass}
def _inputs_phrase(inp):
    return f"a spacecraft mass budget calculator with structure mass {_fmt(inp.get('structure_kg'))} kilograms, payload mass {_fmt(inp.get('payload_kg'))} kilograms, propellant mass {_fmt(inp.get('propellant_kg'))} kilograms and margin {_fmt(inp.get('margin_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dry mass is the structure mass plus the payload mass, which is {_fmt(res['dry_mass'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dry mass is the structure mass plus the payload mass, which is {_fmt(res['dry_mass'])}.", f"The wet mass is the dry mass plus the propellant mass, which is {_fmt(res['wet_mass'])}.", f"The margin mass is the wet mass times the margin over one hundred, which is {_fmt(res['margin_mass'])}."]
def alt_line(inp, res):
    return f"Check the total mass the other way: the wet mass plus the margin mass, which is {_fmt(_r5(res['wet_mass'] + res['margin_mass']))}."
def alt_agrees(inp, res):
    return abs(res['total_mass'] - (_r5(res['wet_mass'] + res['margin_mass']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dry mass {_fmt(res['dry_mass'])}", f"wet mass {_fmt(res['wet_mass'])}", f"margin mass {_fmt(res['margin_mass'])}", f"total mass {_fmt(res['total_mass'])}"]
def seeded_hundred():
    rng = random.Random(1357)
    over = 0
    for _ in range(100):
        structure_kg = rng.randrange(10, 10001)
        payload_kg = rng.randrange(1, 10001)
        propellant_kg = rng.randrange(1, 10001)
        margin_pct = rng.randrange(0, 5001) / 100
        s = calc_compute({'structure_kg': structure_kg, 'payload_kg': payload_kg, 'propellant_kg': propellant_kg, 'margin_pct': margin_pct})
        if s['dry_mass'] > 500:
            over += 1
    return f'100 seeded spacecraft mass budget calculators: {over} with dry mass over five hundred and {100 - over} at or under it.'

inputs = {'structure_kg': 400, 'payload_kg': 200, 'propellant_kg': 300, 'margin_pct': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

