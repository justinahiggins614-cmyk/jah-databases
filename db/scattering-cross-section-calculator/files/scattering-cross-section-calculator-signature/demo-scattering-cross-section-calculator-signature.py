"""Demo program for the Scattering Cross-Section Calculator Database (scattering-cross-section-calculator-signature).
Run: python3 demo-scattering-cross-section-calculator-signature.py
The calculator computes from the numbers given.
"""
# scattering-cross-section-calculator-signature record 1: What A Scattering Cross-Section Calculator Is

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
    energy = inp.get("energy")
    angle = inp.get("angle")
    radius = inp.get("radius")
    if not _is_num(energy) or energy < 1 or energy > 1000:
        return {"error": "The energy must be a number in its working range."}
    if not _is_num(angle) or angle < 5 or angle > 180:
        return {"error": "The angle must be a number in its working range."}
    if not _is_num(radius) or radius < 0.1 or radius > 10:
        return {"error": "The radius must be a number in its working range."}
    geometric = _r5(math.pi * pow(radius, 2))
    differential = _r5(pow(radius, 2) * 10000 / (energy * energy) / pow(math.sin(angle * math.pi / 360), 2))
    total = _r5(geometric * 2)
    impact = _r5(radius * math.cos(angle * math.pi / 180))
    return {"energy": energy, "angle": angle, "radius": radius, "geometric": geometric, "differential": differential, "total": total, "impact": impact}
def _inputs_phrase(inp):
    return f"a scattering cross-section of {_fmt(inp.get('energy'))} units, {_fmt(inp.get('angle'))} degrees and {_fmt(inp.get('radius'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The impact parameter from these inputs is {_fmt(res['impact'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The geometric cross section is pi times {_fmt(inp.get('radius'))} squared, which is {_fmt(res['geometric'])}." , f"The differential cross section is {_fmt(inp.get('radius'))} squared times ten thousand over {_fmt(inp.get('energy'))} squared over sine squared of half of {_fmt(inp.get('angle'))} degrees, which is {_fmt(res['differential'])}." , f"The total cross section is {_fmt(res['geometric'])} times two, which is {_fmt(res['total'])}." ]
def alt_line(inp, res):
    return f"Check the impact parameter the other way: {_fmt(_r5(res['radius'] * math.cos(res['angle'] * math.pi / 180)))} from the rounded measures, which is the impact parameter." 
def alt_agrees(inp, res):
    return abs(res["impact"] - _r5(res['radius'] * math.cos(res['angle'] * math.pi / 180))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"geometric cross section {_fmt(res['geometric'])}", f"differential cross section {_fmt(res['differential'])}", f"total cross section {_fmt(res['total'])}", f"impact parameter {_fmt(res['impact'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 100001) / 100
        v1 = rng.randrange(500, 18001) / 100
        v2 = rng.randrange(10, 1001) / 100
        r = calc_compute({"energy": v0, "angle": v1, "radius": v2})
        if 'geometric' in r and r['geometric'] > 10:
            over += 1
    return f'100 seeded scattering cross section calculators: {over} with a geometric cross section over ten and {100 - over} at or under it.'

inputs = {'energy': 100, 'angle': 90, 'radius': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

