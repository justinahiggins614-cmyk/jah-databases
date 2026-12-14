"""Demo program for the Electronic Engineering Calculator Database (electronic-engineering-calculator-signature).
Run: python3 demo-electronic-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# electronic-engineering-calculator-signature record 1: What An Electronic Engineering Calculator Is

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


_TABS = {'supply_V': [6, 12, 24], 'resistance1_ohm': [100, 470, 1000], 'resistance2_ohm': [100, 330, 1000, 2000]}
def calc_compute(inp):
    supply_V = inp.get("supply_V")
    resistance1_ohm = inp.get("resistance1_ohm")
    resistance2_ohm = inp.get("resistance2_ohm")
    if not _is_num(supply_V):
        return {"error": "The supply voltage must be a number."}
    if not _is_num(resistance1_ohm) or resistance1_ohm <= 0:
        return {"error": "The first resistance must be a number larger than zero."}
    if not _is_num(resistance2_ohm) or resistance2_ohm <= 0:
        return {"error": "The second resistance must be a number larger than zero."}
    _total = resistance1_ohm + resistance2_ohm
    _i = supply_V / _total
    _vout = supply_V * resistance2_ohm / _total
    _p2 = _vout * _vout / resistance2_ohm
    return {"supply_V": supply_V, "resistance1_ohm": resistance1_ohm, "resistance2_ohm": resistance2_ohm, "output_voltage_V": _r5(_vout), "current_A": _r5(_i), "power_in_second_resistor_W": _r5(_p2)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("supply voltage " + _fmt(res["supply_V"]) + " V".rstrip())
    parts.append("first resistance " + _fmt(res["resistance1_ohm"]) + " ohm".rstrip())
    parts.append("second resistance " + _fmt(res["resistance2_ohm"]) + " ohm".rstrip())
    head = "A " + "electronic engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the output voltage " + _fmt(res["output_voltage_V"]) + (" V" if "V" else ""))
    _parts.append("the current " + _fmt(res["current_A"]) + (" A" if "A" else ""))
    _parts.append("the power in the second resistor " + _fmt(res["power_in_second_resistor_W"]) + (" W" if "W" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("supply voltage " + _fmt(inp.get("supply_V")) + " V".rstrip())
    parts.append("first resistance " + _fmt(inp.get("resistance1_ohm")) + " ohm".rstrip())
    parts.append("second resistance " + _fmt(inp.get("resistance2_ohm")) + " ohm".rstrip())
    head = "A " + "electronic engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The two resistances add to 3000 ohms.", "The current is 12 over 3000, which is 0.004 amperes.", "The output voltage is 12 times 2000 over 3000, which is 8 volts.", "The power in the second resistor is 8 squared over 2000, which is 0.032 watts."]

def alt_line(inp, res):
    return "The output voltage plus the drop across the first resistor is " + _fmt(res["output_voltage_V"] + res["current_A"] * res["resistance1_ohm"]) + " volts, the same supply."

def alt_agrees(inp, res):
    return abs((res["output_voltage_V"] + res["current_A"] * res["resistance1_ohm"]) - res["supply_V"]) <= 0.0001 * max(1.0, abs(res["supply_V"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"output voltage {_fmt(res['output_voltage_V'])} V").rstrip(), (f"current {_fmt(res['current_A'])} A").rstrip(), (f"power in the second resistor {_fmt(res['power_in_second_resistor_W'])} W").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "supply_V": rng.choice(_TABS["supply_V"]),
            "resistance1_ohm": rng.choice(_TABS["resistance1_ohm"]),
            "resistance2_ohm": rng.choice(_TABS["resistance2_ohm"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["output_voltage_V"] > 6:
            over += 1
    return f"100 seeded electronic engineering calculators: {over} with output voltage over {_fmt(6)} and {100 - over} at or under it."

inputs = {'supply_V': 12, 'resistance1_ohm': 1000, 'resistance2_ohm': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

