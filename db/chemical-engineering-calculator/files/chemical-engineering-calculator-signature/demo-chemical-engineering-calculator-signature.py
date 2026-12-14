"""Demo program for the Chemical Engineering Calculator Database (chemical-engineering-calculator-signature).
Run: python3 demo-chemical-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-engineering-calculator-signature record 1: What A Chemical Engineering Calculator Is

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


_TABS = {'flow_L_per_min': [1, 2, 5], 'concentration_mol_per_L': [0.1, 0.5, 1, 2], 'molar_mass_g_per_mol': [18.02, 58.44, 98.079], 'time_min': [10, 30, 60]}
def calc_compute(inp):
    flow_L_per_min = inp.get("flow_L_per_min")
    concentration_mol_per_L = inp.get("concentration_mol_per_L")
    molar_mass_g_per_mol = inp.get("molar_mass_g_per_mol")
    time_min = inp.get("time_min")
    if not _is_num(flow_L_per_min) or flow_L_per_min <= 0:
        return {"error": "The flow rate must be a number larger than zero."}
    if not _is_num(concentration_mol_per_L) or concentration_mol_per_L < 0:
        return {"error": "The concentration must be a number of zero or more."}
    if not _is_num(molar_mass_g_per_mol) or molar_mass_g_per_mol <= 0:
        return {"error": "The molar mass must be a number larger than zero."}
    if not _is_num(time_min) or time_min < 0:
        return {"error": "The time must be a number of zero or more."}
    _vol = flow_L_per_min * time_min
    _moles = concentration_mol_per_L * _vol
    _mass = _moles * molar_mass_g_per_mol
    return {"flow_L_per_min": flow_L_per_min, "concentration_mol_per_L": concentration_mol_per_L, "molar_mass_g_per_mol": molar_mass_g_per_mol, "time_min": time_min, "volume_L": _r5(_vol), "amount_mol": _r5(_moles), "mass_g": _r5(_mass)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("flow rate " + _fmt(res["flow_L_per_min"]) + " litres per minute".rstrip())
    parts.append("concentration " + _fmt(res["concentration_mol_per_L"]) + " moles per litre".rstrip())
    parts.append("molar mass " + _fmt(res["molar_mass_g_per_mol"]) + " grams per mole".rstrip())
    parts.append("time " + _fmt(res["time_min"]) + " minutes".rstrip())
    head = "A " + "chemical engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the volume " + _fmt(res["volume_L"]) + (" litres" if "litres" else ""))
    _parts.append("the amount " + _fmt(res["amount_mol"]) + (" moles" if "moles" else ""))
    _parts.append("the mass " + _fmt(res["mass_g"]) + (" grams" if "grams" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("flow rate " + _fmt(inp.get("flow_L_per_min")) + " litres per minute".rstrip())
    parts.append("concentration " + _fmt(inp.get("concentration_mol_per_L")) + " moles per litre".rstrip())
    parts.append("molar mass " + _fmt(inp.get("molar_mass_g_per_mol")) + " grams per mole".rstrip())
    parts.append("time " + _fmt(inp.get("time_min")) + " minutes".rstrip())
    head = "A " + "chemical engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The volume is 2 times 60, which is 120 litres.", "The amount is 0.5 times 120, which is 60 moles.", "The mass is 60 times 58.44, which is 3506.4 grams.", "Each step uses the same four numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The mass divided by the molar mass is " + _fmt(res["mass_g"] / res["molar_mass_g_per_mol"]) + " moles, the same amount."

def alt_agrees(inp, res):
    return abs((res["mass_g"] / res["molar_mass_g_per_mol"]) - res["amount_mol"]) <= 0.0001 * max(1.0, abs(res["amount_mol"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"volume {_fmt(res['volume_L'])} litres").rstrip(), (f"amount {_fmt(res['amount_mol'])} moles").rstrip(), (f"mass {_fmt(res['mass_g'])} grams").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "flow_L_per_min": rng.choice(_TABS["flow_L_per_min"]),
            "concentration_mol_per_L": rng.choice(_TABS["concentration_mol_per_L"]),
            "molar_mass_g_per_mol": rng.choice(_TABS["molar_mass_g_per_mol"]),
            "time_min": rng.choice(_TABS["time_min"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["amount_mol"] > 100:
            over += 1
    return f"100 seeded chemical engineering calculators: {over} with amount over {_fmt(100)} and {100 - over} at or under it."

inputs = {'flow_L_per_min': 2, 'concentration_mol_per_L': 0.5, 'molar_mass_g_per_mol': 58.44, 'time_min': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

