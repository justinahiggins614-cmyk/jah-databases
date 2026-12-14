"""Demo program for the Inertial Confinement Calculator Database (inertial-confinement-calculator-signature).
Run: python3 demo-inertial-confinement-calculator-signature.py
The calculator computes from the numbers given.
"""
# inertial-confinement-calculator-signature record 1: What An Inertial Confinement Calculator Is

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
    capsule_mm = inp.get("capsule_mm")
    compression = inp.get("compression")
    laser_mj = inp.get("laser_mj")
    if not _is_num(capsule_mm) or capsule_mm < 0.1 or capsule_mm > 5:
        return {"error": "The capsule must be a number from one tenth to five."}
    if not _is_whole(compression) or compression < 1 or compression > 100:
        return {"error": "The compression must be a whole number from one to one hundred."}
    if not _is_num(laser_mj) or laser_mj < 0.1 or laser_mj > 10:
        return {"error": "The laser energy must be a number from one tenth to ten."}
    final_radius_um = _r5(capsule_mm * 1000 / compression)
    density_factor = _r5(math.pow(compression, 3))
    gain = _r5(laser_mj * compression / 10)
    yield_mj = _r5(laser_mj * gain)
    return {"capsule_mm": capsule_mm, "compression": int(compression), "laser_mj": laser_mj, "final_radius_um": final_radius_um, "density_factor": density_factor, "gain": gain, "yield_mj": yield_mj}
def _inputs_phrase(inp):
    return f"An inertial confinement calculator with capsule {_fmt(inp.get('capsule_mm'))} millimetres, compression {_fmt(inp.get('compression'))}, laser energy {_fmt(inp.get('laser_mj'))} megajoules"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The final radius is {_fmt(inp.get('capsule_mm'))} times one thousand over {_fmt(inp.get('compression'))}, which is {_fmt(res['final_radius_um'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The final radius is {_fmt(inp.get('capsule_mm'))} times one thousand over {_fmt(inp.get('compression'))}, which is {_fmt(res['final_radius_um'])}.", f"The density factor is {_fmt(inp.get('compression'))} to the power of three, which is {_fmt(res['density_factor'])}.", f"The gain is {_fmt(inp.get('laser_mj'))} times {_fmt(inp.get('compression'))} over ten, which is {_fmt(res['gain'])}."]
def alt_line(inp, res):
    return f"Check the final radius the other way: the capsule times one thousand over the compression is {_fmt(_r5(res['capsule_mm'] * 1000 / res['compression']))}, which is the final radius."
def alt_agrees(inp, res):
    return abs(res['final_radius_um'] - (res['capsule_mm'] * 1000 / res['compression'])) <= 0.00001 * max(1, abs(res['final_radius_um']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"final radius {_fmt(res['final_radius_um'])}", f"density factor {_fmt(res['density_factor'])}", f"gain {_fmt(res['gain'])}", f"yield {_fmt(res['yield_mj'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"capsule_mm": rng.randrange(10, 501) / 100, "compression": rng.randrange(1, 101), "laser_mj": rng.randrange(10, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['final_radius_um'] > 100:
            over += 1
    return f'100 seeded inertial confinement calculators: {over} with final radius over 100 and {100 - over} at or under it.'

inputs = {'capsule_mm': 1, 'compression': 10, 'laser_mj': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

