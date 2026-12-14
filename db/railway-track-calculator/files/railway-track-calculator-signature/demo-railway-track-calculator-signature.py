"""Demo program for the Railway Track Calculator Database (railway-track-calculator-signature).
Run: python3 demo-railway-track-calculator-signature.py
The calculator computes from the numbers given.
"""
# railway-track-calculator-signature record 1: What A Railway Track Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    length = inp.get("length_m")
    dtemp = inp.get("delta_temp_c")
    radius = inp.get("radius_m")
    angle = inp.get("curve_angle_deg")
    grade = inp.get("grade_percent")
    if not _is_num(length) or length < 0 or length > 10000:
        return {"error": "The length must be a number from zero to ten thousand."}
    if not _is_num(dtemp) or dtemp < 0 or dtemp > 100:
        return {"error": "The temperature change must be a number from zero to one hundred."}
    if not _is_num(radius) or radius < 0 or radius > 5000:
        return {"error": "The radius must be a number from zero to five thousand."}
    if not _is_num(angle) or angle < 0 or angle > 90:
        return {"error": "The curve angle must be a number from zero to ninety."}
    if not _is_num(grade) or grade < 0 or grade > 10:
        return {"error": "The grade must be a number from zero to ten."}
    expansion = _r5(11.7e-6 * length * dtemp * 1000)
    curve = _r5(radius * math.radians(angle))
    rise = _r5(length * grade / 100)
    return {"length_m": _r5(length), "delta_temp_c": _r5(dtemp), "radius_m": _r5(radius),
            "curve_angle_deg": _r5(angle), "grade_percent": _r5(grade),
            "expansion_mm": expansion, "curve_length_m": curve, "rise_m": rise}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('length_m'))} metres long with a temperature change of "
            f"{_fmt(inp.get('delta_temp_c'))} degrees, a radius of {_fmt(inp.get('radius_m'))} metres, "
            f"a curve angle of {_fmt(inp.get('curve_angle_deg'))} degrees, and a grade of "
            f"{_fmt(inp.get('grade_percent'))} percent")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expansion is eleven point seven millionths times the length times the "
            f"temperature change times one thousand, which is eleven point seven millionths times "
            f"{_fmt(res['length_m'])} times {_fmt(res['delta_temp_c'])} times one thousand, which is "
            f"{_fmt(res['expansion_mm'])} millimetres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expansion is eleven point seven millionths times {_fmt(inp.get('length_m'))} times {_fmt(inp.get('delta_temp_c'))} times one thousand, which is {_fmt(res['expansion_mm'])} millimetres.",
            f"The curve length is {_fmt(inp.get('radius_m'))} times the angle in radians, which is {_fmt(res['curve_length_m'])} metres.",
            f"The rise is {_fmt(inp.get('length_m'))} times {_fmt(inp.get('grade_percent'))} over one hundred, which is {_fmt(res['rise_m'])} metres."]

def alt_line(inp, res):
    return (f"Work it from the radius and the angle: {_fmt(res['radius_m'])} times the angle in "
            f"radians is {_fmt(res['curve_length_m'])}, the curve length.")

def alt_agrees(inp, res):
    return _r5(res["radius_m"] * math.radians(res["curve_angle_deg"])) == res["curve_length_m"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expansion {_fmt(res['expansion_mm'])} millimetres",
            f"curve length {_fmt(res['curve_length_m'])} metres",
            f"rise {_fmt(res['rise_m'])} metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        length = rng.randrange(100, 2001)
        dtemp = rng.randrange(10, 51)
        exp = _r5(11.7e-6 * length * dtemp * 1000)
        if exp > 200:
            over += 1
    return f"100 seeded tracks: {over} with an expansion over two hundred millimetres and {100 - over} at or under it."

inputs = {'length_m': 1000, 'delta_temp_c': 30, 'radius_m': 500, 'curve_angle_deg': 30, 'grade_percent': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

