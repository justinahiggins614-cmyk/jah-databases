"""Demo program for the Hybrid Computing Optimization Engine Database (hybrid-computing-optimization-engine-signature).
Run: python3 demo-hybrid-computing-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# hybrid-computing-optimization-engine-signature record 1: What A Hybrid Computing Optimization Engine Is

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
    units = inp.get("units")
    workloads = inp.get("workloads")
    cores = inp.get("cores")
    jobs = inp.get("jobs")
    if not _is_whole(units) or units < 2 or units > 1000:
        return {"error": "The unit count must be a whole number from two to one thousand."}
    if not _is_whole(workloads) or workloads < 2 or workloads > 10000:
        return {"error": "The workload count must be a whole number from two to ten thousand."}
    if not _is_whole(cores) or cores < 2 or cores > 10000:
        return {"error": "The core count must be a whole number from two to ten thousand."}
    if not _is_whole(jobs) or jobs < 2 or jobs > 100000:
        return {"error": "The job count must be a whole number from two to one hundred thousand."}
    workloads_per_unit = _r5(inp.get("workloads") / inp.get("units") if inp.get("units") > 0 else 0)
    cores_per_unit = _r5(inp.get("cores") / inp.get("units") if inp.get("units") > 0 else 0)
    jobs_per_core = _r5(inp.get("jobs") / inp.get("cores") if inp.get("cores") > 0 else 0)
    total_tasks = _r5(inp.get("workloads") + inp.get("jobs"))
    return {"units": units, "workloads": workloads, "cores": cores, "jobs": jobs, "workloads_per_unit": workloads_per_unit, "cores_per_unit": cores_per_unit, "jobs_per_core": jobs_per_core, "total_tasks": total_tasks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('units'))}, {_fmt(inp.get('workloads'))}, {_fmt(inp.get('cores'))}, and {_fmt(inp.get('jobs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The workloads per unit is {_fmt(res['workloads_per_unit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The workloads per unit are the workloads over the units, which is {_fmt(res['workloads_per_unit'])}." , f"The cores per unit are the cores over the units, which is {_fmt(res['cores_per_unit'])}." , f"The jobs per core are the jobs over the cores, which is {_fmt(res['jobs_per_core'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the workloads per unit times the units gives {_fmt(_r5(res['workloads_per_unit'] * (inp.get('units'))))} which is the workload count." 
def alt_agrees(inp, res):
    return abs(_r5(res['workloads_per_unit'] * (inp.get('units'))) - (inp.get('workloads'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"workloads per unit {_fmt(res['workloads_per_unit'])}", f"cores per unit {_fmt(res['cores_per_unit'])}", f"jobs per core {_fmt(res['jobs_per_core'])}", f"total tasks {_fmt(res['total_tasks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'units': rng.randrange(2, 1001), 'workloads': rng.randrange(2, 10001), 'cores': rng.randrange(2, 10001), 'jobs': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["workloads_per_unit"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a workloads per unit above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'units': 8, 'workloads': 80, 'cores': 64, 'jobs': 160}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

