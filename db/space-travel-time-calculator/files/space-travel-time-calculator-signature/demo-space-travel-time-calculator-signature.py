"""Demo program for the Space Travel Time Calculator Database (space-travel-time-calculator-signature).
Run: python3 demo-space-travel-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-travel-time-calculator-signature record 1: What A Space Travel Time Calculator Is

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

# Astronomy constants, identical in the Python prelude and the JS prelude
# below, and matching wave 56's general-relativity calculator (G, c,
# solar mass, Earth mass) so Schwarzschild radii agree exactly.
G_CONST = 6.67430e-11
C_LIGHT = 299792458
C_LIGHT_KMS = 299792.458
M_SUN = 1.98847e30
M_EARTH = 5.972e24
R_SUN_M = 6.9634e8
R_SUN_KM = 696340.0
R_EARTH_KM = 6371.0
AU_KM = 1.495978707e8
MPC_KM = 3.085677581e19
SIGMA = 5.670374419e-8
SEC_YEAR = 31557600.0
LIGHT_MIN_KM = 17987547.48
T_SUN_K = 5778.0


def calc_compute(inp):
    v = inp.get("distance_au")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The distance must be a number zero or larger."}
    distance_au = v
    v = inp.get("speed_km_s")
    if not _is_num(v) or v < 0.1 or v > 299792.458:
        return {"error": "The speed must be a number from one tenth to the speed of light."}
    speed_km_s = v

    distance_km = distance_au * AU_KM
    travel_time_days = distance_km / speed_km_s / 86400.0
    travel_time_years = travel_time_days / 365.25
    travel_time_hours = travel_time_days * 24.0
    distance_light_minutes = distance_km / LIGHT_MIN_KM

    res = {"distance_au": distance_au, "speed_km_s": speed_km_s}
    res["travel_time_days"] = _r5(travel_time_days)
    res["travel_time_years"] = _r5(travel_time_years)
    res["travel_time_hours"] = _r5(travel_time_hours)
    res["distance_light_minutes"] = _r5(distance_light_minutes)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_au"]) + " astronomical units")
    parts.append("speed " + _fmt(res["speed_km_s"]) + " kilometres per second")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_au")) + " astronomical units")
    parts.append("speed " + _fmt(inp.get("speed_km_s")) + " kilometres per second")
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
    return [f"travel time {_fmt(res['travel_time_days'])} days", f"travel time {_fmt(res['travel_time_years'])} years", f"travel time {_fmt(res['travel_time_hours'])} hours", f"distance {_fmt(res['distance_light_minutes'])} light minutes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["travel_time_days"] > 30:
            over += 1
    return f"100 seeded space trips: {over} with travel time over 30 and {100 - over} at or under it."

TABLES = {'distance_au': [0, 0.52, 1, 10, 100], 'speed_km_s': [10, 30, 100, 1000]}

inputs = {'distance_au': 0.52, 'speed_km_s': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

