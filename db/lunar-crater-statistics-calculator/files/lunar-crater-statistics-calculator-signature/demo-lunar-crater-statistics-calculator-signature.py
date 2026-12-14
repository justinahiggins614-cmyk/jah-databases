"""Demo program for the Lunar Crater Statistics Calculator Database (lunar-crater-statistics-calculator-signature).
Run: python3 demo-lunar-crater-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# lunar-crater-statistics-calculator-signature record 1: What A Lunar Crater Statistics Calculator Is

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
    craters = inp.get("craters")
    area = inp.get("area_km2")
    dmin = inp.get("min_diameter_km")
    if not _is_whole(craters) or craters < 1 or craters > 1000000:
        return {"error": "The craters must be a whole number from one to one million."}
    if not _is_num(area) or area <= 0 or area > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    if not _is_num(dmin) or dmin <= 0 or dmin > 100:
        return {"error": "The minimum diameter must be a number greater than zero and no more than one hundred."}
    density = _r5(craters / area)
    spacing = _r5(math.sqrt(area / craters))
    cum = _r5(density / (dmin * dmin))
    per_1000 = _r5(density * 1000)
    return {"craters": int(craters), "area_km2": area, "min_diameter_km": dmin,
            "density_per_km2": density, "spacing_km": spacing,
            "cum_density": cum, "per_1000_km2": per_1000}
def _inputs_phrase(inp):
    return f"a survey of {_fmt(inp.get('craters'))} craters over {_fmt(inp.get('area_km2'))} square kilometres, down to {_fmt(inp.get('min_diameter_km'))} kilometres across" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is {_fmt(inp.get('craters'))} over {_fmt(inp.get('area_km2'))}, which is {_fmt(res['density_per_km2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('craters'))} over {_fmt(inp.get('area_km2'))}, which is {_fmt(res['density_per_km2'])}." , f"The spacing is the square root of {_fmt(inp.get('area_km2'))} over {_fmt(inp.get('craters'))}, which is {_fmt(res['spacing_km'])}." , f"The count per thousand square kilometres is {_fmt(res['density_per_km2'])} times one thousand, which is {_fmt(res['per_1000_km2'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the density times the area is {_fmt(_r5(res['density_per_km2'] * res['area_km2']))}, which is the craters." 
def alt_agrees(inp, res):
    return abs(res["density_per_km2"] * res["area_km2"] - res["craters"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density_per_km2'])}", f"spacing {_fmt(res['spacing_km'])}", f"cumulative density {_fmt(res['cum_density'])}", f"count per thousand {_fmt(res['per_1000_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1000001)
        if c > 500:
            over += 1
    return f'100 seeded surveys: {over} with more than five hundred craters and {100 - over} at or under it.'

inputs = {'craters': 500, 'area_km2': 10000, 'min_diameter_km': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

