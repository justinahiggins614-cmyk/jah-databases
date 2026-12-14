"""Demo program for the Turbulence Modeling Calculator Database (turbulence-modeling-calculator-signature).
Run: python3 demo-turbulence-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# turbulence-modeling-calculator-signature record 1: What A Turbulence Modeling Calculator Is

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
    velocity = inp.get("velocity")
    length = inp.get("length")
    viscosity = inp.get("viscosity")
    if not _is_num(velocity) or velocity < 0.1 or velocity > 100:
        return {"error": "The velocity must be a number in its working range."}
    if not _is_num(length) or length < 0.1 or length > 100:
        return {"error": "The length must be a number in its working range."}
    if not _is_num(viscosity) or viscosity < 0.01 or viscosity > 10:
        return {"error": "The viscosity must be a number in its working range."}
    reynolds = _r5(velocity * length / viscosity)
    turbulent_kinetic = _r5(0.5 * pow(velocity, 2) / 10)
    dissipation = _r5(pow(velocity, 3) / length)
    kolmogorov = _r5(pow(pow(viscosity, 3) / dissipation, 0.25))
    return {"velocity": velocity, "length": length, "viscosity": viscosity, "reynolds": reynolds, "turbulent_kinetic": turbulent_kinetic, "dissipation": dissipation, "kolmogorov": kolmogorov}
def _inputs_phrase(inp):
    return f"a turbulence modeling of {_fmt(inp.get('velocity'))} units, {_fmt(inp.get('length'))} units and {_fmt(inp.get('viscosity'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Kolmogorov length from these inputs is {_fmt(res['kolmogorov'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Reynolds number is {_fmt(inp.get('velocity'))} times {_fmt(inp.get('length'))} over {_fmt(inp.get('viscosity'))}, which is {_fmt(res['reynolds'])}." , f"The turbulent kinetic energy is one half times {_fmt(inp.get('velocity'))} squared over ten, which is {_fmt(res['turbulent_kinetic'])}." , f"The dissipation is {_fmt(inp.get('velocity'))} cubed over {_fmt(inp.get('length'))}, which is {_fmt(res['dissipation'])}." ]
def alt_line(inp, res):
    return f"Check the Kolmogorov length the other way: {_fmt(_r5(pow(pow(res['viscosity'], 3) / res['dissipation'], 0.25)))} from the rounded measures, which is the Kolmogorov length." 
def alt_agrees(inp, res):
    return abs(res["kolmogorov"] - _r5(pow(pow(res['viscosity'], 3) / res['dissipation'], 0.25))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Reynolds number {_fmt(res['reynolds'])}", f"turbulent kinetic energy {_fmt(res['turbulent_kinetic'])}", f"dissipation {_fmt(res['dissipation'])}", f"Kolmogorov length {_fmt(res['kolmogorov'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(1, 1001) / 100
        r = calc_compute({"velocity": v0, "length": v1, "viscosity": v2})
        if 'reynolds' in r and r['reynolds'] > 100:
            over += 1
    return f'100 seeded turbulence modeling calculators: {over} with a Reynolds number over one hundred and {100 - over} at or under it.'

inputs = {'velocity': 10, 'length': 5, 'viscosity': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

