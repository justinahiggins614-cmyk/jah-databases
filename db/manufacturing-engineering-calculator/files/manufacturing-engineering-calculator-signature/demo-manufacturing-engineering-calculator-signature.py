"""Demo program for the Manufacturing Engineering Calculator Database (manufacturing-engineering-calculator-signature).
Run: python3 demo-manufacturing-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# manufacturing-engineering-calculator-signature record 1: What A Manufacturing Engineering Calculator Is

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


_TABS = {'diameter_mm': [25, 50, 80, 100], 'spindle_rpm': [500, 800, 1000, 1500], 'feed_per_rev_mm': [0.1, 0.15, 0.2, 0.3], 'length_mm': [50, 100, 200]}
def calc_compute(inp):
    diameter_mm = inp.get("diameter_mm")
    spindle_rpm = inp.get("spindle_rpm")
    feed_per_rev_mm = inp.get("feed_per_rev_mm")
    length_mm = inp.get("length_mm")
    if not _is_num(diameter_mm) or diameter_mm <= 0:
        return {"error": "The diameter must be a number larger than zero."}
    if not _is_num(spindle_rpm) or spindle_rpm <= 0:
        return {"error": "The spindle speed must be a number larger than zero."}
    if not _is_num(feed_per_rev_mm) or feed_per_rev_mm <= 0:
        return {"error": "The feed per turn must be a number larger than zero."}
    if not _is_num(length_mm) or length_mm < 0:
        return {"error": "The length must be a number of zero or more."}
    _v = math.pi * diameter_mm * spindle_rpm / 1000.0
    _fr = feed_per_rev_mm * spindle_rpm
    _t = length_mm / _fr
    return {"diameter_mm": diameter_mm, "spindle_rpm": spindle_rpm, "feed_per_rev_mm": feed_per_rev_mm, "length_mm": length_mm, "cutting_speed_m_per_min": _r5(_v), "feed_rate_mm_per_min": _r5(_fr), "machining_time_min": _r5(_t)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("diameter " + _fmt(res["diameter_mm"]) + " millimetres".rstrip())
    parts.append("spindle speed " + _fmt(res["spindle_rpm"]) + " revolutions per minute".rstrip())
    parts.append("feed per turn " + _fmt(res["feed_per_rev_mm"]) + " millimetres".rstrip())
    parts.append("length " + _fmt(res["length_mm"]) + " millimetres".rstrip())
    head = "A " + "manufacturing engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the cutting speed " + _fmt(res["cutting_speed_m_per_min"]) + (" metres per minute" if "metres per minute" else ""))
    _parts.append("the feed rate " + _fmt(res["feed_rate_mm_per_min"]) + (" millimetres per minute" if "millimetres per minute" else ""))
    _parts.append("the machining time " + _fmt(res["machining_time_min"]) + (" minutes" if "minutes" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("diameter " + _fmt(inp.get("diameter_mm")) + " millimetres".rstrip())
    parts.append("spindle speed " + _fmt(inp.get("spindle_rpm")) + " revolutions per minute".rstrip())
    parts.append("feed per turn " + _fmt(inp.get("feed_per_rev_mm")) + " millimetres".rstrip())
    parts.append("length " + _fmt(inp.get("length_mm")) + " millimetres".rstrip())
    head = "A " + "manufacturing engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The cutting speed is pi times 50 times 1000 over 1000, which is 157.07963 metres per minute.", "The feed rate is 0.2 times 1000, which is 200 millimetres per minute.", "The machining time is 100 over 200, which is 0.5 minutes.", "Each step uses the same four numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The machining time times the feed rate is " + _fmt(res["machining_time_min"] * res["feed_rate_mm_per_min"]) + " millimetres, the same length."

def alt_agrees(inp, res):
    return abs((res["machining_time_min"] * res["feed_rate_mm_per_min"]) - res["length_mm"]) <= 0.0001 * max(1.0, abs(res["length_mm"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"cutting speed {_fmt(res['cutting_speed_m_per_min'])} metres per minute").rstrip(), (f"feed rate {_fmt(res['feed_rate_mm_per_min'])} millimetres per minute").rstrip(), (f"machining time {_fmt(res['machining_time_min'])} minutes").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "diameter_mm": rng.choice(_TABS["diameter_mm"]),
            "spindle_rpm": rng.choice(_TABS["spindle_rpm"]),
            "feed_per_rev_mm": rng.choice(_TABS["feed_per_rev_mm"]),
            "length_mm": rng.choice(_TABS["length_mm"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["cutting_speed_m_per_min"] > 150:
            over += 1
    return f"100 seeded manufacturing engineering calculators: {over} with cutting speed over {_fmt(150)} and {100 - over} at or under it."

inputs = {'diameter_mm': 50, 'spindle_rpm': 1000, 'feed_per_rev_mm': 0.2, 'length_mm': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

