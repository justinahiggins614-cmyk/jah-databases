"""Demo program for the Civil Engineering Calculator Database (civil-engineering-calculator-signature).
Run: python3 demo-civil-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# civil-engineering-calculator-signature record 1: What A Civil Engineering Calculator Is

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


def calc_compute(inp):
    length = inp.get("length_m")
    width = inp.get("width_m")
    depth = inp.get("depth_m")
    rho = inp.get("density_kg_per_m3")
    load = inp.get("load_kn")
    if not _is_num(length) or length <= 0:
        return {"error": "The length must be a number larger than zero."}
    if not _is_num(width) or width <= 0:
        return {"error": "The width must be a number larger than zero."}
    if not _is_num(depth) or depth <= 0:
        return {"error": "The depth must be a number larger than zero."}
    if not _is_num(rho) or rho <= 0:
        return {"error": "The density must be a number larger than zero."}
    if not _is_num(load) or load < 0:
        return {"error": "The load must be a number zero or larger."}
    vol = length * width * depth
    mass_t = vol * rho / 1000.0
    pressure = load / (length * width)
    return {"length_m": length, "width_m": width, "depth_m": depth,
            "density_kg_per_m3": rho, "load_kn": load,
            "volume_m3": _r5(vol), "mass_tonnes": _r5(mass_t),
            "bearing_pressure_kpa": _r5(pressure)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A footing " + _fmt(res["length_m"]) + " metres long, " +
            _fmt(res["width_m"]) + " metres wide, and " + _fmt(res["depth_m"]) +
            " metres deep, of concrete density " + _fmt(res["density_kg_per_m3"]) +
            " kilograms per cubic metre, carrying " + _fmt(res["load_kn"]) +
            " kilonewtons, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The volume is the length times the width times the depth: " +
            _fmt(res["length_m"]) + " times " + _fmt(res["width_m"]) +
            " times " + _fmt(res["depth_m"]) + " is " +
            _fmt(res["volume_m3"]) + " cubic metres.")

def reject_line(inp, res):
    return (f"A footing {_fmt(inp.get('length_m'))} metres long, "
            f"{_fmt(inp.get('width_m'))} metres wide, and {_fmt(inp.get('depth_m'))} "
            f"metres deep, of concrete density {_fmt(inp.get('density_kg_per_m3'))} "
            f"kilograms per cubic metre, carrying {_fmt(inp.get('load_kn'))} "
            f"kilonewtons, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A footing is 2 metres long, 1.5 metres wide, and 0.5 metres deep, of concrete density 2400 kilograms per cubic metre.",
            "The volume is 2 times 1.5 times 0.5, which is 1.5 cubic metres.",
            "The mass is 1.5 times 2400 over 1000, which is 3.6 tonnes.",
            "The bearing pressure is 300 over 3, which is 100 kilopascals."]

def alt_line(inp, res):
    return ("The mass in kilograms over the volume is " +
            _fmt(res["mass_tonnes"] * 1000.0 / res["volume_m3"]) +
            " kilograms per cubic metre, the same density.")

def alt_agrees(inp, res):
    return abs(res["mass_tonnes"] * 1000.0 / res["volume_m3"] - res["density_kg_per_m3"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume_m3'])} cubic metres",
            f"mass {_fmt(res['mass_tonnes'])} tonnes",
            f"bearing pressure {_fmt(res['bearing_pressure_kpa'])} kPa"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.uniform(1.0, 5.0)
        width = rng.uniform(1.0, 5.0)
        load = rng.uniform(0.0, 1000.0)
        if load / (length * width) > 100.0:
            over += 1
    return f"100 seeded footings: {over} with a bearing pressure over 100 and {100 - over} at or under it."

inputs = {'length_m': 2, 'width_m': 1.5, 'depth_m': 0.5, 'density_kg_per_m3': 2400, 'load_kn': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

