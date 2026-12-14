"""Demo program for the Biomedical Engineering Calculator Database (biomedical-engineering-calculator-signature).
Run: python3 demo-biomedical-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# biomedical-engineering-calculator-signature record 1: What A Biomedical Engineering Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


_TABS = {'heart_rate_bpm': [50, 60, 70, 80, 100], 'stroke_volume_ml': [50, 60, 70, 80, 100]}
def calc_compute(inp):
    heart_rate_bpm = inp.get("heart_rate_bpm")
    stroke_volume_ml = inp.get("stroke_volume_ml")
    if not _is_whole(heart_rate_bpm) or heart_rate_bpm < 1 or heart_rate_bpm > 300:
        return {"error": "The heart rate must be a whole number from one to three hundred."}
    if not _is_num(stroke_volume_ml) or stroke_volume_ml < 0:
        return {"error": "The stroke volume must be a number of zero or more."}
    _co = heart_rate_bpm * stroke_volume_ml / 1000.0
    _beats = heart_rate_bpm * 1440
    _svl = stroke_volume_ml / 1000.0
    return {"heart_rate_bpm": int(heart_rate_bpm), "stroke_volume_ml": stroke_volume_ml, "cardiac_output_L_per_min": _r5(_co), "beats_per_day": _r5(_beats), "stroke_volume_L": _r5(_svl)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("heart rate " + _fmt(res["heart_rate_bpm"]) + " beats per minute".rstrip())
    parts.append("stroke volume " + _fmt(res["stroke_volume_ml"]) + " millilitres".rstrip())
    head = "A " + "biomedical engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the cardiac output " + _fmt(res["cardiac_output_L_per_min"]) + (" litres per minute" if "litres per minute" else ""))
    _parts.append("the beats per day " + _fmt(res["beats_per_day"]) + (" beats" if "beats" else ""))
    _parts.append("the stroke volume " + _fmt(res["stroke_volume_L"]) + (" litres" if "litres" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("heart rate " + _fmt(inp.get("heart_rate_bpm")) + " beats per minute".rstrip())
    parts.append("stroke volume " + _fmt(inp.get("stroke_volume_ml")) + " millilitres".rstrip())
    head = "A " + "biomedical engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The cardiac output is 70 times 70 over 1000, which is 4.9 litres per minute.", "The beats in a day are 70 times 1440, which is 100800 beats.", "The stroke volume in litres is 70 over 1000, which is 0.07 litres.", "Each step uses the same two numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The cardiac output times one thousand over the heart rate is " + _fmt(res["cardiac_output_L_per_min"] * 1000.0 / res["heart_rate_bpm"]) + " millilitres, the same stroke volume."

def alt_agrees(inp, res):
    return abs((res["cardiac_output_L_per_min"] * 1000.0 / res["heart_rate_bpm"]) - res["stroke_volume_ml"]) <= 0.0001 * max(1.0, abs(res["stroke_volume_ml"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"cardiac output {_fmt(res['cardiac_output_L_per_min'])} litres per minute").rstrip(), (f"beats per day {_fmt(res['beats_per_day'])} beats").rstrip(), (f"stroke volume {_fmt(res['stroke_volume_L'])} litres").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "heart_rate_bpm": rng.choice(_TABS["heart_rate_bpm"]),
            "stroke_volume_ml": rng.choice(_TABS["stroke_volume_ml"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["cardiac_output_L_per_min"] > 5:
            over += 1
    return f"100 seeded biomedical engineering calculators: {over} with cardiac output over {_fmt(5)} and {100 - over} at or under it."

inputs = {'heart_rate_bpm': 70, 'stroke_volume_ml': 70}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

