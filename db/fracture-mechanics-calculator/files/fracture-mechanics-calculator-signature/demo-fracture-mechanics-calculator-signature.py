"""Demo program for the Fracture Mechanics Calculator Database (fracture-mechanics-calculator-signature).
Run: python3 demo-fracture-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# fracture-mechanics-calculator-signature record 1: What A Fracture Mechanics Calculator Is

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
    stress_mpa = inp.get("stress_mpa")
    if not _is_whole(stress_mpa) or stress_mpa < 1 or stress_mpa > 1000:
        return {"error": "The stress must be a whole number from one to one thousand."}
    crack_mm = inp.get("crack_mm")
    if not _is_num(crack_mm) or crack_mm < 0.1 or crack_mm > 100:
        return {"error": "The crack length must be a number from one tenth to one hundred."}
    geometry = inp.get("geometry")
    if not _is_num(geometry) or geometry < 0.1 or geometry > 5:
        return {"error": "The geometry factor must be a number from one tenth to five."}
    yield_mpa = inp.get("yield_mpa")
    if not _is_whole(yield_mpa) or yield_mpa < 100 or yield_mpa > 1000:
        return {"error": "The yield strength must be a whole number from one hundred to one thousand."}
    stress_intensity = _r5(geometry * stress_mpa * math.sqrt(math.pi * crack_mm / 1000))
    plastic_zone = _r5((stress_intensity / yield_mpa) ** 2 / (2 * math.pi) * 1000)
    opening = _r5(stress_intensity ** 2 / (yield_mpa * 200000) * 1000)
    safety_factor = _r5(yield_mpa / stress_mpa)
    return {"stress_mpa": int(stress_mpa), "crack_mm": crack_mm, "geometry": geometry, "yield_mpa": int(yield_mpa), "stress_intensity": stress_intensity, "plastic_zone": plastic_zone, "opening": opening, "safety_factor": safety_factor}
def _inputs_phrase(inp):
    return f"a fracture mechanics calculator with stress {_fmt(inp.get('stress_mpa'))} megapascals, crack length {_fmt(inp.get('crack_mm'))} millimetres, geometry factor {_fmt(inp.get('geometry'))} factor and yield strength {_fmt(inp.get('yield_mpa'))} megapascals"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stress intensity is the geometry factor times the stress times the square root of pi times the crack length, which is {_fmt(res['stress_intensity'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stress intensity is the geometry factor times the stress times the square root of pi times the crack length in metres, which is {_fmt(res['stress_intensity'])}.", f"The plastic zone is the stress intensity over the yield strength, squared, over two pi, times one thousand, which is {_fmt(res['plastic_zone'])}.", f"The crack opening is the stress intensity squared over the yield strength times two hundred thousand, times one thousand, which is {_fmt(res['opening'])}."]
def alt_line(inp, res):
    return f"Check the plastic zone the other way: the stress intensity over the yield strength, squared, over two pi, which is {_fmt(_r5((res['stress_intensity'] / res['yield_mpa']) ** 2 / (2 * math.pi) * 1000))}."
def alt_agrees(inp, res):
    return abs(res['plastic_zone'] - (_r5((res['stress_intensity'] / res['yield_mpa']) ** 2 / (2 * math.pi) * 1000))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stress intensity {_fmt(res['stress_intensity'])}", f"plastic zone {_fmt(res['plastic_zone'])}", f"crack opening {_fmt(res['opening'])}", f"safety factor {_fmt(res['safety_factor'])}"]
def seeded_hundred():
    rng = random.Random(1354)
    over = 0
    for _ in range(100):
        stress_mpa = rng.randrange(1, 1001)
        crack_mm = rng.randrange(10, 10001) / 100
        geometry = rng.randrange(10, 501) / 100
        yield_mpa = rng.randrange(100, 1001)
        s = calc_compute({'stress_mpa': stress_mpa, 'crack_mm': crack_mm, 'geometry': geometry, 'yield_mpa': yield_mpa})
        if s['stress_intensity'] > 200:
            over += 1
    return f'100 seeded fracture mechanics calculators: {over} with stress intensity over two hundred and {100 - over} at or under it.'

inputs = {'stress_mpa': 100, 'crack_mm': 4, 'geometry': 1, 'yield_mpa': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

