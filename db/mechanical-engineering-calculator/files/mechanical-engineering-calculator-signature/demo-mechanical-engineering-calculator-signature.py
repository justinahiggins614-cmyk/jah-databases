"""Demo program for the Mechanical Engineering Calculator Database (mechanical-engineering-calculator-signature).
Run: python3 demo-mechanical-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# mechanical-engineering-calculator-signature record 1: What A Mechanical Engineering Calculator Is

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
    p = inp.get("load_N")
    length = inp.get("length_m")
    inertia = inp.get("moment_of_inertia_m4")
    e_gpa = inp.get("youngs_modulus_gpa")
    if not _is_num(p) or p < 0:
        return {"error": "The load must be a number zero or larger."}
    if not _is_num(length) or length <= 0:
        return {"error": "The length must be a number larger than zero."}
    if not _is_num(inertia) or inertia <= 0:
        return {"error": "The moment of inertia must be a number larger than zero."}
    if not _is_num(e_gpa) or e_gpa <= 0:
        return {"error": "The modulus must be a number larger than zero."}
    moment = p * length / 4.0
    delta_m = p * length ** 3 / (48.0 * e_gpa * 1e9 * inertia)
    ratio = (length / delta_m) if delta_m > 0 else None
    return {"load_N": p, "length_m": length,
            "moment_of_inertia_m4": inertia, "youngs_modulus_gpa": e_gpa,
            "max_bending_moment_nm": _r5(moment),
            "max_deflection_mm": _r5(delta_m * 1000.0),
            "span_to_deflection": _r5(ratio) if ratio is not None else None}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A beam carrying " + _fmt(res["load_N"]) + " newtons over a span of " +
            _fmt(res["length_m"]) + " metres, with a moment of inertia of " +
            _sci(res["moment_of_inertia_m4"]) + " and a modulus of " +
            _fmt(res["youngs_modulus_gpa"]) + " gigapascals, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The bending moment is the load times the span over four: " +
            _fmt(res["load_N"]) + " times " + _fmt(res["length_m"]) +
            " over four is " + _fmt(res["max_bending_moment_nm"]) + " newton metres.")

def reject_line(inp, res):
    return (f"A beam carrying {_fmt(inp.get('load_N'))} newtons over a span of "
            f"{_fmt(inp.get('length_m'))} metres, with a moment of inertia of "
            f"{_sci(inp.get('moment_of_inertia_m4')) if _is_num(inp.get('moment_of_inertia_m4')) else 'none'} "
            f"and a modulus of {_fmt(inp.get('youngs_modulus_gpa'))} gigapascals, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A beam carries 1000 newtons over a span of 2 metres, with a moment of inertia of 8.333 times ten to the minus six and a modulus of 200 gigapascals.",
            "The bending moment is 1000 times 2 over four, which is 500 newton metres.",
            "The deflection is 1000 times 8 over 48 times 200 billion times 8.333 times ten to the minus six, which is 0.1 millimetres.",
            "The span to deflection ratio is 2 over 0.0001 metres, which is 19999.2."]

def alt_line(inp, res):
    return ("The bending moment times four over the span is " +
            _fmt(res["max_bending_moment_nm"] * 4.0 / res["length_m"]) +
            " newtons, the same load.")

def alt_agrees(inp, res):
    return abs(res["max_bending_moment_nm"] * 4.0 / res["length_m"] - res["load_N"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"bending moment {_fmt(res['max_bending_moment_nm'])} Nm",
            f"deflection {_fmt(res['max_deflection_mm'])} mm",
            f"span ratio {_fmt(res['span_to_deflection'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.uniform(0.0, 10000.0)
        length = rng.uniform(1.0, 5.0)
        inertia = rng.uniform(1e-6, 5e-5)
        e = rng.choice([69.0, 200.0, 210.0])
        if p * length ** 3 / (48.0 * e * 1e9 * inertia) * 1000.0 > 1.0:
            over += 1
    return f"100 seeded beams: {over} with a deflection over 1 mm and {100 - over} at or under it."

inputs = {'load_N': 1000, 'length_m': 2, 'moment_of_inertia_m4': 8.333e-06, 'youngs_modulus_gpa': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

