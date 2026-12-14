"""Demo program for the Map Projection Distortion Calculator Database (map-projection-distortion-calculator-signature).
Run: python3 demo-map-projection-distortion-calculator-signature.py
The calculator computes from the numbers given.
"""
# map-projection-distortion-calculator-signature record 1: What A Map Projection Distortion Calculator Is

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
    lat = inp.get("latitude")
    s = inp.get("map_scale")
    if not _is_num(lat) or lat < -89 or lat > 89:
        return {"error": "The latitude must be a number from minus eighty-nine to eighty-nine."}
    if not _is_num(s) or s <= 0 or s > 100:
        return {"error": "The map scale must be a number greater than zero and no more than one hundred."}
    rad = math.radians(lat)
    k = _r5(1 / math.cos(rad))
    area = _r5(k * k)
    ang = 0
    scale = _r5(s * k)
    return {"latitude": lat, "map_scale": s,
            "scale_factor": k, "area_factor": area, "angular_distortion": ang, "local_scale": scale}
def _inputs_phrase(inp):
    return f"a map at latitude {_fmt(inp.get('latitude'))} with a scale of {_fmt(inp.get('map_scale'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scale factor is one over the cosine of the latitude, which is {_fmt(res['scale_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scale factor is one over the cosine of the latitude, which is {_fmt(res['scale_factor'])}." , f"The area factor is the scale factor squared, which is {_fmt(res['area_factor'])}." , f"The local scale is the map scale times the scale factor, which is {_fmt(res['local_scale'])}." ]
def alt_line(inp, res):
    return f"Check the area factor the other way: the scale factor squared is {_fmt(_r5(res['scale_factor'] * res['scale_factor']))}, which is the area factor." 
def alt_agrees(inp, res):
    return abs(res["area_factor"] - _r5(res["scale_factor"] * res["scale_factor"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scale factor {_fmt(res['scale_factor'])}", f"area factor {_fmt(res['area_factor'])}", f"angular distortion {_fmt(res['angular_distortion'])}", f"local scale {_fmt(res['local_scale'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lat = rng.randrange(-8900, 8901) / 100
        if 1 / math.cos(math.radians(lat)) > 2:
            over += 1
    return f'100 seeded latitudes: {over} stretch more than two and {100 - over} stretch two or less.'

inputs = {'latitude': 30, 'map_scale': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

