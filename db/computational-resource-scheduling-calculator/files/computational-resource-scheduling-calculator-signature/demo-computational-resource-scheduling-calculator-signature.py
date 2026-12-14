"""Demo program for the Computational Resource Scheduling Calculator Database (computational-resource-scheduling-calculator-signature).
Run: python3 demo-computational-resource-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-resource-scheduling-calculator-signature record 1: What A Computational Resource Scheduling Calculator Is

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
    jobs = inp.get("jobs")
    if not _is_whole(jobs) or jobs < 1 or jobs > 100000:
        return {"error": "The jobs must be a whole number from one to one hundred thousand."}
    jobs = int(jobs)
    cores = inp.get("cores")
    if not _is_whole(cores) or cores < 1 or cores > 10000:
        return {"error": "The cores must be a whole number from one to ten thousand."}
    cores = int(cores)
    seconds_per_job = inp.get("seconds_per_job")
    if not _is_num(seconds_per_job) or seconds_per_job < 1 or seconds_per_job > 3600:
        return {"error": "The seconds per job must be a number from one to three thousand six hundred."}
    total_core_seconds = _r5(jobs * seconds_per_job)
    wall_seconds = _r5(total_core_seconds / cores)
    jobs_per_core = _r5(jobs / cores)
    throughput_per_hour = _r5(cores / seconds_per_job * 3600)
    return {"jobs": jobs, "cores": cores, "seconds_per_job": seconds_per_job, "total_core_seconds": total_core_seconds, "wall_seconds": wall_seconds, "jobs_per_core": jobs_per_core, "throughput_per_hour": throughput_per_hour}
def _inputs_phrase(inp):
    return f"a computational resource scheduling calculator of {_fmt(inp.get('jobs'))} jobs, {_fmt(inp.get('cores'))} cores, and {_fmt(inp.get('seconds_per_job'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total core seconds are {_fmt(inp.get('jobs'))} times {_fmt(inp.get('seconds_per_job'))}, which is {_fmt(res['total_core_seconds'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total core seconds are {_fmt(inp.get('jobs'))} times {_fmt(inp.get('seconds_per_job'))}, which is {_fmt(res['total_core_seconds'])}." , f"The wall seconds are {_fmt(res['total_core_seconds'])} over {_fmt(inp.get('cores'))}, which is {_fmt(res['wall_seconds'])}." , f"The jobs per core are {_fmt(inp.get('jobs'))} over {_fmt(inp.get('cores'))}, which is {_fmt(res['jobs_per_core'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the wall seconds times the cores is {_fmt(_r5(res['wall_seconds'] * res['cores']))}, which is the total core seconds." 
def alt_agrees(inp, res):
    return abs(res["wall_seconds"] * res["cores"] - res["total_core_seconds"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total core seconds {_fmt(res['total_core_seconds'])}", f"wall seconds {_fmt(res['wall_seconds'])}", f"jobs per core {_fmt(res['jobs_per_core'])}", f"throughput per hour {_fmt(res['throughput_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        jobs = rng.randrange(1, 100001)
        cores = rng.randrange(1, 10001)
        seconds_per_job = rng.randrange(100, 360001) / 100
        res = calc_compute({"jobs": jobs, "cores": cores, "seconds_per_job": seconds_per_job})
        if "error" not in res and res["total_core_seconds"] > 100000.0:
            over += 1
    return f'100 seeded computational resource scheduling calculators: {over} with total core seconds over 100000 and {100 - over} at or under it.'

inputs = {'jobs': 1000, 'cores': 10, 'seconds_per_job': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

