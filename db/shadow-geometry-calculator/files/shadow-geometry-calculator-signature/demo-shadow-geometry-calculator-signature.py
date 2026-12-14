"""Demo program for the Shadow Geometry Calculator Database (shadow-geometry-calculator-signature).
Run: python3 demo-shadow-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# shadow-geometry-calculator-signature record 1: What A Shadow Geometry Calculator Is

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
    height = inp.get("height_m")
    angle = inp.get("angle_deg")
    width = inp.get("width_m")
    if not _is_num(height) or height < 0 or height > 1000:
        return {"error": "The height must be a number from zero to one thousand."}
    if not _is_num(angle) or angle < 1 or angle > 89:
        return {"error": "The angle must be a number from one to eighty-nine."}
    if not _is_num(width) or width < 0 or width > 1000:
        return {"error": "The width must be a number from zero to one thousand."}
    length = _r5(height / math.tan(math.radians(angle)))
    area = _r5(length * width)
    ratio = _r5(length / height) if height > 0 else 0
    return {"height_m": _r5(height), "angle_deg": _r5(angle), "width_m": _r5(width),
            "shadow_length_m": length, "shadow_area_m2": area, "length_ratio": ratio}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('height_m'))} metres high at an angle of {_fmt(inp.get('angle_deg'))} degrees "
            f"and {_fmt(inp.get('width_m'))} metres wide")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The shadow length is the height over the tangent of the angle, which is "
            f"{_fmt(res['height_m'])} over the tangent of {_fmt(res['angle_deg'])} degrees, which is "
            f"{_fmt(res['shadow_length_m'])} metres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = [f"The shadow length is {_fmt(inp.get('height_m'))} over the tangent of {_fmt(inp.get('angle_deg'))} degrees, which is {_fmt(res['shadow_length_m'])} metres.",
             f"The shadow area is {_fmt(res['shadow_length_m'])} times {_fmt(inp.get('width_m'))}, which is {_fmt(res['shadow_area_m2'])} square metres."]
    if inp.get("height_m"):
        lines.append(f"The ratio is {_fmt(res['shadow_length_m'])} over {_fmt(inp.get('height_m'))}, which is {_fmt(res['length_ratio'])}.")
    else:
        lines.append("With no height there is no ratio to take.")
    return lines

def alt_line(inp, res):
    return (f"Work it from the length: {_fmt(res['shadow_length_m'])} times {_fmt(res['width_m'])} "
            f"is {_fmt(res['shadow_area_m2'])}, the shadow area.")

def alt_agrees(inp, res):
    return _r5(res["shadow_length_m"] * res["width_m"]) == res["shadow_area_m2"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"shadow length {_fmt(res['shadow_length_m'])} metres",
            f"shadow area {_fmt(res['shadow_area_m2'])} square metres",
            f"length ratio {_fmt(res['length_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        height = rng.randrange(1, 21)
        angle = rng.randrange(15, 76)
        length = _r5(height / math.tan(math.radians(angle)))
        if length > 10:
            over += 1
    return f"100 seeded shadows: {over} with a shadow length over ten metres and {100 - over} at or under it."

inputs = {'height_m': 10, 'angle_deg': 30, 'width_m': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

