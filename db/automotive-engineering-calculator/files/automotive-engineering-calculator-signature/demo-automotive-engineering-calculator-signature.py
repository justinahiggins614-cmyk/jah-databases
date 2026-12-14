"""Demo program for the Automotive Engineering Calculator Database (automotive-engineering-calculator-signature).
Run: python3 demo-automotive-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# automotive-engineering-calculator-signature record 1: What An Automotive Engineering Calculator Is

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


_TABS = {'torque_Nm': [100, 200, 300, 500], 'speed_rpm': [1000, 2000, 4000, 6000], 'mass_kg': [800, 1000, 1500, 2000]}
def calc_compute(inp):
    torque_Nm = inp.get("torque_Nm")
    speed_rpm = inp.get("speed_rpm")
    mass_kg = inp.get("mass_kg")
    if not _is_num(torque_Nm) or torque_Nm < 0:
        return {"error": "The torque must be a number of zero or more."}
    if not _is_num(speed_rpm) or speed_rpm < 0:
        return {"error": "The speed must be a number of zero or more."}
    if not _is_num(mass_kg) or mass_kg <= 0:
        return {"error": "The mass must be a number larger than zero."}
    _p = torque_Nm * speed_rpm * 2.0 * math.pi / 60.0
    _kw = _p / 1000.0
    _per = _p / mass_kg
    return {"torque_Nm": torque_Nm, "speed_rpm": speed_rpm, "mass_kg": mass_kg, "power_W": _r5(_p), "power_kW": _r5(_kw), "power_per_kg_W_per_kg": _r5(_per)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("torque " + _fmt(res["torque_Nm"]) + " newton metres".rstrip())
    parts.append("speed " + _fmt(res["speed_rpm"]) + " revolutions per minute".rstrip())
    parts.append("mass " + _fmt(res["mass_kg"]) + " kilograms".rstrip())
    head = "A " + "automotive engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the power " + _fmt(res["power_W"]) + (" watts" if "watts" else ""))
    _parts.append("the power " + _fmt(res["power_kW"]) + (" kilowatts" if "kilowatts" else ""))
    _parts.append("the power per kilogram " + _fmt(res["power_per_kg_W_per_kg"]) + (" watts per kilogram" if "watts per kilogram" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("torque " + _fmt(inp.get("torque_Nm")) + " newton metres".rstrip())
    parts.append("speed " + _fmt(inp.get("speed_rpm")) + " revolutions per minute".rstrip())
    parts.append("mass " + _fmt(inp.get("mass_kg")) + " kilograms".rstrip())
    head = "A " + "automotive engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The speed in radians per second is 4000 times two pi over 60.", "The power is 300 times that speed, which is 125663.70614 watts.", "The power in kilowatts is 125663.70614 over 1000, which is 125.66371 kilowatts.", "The power per kilogram is 125663.70614 over 1500, which is 83.7758 watts per kilogram."]

def alt_line(inp, res):
    return "The power in kilowatts times one thousand is " + _fmt(res["power_kW"] * 1000.0) + " watts, the same power."

def alt_agrees(inp, res):
    return abs((res["power_kW"] * 1000.0) - res["power_W"]) <= 0.0001 * max(1.0, abs(res["power_W"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"power {_fmt(res['power_W'])} watts").rstrip(), (f"power {_fmt(res['power_kW'])} kilowatts").rstrip(), (f"power per kilogram {_fmt(res['power_per_kg_W_per_kg'])} watts per kilogram").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "torque_Nm": rng.choice(_TABS["torque_Nm"]),
            "speed_rpm": rng.choice(_TABS["speed_rpm"]),
            "mass_kg": rng.choice(_TABS["mass_kg"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["power_W"] > 100000:
            over += 1
    return f"100 seeded automotive engineering calculators: {over} with power over {_fmt(100000)} and {100 - over} at or under it."

inputs = {'torque_Nm': 300, 'speed_rpm': 4000, 'mass_kg': 1500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

