"""Demo program for the Scheduling Optimization Calculator Database (scheduling-optimization-calculator-signature).
Run: python3 demo-scheduling-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# scheduling-optimization-calculator-signature record 1: What A Scheduling Optimization Calculator Is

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
    jobs = inp.get('jobs')
    if not _is_whole(jobs) or jobs < 1 or jobs > 1000:
        return {"error": 'The jobs must be a whole number from one to one thousand.'}
    machines = inp.get('machines')
    if not _is_whole(machines) or machines < 1 or machines > 100:
        return {"error": 'The machines must be a whole number from one to one hundred.'}
    processing = inp.get('processing')
    if not _is_num(processing) or processing < 0.1 or processing > 1000:
        return {"error": 'The processing must be a number from one tenth to one thousand.'}
    makespan = _r5(jobs * processing / machines)
    work = _r5(jobs * processing)
    jpm = _r5(jobs / machines)
    avg = _r5(processing * (jobs + 1) / 2)
    return {"jobs": int(jobs), "machines": int(machines),
            "processing": processing, "makespan_lower": makespan,
            "total_work": work, "jobs_per_machine": jpm,
            "avg_completion": avg}
def _inputs_phrase(inp):
    return f"a scheduling optimization of {_fmt(inp.get('jobs'))} jobs, {_fmt(inp.get('machines'))} machines, and processing {_fmt(inp.get('processing'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The makespan bound is {_fmt(inp.get('jobs'))} times {_fmt(inp.get('processing'))} over {_fmt(inp.get('machines'))}, which is {_fmt(res['makespan_lower'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The makespan bound is {_fmt(inp.get('jobs'))} times {_fmt(inp.get('processing'))} over {_fmt(inp.get('machines'))}, which is {_fmt(res['makespan_lower'])}." , f"The total work is {_fmt(inp.get('jobs'))} times {_fmt(inp.get('processing'))}, which is {_fmt(res['total_work'])}." , f"The average completion is {_fmt(inp.get('processing'))} times {_fmt(inp.get('jobs') + 1)} over two, which is {_fmt(res['avg_completion'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the makespan bound times the machines is {_fmt(_r5(res['makespan_lower'] * res['machines']))}, which is the total work." 
def alt_agrees(inp, res):
    return abs(res["makespan_lower"] * res["machines"] - res["total_work"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"makespan bound {_fmt(res['makespan_lower'])}", f"total work {_fmt(res['total_work'])}", f"jobs per machine {_fmt(res['jobs_per_machine'])}", f"avg completion {_fmt(res['avg_completion'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        jobs = rng.randrange(1, 1001)
        machines = rng.randrange(1, 101)
        processing = rng.randrange(10, 100001) / 100
        r = calc_compute(dict(jobs=jobs, machines=machines, processing=processing))
        if r.get('makespan_lower', 0) > 25.0:
            over += 1
    return f'100 seeded scheduling Optimization Calculators: {over} with a makespan bound over {_fmt(25.0)} and {100 - over} at or under it.'

inputs = {'jobs': 20, 'machines': 4, 'processing': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

