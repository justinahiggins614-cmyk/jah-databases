"""Demo program for the Surveying Calculator Database (surveying-calculator-signature).
Run: python3 demo-surveying-calculator-signature.py
The calculator computes from the numbers given.
"""
# surveying-calculator-signature record 1: What A Surveying Calculator Is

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
    v = inp.get("distance_m")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The distance must be a number zero or larger."}
    distance_m = v
    v = inp.get("azimuth_deg")
    if not _is_num(v) or v < 0 or v > 360:
        return {"error": "The azimuth must be a number from zero to three hundred and sixty."}
    azimuth_deg = v
    v = inp.get("start_easting_m")
    if not _is_num(v) or v < -100000 or v > 100000:
        return {"error": "The starting easting must be a number in range."}
    start_easting_m = v
    v = inp.get("start_northing_m")
    if not _is_num(v) or v < -100000 or v > 100000:
        return {"error": "The starting northing must be a number in range."}
    start_northing_m = v

    delta_easting_m = distance_m * math.sin(math.radians(azimuth_deg))
    delta_northing_m = distance_m * math.cos(math.radians(azimuth_deg))
    end_easting_m = start_easting_m + delta_easting_m
    end_northing_m = start_northing_m + delta_northing_m

    res = {"distance_m": distance_m, "azimuth_deg": azimuth_deg, "start_easting_m": start_easting_m, "start_northing_m": start_northing_m}
    res["delta_easting_m"] = _r5(delta_easting_m)
    res["delta_northing_m"] = _r5(delta_northing_m)
    res["end_easting_m"] = _r5(end_easting_m)
    res["end_northing_m"] = _r5(end_northing_m)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_m"]) + " metres")
    parts.append("azimuth " + _fmt(res["azimuth_deg"]) + " degrees")
    parts.append("starting easting " + _fmt(res["start_easting_m"]) + " metres")
    parts.append("starting northing " + _fmt(res["start_northing_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_m")) + " metres")
    parts.append("azimuth " + _fmt(inp.get("azimuth_deg")) + " degrees")
    parts.append("starting easting " + _fmt(inp.get("start_easting_m")) + " metres")
    parts.append("starting northing " + _fmt(inp.get("start_northing_m")) + " metres")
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
    return [f"easting change {_fmt(res['delta_easting_m'])} metres", f"northing change {_fmt(res['delta_northing_m'])} metres", f"ending easting {_fmt(res['end_easting_m'])} metres", f"ending northing {_fmt(res['end_northing_m'])} metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["delta_easting_m"] > 50:
            over += 1
    return f"100 seeded surveying traverses: {over} with easting change over 50 and {100 - over} at or under it."

TABLES = {'distance_m': [10, 50, 100, 500], 'azimuth_deg': [0, 45, 90, 180, 270], 'start_easting_m': [0, 500, 1000], 'start_northing_m': [0, 500, 1000]}

inputs = {'distance_m': 100, 'azimuth_deg': 45, 'start_easting_m': 500, 'start_northing_m': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

