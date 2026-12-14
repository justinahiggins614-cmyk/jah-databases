"""Demo program for the Geodesic Distance Calculator Database (geodesic-distance-calculator-signature).
Run: python3 demo-geodesic-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# geodesic-distance-calculator-signature record 1: What A Geodesic Distance Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("lat1")
    if not _is_num(v) or v < -90 or v > 90:
        return {"error": "The first latitude must be a number from minus ninety to ninety."}
    lat1 = v
    v = inp.get("lon1")
    if not _is_num(v) or v < -180 or v > 180:
        return {"error": "The first longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    lon1 = v
    v = inp.get("lat2")
    if not _is_num(v) or v < -90 or v > 90:
        return {"error": "The second latitude must be a number from minus ninety to ninety."}
    lat2 = v
    v = inp.get("lon2")
    if not _is_num(v) or v < -180 or v > 180:
        return {"error": "The second longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    lon2 = v

    _p1 = math.radians(lat1)
    _p2 = math.radians(lat2)
    _dp = math.radians(lat2 - lat1)
    _dl = math.radians(lon2 - lon1)
    _a = math.sin(_dp / 2.0) * math.sin(_dp / 2.0) + math.cos(_p1) * math.cos(_p2) * math.sin(_dl / 2.0) * math.sin(_dl / 2.0)
    _c = 2.0 * math.asin(math.sqrt(_a))
    distance_km = 6371.0 * _c
    distance_m = distance_km * 1000.0
    distance_miles = distance_km * 0.621371
    _y = math.sin(_dl) * math.cos(_p2)
    _x = math.cos(_p1) * math.sin(_p2) - math.sin(_p1) * math.cos(_p2) * math.cos(_dl)
    bearing_degrees = (math.degrees(math.atan2(_y, _x)) + 360.0) % 360.0

    res = {"lat1": lat1, "lon1": lon1, "lat2": lat2, "lon2": lon2}
    res["distance_km"] = _r5(distance_km)
    res["distance_m"] = _r5(distance_m)
    res["distance_miles"] = _r5(distance_miles)
    res["bearing_degrees"] = _r5(bearing_degrees)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("first latitude " + _fmt(res["lat1"]) + " degrees")
    parts.append("first longitude " + _fmt(res["lon1"]) + " degrees")
    parts.append("second latitude " + _fmt(res["lat2"]) + " degrees")
    parts.append("second longitude " + _fmt(res["lon2"]) + " degrees")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("first latitude " + _fmt(inp.get("lat1")) + " degrees")
    parts.append("first longitude " + _fmt(inp.get("lon1")) + " degrees")
    parts.append("second latitude " + _fmt(inp.get("lat2")) + " degrees")
    parts.append("second longitude " + _fmt(inp.get("lon2")) + " degrees")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"distance {_fmt(res['distance_km'])} kilometres", f"distance {_fmt(res['distance_m'])} metres", f"distance {_fmt(res['distance_miles'])} miles", f"initial bearing {_fmt(res['bearing_degrees'])} degrees"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["distance_km"] > 100:
            over += 1
    return f"100 seeded geodesic distances: {over} with distance over 100 and {100 - over} at or under it."

TABLES = {'lat1': [-45, 0, 30, 51], 'lon1': [-73, 0, 10, 120], 'lat2': [-45, 0, 30, 51], 'lon2': [-73, 0, 10, 120]}

inputs = {'lat1': 0, 'lon1': 0, 'lat2': 0, 'lon2': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

