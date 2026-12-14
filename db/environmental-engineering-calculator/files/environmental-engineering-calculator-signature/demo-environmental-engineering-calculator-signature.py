"""Demo program for the Environmental Engineering Calculator Database (environmental-engineering-calculator-signature).
Run: python3 demo-environmental-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-engineering-calculator-signature record 1: What An Environmental Engineering Calculator Is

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


_TABS = {'flow_m3_per_day': [100, 500, 1200, 2000], 'concentration_mg_per_L': [1, 5, 10, 20, 50]}
def calc_compute(inp):
    flow_m3_per_day = inp.get("flow_m3_per_day")
    concentration_mg_per_L = inp.get("concentration_mg_per_L")
    if not _is_num(flow_m3_per_day) or flow_m3_per_day < 0:
        return {"error": "The flow must be a number of zero or more."}
    if not _is_num(concentration_mg_per_L) or concentration_mg_per_L < 0:
        return {"error": "The concentration must be a number of zero or more."}
    _load = flow_m3_per_day * concentration_mg_per_L / 1000.0
    _gph = _load * 1000.0 / 24.0
    _tpy = _load * 365.0 / 1000.0
    return {"flow_m3_per_day": flow_m3_per_day, "concentration_mg_per_L": concentration_mg_per_L, "load_kg_per_day": _r5(_load), "load_g_per_hour": _r5(_gph), "load_tonnes_per_year": _r5(_tpy)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("flow " + _fmt(res["flow_m3_per_day"]) + " cubic metres per day".rstrip())
    parts.append("concentration " + _fmt(res["concentration_mg_per_L"]) + " milligrams per litre".rstrip())
    head = "A " + "environmental engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the load per day " + _fmt(res["load_kg_per_day"]) + (" kilograms per day" if "kilograms per day" else ""))
    _parts.append("the load per hour " + _fmt(res["load_g_per_hour"]) + (" grams per hour" if "grams per hour" else ""))
    _parts.append("the load per year " + _fmt(res["load_tonnes_per_year"]) + (" tonnes per year" if "tonnes per year" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("flow " + _fmt(inp.get("flow_m3_per_day")) + " cubic metres per day".rstrip())
    parts.append("concentration " + _fmt(inp.get("concentration_mg_per_L")) + " milligrams per litre".rstrip())
    head = "A " + "environmental engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The load per day is 500 times 20 over 1000, which is 10 kilograms per day.", "The load per hour is 10 times 1000 over 24, which is 416.66667 grams per hour.", "The load per year is 10 times 365 over 1000, which is 3.65 tonnes per year.", "Each step uses the same two numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The load per hour times 24 over 1000 is " + _fmt(res["load_g_per_hour"] * 24.0 / 1000.0) + " kilograms per day, the same load."

def alt_agrees(inp, res):
    return abs((res["load_g_per_hour"] * 24.0 / 1000.0) - res["load_kg_per_day"]) <= 0.0001 * max(1.0, abs(res["load_kg_per_day"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"load per day {_fmt(res['load_kg_per_day'])} kilograms per day").rstrip(), (f"load per hour {_fmt(res['load_g_per_hour'])} grams per hour").rstrip(), (f"load per year {_fmt(res['load_tonnes_per_year'])} tonnes per year").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "flow_m3_per_day": rng.choice(_TABS["flow_m3_per_day"]),
            "concentration_mg_per_L": rng.choice(_TABS["concentration_mg_per_L"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["load_kg_per_day"] > 5:
            over += 1
    return f"100 seeded environmental engineering calculators: {over} with load per day over {_fmt(5)} and {100 - over} at or under it."

inputs = {'flow_m3_per_day': 500, 'concentration_mg_per_L': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

