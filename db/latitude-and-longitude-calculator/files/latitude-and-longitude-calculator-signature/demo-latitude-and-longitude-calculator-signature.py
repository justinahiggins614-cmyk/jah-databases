"""Demo program for the Latitude and Longitude Calculator Database (latitude-and-longitude-calculator-signature).
Run: python3 demo-latitude-and-longitude-calculator-signature.py
The calculator computes from the numbers given.
"""
# latitude-and-longitude-calculator-signature record 1: What A Latitude and Longitude Calculator Is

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

    lat_degrees = int(latitude)
    lat_minutes = int((abs(latitude) - abs(lat_degrees)) * 60.0)
    lat_seconds = ((abs(latitude) - abs(lat_degrees)) * 60.0 - lat_minutes) * 60.0
    lon_degrees = int(longitude)
    lon_minutes = int((abs(longitude) - abs(lon_degrees)) * 60.0)
    lon_seconds = ((abs(longitude) - abs(lon_degrees)) * 60.0 - lon_minutes) * 60.0

    res = {"latitude": latitude, "longitude": longitude}
    res["lat_degrees"] = _r5(lat_degrees)
    res["lat_minutes"] = _r5(lat_minutes)
    res["lat_seconds"] = _r5(lat_seconds)
    res["lon_degrees"] = _r5(lon_degrees)
    res["lon_minutes"] = _r5(lon_minutes)
    res["lon_seconds"] = _r5(lon_seconds)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("latitude " + _fmt(res["latitude"]) + " decimal degrees")
    parts.append("longitude " + _fmt(res["longitude"]) + " decimal degrees")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("latitude " + _fmt(inp.get("latitude")) + " decimal degrees")
    parts.append("longitude " + _fmt(inp.get("longitude")) + " decimal degrees")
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
    return [f"latitude degrees {_fmt(res['lat_degrees'])} degrees", f"latitude minutes {_fmt(res['lat_minutes'])} minutes of arc", f"latitude seconds {_fmt(res['lat_seconds'])} seconds of arc", f"longitude degrees {_fmt(res['lon_degrees'])} degrees", f"longitude minutes {_fmt(res['lon_minutes'])} minutes of arc", f"longitude seconds {_fmt(res['lon_seconds'])} seconds of arc"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["lat_degrees"] > 30:
            over += 1
    return f"100 seeded latitude and longitude pairs: {over} with latitude degrees over 30 and {100 - over} at or under it."

TABLES = {'latitude': [0, 12.5, 40.7484, -33.8688], 'longitude': [0, 2.3522, 139.767, -73.9857]}

inputs = {'latitude': 40.7484, 'longitude': -73.9857}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

