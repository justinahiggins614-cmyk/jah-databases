"""Demo program for the Ray Tracing Calculator Database (ray-tracing-calculator-signature).
Run: python3 demo-ray-tracing-calculator-signature.py
The calculator computes from the numbers given.
"""
# ray-tracing-calculator-signature record 1: What A Ray Tracing Calculator Is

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
    rays = inp.get("rays")
    bounces = inp.get("bounces")
    objects = inp.get("objects")
    if not _is_whole(rays) or rays < 1 or rays > 10000000:
        return {"error": "The rays must be a whole number from one to ten million."}
    if not _is_whole(bounces) or bounces < 0 or bounces > 100:
        return {"error": "The bounces must be a whole number from zero to one hundred."}
    if not _is_whole(objects) or objects < 1 or objects > 100000:
        return {"error": "The objects must be a whole number from one to one hundred thousand."}
    rays = int(rays)
    bounces = int(bounces)
    objects = int(objects)
    total_rays = _r5(rays * (bounces + 1))
    intersections = _r5(total_rays * objects)
    return {"rays": rays, "bounces": bounces, "objects": objects,
            "total_rays": total_rays, "intersections": intersections}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('rays'))} rays with {_fmt(inp.get('bounces'))} bounces "
            f"and {_fmt(inp.get('objects'))} objects")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total rays are the rays times the bounces plus one, which is {_fmt(res['rays'])} "
            f"times {_fmt(res['bounces'])} plus one, which is {_fmt(res['total_rays'])} rays.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total rays are {_fmt(inp.get('rays'))} times {_fmt(inp.get('bounces'))} plus one, which is {_fmt(res['total_rays'])} rays.",
            f"The intersections are {_fmt(res['total_rays'])} times {_fmt(inp.get('objects'))}, which is {_fmt(res['intersections'])} intersections."]

def alt_line(inp, res):
    return (f"Work it from the total rays: {_fmt(res['total_rays'])} times {_fmt(res['objects'])} "
            f"is {_fmt(res['intersections'])}, the intersections.")

def alt_agrees(inp, res):
    return _r5(res["total_rays"] * res["objects"]) == res["intersections"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total rays {_fmt(res['total_rays'])}",
            f"intersections {_fmt(res['intersections'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rays = rng.randrange(100000, 2000001)
        bounces = rng.randrange(0, 6)
        total = _r5(rays * (bounces + 1))
        if total > 5000000:
            over += 1
    return f"100 seeded scenes: {over} with over five million total rays and {100 - over} at or under it."

inputs = {'rays': 2073600, 'bounces': 4, 'objects': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

