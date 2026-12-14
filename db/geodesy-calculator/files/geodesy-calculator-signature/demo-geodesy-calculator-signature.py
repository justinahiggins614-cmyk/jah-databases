"""Demo program for the Geodesy Calculator Database (geodesy-calculator-signature).
Run: python3 demo-geodesy-calculator-signature.py
The calculator computes from the numbers given.
"""
# geodesy-calculator-signature record 1: What A Geodesy Calculator Is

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
    v = inp.get("latitude_deg")
    if not _is_num(v) or v < -90 or v > 90:
        return {"error": "The latitude must be a number from minus ninety to ninety."}
    latitude_deg = v
    v = inp.get("longitude_deg")
    if not _is_num(v) or v < -180 or v > 180:
        return {"error": "The longitude must be a number from minus one hundred and eighty to one hundred and eighty."}
    longitude_deg = v
    v = inp.get("height_m")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The height must be a number zero or larger."}
    height_m = v

    _a = 6378137.0
    _e2 = 0.00669437999014
    _p = math.radians(latitude_deg)
    _s = math.sin(_p)
    _den = 1.0 - _e2 * _s * _s
    prime_vertical_radius_m = _a / math.sqrt(_den)
    meridional_radius_m = _a * (1.0 - _e2) / (_den * math.sqrt(_den))
    mean_radius_m = math.sqrt(meridional_radius_m * prime_vertical_radius_m)
    metres_per_degree_latitude = meridional_radius_m * math.pi / 180.0

    res = {"latitude_deg": latitude_deg, "longitude_deg": longitude_deg, "height_m": height_m}
    res["prime_vertical_radius_m"] = _r5(prime_vertical_radius_m)
    res["meridional_radius_m"] = _r5(meridional_radius_m)
    res["mean_radius_m"] = _r5(mean_radius_m)
    res["metres_per_degree_latitude"] = _r5(metres_per_degree_latitude)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("latitude " + _fmt(res["latitude_deg"]) + " degrees")
    parts.append("longitude " + _fmt(res["longitude_deg"]) + " degrees")
    parts.append("height " + _fmt(res["height_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("latitude " + _fmt(inp.get("latitude_deg")) + " degrees")
    parts.append("longitude " + _fmt(inp.get("longitude_deg")) + " degrees")
    parts.append("height " + _fmt(inp.get("height_m")) + " metres")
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
    return [f"prime vertical radius {_fmt(res['prime_vertical_radius_m'])} metres", f"meridional radius {_fmt(res['meridional_radius_m'])} metres", f"mean radius of curvature {_fmt(res['mean_radius_m'])} metres", f"metres per degree of latitude {_fmt(res['metres_per_degree_latitude'])} metres per degree"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["prime_vertical_radius_m"] > 6380000:
            over += 1
    return f"100 seeded geodetic radii: {over} with prime vertical radius over 6380000 and {100 - over} at or under it."

TABLES = {'latitude_deg': [-45, 0, 40, 51.4772], 'longitude_deg': [-73, 0, 10, 120], 'height_m': [0, 100, 1000]}

inputs = {'latitude_deg': 40, 'longitude_deg': 10, 'height_m': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

