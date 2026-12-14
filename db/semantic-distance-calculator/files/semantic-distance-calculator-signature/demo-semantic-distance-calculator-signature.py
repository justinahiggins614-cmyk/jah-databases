"""Demo program for the Semantic Distance Calculator Database (semantic-distance-calculator-signature).
Run: python3 demo-semantic-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# semantic-distance-calculator-signature record 1: What A Semantic Distance Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    ax = inp.get("ax")
    ay = inp.get("ay")
    az = inp.get("az")
    bx = inp.get("bx")
    by = inp.get("by")
    bz = inp.get("bz")
    if not _is_num(ax) or ax < -100 or ax > 100:
        return {"error": 'The first vector x component must be a number from minus one hundred to one hundred.'}
    if not _is_num(ay) or ay < -100 or ay > 100:
        return {"error": 'The first vector y component must be a number from minus one hundred to one hundred.'}
    if not _is_num(az) or az < -100 or az > 100:
        return {"error": 'The first vector z component must be a number from minus one hundred to one hundred.'}
    if not _is_num(bx) or bx < -100 or bx > 100:
        return {"error": 'The second vector x component must be a number from minus one hundred to one hundred.'}
    if not _is_num(by) or by < -100 or by > 100:
        return {"error": 'The second vector y component must be a number from minus one hundred to one hundred.'}
    if not _is_num(bz) or bz < -100 or bz > 100:
        return {"error": 'The second vector z component must be a number from minus one hundred to one hundred.'}
    _ma = math.sqrt(ax * ax + ay * ay + az * az)
    _mb = math.sqrt(bx * bx + by * by + bz * bz)
    if _ma == 0 or _mb == 0:
        return {"error": "Each vector must have a length larger than zero."}
    dot_product = ax * bx + ay * by + az * bz
    magnitude_a = _ma
    magnitude_b = _mb
    cosine_similarity = dot_product / (magnitude_a * magnitude_b)
    semantic_distance = 1.0 - cosine_similarity
    angle_degrees = math.degrees(math.acos(max(-1.0, min(1.0, cosine_similarity))))
    return {"ax": ax, "ay": ay, "az": az, "bx": bx, "by": by, "bz": bz, "dot_product": _r5(dot_product), "magnitude_a": _r5(magnitude_a), "magnitude_b": _r5(magnitude_b), "cosine_similarity": _r5(cosine_similarity), "semantic_distance": _r5(semantic_distance), "angle_degrees": _r5(angle_degrees)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"first vector x component {_fmt(inp.get('ax'))}")
    _parts.append(f"first vector y component {_fmt(inp.get('ay'))}")
    _parts.append(f"first vector z component {_fmt(inp.get('az'))}")
    _parts.append(f"second vector x component {_fmt(inp.get('bx'))}")
    _parts.append(f"second vector y component {_fmt(inp.get('by'))}")
    _parts.append(f"second vector z component {_fmt(inp.get('bz'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the semantic distance is "
            f"{_fmt(res['semantic_distance'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The dot product is {_fmt(res['dot_product'])}.",
            f"The first length is {_fmt(res['magnitude_a'])}.",
            f"The second length is {_fmt(res['magnitude_b'])}.",
            f"The cosine likeness is {_fmt(res['cosine_similarity'])}.",
            f"The semantic distance is {_fmt(res['semantic_distance'])}.",
            f"The angle is {_fmt(res['angle_degrees'])} degrees.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(1.0 - math.cos(math.radians(res["angle_degrees"])))
    return (f"Work it a second way: the distance from the angle is "
            f"{_fmt(_v)}, the same semantic distance.")

def alt_agrees(inp, res):
    _v = _r5(1.0 - math.cos(math.radians(res["angle_degrees"])))
    return abs(_v - res['semantic_distance']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"dot product {_fmt(res['dot_product'])}",
        f"first length {_fmt(res['magnitude_a'])}",
        f"second length {_fmt(res['magnitude_b'])}",
        f"cosine likeness {_fmt(res['cosine_similarity'])}",
        f"semantic distance {_fmt(res['semantic_distance'])}",
        f"angle {_fmt(res['angle_degrees'])} degrees",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'ax': rng.choice([1, 2, 3, 4, 5]),
            'ay': rng.choice([0, 1, 2, 3, 4]),
            'az': rng.choice([0, 1, 2, 3, 4]),
            'bx': rng.choice([1, 2, 3, 4, 5]),
            'by': rng.choice([0, 1, 2, 3, 4]),
            'bz': rng.choice([0, 1, 2, 3, 4]),
        }
        res = calc_compute(inp)
        if res.get('semantic_distance') is not None and res['semantic_distance'] > 0.5:
            over += 1
    return f"100 seeded semantic distance calculators: {over} with a distance over one half and {100 - over} at or under it."

inputs = {'ax': 1, 'ay': 0, 'az': 0, 'bx': 0, 'by': 1, 'bz': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

