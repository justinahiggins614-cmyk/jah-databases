"""Demo program for the Material Microstructure Calculator Database (material-microstructure-calculator-signature).
Run: python3 demo-material-microstructure-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-microstructure-calculator-signature record 1: What A Material Microstructure Calculator Is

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
    grain_um = inp.get("grain_um")
    if not _is_num(grain_um) or grain_um < 0.1 or grain_um > 1000:
        return {"error": "The grain size must be a number from one tenth to one thousand."}
    grains = inp.get("grains")
    if not _is_whole(grains) or grains < 1 or grains > 1000000:
        return {"error": "The grains must be a whole number from one to one million."}
    area = inp.get("area")
    if not _is_whole(area) or area < 1 or area > 10000:
        return {"error": "The area must be a whole number from one to ten thousand."}
    thickness = inp.get("thickness")
    if not _is_num(thickness) or thickness < 0.1 or thickness > 100:
        return {"error": "The thickness must be a number from one tenth to one hundred."}
    grains_per_area = _r5(grains / area)
    volume = _r5(area * thickness)
    grain_volume = _r5(volume / grains)
    boundary_area = _r5(grains * grain_um * grain_um / 1000000)
    return {"grain_um": grain_um, "grains": int(grains), "area": int(area), "thickness": thickness, "grains_per_area": grains_per_area, "volume": volume, "grain_volume": grain_volume, "boundary_area": boundary_area}
def _inputs_phrase(inp):
    return f"a material microstructure calculator with grain size {_fmt(inp.get('grain_um'))} micrometres, grains {_fmt(inp.get('grains'))} grains, area {_fmt(inp.get('area'))} square millimetres and thickness {_fmt(inp.get('thickness'))} millimetres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The grains per area is the grains over the area, which is {_fmt(res['grains_per_area'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The grains per area is the grains over the area, which is {_fmt(res['grains_per_area'])}.", f"The volume is the area times the thickness, which is {_fmt(res['volume'])}.", f"The grain volume is the volume over the grains, which is {_fmt(res['grain_volume'])}."]
def alt_line(inp, res):
    return f"Check the grain volume the other way: the volume over the grains, which is {_fmt(_r5(res['volume'] / res['grains']))}."
def alt_agrees(inp, res):
    return abs(res['grain_volume'] - (_r5(res['volume'] / res['grains']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"grains per area {_fmt(res['grains_per_area'])}", f"volume {_fmt(res['volume'])}", f"grain volume {_fmt(res['grain_volume'])}", f"boundary area {_fmt(res['boundary_area'])}"]
def seeded_hundred():
    rng = random.Random(1375)
    over = 0
    for _ in range(100):
        grain_um = rng.randrange(10, 100001) / 100
        grains = rng.randrange(1, 1000001)
        area = rng.randrange(1, 10001)
        thickness = rng.randrange(10, 10001) / 100
        s = calc_compute({'grain_um': grain_um, 'grains': grains, 'area': area, 'thickness': thickness})
        if s['grains_per_area'] > 50:
            over += 1
    return f'100 seeded material microstructure calculators: {over} with grains per area over fifty and {100 - over} at or under it.'

inputs = {'grain_um': 10, 'grains': 10000, 'area': 100, 'thickness': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

