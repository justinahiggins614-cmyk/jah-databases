"""Demo program for the Composite Laminate Calculator Database (composite-laminate-calculator-signature).
Run: python3 demo-composite-laminate-calculator-signature.py
The calculator computes from the numbers given.
"""
# composite-laminate-calculator-signature record 1: What A Composite Laminate Calculator Is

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
    layers = inp.get("layers")
    if not _is_whole(layers) or layers < 1 or layers > 100:
        return {"error": "The layers must be a whole number from one to one hundred."}
    ply_mm = inp.get("ply_mm")
    if not _is_num(ply_mm) or ply_mm < 0.1 or ply_mm > 10:
        return {"error": "The ply thickness must be a number from one tenth to ten."}
    modulus_gpa = inp.get("modulus_gpa")
    if not _is_whole(modulus_gpa) or modulus_gpa < 10 or modulus_gpa > 1000:
        return {"error": "The modulus must be a whole number from ten to one thousand."}
    density = inp.get("density")
    if not _is_num(density) or density < 0.5 or density > 5:
        return {"error": "The density must be a number from one half to five."}
    thickness_mm = _r5(layers * ply_mm)
    stiffness = _r5(modulus_gpa * thickness_mm)
    mass_per_area = _r5(density * thickness_mm / 10)
    specific_stiffness = _r5(stiffness / mass_per_area)
    return {"layers": int(layers), "ply_mm": ply_mm, "modulus_gpa": int(modulus_gpa), "density": density, "thickness_mm": thickness_mm, "stiffness": stiffness, "mass_per_area": mass_per_area, "specific_stiffness": specific_stiffness}
def _inputs_phrase(inp):
    return f"a composite laminate calculator with layers {_fmt(inp.get('layers'))} layers, ply thickness {_fmt(inp.get('ply_mm'))} millimetres, modulus {_fmt(inp.get('modulus_gpa'))} gigapascals and density {_fmt(inp.get('density'))} grams per cubic centimetre"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thickness is the layers times the ply thickness, which is {_fmt(res['thickness_mm'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thickness is the layers times the ply thickness, which is {_fmt(res['thickness_mm'])}.", f"The stiffness is the modulus times the thickness, which is {_fmt(res['stiffness'])}.", f"The mass per area is the density times the thickness over ten, which is {_fmt(res['mass_per_area'])}."]
def alt_line(inp, res):
    return f"Check the mass per area the other way: the density times the thickness over ten, which is {_fmt(_r5(res['density'] * res['thickness_mm'] / 10))}."
def alt_agrees(inp, res):
    return abs(res['mass_per_area'] - (_r5(res['density'] * res['thickness_mm'] / 10))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thickness {_fmt(res['thickness_mm'])}", f"stiffness {_fmt(res['stiffness'])}", f"mass per area {_fmt(res['mass_per_area'])}", f"specific stiffness {_fmt(res['specific_stiffness'])}"]
def seeded_hundred():
    rng = random.Random(1355)
    over = 0
    for _ in range(100):
        layers = rng.randrange(1, 101)
        ply_mm = rng.randrange(10, 1001) / 100
        modulus_gpa = rng.randrange(10, 1001)
        density = rng.randrange(50, 501) / 100
        s = calc_compute({'layers': layers, 'ply_mm': ply_mm, 'modulus_gpa': modulus_gpa, 'density': density})
        if s['thickness_mm'] > 1:
            over += 1
    return f'100 seeded composite laminate calculators: {over} with thickness over one and {100 - over} at or under it.'

inputs = {'layers': 8, 'ply_mm': 0.25, 'modulus_gpa': 150, 'density': 1.6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

