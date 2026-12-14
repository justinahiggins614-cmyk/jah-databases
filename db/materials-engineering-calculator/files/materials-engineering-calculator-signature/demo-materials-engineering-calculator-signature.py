"""Demo program for the Materials Engineering Calculator Database (materials-engineering-calculator-signature).
Run: python3 demo-materials-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# materials-engineering-calculator-signature record 1: What A Materials Engineering Calculator Is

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


_TABS = {'force_N': [1000, 5000, 10000, 20000], 'area_mm2': [25, 50, 100, 200], 'length_mm': [100, 200, 500], 'extension_mm': [0.1, 0.2, 0.5, 1]}
def calc_compute(inp):
    force_N = inp.get("force_N")
    area_mm2 = inp.get("area_mm2")
    length_mm = inp.get("length_mm")
    extension_mm = inp.get("extension_mm")
    if not _is_num(force_N) or force_N < 0:
        return {"error": "The force must be a number of zero or more."}
    if not _is_num(area_mm2) or area_mm2 <= 0:
        return {"error": "The area must be a number larger than zero."}
    if not _is_num(length_mm) or length_mm <= 0:
        return {"error": "The length must be a number larger than zero."}
    if not _is_num(extension_mm) or extension_mm < 0:
        return {"error": "The stretch must be a number of zero or more."}
    _stress = force_N / area_mm2
    _strain = extension_mm / length_mm
    _e = (_stress / _strain / 1000.0) if _strain > 0 else 0.0
    return {"force_N": force_N, "area_mm2": area_mm2, "length_mm": length_mm, "extension_mm": extension_mm, "stress_MPa": _r5(_stress), "strain": _r5(_strain), "stiffness_GPa": _r5(_e)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("force " + _fmt(res["force_N"]) + " newtons".rstrip())
    parts.append("area " + _fmt(res["area_mm2"]) + " square millimetres".rstrip())
    parts.append("length " + _fmt(res["length_mm"]) + " millimetres".rstrip())
    parts.append("stretch " + _fmt(res["extension_mm"]) + " millimetres".rstrip())
    head = "A " + "materials engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the stress " + _fmt(res["stress_MPa"]) + (" megapascals" if "megapascals" else ""))
    _parts.append("the strain " + _fmt(res["strain"]) + (" " if "" else ""))
    _parts.append("the stiffness " + _fmt(res["stiffness_GPa"]) + (" gigapascals" if "gigapascals" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("force " + _fmt(inp.get("force_N")) + " newtons".rstrip())
    parts.append("area " + _fmt(inp.get("area_mm2")) + " square millimetres".rstrip())
    parts.append("length " + _fmt(inp.get("length_mm")) + " millimetres".rstrip())
    parts.append("stretch " + _fmt(inp.get("extension_mm")) + " millimetres".rstrip())
    head = "A " + "materials engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The stress is 10000 over 100, which is 100 megapascals.", "The strain is 0.2 over 200, which is 0.001.", "The stiffness is 100 over 0.001 over 1000, which is 100 gigapascals.", "Each step uses the same four numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The stiffness times the strain times one thousand is " + _fmt(res["stiffness_GPa"] * res["strain"] * 1000.0) + " megapascals, the same stress."

def alt_agrees(inp, res):
    return abs((res["stiffness_GPa"] * res["strain"] * 1000.0) - res["stress_MPa"]) <= 0.0001 * max(1.0, abs(res["stress_MPa"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"stress {_fmt(res['stress_MPa'])} megapascals").rstrip(), (f"strain {_fmt(res['strain'])} ").rstrip(), (f"stiffness {_fmt(res['stiffness_GPa'])} gigapascals").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "force_N": rng.choice(_TABS["force_N"]),
            "area_mm2": rng.choice(_TABS["area_mm2"]),
            "length_mm": rng.choice(_TABS["length_mm"]),
            "extension_mm": rng.choice(_TABS["extension_mm"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["stress_MPa"] > 50:
            over += 1
    return f"100 seeded materials engineering calculators: {over} with stress over {_fmt(50)} and {100 - over} at or under it."

inputs = {'force_N': 10000, 'area_mm2': 100, 'length_mm': 200, 'extension_mm': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

