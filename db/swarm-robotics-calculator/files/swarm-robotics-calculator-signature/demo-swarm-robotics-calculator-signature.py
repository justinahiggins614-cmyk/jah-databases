"""Demo program for the Swarm Robotics Calculator Database (swarm-robotics-calculator-signature).
Run: python3 demo-swarm-robotics-calculator-signature.py
The calculator computes from the numbers given.
"""
# swarm-robotics-calculator-signature record 1: What A Swarm Robotics Calculator Is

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
    robots = inp.get("robots")
    area = inp.get("area")
    crange = inp.get("comm_range")
    tasks = inp.get("tasks")
    if not _is_whole(robots) or robots < 2 or robots > 1000:
        return {"error": "The robots must be a whole number from two to one thousand."}
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(crange) or crange <= 0 or crange > 100:
        return {"error": "The communication range must be a number greater than zero and no more than one hundred."}
    if not _is_whole(tasks) or tasks < 1 or tasks > 10000:
        return {"error": "The tasks must be a whole number from one to ten thousand."}
    density = _r5(robots / area)
    coverage = _r5(robots * math.pi * crange * crange)
    overlap = _r5(coverage / area)
    tpr = _r5(tasks / robots)
    return {"robots": int(robots), "area": area, "comm_range": crange,
            "tasks": int(tasks), "density": density, "coverage": coverage,
            "overlap_ratio": overlap, "tasks_per_robot": tpr}
def _inputs_phrase(inp):
    return f"a swarm of {_fmt(inp.get('robots'))} robots over {_fmt(inp.get('area'))} square metres with a range of {_fmt(inp.get('comm_range'))} metres and {_fmt(inp.get('tasks'))} tasks" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is {_fmt(inp.get('robots'))} over {_fmt(inp.get('area'))}, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('robots'))} over {_fmt(inp.get('area'))}, which is {_fmt(res['density'])}." , f"The coverage is {_fmt(inp.get('robots'))} times pi times {_fmt(inp.get('comm_range'))} squared, which is {_fmt(res['coverage'])}." , f"The tasks per robot are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('robots'))}, which is {_fmt(res['tasks_per_robot'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: the overlap ratio times the area is {_fmt(_r5(res['overlap_ratio'] * res['area']))}, near the coverage." 
def alt_agrees(inp, res):
    return abs(res["overlap_ratio"] * res["area"] - res["coverage"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"coverage {_fmt(res['coverage'])}", f"overlap ratio {_fmt(res['overlap_ratio'])}", f"tasks per robot {_fmt(res['tasks_per_robot'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(2, 101)
        a = rng.randrange(1, 1001)
        if r / a > 0.5:
            over += 1
    return f'100 seeded swarms: {over} with more than half a robot per square metre and {100 - over} at or under it.'

inputs = {'robots': 10, 'area': 100, 'comm_range': 5, 'tasks': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

