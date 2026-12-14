"""Demo program for the Nanomaterials Calculator Database (nanomaterials-calculator-signature).
Run: python3 demo-nanomaterials-calculator-signature.py
The calculator computes from the numbers given.
"""
# nanomaterials-calculator-signature record 1: What A Nanomaterials Calculator Is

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
    diameter_nm = inp.get("diameter_nm")
    if not _is_whole(diameter_nm) or diameter_nm < 1 or diameter_nm > 1000:
        return {"error": "The diameter must be a whole number from one to one thousand."}
    particles = inp.get("particles")
    if not _is_whole(particles) or particles < 1 or particles > 1000000:
        return {"error": "The particles must be a whole number from one to one million."}
    density = inp.get("density")
    if not _is_num(density) or density < 0.5 or density > 25:
        return {"error": "The density must be a number from one half to twenty-five."}
    length_nm = inp.get("length_nm")
    if not _is_whole(length_nm) or length_nm < 1 or length_nm > 10000:
        return {"error": "The length must be a whole number from one to ten thousand."}
    radius = _r5(diameter_nm / 2)
    volume_each = _r5(4 / 3 * math.pi * radius ** 3)
    total_volume = _r5(volume_each * particles)
    aspect_ratio = _r5(length_nm / diameter_nm)
    return {"diameter_nm": int(diameter_nm), "particles": int(particles), "density": density, "length_nm": int(length_nm), "radius": radius, "volume_each": volume_each, "total_volume": total_volume, "aspect_ratio": aspect_ratio}
def _inputs_phrase(inp):
    return f"a nanomaterials calculator with diameter {_fmt(inp.get('diameter_nm'))} nanometres, particles {_fmt(inp.get('particles'))} particles, density {_fmt(inp.get('density'))} grams per cubic centimetre and length {_fmt(inp.get('length_nm'))} nanometres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The radius is the diameter over two, which is {_fmt(res['radius'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The radius is the diameter over two, which is {_fmt(res['radius'])}.", f"The volume of each particle is four thirds pi times the radius cubed, which is {_fmt(res['volume_each'])}.", f"The total volume is the volume of each particle times the particles, which is {_fmt(res['total_volume'])}."]
def alt_line(inp, res):
    return f"Check the total volume the other way: the volume of each particle times the particles, which is {_fmt(_r5(res['volume_each'] * res['particles']))}."
def alt_agrees(inp, res):
    return abs(res['total_volume'] - (_r5(res['volume_each'] * res['particles']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"radius {_fmt(res['radius'])}", f"volume of each particle {_fmt(res['volume_each'])}", f"total volume {_fmt(res['total_volume'])}", f"aspect ratio {_fmt(res['aspect_ratio'])}"]
def seeded_hundred():
    rng = random.Random(1377)
    over = 0
    for _ in range(100):
        diameter_nm = rng.randrange(1, 1001)
        particles = rng.randrange(1, 1000001)
        density = rng.randrange(50, 2501) / 100
        length_nm = rng.randrange(1, 10001)
        s = calc_compute({'diameter_nm': diameter_nm, 'particles': particles, 'density': density, 'length_nm': length_nm})
        if s['radius'] > 10:
            over += 1
    return f'100 seeded nanomaterials calculators: {over} with radius over ten and {100 - over} at or under it.'

inputs = {'diameter_nm': 50, 'particles': 1000, 'density': 2.5, 'length_nm': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

