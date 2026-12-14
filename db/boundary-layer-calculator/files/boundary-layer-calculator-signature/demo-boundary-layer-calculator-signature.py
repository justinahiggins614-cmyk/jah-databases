"""Demo program for the Boundary Layer Calculator Database (boundary-layer-calculator-signature).
Run: python3 demo-boundary-layer-calculator-signature.py
The calculator computes from the numbers given.
"""
# boundary-layer-calculator-signature record 1: What A Boundary Layer Calculator Is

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
    velocity_ms = inp.get("velocity_ms")
    length_m = inp.get("length_m")
    viscosity_e6 = inp.get("viscosity_e6")
    if not _is_num(velocity_ms) or velocity_ms < 1 or velocity_ms > 1000:
        return {"error": "The velocity must be a number from one to one thousand."}
    if not _is_num(length_m) or length_m < 0.01 or length_m > 100:
        return {"error": "The length must be a number from one hundredth to one hundred."}
    if not _is_whole(viscosity_e6) or viscosity_e6 < 1 or viscosity_e6 > 100:
        return {"error": "The viscosity must be a whole number from one to one hundred."}
    reynolds = _r5(velocity_ms * length_m / (viscosity_e6 * 0.000001))
    laminar_thickness_mm = _r5(5 * length_m / math.sqrt(reynolds) * 1000)
    turbulent_thickness_mm = _r5(0.37 * length_m / (reynolds ** 0.2) * 1000)
    skin_friction = _r5(0.059 / (reynolds ** 0.2))
    return {"velocity_ms": velocity_ms, "length_m": length_m, "viscosity_e6": int(viscosity_e6), "reynolds": reynolds, "laminar_thickness_mm": laminar_thickness_mm, "turbulent_thickness_mm": turbulent_thickness_mm, "skin_friction": skin_friction}
def _inputs_phrase(inp):
    return f"a boundary layer calculator with velocity {_fmt(inp.get('velocity_ms'))} metres per second, length {_fmt(inp.get('length_m'))} metres and viscosity {_fmt(inp.get('viscosity_e6'))} millionths of a square metre per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From velocity {_fmt(inp.get('velocity_ms'))} metres per second, length {_fmt(inp.get('length_m'))} metres and viscosity {_fmt(inp.get('viscosity_e6'))} millionths of a square metre per second, the laminar thickness is {_fmt(res['laminar_thickness_mm'])} millimetres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Reynolds number is the velocity times the length over the viscosity, which is {_fmt(res['reynolds'])}." , f"Laminar thickness is five lengths over the root of the Reynolds number, in millimetres, which is {_fmt(res['laminar_thickness_mm'])} millimetres." , f"Turbulent thickness is the length over the Reynolds number to the one-fifth power, times zero point three seven, which is {_fmt(res['turbulent_thickness_mm'])} millimetres." ]
def alt_line(inp, res):
    return f"Check the laminar thickness the other way: five lengths over the root of the Reynolds number, in millimetres, which is {_fmt(5 * res['length_m'] / math.sqrt(res['reynolds']) * 1000)}." 
def alt_agrees(inp, res):
    return abs(res["laminar_thickness_mm"] - (5 * res['length_m'] / math.sqrt(res['reynolds']) * 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Reynolds number {_fmt(res['reynolds'])}", f"laminar thickness {_fmt(res['laminar_thickness_mm'])}", f"turbulent thickness {_fmt(res['turbulent_thickness_mm'])}", f"skin friction coefficient {_fmt(res['skin_friction'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1001) / 1
        if s > 100:
            over += 1
    return f'100 seeded boundary layer calculators: {over} above 100 and {100 - over} at or under it.'

inputs = {'velocity_ms': 100, 'length_m': 1, 'viscosity_e6': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

