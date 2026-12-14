"""Demo program for the Lattice Boltzmann Calculator Database (lattice-boltzmann-calculator-signature).
Run: python3 demo-lattice-boltzmann-calculator-signature.py
The calculator computes from the numbers given.
"""
# lattice-boltzmann-calculator-signature record 1: What A Lattice Boltzmann Calculator Is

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
    density = inp.get("density")
    velocity = inp.get("velocity")
    relaxation = inp.get("relaxation")
    if not _is_num(density) or density < 0.1 or density > 10:
        return {"error": "The density must be a number in its working range."}
    if not _is_num(velocity) or velocity < 0 or velocity > 2:
        return {"error": "The velocity must be a number in its working range."}
    if not _is_num(relaxation) or relaxation < 0.6 or relaxation > 4:
        return {"error": "The relaxation time must be a number in its working range."}
    viscosity = _r5((relaxation - 0.5) / 3)
    reynolds = _r5(density * velocity * 10 / viscosity)
    mach = _r5(velocity / 0.57735)
    collision_freq = _r5(1 / relaxation)
    return {"density": density, "velocity": velocity, "relaxation": relaxation, "viscosity": viscosity, "reynolds": reynolds, "mach": mach, "collision_freq": collision_freq}
def _inputs_phrase(inp):
    return f"a lattice Boltzmann of {_fmt(inp.get('density'))} units, {_fmt(inp.get('velocity'))} units and {_fmt(inp.get('relaxation'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The collision frequency from these inputs is {_fmt(res['collision_freq'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The viscosity is {_fmt(inp.get('relaxation'))} minus one half over three, which is {_fmt(res['viscosity'])}." , f"The Reynolds number is {_fmt(inp.get('density'))} times {_fmt(inp.get('velocity'))} times ten over {_fmt(res['viscosity'])}, which is {_fmt(res['reynolds'])}." , f"The Mach number is {_fmt(inp.get('velocity'))} over the lattice sound speed, which is {_fmt(res['mach'])}." ]
def alt_line(inp, res):
    return f"Check the collision frequency the other way: {_fmt(_r5(1 / res['relaxation']))} from the rounded measures, which is the collision frequency." 
def alt_agrees(inp, res):
    return abs(res["collision_freq"] - _r5(1 / res['relaxation'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"viscosity {_fmt(res['viscosity'])}", f"Reynolds number {_fmt(res['reynolds'])}", f"Mach number {_fmt(res['mach'])}", f"collision frequency {_fmt(res['collision_freq'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 1001) / 100
        v1 = rng.randrange(0, 201) / 100
        v2 = rng.randrange(60, 401) / 100
        r = calc_compute({"density": v0, "velocity": v1, "relaxation": v2})
        if 'viscosity' in r and r['viscosity'] > 0.1:
            over += 1
    return f'100 seeded lattice boltzmann calculators: {over} with a viscosity over one tenth and {100 - over} at or under it.'

inputs = {'density': 1, 'velocity': 0.5, 'relaxation': 1.6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

