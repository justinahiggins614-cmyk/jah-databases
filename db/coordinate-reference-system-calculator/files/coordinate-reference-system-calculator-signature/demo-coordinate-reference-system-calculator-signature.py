"""Demo program for the Coordinate Reference System Calculator Database (coordinate-reference-system-calculator-signature).
Run: python3 demo-coordinate-reference-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# coordinate-reference-system-calculator-signature record 1: What A Coordinate Reference System Calculator Is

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
    h = inp.get("height")
    if not _is_num(lat) or lat < -90 or lat > 90:
        return {"error": "The latitude must be a number from minus ninety to ninety."}
    if not _is_num(lon) or lon < -180 or lon > 180:
        return {"error": "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    if not _is_num(h) or h < -1000 or h > 100000:
        return {"error": "The height must be a number from minus one thousand to one hundred thousand."}
    a = 6378137
    e2 = 0.00669438
    la = math.radians(lat)
    lo = math.radians(lon)
    N = _r5(a / math.sqrt(1 - e2 * math.sin(la) ** 2))
    X = _r5((N + h) * math.cos(la) * math.cos(lo))
    Y = _r5((N + h) * math.cos(la) * math.sin(lo))
    Z = _r5((N * (1 - e2) + h) * math.sin(la))
    return {"latitude": lat, "longitude": lon, "height": h,
            "x_coord": X, "y_coord": Y, "z_coord": Z, "prime_vertical": N}
def _inputs_phrase(inp):
    return f"a place at latitude {_fmt(inp.get('latitude'))} and longitude {_fmt(inp.get('longitude'))} with height {_fmt(inp.get('height'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The prime vertical radius is the semi-major axis over the root of one less the eccentricity squared times the sine of the latitude squared, which is {_fmt(res['prime_vertical'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The prime vertical radius is the semi-major axis over the root of one less the eccentricity squared times the sine of the latitude squared, which is {_fmt(res['prime_vertical'])}." , f"The first coordinate is the prime vertical radius plus the height times the cosine of the latitude times the cosine of the longitude, which is {_fmt(res['x_coord'])}." , f"The third coordinate is the prime vertical radius times one less the eccentricity squared plus the height times the sine of the latitude, which is {_fmt(res['z_coord'])}." ]
def alt_line(inp, res):
    return f"Check the prime vertical radius the other way: the semi-major axis over the root of one less the eccentricity squared times the sine of the latitude squared is {_fmt(_r5(6378137 / math.sqrt(1 - 0.00669438 * math.sin(math.radians(res['latitude'])) ** 2)))}, which is the prime vertical radius." 
def alt_agrees(inp, res):
    return abs(res["prime_vertical"] - _r5(6378137 / math.sqrt(1 - 0.00669438 * math.sin(math.radians(res["latitude"])) ** 2))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first coordinate {_fmt(res['x_coord'])}", f"second coordinate {_fmt(res['y_coord'])}", f"third coordinate {_fmt(res['z_coord'])}", f"prime vertical radius {_fmt(res['prime_vertical'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lon = rng.randrange(-18000, 18001) / 100
        if math.cos(math.radians(lon)) > 0:
            over += 1
    return f'100 seeded places: {over} sit in the eastern half and {100 - over} sit in the western half.'

inputs = {'latitude': 0, 'longitude': 10, 'height': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

