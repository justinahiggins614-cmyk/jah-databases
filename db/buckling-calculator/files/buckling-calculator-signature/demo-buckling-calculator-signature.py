"""Demo program for the Buckling Calculator Database (buckling-calculator-signature).
Run: python3 demo-buckling-calculator-signature.py
The calculator computes from the numbers given.
"""
# buckling-calculator-signature record 1: What A Buckling Calculator Is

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
    e = inp.get("youngs_modulus_gpa")
    inertia = inp.get("moment_of_inertia_m4")
    length = inp.get("length_m")
    k = inp.get("effective_length_factor")
    area = inp.get("cross_sectional_area_m2")
    if not _is_num(e) or e < 0:
        return {"error": "The modulus must be a number zero or larger."}
    if not _is_num(inertia) or inertia <= 0:
        return {"error": "The moment of inertia must be a number larger than zero."}
    if not _is_num(length) or length <= 0:
        return {"error": "The length must be a number larger than zero."}
    if not _is_num(k) or k <= 0:
        return {"error": "The effective length factor must be a number larger than zero."}
    if not _is_num(area) or area <= 0:
        return {"error": "The cross sectional area must be a number larger than zero."}
    eff_len = k * length
    pcr_n = math.pi ** 2 * e * 1e9 * inertia / (eff_len ** 2)
    stress_mpa = pcr_n / area / 1e6
    r_gyr = math.sqrt(inertia / area)
    slend = eff_len / r_gyr
    return {"youngs_modulus_gpa": e, "moment_of_inertia_m4": inertia,
            "length_m": length, "effective_length_factor": k,
            "cross_sectional_area_m2": area,
            "critical_load_kn": _r5(pcr_n / 1000.0),
            "critical_stress_mpa": _r5(stress_mpa),
            "slenderness_ratio": _r5(slend)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A column with a modulus of " + _fmt(res["youngs_modulus_gpa"]) + " gigapascals, an inertia of " +
            _sci17(res["moment_of_inertia_m4"]) + ", a length of " +
            _fmt(res["length_m"]) + " metres, a factor of " +
            _fmt(res["effective_length_factor"]) + ", and an area of " +
            _fmt(res["cross_sectional_area_m2"]) + " square metres gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The critical load is pi squared times the modulus times the inertia, over the square of the effective length: the load is " +
            _fmt(res["critical_load_kn"]) + " kilonewtons.")

def reject_line(inp, res):
    return (f"A column with a modulus of {_fmt(inp.get('youngs_modulus_gpa'))} gigapascals and a length of " +
            f"{_fmt(inp.get('length_m'))} metres is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook column has a modulus of 200 gigapascals, an inertia of 8.333e-06, a length of 2 metres, a factor of 1, and an area of 0.01 square metres.",
            "The effective length is 1 times 2, which is 2 metres.",
            "The critical load is pi squared times 200 gigapascals times the inertia, over 2 squared, which is 4112.17067 kilonewtons.",
            "The critical stress is the load over the area, which is 411.21707 megapascals, and the slenderness is 2 over the radius of gyration, which is 69.28342."]

def alt_line(inp, res):
    return ("The critical stress times the area is " +
            _fmt(res["critical_stress_mpa"] * res["cross_sectional_area_m2"] * 1000.0) +
            " kilonewtons, the same critical load.")

def alt_agrees(inp, res):
    return abs(res["critical_stress_mpa"] * res["cross_sectional_area_m2"] * 1000.0 - res["critical_load_kn"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"critical load {_fmt(res['critical_load_kn'])} kN",
            f"critical stress {_fmt(res['critical_stress_mpa'])} MPa",
            f"slenderness ratio {_fmt(res['slenderness_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.choice([69.0, 200.0, 210.0])
        inertia = rng.choice([1e-6, 5e-6, 8.333e-6, 2e-5])
        length = rng.choice([1.0, 2.0, 3.0, 5.0])
        pcr = math.pi ** 2 * e * 1e9 * inertia / (length ** 2) / 1000.0
        if pcr > 1000.0:
            over += 1
    return f"100 seeded columns: {over} with a critical load over 1000 and {100 - over} at or under it."

inputs = {'youngs_modulus_gpa': 200, 'moment_of_inertia_m4': 8.333e-06, 'length_m': 2, 'effective_length_factor': 1, 'cross_sectional_area_m2': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

