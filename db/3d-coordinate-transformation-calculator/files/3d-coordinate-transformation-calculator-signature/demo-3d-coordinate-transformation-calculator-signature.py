"""Demo program for the 3D Coordinate Transformation Calculator Database (3d-coordinate-transformation-calculator-signature).
Run: python3 demo-3d-coordinate-transformation-calculator-signature.py
The calculator computes from the numbers given.
"""
# 3d-coordinate-transformation-calculator-signature record 1: What A 3D Coordinate Transformation Calculator Is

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
    x = inp.get("x_coord")
    y = inp.get("y_coord")
    z = inp.get("z_coord")
    angle = inp.get("angle_deg")
    scale = inp.get("scale_factor")
    if not _is_num(x) or x < -1000 or x > 1000:
        return {"error": "The x coordinate must be a number from minus one thousand to one thousand."}
    if not _is_num(y) or y < -1000 or y > 1000:
        return {"error": "The y coordinate must be a number from minus one thousand to one thousand."}
    if not _is_num(z) or z < -1000 or z > 1000:
        return {"error": "The z coordinate must be a number from minus one thousand to one thousand."}
    if not _is_num(angle) or angle < 0 or angle > 360:
        return {"error": "The angle must be a number from zero to three hundred and sixty."}
    if not _is_num(scale) or scale < 0.01 or scale > 100:
        return {"error": "The scale must be a number from one hundredth to one hundred."}
    cos_a = math.cos(math.radians(angle))
    sin_a = math.sin(math.radians(angle))
    xr = _r5(x * cos_a - y * sin_a)
    yr = _r5(x * sin_a + y * cos_a)
    zr = _r5(z)
    xs = _r5(scale * xr)
    ys = _r5(scale * yr)
    zs = _r5(scale * zr)
    return {"x_coord": _r5(x), "y_coord": _r5(y), "z_coord": _r5(z),
            "angle_deg": _r5(angle), "scale_factor": _r5(scale),
            "rotated_x": xr, "rotated_y": yr, "rotated_z": zr,
            "scaled_x": xs, "scaled_y": ys, "scaled_z": zs}

def _inputs_phrase(inp):
    return (f"point ({_fmt(inp.get('x_coord'))}, {_fmt(inp.get('y_coord'))}, {_fmt(inp.get('z_coord'))}) "
            f"rotated by {_fmt(inp.get('angle_deg'))} degrees and scaled by {_fmt(inp.get('scale_factor'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The rotated x is the x times the cosine minus the y times the sine, which is "
            f"{_fmt(res['x_coord'])} times the cosine minus {_fmt(res['y_coord'])} times the sine, "
            f"which is {_fmt(res['rotated_x'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The rotated x is {_fmt(inp.get('x_coord'))} times the cosine minus {_fmt(inp.get('y_coord'))} times the sine, which is {_fmt(res['rotated_x'])}.",
            f"The rotated y is {_fmt(inp.get('x_coord'))} times the sine plus {_fmt(inp.get('y_coord'))} times the cosine, which is {_fmt(res['rotated_y'])}.",
            f"The scaled x is {_fmt(inp.get('scale_factor'))} times {_fmt(res['rotated_x'])}, which is {_fmt(res['scaled_x'])}."]

def alt_line(inp, res):
    return (f"Work it from the rotated point: {_fmt(res['scale_factor'])} times {_fmt(res['rotated_x'])} "
            f"is {_fmt(res['scaled_x'])}, the scaled x.")

def alt_agrees(inp, res):
    return _r5(res["scale_factor"] * res["rotated_x"]) == res["scaled_x"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"rotated point ({_fmt(res['rotated_x'])}, {_fmt(res['rotated_y'])}, {_fmt(res['rotated_z'])})",
            f"scaled point ({_fmt(res['scaled_x'])}, {_fmt(res['scaled_y'])}, {_fmt(res['scaled_z'])})"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(-10, 11)
        y = rng.randrange(-10, 11)
        angle = rng.randrange(0, 361)
        xr = _r5(x * math.cos(math.radians(angle)) - y * math.sin(math.radians(angle)))
        yr = _r5(x * math.sin(math.radians(angle)) + y * math.cos(math.radians(angle)))
        if _r5(math.sqrt(xr * xr + yr * yr)) > 10:
            over += 1
    return f"100 seeded points: {over} with a rotated radius over ten and {100 - over} at or under it."

inputs = {'x_coord': 3, 'y_coord': 4, 'z_coord': 5, 'angle_deg': 90, 'scale_factor': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

