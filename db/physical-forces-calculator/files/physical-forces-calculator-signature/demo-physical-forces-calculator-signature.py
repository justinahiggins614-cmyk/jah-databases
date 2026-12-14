"""Demo program for the Physical Forces Calculator Database (physical-forces-calculator-signature).
Run: python3 demo-physical-forces-calculator-signature.py
The calculator computes from the numbers given.
"""
# physical-forces-calculator-signature record 1: What A Physical Forces Calculator Is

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
    mas = inp.get("mass")
    acc = inp.get("accel")
    ang = inp.get("angle")
    if not _is_num(mas) or mas < 0.1 or mas > 1000:
        return {"error": "The mass must be a number from one tenth to one thousand."}
    if not _is_num(acc) or acc < 0.1 or acc > 100:
        return {"error": "The acceleration must be a number from one tenth to one hundred."}
    if not _is_num(ang) or ang < 0 or ang > 90:
        return {"error": "The angle must be a number from zero to ninety."}
    force = _r5(mas * acc)
    fx = _r5(force * math.cos(math.radians(ang)))
    fy = _r5(force * math.sin(math.radians(ang)))
    weight = _r5(mas * 9.81)
    return {"mass": mas, "accel": acc, "angle": ang,
            "force": force, "horizontal": fx,
            "vertical": fy, "weight": weight}
def _inputs_phrase(inp):
    return f"a mass of {_fmt(inp.get('mass'))} with acceleration {_fmt(inp.get('accel'))} at angle {_fmt(inp.get('angle'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The force is {_fmt(inp.get('mass'))} times {_fmt(inp.get('accel'))}, which is {_fmt(res['force'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The force is {_fmt(inp.get('mass'))} times {_fmt(inp.get('accel'))}, which is {_fmt(res['force'])}." , f"The horizontal is {_fmt(res['force'])} times the cosine of {_fmt(inp.get('angle'))} degrees, which is {_fmt(res['horizontal'])}." , f"The weight is {_fmt(inp.get('mass'))} times nine point eight one, which is {_fmt(res['weight'])}." ]
def alt_line(inp, res):
    return f"Check the weight the other way: the weight over the mass is {_fmt(_r5(res['weight'] / res['mass']))}, which is nine point eight one." 
def alt_agrees(inp, res):
    return abs(res["weight"] / res["mass"] - 9.81) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"force {_fmt(res['force'])}", f"horizontal {_fmt(res['horizontal'])}", f"vertical {_fmt(res['vertical'])}", f"weight {_fmt(res['weight'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"mass": rng.randrange(10, 100001) / 100, "accel": rng.randrange(10, 10001) / 100, "angle": rng.randrange(0, 9001) / 100}
        res = calc_compute(inp)
        if res["force"] > 100:
            over += 1
    return f'100 seeded physical forces calculators: {over} over one hundred force units in total and {100 - over} at or under one hundred force units in total.'

inputs = {'mass': 10, 'accel': 5, 'angle': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

