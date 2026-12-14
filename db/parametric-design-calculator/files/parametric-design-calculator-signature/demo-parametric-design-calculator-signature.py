"""Demo program for the Parametric Design Calculator Database (parametric-design-calculator-signature).
Run: python3 demo-parametric-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# parametric-design-calculator-signature record 1: What A Parametric Design Calculator Is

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
    a = inp.get("size_a")
    b = inp.get("size_b")
    angle = inp.get("angle_deg")
    if not _is_num(a) or a < 0 or a > 100:
        return {"error": "The first size must be a number from zero to one hundred."}
    if not _is_num(b) or b < 0 or b > 100:
        return {"error": "The second size must be a number from zero to one hundred."}
    if not _is_num(angle) or angle < 0 or angle > 360:
        return {"error": "The angle must be a number from zero to three hundred and sixty."}
    x = _r5(a * math.cos(math.radians(angle)))
    y = _r5(b * math.sin(math.radians(angle)))
    r = _r5(math.sqrt(x * x + y * y))
    return {"size_a": _r5(a), "size_b": _r5(b), "angle_deg": _r5(angle),
            "x_value": x, "y_value": y, "radius": r}

def _inputs_phrase(inp):
    return (f"sizes {_fmt(inp.get('size_a'))} and {_fmt(inp.get('size_b'))} at an angle of "
            f"{_fmt(inp.get('angle_deg'))} degrees")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The x value is the first size times the cosine of the angle, which is "
            f"{_fmt(res['size_a'])} times the cosine of {_fmt(res['angle_deg'])} degrees, which is "
            f"{_fmt(res['x_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The x value is {_fmt(inp.get('size_a'))} times the cosine of {_fmt(inp.get('angle_deg'))} degrees, which is {_fmt(res['x_value'])}.",
            f"The y value is {_fmt(inp.get('size_b'))} times the sine of {_fmt(inp.get('angle_deg'))} degrees, which is {_fmt(res['y_value'])}.",
            f"The radius is the square root of {_fmt(res['x_value'])} squared plus {_fmt(res['y_value'])} squared, which is {_fmt(res['radius'])}."]

def alt_line(inp, res):
    return (f"Work it from the two values: the square root of {_fmt(res['x_value'])} squared plus "
            f"{_fmt(res['y_value'])} squared is {_fmt(res['radius'])}, the radius.")

def alt_agrees(inp, res):
    return _r5(math.sqrt(res["x_value"] * res["x_value"] + res["y_value"] * res["y_value"])) == res["radius"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"x value {_fmt(res['x_value'])}",
            f"y value {_fmt(res['y_value'])}",
            f"radius {_fmt(res['radius'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        b = rng.randrange(1, 11)
        angle = rng.randrange(0, 361)
        x = _r5(a * math.cos(math.radians(angle)))
        y = _r5(b * math.sin(math.radians(angle)))
        r = _r5(math.sqrt(x * x + y * y))
        if r > 5:
            over += 1
    return f"100 seeded curves: {over} with a radius over five and {100 - over} at or under it."

inputs = {'size_a': 5, 'size_b': 3, 'angle_deg': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

