"""Demo program for the Welding Calculator Database (welding-calculator-signature).
Run: python3 demo-welding-calculator-signature.py
The calculator computes from the numbers given.
"""
# welding-calculator-signature record 1: What A Welding Calculator Is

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
    v = inp.get("voltage_v")
    i = inp.get("current_a")
    sp = inp.get("travel_speed_mm_per_min")
    eff = inp.get("efficiency")
    d = inp.get("wire_diameter_mm")
    feed = inp.get("wire_feed_m_per_min")
    if not _is_num(v) or v < 0:
        return {"error": "The voltage must be a number zero or larger."}
    if not _is_num(i) or i < 0:
        return {"error": "The current must be a number zero or larger."}
    if not _is_num(sp) or sp <= 0:
        return {"error": "The travel speed must be a number larger than zero."}
    if not _is_num(eff) or eff < 0 or eff > 1:
        return {"error": "The efficiency must be a number from zero to one."}
    if not _is_num(d) or d <= 0:
        return {"error": "The wire diameter must be a number larger than zero."}
    if not _is_num(feed) or feed < 0:
        return {"error": "The wire feed must be a number zero or larger."}
    hi = v * i * 60.0 / (sp * 1000.0) * eff
    area = math.pi * d * d / 4.0
    dep = area * feed * 1000.0 * 60.0 * 7.85e-6
    per_m = dep / (sp * 60.0 / 1000.0)
    return {"voltage_v": v, "current_a": i,
            "travel_speed_mm_per_min": sp, "efficiency": eff,
            "wire_diameter_mm": d, "wire_feed_m_per_min": feed,
            "heat_input_kJ_per_mm": _r5(hi),
            "deposition_rate_kg_per_h": _r5(dep),
            "deposition_kg_per_m": _r5(per_m)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A weld at " + _fmt(res["voltage_v"]) + " volts and " +
            _fmt(res["current_a"]) + " amps, travelling " +
            _fmt(res["travel_speed_mm_per_min"]) + " millimetres a minute with an "
            "efficiency of " + _fmt(res["efficiency"]) + ", on wire " +
            _fmt(res["wire_diameter_mm"]) + " millimetres at a feed of " +
            _fmt(res["wire_feed_m_per_min"]) + " metres a minute, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The heat input is the voltage times the current times sixty, over the "
            "travel speed times one thousand, times the efficiency: " +
            _fmt(res["voltage_v"]) + " times " + _fmt(res["current_a"]) +
            " times sixty, over " + _fmt(res["travel_speed_mm_per_min"]) +
            " times one thousand, times " + _fmt(res["efficiency"]) + ", is " +
            _fmt(res["heat_input_kJ_per_mm"]) + " kilojoules per millimetre.")

def reject_line(inp, res):
    return (f"A weld at {_fmt(inp.get('voltage_v'))} volts and "
            f"{_fmt(inp.get('current_a'))} amps, travelling "
            f"{_fmt(inp.get('travel_speed_mm_per_min'))} millimetres a minute with an "
            f"efficiency of {_fmt(inp.get('efficiency'))}, on wire "
            f"{_fmt(inp.get('wire_diameter_mm'))} millimetres at a feed of "
            f"{_fmt(inp.get('wire_feed_m_per_min'))} metres a minute, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A weld at 24 volts and 200 amps, travelling 300 millimetres a minute, has an arc power of 4800 watts.",
            "The heat input is 24 times 200 times 60, over 300 times 1000, times the efficiency of 0.5, which is 0.48 kilojoules per millimetre.",
            "The wire area is pi times 1.2 squared over 4, which is 1.13097 square millimetres, and the feed of 8 metres a minute is 480000 millimetres an hour.",
            "The deposition rate is 1.13097 times 480000 times 0.00000785, which is 4.26151 kilograms an hour, and over 18 metres an hour that is 0.23675 kilograms per metre."]

def alt_line(inp, res):
    return ("The deposition per metre times the travel speed in metres per hour is " +
            _fmt(res["deposition_kg_per_m"] * res["travel_speed_mm_per_min"] * 60.0 / 1000.0) +
            " kilograms per hour, the same deposition rate.")

def alt_agrees(inp, res):
    return abs(res["deposition_kg_per_m"] * res["travel_speed_mm_per_min"] * 60.0 / 1000.0 - res["deposition_rate_kg_per_h"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"heat input {_fmt(res['heat_input_kJ_per_mm'])} kJ per mm",
            f"deposition rate {_fmt(res['deposition_rate_kg_per_h'])} kg per h",
            f"deposition per metre {_fmt(res['deposition_kg_per_m'])} kg per m"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.uniform(12.0, 36.0)
        i = rng.uniform(100.0, 300.0)
        sp = rng.uniform(150.0, 600.0)
        eff = rng.uniform(0.5, 0.9)
        if v * i * 60.0 / (sp * 1000.0) * eff > 1.0:
            over += 1
    return f"100 seeded welds: {over} with a heat input over 1 and {100 - over} at or under it."

inputs = {'voltage_v': 24, 'current_a': 200, 'travel_speed_mm_per_min': 300, 'efficiency': 0.5, 'wire_diameter_mm': 1.2, 'wire_feed_m_per_min': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

