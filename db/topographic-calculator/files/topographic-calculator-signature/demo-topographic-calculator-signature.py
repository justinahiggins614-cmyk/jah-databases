"""Demo program for the Topographic Calculator Database (topographic-calculator-signature).
Run: python3 demo-topographic-calculator-signature.py
The calculator computes from the numbers given.
"""
# topographic-calculator-signature record 1: What A Topographic Calculator Is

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
    v = inp.get("elevation_start_m")
    if not _is_num(v) or v < -1000 or v > 10000:
        return {"error": "The starting elevation must be a number from minus one thousand to ten thousand metres."}
    elevation_start_m = v
    v = inp.get("elevation_end_m")
    if not _is_num(v) or v < -1000 or v > 10000:
        return {"error": "The ending elevation must be a number from minus one thousand to ten thousand metres."}
    elevation_end_m = v
    v = inp.get("horizontal_distance_m")
    if not _is_num(v) or v < 0.1 or v > 100000:
        return {"error": "The horizontal distance must be a number from one tenth of a metre to one hundred thousand metres."}
    horizontal_distance_m = v

    rise_m = elevation_end_m - elevation_start_m
    slope_percent = rise_m / horizontal_distance_m * 100.0
    slope_degrees = math.degrees(math.atan(rise_m / horizontal_distance_m))
    rise_per_km = rise_m / horizontal_distance_m * 1000.0

    res = {"elevation_start_m": elevation_start_m, "elevation_end_m": elevation_end_m, "horizontal_distance_m": horizontal_distance_m}
    res["rise_m"] = _r5(rise_m)
    res["slope_percent"] = _r5(slope_percent)
    res["slope_degrees"] = _r5(slope_degrees)
    res["rise_per_km"] = _r5(rise_per_km)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("starting elevation " + _fmt(res["elevation_start_m"]) + " metres")
    parts.append("ending elevation " + _fmt(res["elevation_end_m"]) + " metres")
    parts.append("horizontal distance " + _fmt(res["horizontal_distance_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("starting elevation " + _fmt(inp.get("elevation_start_m")) + " metres")
    parts.append("ending elevation " + _fmt(inp.get("elevation_end_m")) + " metres")
    parts.append("horizontal distance " + _fmt(inp.get("horizontal_distance_m")) + " metres")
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
    return [f"rise {_fmt(res['rise_m'])} metres", f"slope {_fmt(res['slope_percent'])} percent", f"slope angle {_fmt(res['slope_degrees'])} degrees", f"rise per kilometre {_fmt(res['rise_per_km'])} metres per kilometre"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["rise_m"] > 25:
            over += 1
    return f"100 seeded topographic slopes: {over} with rise over 25 and {100 - over} at or under it."

TABLES = {'elevation_start_m': [0, 100, 500], 'elevation_end_m': [0, 150, 600], 'horizontal_distance_m': [10, 100, 500, 1000]}

inputs = {'elevation_start_m': 100, 'elevation_end_m': 150, 'horizontal_distance_m': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

