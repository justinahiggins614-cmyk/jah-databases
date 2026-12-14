"""Demo program for the Road Geometric Design Calculator Database (road-geometric-design-calculator-signature).
Run: python3 demo-road-geometric-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# road-geometric-design-calculator-signature record 1: What A Road Geometric Design Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    v = inp.get("speed_mph")
    t = inp.get("reaction_time_s")
    f = inp.get("friction")
    g = inp.get("grade")
    e = inp.get("superelevation")
    if not _is_num(v) or v < 10 or v > 80:
        return {"error": "The speed must be a number from ten to eighty."}
    if not _is_num(t) or t < 1 or t > 5:
        return {"error": "The reaction time must be a number from one to five."}
    if not _is_num(f) or f < 0.1 or f > 0.9:
        return {"error": "The friction must be a number from one tenth to nine tenths."}
    if not _is_num(g) or g < -0.1 or g > 0.1:
        return {"error": "The grade must be a number from minus one tenth to one tenth."}
    if not _is_num(e) or e < 0 or e > 0.12:
        return {"error": "The superelevation must be a number from zero to twelve hundredths."}
    if f + g < 0.05:
        return {"error": "The friction plus the grade must be at least five hundredths."}
    perc = _r5(1.47 * v * t)
    braking = _r5(v * v / (30 * (f + g)))
    ssd = _r5(perc + braking)
    radius = _r5(v * v / (15 * (e + f)))
    return {"speed_mph": v, "reaction_time_s": t, "friction": f, "grade": g,
            "superelevation": e, "perception_distance_ft": perc,
            "braking_distance_ft": braking, "stopping_distance_ft": ssd,
            "curve_radius_ft": radius}
def _inputs_phrase(inp):
    return f"a speed of {_fmt(inp.get('speed_mph'))} miles per hour, a reaction time of {_fmt(inp.get('reaction_time_s'))} seconds, a friction of {_fmt(inp.get('friction'))}, a grade of {_fmt(inp.get('grade'))}, and a superelevation of {_fmt(inp.get('superelevation'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stopping distance is {_fmt(res['stopping_distance_ft'])} feet." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The perception distance is one point four seven times the speed times the reaction time, which is {_fmt(res['perception_distance_ft'])} feet." , f"The braking distance is the speed squared over thirty times the friction plus the grade, which is {_fmt(res['braking_distance_ft'])} feet." , f"The stopping distance is the perception distance plus the braking distance, which is {_fmt(res['stopping_distance_ft'])} feet, and the curve radius is {_fmt(res['curve_radius_ft'])} feet." ]
def alt_line(inp, res):
    return f"Check the stopping distance the other way: the perception distance plus the braking distance is {_fmt(_r5(res['perception_distance_ft'] + res['braking_distance_ft']))}, which is the stopping distance." 
def alt_agrees(inp, res):
    return abs(res["stopping_distance_ft"] - (res["perception_distance_ft"] + res["braking_distance_ft"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stopping distance {_fmt(res['stopping_distance_ft'])}", f"curve radius {_fmt(res['curve_radius_ft'])}", f"perception distance {_fmt(res['perception_distance_ft'])}", f"braking distance {_fmt(res['braking_distance_ft'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(10, 81)
        t = rng.randrange(10, 51) / 10
        f = rng.randrange(10, 91) / 100
        g = rng.randrange(-10, 11) / 100
        e = rng.randrange(0, 13) / 100
        radius = v * v / (15 * (e + f))
        if radius < 300:
            over += 1
    return f'100 seeded roads: {over} need a curve radius under three hundred feet and {100 - over} need more.'

inputs = {'speed_mph': 40, 'reaction_time_s': 2.5, 'friction': 0.35, 'grade': 0, 'superelevation': 0.06}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

