"""Demo program for the Load Bearing Calculator Database (load-bearing-calculator-signature).
Run: python3 demo-load-bearing-calculator-signature.py
The calculator computes from the numbers given.
"""
# load-bearing-calculator-signature record 1: What A Load Bearing Calculator Is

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
    # recomputable from its printed inputs (needed for beam inertias,
    # viscosities, and other tiny values, where 5-decimal printing loses
    # precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    load = inp.get("applied_load_kn")
    area = inp.get("bearing_area_m2")
    cap = inp.get("allowable_capacity_kn")
    if not _is_num(load) or load < 0:
        return {"error": "The applied load must be a number zero or larger."}
    if not _is_num(area) or area <= 0:
        return {"error": "The bearing area must be a number larger than zero."}
    if not _is_num(cap) or cap <= 0:
        return {"error": "The allowable capacity must be a number larger than zero."}
    pressure = load / area
    sf = (cap / load) if load > 0 else None
    util = load / cap * 100.0
    return {"applied_load_kn": load, "bearing_area_m2": area,
            "allowable_capacity_kn": cap, "bearing_pressure_kpa": _r5(pressure),
            "safety_factor": _r5(sf) if sf is not None else None,
            "utilization_percent": _r5(util)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A bearing carrying " + _fmt(res["applied_load_kn"]) + " kilonewtons over " +
            _fmt(res["bearing_area_m2"]) + " square metres, with an allowable capacity of " +
            _fmt(res["allowable_capacity_kn"]) + " kilonewtons, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The bearing pressure is the load over the area: " +
            _fmt(res["applied_load_kn"]) + " over " + _fmt(res["bearing_area_m2"]) +
            " is " + _fmt(res["bearing_pressure_kpa"]) + " kilopascals.")

def reject_line(inp, res):
    return (f"A bearing carrying {_fmt(inp.get('applied_load_kn'))} kilonewtons over " +
            f"{_fmt(inp.get('bearing_area_m2'))} square metres is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook bearing carries 300 kilonewtons over 1.5 square metres, with an allowable capacity of 500 kilonewtons.",
            "The bearing pressure is 300 over 1.5, which is 200 kilopascals.",
            "The safety factor is 500 over 300, which is 1.66667.",
            "The utilization is 300 over 500 times one hundred, which is 60 percent."]

def alt_line(inp, res):
    return ("The safety factor times the utilization is " +
            _fmt(res["safety_factor"] * res["utilization_percent"]) +
            ", one hundred times one.")

def alt_agrees(inp, res):
    return abs(res["safety_factor"] * res["utilization_percent"] - 100.0) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bearing pressure {_fmt(res['bearing_pressure_kpa'])} kPa",
            f"safety factor {_fmt(res['safety_factor'])}",
            f"utilization {_fmt(res['utilization_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        load = rng.choice([50.0, 100.0, 300.0, 500.0, 800.0])
        cap = rng.choice([250.0, 500.0, 1000.0, 1200.0])
        if load / cap > 0.8:
            over += 1
    return f"100 seeded bearings: {over} with a utilization over 80 and {100 - over} at or under it."

inputs = {'applied_load_kn': 300, 'bearing_area_m2': 1.5, 'allowable_capacity_kn': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

