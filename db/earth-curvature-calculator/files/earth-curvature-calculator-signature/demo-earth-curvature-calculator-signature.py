"""Demo program for the Earth Curvature Calculator Database (earth-curvature-calculator-signature).
Run: python3 demo-earth-curvature-calculator-signature.py
The calculator computes from the numbers given.
"""
# earth-curvature-calculator-signature record 1: What An Earth Curvature Calculator Is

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
    v = inp.get("distance_km")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The distance must be a number zero or larger."}
    distance_km = v
    v = inp.get("observer_height_m")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The eye height must be a number zero or larger."}
    observer_height_m = v
    v = inp.get("earth_radius_km")
    if not _is_num(v) or v < 1000 or v > 20000:
        return {"error": "The Earth radius must be a number from one thousand to twenty thousand kilometres."}
    earth_radius_km = v

    drop_m = distance_km * distance_km / (2.0 * earth_radius_km) * 1000.0
    horizon_km = math.sqrt(2.0 * earth_radius_km * (observer_height_m / 1000.0))
    bulge_m = distance_km * distance_km / (8.0 * earth_radius_km) * 1000.0
    angular_drop_deg = distance_km / earth_radius_km * 180.0 / math.pi

    res = {"distance_km": distance_km, "observer_height_m": observer_height_m, "earth_radius_km": earth_radius_km}
    res["drop_m"] = _r5(drop_m)
    res["horizon_km"] = _r5(horizon_km)
    res["bulge_m"] = _r5(bulge_m)
    res["angular_drop_deg"] = _r5(angular_drop_deg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_km"]) + " kilometres")
    parts.append("eye height " + _fmt(res["observer_height_m"]) + " metres")
    parts.append("Earth radius " + _fmt(res["earth_radius_km"]) + " kilometres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_km")) + " kilometres")
    parts.append("eye height " + _fmt(inp.get("observer_height_m")) + " metres")
    parts.append("Earth radius " + _fmt(inp.get("earth_radius_km")) + " kilometres")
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
    return [f"curvature drop {_fmt(res['drop_m'])} metres", f"horizon distance {_fmt(res['horizon_km'])} kilometres", f"middle bulge {_fmt(res['bulge_m'])} metres", f"angular drop {_fmt(res['angular_drop_deg'])} degrees"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["drop_m"] > 100:
            over += 1
    return f"100 seeded earth curvature drops: {over} with curvature drop over 100 and {100 - over} at or under it."

TABLES = {'distance_km': [0, 1, 10, 50, 100, 500], 'observer_height_m': [0, 1.7, 10, 100], 'earth_radius_km': [6371, 6378, 6400]}

inputs = {'distance_km': 100, 'observer_height_m': 1.7, 'earth_radius_km': 6371}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

