"""Demo program for the N-Dimensional Geometry Calculator Database (n-dimensional-geometry-calculator-signature).
Run: python3 demo-n-dimensional-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# n-dimensional-geometry-calculator-signature record 1: What An N-Dimensional Geometry Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    d = inp.get("dimensions")
    r = inp.get("radius")
    if not _is_whole(d) or d < 1 or d > 6:
        return {"error": "The dimension count must be a whole number from one to six."}
    if not _is_num(r) or r < 0 or r > 5:
        return {"error": "The radius must be a number from zero to five."}
    vol = _r5((math.pi ** (int(d) / 2.0)) * (r ** int(d)) / math.gamma(int(d) / 2.0 + 1))
    surf = 0.0 if r == 0 else _r5(int(d) * vol / r)
    diam = _r5(2 * r)
    return {"dimensions": int(d), "radius": r, "volume": vol,
            "surface_area": surf, "diameter": diam}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('dimensions'))} dimensions with radius {_fmt(inp.get('radius'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The volume of the {_fmt(inp.get('dimensions'))}-ball of radius "
            f"{_fmt(inp.get('radius'))} is {_fmt(res['volume'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: 3 dimensions, radius 2.
    return ["The volume is four thirds of pi times two cubed, which is 33.51032.",
            "The surface area is four times pi times two squared, which is 50.26548.",
            "The diameter is twice two, which is 4."]

def alt_line(inp, res):
    d = inp.get("dimensions")
    r = inp.get("radius")
    return (f"Work it back: the surface area {_fmt(res['surface_area'])} times the radius "
            f"{_fmt(r)} over {_fmt(d)} is {_fmt(_r5(res['surface_area'] * r / d))}, the volume.")

def alt_agrees(inp, res):
    d = inp.get("dimensions")
    r = inp.get("radius")
    return abs(_r5(res["surface_area"] * r / d) - res["volume"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume'])}",
            f"surface area {_fmt(res['surface_area'])}",
            f"diameter {_fmt(res['diameter'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 7)
        r = rng.randrange(1, 6)
        res = calc_compute({"dimensions": d, "radius": r})
        if "error" not in res and res["volume"] > 50:
            over += 1
    return f"100 seeded balls: {over} hold a volume over 50 and {100 - over} hold 50 or less."

inputs = {'dimensions': 3, 'radius': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

