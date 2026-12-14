"""Demo program for the Knudsen Number Calculator Database (knudsen-number-calculator-signature).
Run: python3 demo-knudsen-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# knudsen-number-calculator-signature record 1: What A Knudsen Number Calculator Is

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
    mean_free_path_m = inp.get("mean_free_path_m")
    length_m = inp.get("length_m")
    velocity_ms = inp.get("velocity_ms")
    viscosity_pas = inp.get("viscosity_pas")
    if not _is_num(mean_free_path_m) or mean_free_path_m < 0.001 or mean_free_path_m > 10:
        return {"error": "The mean free path must be a number from one thousandth to ten."}
    if not _is_num(length_m) or length_m < 0.001 or length_m > 100:
        return {"error": "The length scale must be a number from one thousandth to one hundred."}
    if not _is_num(velocity_ms) or velocity_ms < 1 or velocity_ms > 10000:
        return {"error": "The velocity must be a number from one to ten thousand."}
    if not _is_num(viscosity_pas) or viscosity_pas < 1e-06 or viscosity_pas > 0.01:
        return {"error": "The viscosity must be a number from one millionth to one hundredth."}
    knudsen = _r5(mean_free_path_m / length_m)
    reynolds = _r5(1.225 * velocity_ms * length_m / viscosity_pas)
    collisions_per_path = _r5(length_m / mean_free_path_m)
    mean_free_path_mm = _r5(mean_free_path_m * 1000)
    return {"mean_free_path_m": mean_free_path_m, "length_m": length_m, "velocity_ms": velocity_ms, "viscosity_pas": viscosity_pas, "knudsen": knudsen, "reynolds": reynolds, "collisions_per_path": collisions_per_path, "mean_free_path_mm": mean_free_path_mm}
def _inputs_phrase(inp):
    return f"a knudsen number calculator with mean free path {_fmt(inp.get('mean_free_path_m'))} metres, length scale {_fmt(inp.get('length_m'))} metres, velocity {_fmt(inp.get('velocity_ms'))} metres per second and viscosity {_fmt(inp.get('viscosity_pas'))} pascal seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mean free path {_fmt(inp.get('mean_free_path_m'))} metres, length scale {_fmt(inp.get('length_m'))} metres, velocity {_fmt(inp.get('velocity_ms'))} metres per second and viscosity {_fmt(inp.get('viscosity_pas'))} pascal seconds, the Knudsen number is {_fmt(res['knudsen'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Knudsen number is the mean free path over the length scale, which is {_fmt(res['knudsen'])}." , f"Reynolds number is the density times the velocity times the length over the viscosity, which is {_fmt(res['reynolds'])}." , f"Collisions per path is the length over the mean free path, which is {_fmt(res['collisions_per_path'])}." ]
def alt_line(inp, res):
    return f"Check the Knudsen number the other way: the mean free path over the length scale, which is {_fmt(res['mean_free_path_m'] / res['length_m'])}." 
def alt_agrees(inp, res):
    return abs(res["knudsen"] - (res['mean_free_path_m'] / res['length_m'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Knudsen number {_fmt(res['knudsen'])}", f"Reynolds number {_fmt(res['reynolds'])}", f"collisions per path {_fmt(res['collisions_per_path'])}", f"mean free path {_fmt(res['mean_free_path_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001) / 1000
        if s > 0.01:
            over += 1
    return f'100 seeded knudsen number calculators: {over} above 0.01 and {100 - over} at or under it.'

inputs = {'mean_free_path_m': 0.01, 'length_m': 1, 'velocity_ms': 340, 'viscosity_pas': 1.8e-05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

