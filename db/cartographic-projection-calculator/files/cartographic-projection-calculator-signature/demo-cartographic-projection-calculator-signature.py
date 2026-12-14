"""Demo program for the Cartographic Projection Calculator Database (cartographic-projection-calculator-signature).
Run: python3 demo-cartographic-projection-calculator-signature.py
The calculator computes from the numbers given.
"""
# cartographic-projection-calculator-signature record 1: What A Cartographic Projection Calculator Is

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
    lon = inp.get("longitude")
    R = inp.get("radius")
    if not _is_num(lat) or lat < -89 or lat > 89:
        return {"error": "The latitude must be a number from minus eighty-nine to eighty-nine."}
    if not _is_num(lon) or lon < -180 or lon > 180:
        return {"error": "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    if not _is_num(R) or R < 1000 or R > 10000:
        return {"error": "The radius must be a number from one thousand to ten thousand."}
    la = math.radians(lat)
    lo = math.radians(lon)
    x = _r5(R * lo)
    y = _r5(R * math.log(math.tan(math.pi / 4 + la / 2)))
    k = _r5(1 / math.cos(la))
    area = _r5(k * k)
    return {"latitude": lat, "longitude": lon, "radius": R,
            "easting": x, "northing": y, "scale_factor": k, "area_distortion": area}
def _inputs_phrase(inp):
    return f"a place at latitude {_fmt(inp.get('latitude'))} and longitude {_fmt(inp.get('longitude'))} on a globe of radius {_fmt(inp.get('radius'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The easting is the radius times the longitude in radians, which is {_fmt(res['easting'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The easting is the radius times the longitude in radians, which is {_fmt(res['easting'])}." , f"The northing is the radius times the log of the tangent of a quarter turn plus half the latitude, which is {_fmt(res['northing'])}." , f"The scale factor is one over the cosine of the latitude, which is {_fmt(res['scale_factor'])}." ]
def alt_line(inp, res):
    return f"Check the area distortion the other way: the scale factor squared is {_fmt(_r5(res['scale_factor'] * res['scale_factor']))}, which is the area distortion." 
def alt_agrees(inp, res):
    return abs(res["area_distortion"] - _r5(res["scale_factor"] * res["scale_factor"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"easting {_fmt(res['easting'])}", f"northing {_fmt(res['northing'])}", f"scale factor {_fmt(res['scale_factor'])}", f"area distortion {_fmt(res['area_distortion'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lat = rng.randrange(-8900, 8901) / 100
        if 1 / math.cos(math.radians(lat)) > 1:
            over += 1
    return f'100 seeded places: {over} stretch past unit scale and {100 - over} sit at unit scale.'

inputs = {'latitude': 0, 'longitude': 10, 'radius': 4000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

