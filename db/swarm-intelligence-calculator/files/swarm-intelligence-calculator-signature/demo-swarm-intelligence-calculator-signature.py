"""Demo program for the Swarm Intelligence Calculator Database (swarm-intelligence-calculator-signature).
Run: python3 demo-swarm-intelligence-calculator-signature.py
The calculator computes from the numbers given.
"""
# swarm-intelligence-calculator-signature record 1: What A Swarm Intelligence Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    particles = inp.get("particles")
    iterations = inp.get("iterations")
    dimensions = inp.get("dimensions")
    seconds_per_evaluation = inp.get("seconds_per_evaluation")
    if not _is_whole(particles) or particles < 1 or particles > 10000:
        return {"error": 'The particles must be a whole number of one or more.'}
    if not _is_whole(iterations) or iterations < 0 or iterations > 10000:
        return {"error": 'The steps must be a whole number zero or larger.'}
    if not _is_whole(dimensions) or dimensions < 1 or dimensions > 100:
        return {"error": 'The dimensions must be a whole number of one or more.'}
    if not _is_num(seconds_per_evaluation) or seconds_per_evaluation < 1e-06 or seconds_per_evaluation > 3600:
        return {"error": 'The seconds for each check must be a number larger than zero.'}
    total_evaluations = particles * iterations
    coordinate_updates = total_evaluations * dimensions
    total_seconds = total_evaluations * seconds_per_evaluation
    evaluations_per_second = 1.0 / seconds_per_evaluation
    return {"particles": particles, "iterations": iterations, "dimensions": dimensions, "seconds_per_evaluation": seconds_per_evaluation, "total_evaluations": _r5(total_evaluations), "coordinate_updates": _r5(coordinate_updates), "total_seconds": _r5(total_seconds), "evaluations_per_second": _r5(evaluations_per_second)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"particles {_fmt(inp.get('particles'))}")
    _parts.append(f"steps {_fmt(inp.get('iterations'))}")
    _parts.append(f"dimensions {_fmt(inp.get('dimensions'))}")
    _parts.append(f"seconds for each check {_fmt(inp.get('seconds_per_evaluation'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the checks in all is "
            f"{_fmt(res['total_evaluations'])} checks.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The checks in all is {_fmt(res['total_evaluations'])} checks.",
            f"The coordinate changes is {_fmt(res['coordinate_updates'])} changes.",
            f"The search time is {_fmt(res['total_seconds'])} seconds.",
            f"The checks in a second is {_fmt(res['evaluations_per_second'])} checks.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["coordinate_updates"] / inp["dimensions"])
    return (f"Work it a second way: the checks from the coordinate changes is "
            f"{_fmt(_v)} checks, the same checks in all.")

def alt_agrees(inp, res):
    _v = _r5(res["coordinate_updates"] / inp["dimensions"])
    return abs(_v - res['total_evaluations']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"checks in all {_fmt(res['total_evaluations'])} checks",
        f"coordinate changes {_fmt(res['coordinate_updates'])} changes",
        f"search time {_fmt(res['total_seconds'])} seconds",
        f"checks in a second {_fmt(res['evaluations_per_second'])} checks",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'particles': rng.choice([1, 10, 30, 100]),
            'iterations': rng.choice([1, 10, 100, 500]),
            'dimensions': rng.choice([1, 2, 4, 8]),
            'seconds_per_evaluation': rng.choice([0.01, 0.05, 0.1, 0.5]),
        }
        res = calc_compute(inp)
        if res.get('total_evaluations') is not None and res['total_evaluations'] > 1000:
            over += 1
    return f"100 seeded swarm intelligence calculators: {over} with over one thousand checks and {100 - over} at or under it."

inputs = {'particles': 30, 'iterations': 100, 'dimensions': 4, 'seconds_per_evaluation': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

