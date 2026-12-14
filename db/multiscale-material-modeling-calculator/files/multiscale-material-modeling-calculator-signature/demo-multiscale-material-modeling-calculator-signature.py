"""Demo program for the Multiscale Material Modeling Calculator Database (multiscale-material-modeling-calculator-signature).
Run: python3 demo-multiscale-material-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiscale-material-modeling-calculator-signature record 1: What A Multiscale Material Modeling Calculator Is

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
    atoms = inp.get("atoms")
    if not _is_whole(atoms) or atoms < 100 or atoms > 1000000:
        return {"error": "The atoms must be a whole number from one hundred to one million."}
    timesteps = inp.get("timesteps")
    if not _is_whole(timesteps) or timesteps < 100 or timesteps > 1000000:
        return {"error": "The timesteps must be a whole number from one hundred to one million."}
    step_fs = inp.get("step_fs")
    if not _is_num(step_fs) or step_fs < 0.1 or step_fs > 100:
        return {"error": "The step size must be a number from one tenth to one hundred."}
    cores = inp.get("cores")
    if not _is_whole(cores) or cores < 1 or cores > 10000:
        return {"error": "The cores must be a whole number from one to ten thousand."}
    total_time = _r5(timesteps * step_fs / 1000)
    atom_steps = _r5(atoms * timesteps)
    per_core = _r5(atom_steps / cores)
    efficiency = _r5(per_core / atom_steps * 100)
    return {"atoms": int(atoms), "timesteps": int(timesteps), "step_fs": step_fs, "cores": int(cores), "total_time": total_time, "atom_steps": atom_steps, "per_core": per_core, "efficiency": efficiency}
def _inputs_phrase(inp):
    return f"a multiscale material modeling calculator with atoms {_fmt(inp.get('atoms'))} atoms, timesteps {_fmt(inp.get('timesteps'))} timesteps, step size {_fmt(inp.get('step_fs'))} femtoseconds and cores {_fmt(inp.get('cores'))} cores"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total time is the timesteps times the step size over one thousand, which is {_fmt(res['total_time'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total time is the timesteps times the step size over one thousand, which is {_fmt(res['total_time'])}.", f"The atom steps is the atoms times the timesteps, which is {_fmt(res['atom_steps'])}.", f"The steps per core is the atom steps over the cores, which is {_fmt(res['per_core'])}."]
def alt_line(inp, res):
    return f"Check the steps per core the other way: the atom steps over the cores, which is {_fmt(_r5(res['atom_steps'] / res['cores']))}."
def alt_agrees(inp, res):
    return abs(res['per_core'] - (_r5(res['atom_steps'] / res['cores']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total time {_fmt(res['total_time'])}", f"atom steps {_fmt(res['atom_steps'])}", f"steps per core {_fmt(res['per_core'])}", f"efficiency {_fmt(res['efficiency'])}"]
def seeded_hundred():
    rng = random.Random(1390)
    over = 0
    for _ in range(100):
        atoms = rng.randrange(100, 1000001)
        timesteps = rng.randrange(100, 1000001)
        step_fs = rng.randrange(10, 10001) / 100
        cores = rng.randrange(1, 10001)
        s = calc_compute({'atoms': atoms, 'timesteps': timesteps, 'step_fs': step_fs, 'cores': cores})
        if s['total_time'] > 5000000:
            over += 1
    return f'100 seeded multiscale material modeling calculators: {over} with total time over five million and {100 - over} at or under it.'

inputs = {'atoms': 10000, 'timesteps': 1000, 'step_fs': 1, 'cores': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

