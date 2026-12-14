"""Demo program for the Engine Displacement Calculator Database (engine-displacement-calculator-signature).
Run: python3 demo-engine-displacement-calculator-signature.py
The calculator computes from the numbers given.
"""
# engine-displacement-calculator-signature record 1: What A Engine Displacement Calculator Is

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
    bore = inp.get("bore_mm")
    stroke = inp.get("stroke_mm")
    cyl = inp.get("cylinders")
    if not _is_whole(bore) or bore < 0 or bore > 200:
        return {"error": "The bore must be a whole number from zero to two hundred."}
    if not _is_whole(stroke) or stroke < 0 or stroke > 200:
        return {"error": "The stroke must be a whole number from zero to two hundred."}
    if not _is_whole(cyl) or cyl < 1 or cyl > 16:
        return {"error": "The cylinders must be a whole number from one to sixteen."}
    bore = int(bore)
    stroke = int(stroke)
    cyl = int(cyl)
    area = _r5(math.pi / 4 * bore * bore)
    per_cyl = _r5(math.pi / 4 * bore * bore * stroke / 1000)
    total_cc = _r5(per_cyl * cyl)
    litres = _r5(total_cc / 1000)
    return {"bore_mm": bore, "stroke_mm": stroke, "cylinders": cyl,
            "piston_area_mm2": area, "per_cylinder_cc": per_cyl,
            "total_cc": total_cc, "total_litres": litres}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('bore_mm'))} millimetres of bore with "
            f"{_fmt(inp.get('stroke_mm'))} millimetres of stroke and "
            f"{_fmt(inp.get('cylinders'))} cylinders")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The displacement of one cylinder is pi over four times "
            f"{_fmt(inp.get('bore_mm'))} times {_fmt(inp.get('bore_mm'))} times "
            f"{_fmt(inp.get('stroke_mm'))} over one thousand, which is "
            f"{_fmt(res['per_cylinder_cc'])} cubic centimetres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The piston area is pi over four times {_fmt(inp.get('bore_mm'))} times {_fmt(inp.get('bore_mm'))}, which is {_fmt(res['piston_area_mm2'])} square millimetres.",
            f"The displacement of one cylinder is {_fmt(res['piston_area_mm2'])} times {_fmt(inp.get('stroke_mm'))} over one thousand, which is {_fmt(res['per_cylinder_cc'])} cubic centimetres.",
            f"The total displacement is {_fmt(res['per_cylinder_cc'])} times {_fmt(inp.get('cylinders'))}, which is {_fmt(res['total_cc'])} cubic centimetres."]

def alt_line(inp, res):
    return (f"Work it from the litres: {_fmt(res['total_cc'])} cubic centimetres over "
            f"one thousand is {_fmt(res['total_litres'])} litres.")

def alt_agrees(inp, res):
    return _r5(res["total_cc"] / 1000) == res["total_litres"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"piston area {_fmt(res['piston_area_mm2'])} square millimetres",
            f"displacement per cylinder {_fmt(res['per_cylinder_cc'])} cubic centimetres",
            f"total displacement {_fmt(res['total_cc'])} cubic centimetres",
            f"total displacement {_fmt(res['total_litres'])} litres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bore = rng.randrange(50, 121)
        stroke = rng.randrange(50, 121)
        cyl = rng.randrange(1, 9)
        total = _r5(_r5(math.pi / 4 * bore * bore * stroke / 1000) * cyl)
        if total > 2000:
            over += 1
    return f"100 seeded engines: {over} with a total displacement over two thousand cubic centimetres and {100 - over} at or under it."

inputs = {'bore_mm': 86, 'stroke_mm': 86, 'cylinders': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

