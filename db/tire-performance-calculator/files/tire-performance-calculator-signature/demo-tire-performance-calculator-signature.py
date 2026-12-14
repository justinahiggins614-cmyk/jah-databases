"""Demo program for the Tire Performance Calculator Database (tire-performance-calculator-signature).
Run: python3 demo-tire-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# tire-performance-calculator-signature record 1: What A Tire Performance Calculator Is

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
    w = inp.get("width_mm")
    a = inp.get("aspect_ratio")
    rim = inp.get("rim_inches")
    if not _is_whole(w) or w < 0 or w > 500:
        return {"error": "The width must be a whole number from zero to five hundred."}
    if not _is_whole(a) or a < 20 or a > 100:
        return {"error": "The aspect ratio must be a whole number from twenty to one hundred."}
    if not _is_whole(rim) or rim < 10 or rim > 40:
        return {"error": "The rim must be a whole number from ten to forty."}
    w = int(w)
    a = int(a)
    rim = int(rim)
    diameter_mm = _r5(rim * 25.4 + 2 * w * a / 100)
    diameter_in = _r5(diameter_mm / 25.4)
    circumference = _r5(diameter_in * math.pi)
    revs = _r5(63360 / circumference)
    return {"width_mm": w, "aspect_ratio": a, "rim_inches": rim,
            "diameter_mm": diameter_mm, "diameter_in": diameter_in,
            "circumference_in": circumference, "revs_per_mile": revs}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('width_mm'))} millimetres wide with aspect "
            f"{_fmt(inp.get('aspect_ratio'))} on a {_fmt(inp.get('rim_inches'))} inch rim")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The diameter is the rim times twenty-five point four plus twice the "
            f"width times the aspect over one hundred, which is "
            f"{_fmt(res['diameter_mm'])} millimetres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The diameter is {_fmt(inp.get('rim_inches'))} times twenty-five point four plus twice {_fmt(inp.get('width_mm'))} times {_fmt(inp.get('aspect_ratio'))} over one hundred, which is {_fmt(res['diameter_mm'])} millimetres.",
            f"The diameter in inches is {_fmt(res['diameter_mm'])} over twenty-five point four, which is {_fmt(res['diameter_in'])} inches.",
            f"The circumference is {_fmt(res['diameter_in'])} times pi, which is {_fmt(res['circumference_in'])} inches."]

def alt_line(inp, res):
    return (f"Work it from the diameter in inches: {_fmt(res['diameter_in'])} times pi "
            f"is {_fmt(res['circumference_in'])}, the circumference.")

def alt_agrees(inp, res):
    return _r5(res["diameter_in"] * math.pi) == res["circumference_in"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"diameter {_fmt(res['diameter_mm'])} millimetres",
            f"diameter {_fmt(res['diameter_in'])} inches",
            f"circumference {_fmt(res['circumference_in'])} inches",
            f"revolutions per mile {_fmt(res['revs_per_mile'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(150, 301)
        a = rng.randrange(40, 71)
        rim = rng.randrange(13, 21)
        d = _r5(rim * 25.4 + 2 * w * a / 100)
        if d > 650:
            over += 1
    return f"100 seeded tires: {over} with a diameter over six hundred and fifty millimetres and {100 - over} at or under it."

inputs = {'width_mm': 204, 'aspect_ratio': 40, 'rim_inches': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

