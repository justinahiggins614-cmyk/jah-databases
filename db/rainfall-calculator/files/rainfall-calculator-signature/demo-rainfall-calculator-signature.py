"""Demo program for the Rainfall Calculator Database (rainfall-calculator-signature).
Run: python3 demo-rainfall-calculator-signature.py
The calculator computes from the numbers given.
"""
# rainfall-calculator-signature record 1: What A Rainfall Calculator Is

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
    v = inp.get("rainfall_mm")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The rainfall depth must be a number zero or larger."}
    rainfall_mm = v
    v = inp.get("area_m2")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The area must be a number zero or larger."}
    area_m2 = v
    v = inp.get("duration_h")
    if not _is_num(v) or v < 0.1 or v > 720:
        return {"error": "The hours of rain must be a number from one tenth of an hour to seven hundred and twenty hours."}
    duration_h = v
    v = inp.get("runoff_coefficient_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The share that runs off must be a number from zero to one hundred."}
    runoff_coefficient_percent = v

    volume_litres = rainfall_mm * area_m2
    volume_m3 = volume_litres / 1000.0
    intensity_mm_per_h = rainfall_mm / duration_h
    runoff_litres = volume_litres * (runoff_coefficient_percent / 100.0)

    res = {"rainfall_mm": rainfall_mm, "area_m2": area_m2, "duration_h": duration_h, "runoff_coefficient_percent": runoff_coefficient_percent}
    res["volume_litres"] = _r5(volume_litres)
    res["volume_m3"] = _r5(volume_m3)
    res["intensity_mm_per_h"] = _r5(intensity_mm_per_h)
    res["runoff_litres"] = _r5(runoff_litres)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("rainfall depth " + _fmt(res["rainfall_mm"]) + " millimetres")
    parts.append("area " + _fmt(res["area_m2"]) + " square metres")
    parts.append("hours of rain " + _fmt(res["duration_h"]) + " hours")
    parts.append("share that runs off " + _fmt(res["runoff_coefficient_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("rainfall depth " + _fmt(inp.get("rainfall_mm")) + " millimetres")
    parts.append("area " + _fmt(inp.get("area_m2")) + " square metres")
    parts.append("hours of rain " + _fmt(inp.get("duration_h")) + " hours")
    parts.append("share that runs off " + _fmt(inp.get("runoff_coefficient_percent")) + " percent")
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
    return [f"volume {_fmt(res['volume_litres'])} litres", f"volume {_fmt(res['volume_m3'])} cubic metres", f"intensity {_fmt(res['intensity_mm_per_h'])} millimetres per hour", f"runoff {_fmt(res['runoff_litres'])} litres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["volume_litres"] > 1000:
            over += 1
    return f"100 seeded rainfall volumes: {over} with volume over 1000 and {100 - over} at or under it."

TABLES = {'rainfall_mm': [0, 5, 10, 25, 50], 'area_m2': [10, 50, 100, 500], 'duration_h': [0.5, 1, 2, 6, 24], 'runoff_coefficient_percent': [0, 40, 80, 100]}

inputs = {'rainfall_mm': 25, 'area_m2': 100, 'duration_h': 2, 'runoff_coefficient_percent': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

