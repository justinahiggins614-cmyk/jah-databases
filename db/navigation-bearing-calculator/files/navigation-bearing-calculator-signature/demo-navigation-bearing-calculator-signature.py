"""Demo program for the Navigation Bearing Calculator Database (navigation-bearing-calculator-signature).
Run: python3 demo-navigation-bearing-calculator-signature.py
The calculator computes from the numbers given.
"""
# navigation-bearing-calculator-signature record 1: What A Navigation Bearing Calculator Is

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
    lat1 = inp.get("latitude_1")
    lon1 = inp.get("longitude_1")
    lat2 = inp.get("latitude_2")
    lon2 = inp.get("longitude_2")
    if not _is_num(lat1) or lat1 < -90 or lat1 > 90:
        return {"error": "The first latitude must be a number from minus ninety to ninety."}
    if not _is_num(lon1) or lon1 < -180 or lon1 > 180:
        return {"error": "The first longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    if not _is_num(lat2) or lat2 < -90 or lat2 > 90:
        return {"error": "The second latitude must be a number from minus ninety to ninety."}
    if not _is_num(lon2) or lon2 < -180 or lon2 > 180:
        return {"error": "The second longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    p1 = math.radians(lat1)
    p2 = math.radians(lat2)
    dl = math.radians(lon2 - lon1)
    cosang = math.sin(p1) * math.sin(p2) + math.cos(p1) * math.cos(p2) * math.cos(dl)
    cosang = min(1.0, max(-1.0, cosang))
    angle = _r5(math.acos(cosang))
    dist = _r5(6371 * angle)
    dist_nm = _r5(dist / 1.852)
    y = math.sin(dl) * math.cos(p2)
    x = math.cos(p1) * math.sin(p2) - math.sin(p1) * math.cos(p2) * math.cos(dl)
    bearing = _r5((math.degrees(math.atan2(y, x)) + 360) % 360)
    dlat = _r5(lat2 - lat1)
    dlon = _r5(lon2 - lon1)
    return {"latitude_1": _r5(lat1), "longitude_1": _r5(lon1),
            "latitude_2": _r5(lat2), "longitude_2": _r5(lon2),
            "central_angle_rad": angle, "distance_km": dist,
            "distance_nm": dist_nm, "bearing_degrees": bearing,
            "latitude_change": dlat, "longitude_change": dlon}

def _inputs_phrase(inp):
    return (f"from {_fmt(inp.get('latitude_1'))} degrees latitude, "
            f"{_fmt(inp.get('longitude_1'))} degrees longitude to "
            f"{_fmt(inp.get('latitude_2'))} degrees latitude, "
            f"{_fmt(inp.get('longitude_2'))} degrees longitude")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The distance between the two points is {_fmt(res['distance_km'])} "
            f"kilometres, and the initial bearing is {_fmt(res['bearing_degrees'])} degrees.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The latitude change is {_fmt(inp.get('latitude_2'))} minus {_fmt(inp.get('latitude_1'))}, which is {_fmt(res['latitude_change'])} degrees.",
            f"The longitude change is {_fmt(inp.get('longitude_2'))} minus {_fmt(inp.get('longitude_1'))}, which is {_fmt(res['longitude_change'])} degrees.",
            f"The distance is {_fmt(res['distance_km'])} kilometres and the bearing is {_fmt(res['bearing_degrees'])} degrees."]

def alt_line(inp, res):
    return (f"Work the distance in nautical miles: {_fmt(res['distance_km'])} kilometres "
            f"over one point eight five two is {_fmt(res['distance_nm'])} nautical miles.")

def alt_agrees(inp, res):
    return _r5(res["distance_km"] / 1.852) == res["distance_nm"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"central angle {_fmt(res['central_angle_rad'])} radians",
            f"distance {_fmt(res['distance_km'])} kilometres",
            f"distance {_fmt(res['distance_nm'])} nautical miles",
            f"bearing {_fmt(res['bearing_degrees'])} degrees"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lat1 = rng.randrange(-6000, 6001) / 100.0
        lon1 = rng.randrange(-12000, 12001) / 100.0
        lat2 = rng.randrange(-6000, 6001) / 100.0
        lon2 = rng.randrange(-12000, 12001) / 100.0
        p1 = math.radians(lat1)
        p2 = math.radians(lat2)
        dl = math.radians(lon2 - lon1)
        cosang = math.sin(p1) * math.sin(p2) + math.cos(p1) * math.cos(p2) * math.cos(dl)
        cosang = min(1.0, max(-1.0, cosang))
        angle = _r5(math.acos(cosang))
        dist = _r5(6371 * angle)
        if dist > 5000:
            over += 1
    return f"100 seeded bearings: {over} with a distance over five thousand kilometres and {100 - over} at or under it."

inputs = {'latitude_1': 0, 'longitude_1': 0, 'latitude_2': 0, 'longitude_2': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

