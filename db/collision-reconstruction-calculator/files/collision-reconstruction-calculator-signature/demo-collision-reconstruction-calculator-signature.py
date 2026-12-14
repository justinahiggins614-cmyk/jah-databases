"""Demo program for the Collision Reconstruction Calculator Database (collision-reconstruction-calculator-signature).
Run: python3 demo-collision-reconstruction-calculator-signature.py
The calculator computes from the numbers given.
"""
# collision-reconstruction-calculator-signature record 1: What A Collision Reconstruction Calculator Is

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
    mass_a_kg = inp.get("mass_a_kg")
    if not _is_num(mass_a_kg) or mass_a_kg < 1 or mass_a_kg > 100000:
        return {"error": "The first mass must be a number from one to one hundred thousand."}
    speed_a = inp.get("speed_a")
    if not _is_num(speed_a) or speed_a < 1 or speed_a > 200:
        return {"error": "The first speed must be a number from one to two hundred."}
    mass_b_kg = inp.get("mass_b_kg")
    if not _is_num(mass_b_kg) or mass_b_kg < 1 or mass_b_kg > 100000:
        return {"error": "The second mass must be a number from one to one hundred thousand."}
    speed_b = inp.get("speed_b")
    if not _is_num(speed_b) or speed_b < 1 or speed_b > 200:
        return {"error": "The second speed must be a number from one to two hundred."}
    momentum_a = _r5(mass_a_kg * speed_a)
    momentum_b = _r5(mass_b_kg * speed_b)
    total_momentum = _r5(momentum_a + momentum_b)
    combined_speed = _r5(total_momentum / (mass_a_kg + mass_b_kg))
    return {"mass_a_kg": mass_a_kg, "speed_a": speed_a, "mass_b_kg": mass_b_kg, "speed_b": speed_b, "momentum_a": momentum_a, "momentum_b": momentum_b, "total_momentum": total_momentum, "combined_speed": combined_speed}
def _inputs_phrase(inp):
    return f"a collision reconstruction calculator of {_fmt(inp.get('mass_a_kg'))} kilograms, {_fmt(inp.get('speed_a'))} speed, {_fmt(inp.get('mass_b_kg'))} kilograms, and {_fmt(inp.get('speed_b'))} speed"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The momentum of the first is {_fmt(inp.get('mass_a_kg'))} times {_fmt(inp.get('speed_a'))}, which is {_fmt(res['momentum_a'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The momentum of the first is {_fmt(inp.get('mass_a_kg'))} times {_fmt(inp.get('speed_a'))}, which is {_fmt(res['momentum_a'])}." , f"The momentum of the second is {_fmt(inp.get('mass_b_kg'))} times {_fmt(inp.get('speed_b'))}, which is {_fmt(res['momentum_b'])}." , f"The total momentum is {_fmt(res['momentum_a'])} plus {_fmt(res['momentum_b'])}, which is {_fmt(res['total_momentum'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the first momentum plus the second momentum is {_fmt(_r5(res['momentum_a'] + res['momentum_b']))}, which is the total momentum." 
def alt_agrees(inp, res):
    return abs(res["momentum_a"] + res["momentum_b"] - res["total_momentum"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first momentum {_fmt(res['momentum_a'])}", f"second momentum {_fmt(res['momentum_b'])}", f"total momentum {_fmt(res['total_momentum'])}", f"combined speed {_fmt(res['combined_speed'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mass_a_kg = rng.randrange(100, 10000001) / 100
        speed_a = rng.randrange(100, 20001) / 100
        mass_b_kg = rng.randrange(100, 10000001) / 100
        speed_b = rng.randrange(100, 20001) / 100
        res = calc_compute({"mass_a_kg": mass_a_kg, "speed_a": speed_a, "mass_b_kg": mass_b_kg, "speed_b": speed_b})
        if "error" not in res and res["momentum_a"] > 20000.0:
            over += 1
    return f'100 seeded collision reconstruction calculators: {over} with first momentum over 20000 and {100 - over} at or under it.'

inputs = {'mass_a_kg': 1000, 'speed_a': 20, 'mass_b_kg': 2000, 'speed_b': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

