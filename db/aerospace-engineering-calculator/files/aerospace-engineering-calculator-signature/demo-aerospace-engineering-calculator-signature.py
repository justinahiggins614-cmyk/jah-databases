"""Demo program for the Aerospace Engineering Calculator Database (aerospace-engineering-calculator-signature).
Run: python3 demo-aerospace-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# aerospace-engineering-calculator-signature record 1: What An Aerospace Engineering Calculator Is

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


_TABS = {'air_density_kg_per_m3': [0.9, 1.0, 1.225, 1.5], 'velocity_m_per_s': [10, 50, 80, 120, 200], 'wing_area_m2': [5, 10, 20, 50], 'lift_coefficient': [0.2, 0.5, 0.8, 1.0, 1.5]}
def calc_compute(inp):
    air_density_kg_per_m3 = inp.get("air_density_kg_per_m3")
    velocity_m_per_s = inp.get("velocity_m_per_s")
    wing_area_m2 = inp.get("wing_area_m2")
    lift_coefficient = inp.get("lift_coefficient")
    if not _is_num(air_density_kg_per_m3) or air_density_kg_per_m3 <= 0:
        return {"error": "The air density must be a number larger than zero."}
    if not _is_num(velocity_m_per_s) or velocity_m_per_s < 0:
        return {"error": "The speed must be a number of zero or more."}
    if not _is_num(wing_area_m2) or wing_area_m2 <= 0:
        return {"error": "The wing area must be a number larger than zero."}
    if not _is_num(lift_coefficient):
        return {"error": "The lift coefficient must be a number."}
    _q = 0.5 * air_density_kg_per_m3 * velocity_m_per_s * velocity_m_per_s
    _lift = _q * wing_area_m2 * lift_coefficient
    _per = _lift / wing_area_m2
    return {"air_density_kg_per_m3": air_density_kg_per_m3, "velocity_m_per_s": velocity_m_per_s, "wing_area_m2": wing_area_m2, "lift_coefficient": lift_coefficient, "dynamic_pressure_Pa": _r5(_q), "lift_N": _r5(_lift), "lift_per_area_N_per_m2": _r5(_per)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("air density " + _fmt(res["air_density_kg_per_m3"]) + " kilograms per cubic metre".rstrip())
    parts.append("speed " + _fmt(res["velocity_m_per_s"]) + " metres per second".rstrip())
    parts.append("wing area " + _fmt(res["wing_area_m2"]) + " square metres".rstrip())
    parts.append("lift coefficient " + _fmt(res["lift_coefficient"]) + " ".rstrip())
    head = "A " + "aerospace engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the dynamic pressure " + _fmt(res["dynamic_pressure_Pa"]) + (" pascals" if "pascals" else ""))
    _parts.append("the lift " + _fmt(res["lift_N"]) + (" newtons" if "newtons" else ""))
    _parts.append("the lift per area " + _fmt(res["lift_per_area_N_per_m2"]) + (" newtons per square metre" if "newtons per square metre" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("air density " + _fmt(inp.get("air_density_kg_per_m3")) + " kilograms per cubic metre".rstrip())
    parts.append("speed " + _fmt(inp.get("velocity_m_per_s")) + " metres per second".rstrip())
    parts.append("wing area " + _fmt(inp.get("wing_area_m2")) + " square metres".rstrip())
    parts.append("lift coefficient " + _fmt(inp.get("lift_coefficient")) + " ".rstrip())
    head = "A " + "aerospace engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The dynamic pressure is half of 1.225 times 80 squared, which is 3920 pascals.", "The lift is 3920 times 20 times 0.8, which is 62720 newtons.", "The lift per area is 62720 over 20, which is 3136 newtons per square metre.", "Each step uses the same four numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The lift divided by the dynamic pressure and the wing area is " + _fmt(res["lift_N"] / (res["dynamic_pressure_Pa"] * res["wing_area_m2"])) + ", the same lift coefficient."

def alt_agrees(inp, res):
    return abs((res["lift_N"] / (res["dynamic_pressure_Pa"] * res["wing_area_m2"])) - res["lift_coefficient"]) <= 0.0001 * max(1.0, abs(res["lift_coefficient"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"dynamic pressure {_fmt(res['dynamic_pressure_Pa'])} pascals").rstrip(), (f"lift {_fmt(res['lift_N'])} newtons").rstrip(), (f"lift per area {_fmt(res['lift_per_area_N_per_m2'])} newtons per square metre").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "air_density_kg_per_m3": rng.choice(_TABS["air_density_kg_per_m3"]),
            "velocity_m_per_s": rng.choice(_TABS["velocity_m_per_s"]),
            "wing_area_m2": rng.choice(_TABS["wing_area_m2"]),
            "lift_coefficient": rng.choice(_TABS["lift_coefficient"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["lift_N"] > 50000:
            over += 1
    return f"100 seeded aerospace engineering calculators: {over} with lift over {_fmt(50000)} and {100 - over} at or under it."

inputs = {'air_density_kg_per_m3': 1.225, 'velocity_m_per_s': 80, 'wing_area_m2': 20, 'lift_coefficient': 0.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

