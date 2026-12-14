"""Demo program for the GPS Calculator Database (gps-calculator-signature).
Run: python3 demo-gps-calculator-signature.py
The calculator computes from the numbers given.
"""
# gps-calculator-signature record 1: What A GPS Calculator Is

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
    v = inp.get("latitude")
    if not _is_num(v) or v < -90 or v > 90:
        return {"error": "The latitude must be a number from minus ninety to ninety."}
    latitude = v
    v = inp.get("longitude")
    if not _is_num(v) or v < -180 or v > 180:
        return {"error": "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    longitude = v
    v = inp.get("altitude_m")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The altitude must be a number zero or larger."}
    altitude_m = v
    v = inp.get("satellites")
    if not _is_whole(v) or v < 0 or v > 32:
        return {"error": "The satellite count must be a whole number from zero to thirty-two."}
    satellites = int(v)

    _a = 6378137.0
    _e2 = 0.00669437999014
    _p = math.radians(latitude)
    _l = math.radians(longitude)
    _s = math.sin(_p)
    _n = _a / math.sqrt(1.0 - _e2 * _s * _s)
    ecef_x_m = (_n + altitude_m) * math.cos(_p) * math.cos(_l)
    ecef_y_m = (_n + altitude_m) * math.cos(_p) * math.sin(_l)
    ecef_z_m = (_n * (1.0 - _e2) + altitude_m) * _s
    distance_from_centre_m = math.sqrt(ecef_x_m * ecef_x_m + ecef_y_m * ecef_y_m + ecef_z_m * ecef_z_m)

    res = {"latitude": latitude, "longitude": longitude, "altitude_m": altitude_m, "satellites": satellites}
    res["ecef_x_m"] = _r5(ecef_x_m)
    res["ecef_y_m"] = _r5(ecef_y_m)
    res["ecef_z_m"] = _r5(ecef_z_m)
    res["distance_from_centre_m"] = _r5(distance_from_centre_m)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("latitude " + _fmt(res["latitude"]) + " degrees")
    parts.append("longitude " + _fmt(res["longitude"]) + " degrees")
    parts.append("altitude " + _fmt(res["altitude_m"]) + " metres")
    parts.append("satellites in view " + _fmt(res["satellites"]) + " satellites")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("latitude " + _fmt(inp.get("latitude")) + " degrees")
    parts.append("longitude " + _fmt(inp.get("longitude")) + " degrees")
    parts.append("altitude " + _fmt(inp.get("altitude_m")) + " metres")
    parts.append("satellites in view " + _fmt(inp.get("satellites")) + " satellites")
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
    return [f"earth-centred X {_fmt(res['ecef_x_m'])} metres", f"earth-centred Y {_fmt(res['ecef_y_m'])} metres", f"earth-centred Z {_fmt(res['ecef_z_m'])} metres", f"distance from the centre {_fmt(res['distance_from_centre_m'])} metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["ecef_x_m"] > 6000000:
            over += 1
    return f"100 seeded gps positions: {over} with earth-centred X over 6000000 and {100 - over} at or under it."

TABLES = {'latitude': [-45, 0, 40, 51], 'longitude': [-73, 0, 10, 120], 'altitude_m': [0, 100, 1000], 'satellites': [4, 8, 12]}

inputs = {'latitude': 40, 'longitude': -74, 'altitude_m': 100, 'satellites': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

