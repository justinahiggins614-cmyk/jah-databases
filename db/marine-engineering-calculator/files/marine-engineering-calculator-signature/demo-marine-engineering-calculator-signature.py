"""Demo program for the Marine Engineering Calculator Database (marine-engineering-calculator-signature).
Run: python3 demo-marine-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# marine-engineering-calculator-signature record 1: What A Marine Engineering Calculator Is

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


_TABS = {'displaced_volume_m3': [1, 2.5, 5, 10, 20], 'water_density_kg_per_m3': [1000, 1025, 1030]}
def calc_compute(inp):
    displaced_volume_m3 = inp.get("displaced_volume_m3")
    water_density_kg_per_m3 = inp.get("water_density_kg_per_m3")
    if not _is_num(displaced_volume_m3) or displaced_volume_m3 < 0:
        return {"error": "The displaced volume must be a number of zero or more."}
    if not _is_num(water_density_kg_per_m3) or water_density_kg_per_m3 <= 0:
        return {"error": "The water density must be a number larger than zero."}
    _mass = water_density_kg_per_m3 * displaced_volume_m3
    _f = _mass * 9.81
    _t = _mass / 1000.0
    return {"displaced_volume_m3": displaced_volume_m3, "water_density_kg_per_m3": water_density_kg_per_m3, "displaced_mass_kg": _r5(_mass), "buoyant_force_N": _r5(_f), "mass_tonnes": _r5(_t)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("displaced volume " + _fmt(res["displaced_volume_m3"]) + " cubic metres".rstrip())
    parts.append("water density " + _fmt(res["water_density_kg_per_m3"]) + " kilograms per cubic metre".rstrip())
    head = "A " + "marine engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the displaced mass " + _fmt(res["displaced_mass_kg"]) + (" kilograms" if "kilograms" else ""))
    _parts.append("the buoyant force " + _fmt(res["buoyant_force_N"]) + (" newtons" if "newtons" else ""))
    _parts.append("the mass " + _fmt(res["mass_tonnes"]) + (" tonnes" if "tonnes" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("displaced volume " + _fmt(inp.get("displaced_volume_m3")) + " cubic metres".rstrip())
    parts.append("water density " + _fmt(inp.get("water_density_kg_per_m3")) + " kilograms per cubic metre".rstrip())
    head = "A " + "marine engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The displaced mass is 1025 times 10, which is 10250 kilograms.", "The buoyant force is 10250 times 9.81, which is 100552.5 newtons.", "The mass in tonnes is 10250 over 1000, which is 10.25 tonnes.", "Each step uses the same two numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The buoyant force over 9.81 is " + _fmt(res["buoyant_force_N"] / 9.81) + " kilograms, the same displaced mass."

def alt_agrees(inp, res):
    return abs((res["buoyant_force_N"] / 9.81) - res["displaced_mass_kg"]) <= 0.0001 * max(1.0, abs(res["displaced_mass_kg"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"displaced mass {_fmt(res['displaced_mass_kg'])} kilograms").rstrip(), (f"buoyant force {_fmt(res['buoyant_force_N'])} newtons").rstrip(), (f"mass {_fmt(res['mass_tonnes'])} tonnes").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "displaced_volume_m3": rng.choice(_TABS["displaced_volume_m3"]),
            "water_density_kg_per_m3": rng.choice(_TABS["water_density_kg_per_m3"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["displaced_mass_kg"] > 5000:
            over += 1
    return f"100 seeded marine engineering calculators: {over} with displaced mass over {_fmt(5000)} and {100 - over} at or under it."

inputs = {'displaced_volume_m3': 10, 'water_density_kg_per_m3': 1025}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

