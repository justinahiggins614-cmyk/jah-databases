"""Demo program for the Cosine Similarity Calculator Database (cosine-similarity-calculator-signature).
Run: python3 demo-cosine-similarity-calculator-signature.py
The calculator computes from the numbers given.
"""
# cosine-similarity-calculator-signature record 1: What A Cosine Similarity Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def _vec_compute(inp, with_angle):
    ax = inp.get("ax")
    ay = inp.get("ay")
    bx = inp.get("bx")
    by = inp.get("by")
    for _v in (ax, ay, bx, by):
        if not _is_num(_v):
            return {"error": "Each input must be a number."}
    ma = math.sqrt(ax * ax + ay * ay)
    mb = math.sqrt(bx * bx + by * by)
    if ma == 0 or mb == 0:
        return {"error": "A zero vector has no direction, so the cosine has no value."}
    dot = ax * bx + ay * by
    cos = dot / (ma * mb)
    out = {"ax": ax, "ay": ay, "bx": bx, "by": by,
           "dot": _r5(dot), "magnitude_a": _r5(ma), "magnitude_b": _r5(mb),
           "cosine": _r5(cos)}
    if with_angle:
        c = max(-1.0, min(1.0, cos))
        out["angle_degrees"] = _r5(math.degrees(math.acos(c)))
    else:
        out["distance"] = _r5(math.sqrt((ax - bx) * (ax - bx) + (ay - by) * (ay - by)))
    return out

def _vec_inputs_phrase(inp):
    return (f"a first vector of {_fmt(inp.get('ax'))} and {_fmt(inp.get('ay'))}, and a second "
            f"vector of {_fmt(inp.get('bx'))} and {_fmt(inp.get('by'))}")

def _vec_worked_line(inp, res, with_angle):
    if "error" in res:
        return _vec_reject_line(inp, res)
    return f"{_vec_inputs_phrase(inp)} gives {', '.join(_vec_segments(res, with_angle))}."

def _vec_reject_line(inp, res):
    return f"{_vec_inputs_phrase(inp)} is rejected: {res['error']}"

def _vec_step_lines(inp, res, with_angle):
    ax = inp.get("ax")
    ay = inp.get("ay")
    bx = inp.get("bx")
    by = inp.get("by")
    lines = [f"The dot product is {_fmt(ax)} times {_fmt(bx)} plus {_fmt(ay)} times {_fmt(by)}, which is {_fmt(res['dot'])}.",
             f"The first length is the square root of {_fmt(ax)} squared plus {_fmt(ay)} squared, which is {_fmt(res['magnitude_a'])}.",
             f"The second length is the square root of {_fmt(bx)} squared plus {_fmt(by)} squared, which is {_fmt(res['magnitude_b'])}.",
             f"The cosine is {_fmt(res['dot'])} over {_fmt(res['magnitude_a'])} times {_fmt(res['magnitude_b'])}, which is {_fmt(res['cosine'])}."]
    if with_angle:
        lines.append(f"The angle is the inverse cosine of {_fmt(res['cosine'])}, which is {_fmt(res['angle_degrees'])} degrees.")
    else:
        lines.append(f"The distance is the square root of {_fmt(ax)} less {_fmt(bx)}, squared, plus {_fmt(ay)} less {_fmt(by)}, squared, which is {_fmt(res['distance'])}.")
    return lines

def _vec_alt_line(inp, res, with_angle):
    if with_angle:
        return (f"Work it from the angle: the cosine of {_fmt(res['angle_degrees'])} degrees is "
                f"{_fmt(res['cosine'])}, the same cosine.")
    return (f"Work it from the lengths: {_fmt(res['magnitude_a'])} times {_fmt(res['magnitude_b'])} "
            f"times {_fmt(res['cosine'])} is {_fmt(res['dot'])}, the same dot product.")

def _vec_alt_agrees(inp, res, with_angle):
    if with_angle:
        return abs(_r5(math.cos(math.radians(res["angle_degrees"]))) - res["cosine"]) <= 0.00001
    return abs(_r5(res["magnitude_a"] * res["magnitude_b"] * res["cosine"]) - res["dot"]) <= 0.00001

def _vec_segments(res, with_angle):
    segs = [f"dot product {_fmt(res['dot'])}",
            f"first length {_fmt(res['magnitude_a'])}",
            f"second length {_fmt(res['magnitude_b'])}",
            f"cosine {_fmt(res['cosine'])}"]
    if with_angle:
        segs.append(f"angle {_fmt(res['angle_degrees'])} degrees")
    else:
        segs.append(f"distance {_fmt(res['distance'])}")
    return segs

def _vec_seeded_hundred(with_angle):
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ax = rng.randrange(-10, 11)
        ay = rng.randrange(-10, 11)
        bx = rng.randrange(-10, 11)
        by = rng.randrange(-10, 11)
        ma = math.sqrt(ax * ax + ay * ay)
        mb = math.sqrt(bx * bx + by * by)
        if ma == 0 or mb == 0:
            continue
        cos = (ax * bx + ay * by) / (ma * mb)
        if cos > 0.9:
            over += 1
    return f"100 seeded vector pairs: {over} with a cosine over 0.9 and {100 - over} at or under it."

def calc_compute(inp):
    return _vec_compute(inp, True)

def worked_line(inp, res):
    return _vec_worked_line(inp, res, True)

def record_equation(inp, res):
    return (f"the cosine is {_fmt(res['dot'])} over {_fmt(res['magnitude_a'])} times "
            f"{_fmt(res['magnitude_b'])}, which is {_fmt(res['cosine'])}, and the angle is "
            f"{_fmt(res['angle_degrees'])} degrees.")

def reject_line(inp, res):
    return _vec_reject_line(inp, res)

def step_lines(inp, res):
    return _vec_step_lines(inp, res, True)

def alt_line(inp, res):
    return _vec_alt_line(inp, res, True)

def alt_agrees(inp, res):
    return _vec_alt_agrees(inp, res, True)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return _vec_segments(res, True)

def seeded_hundred():
    return _vec_seeded_hundred(True)

inputs = {'ax': 3, 'ay': 4, 'bx': 4, 'by': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

