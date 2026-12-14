"""Demo program for the Recursive Computation Calculator Database (recursive-computation-calculator-signature).
Run: python3 demo-recursive-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# recursive-computation-calculator-signature record 1: What A Recursive Computation Calculator Is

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
    branching_factor = inp.get("branching_factor")
    depth = inp.get("depth")
    work_per_call = inp.get("work_per_call")
    if not _is_whole(branching_factor) or branching_factor < 1 or branching_factor > 5:
        return {"error": 'The branches must be a whole number from one to five.'}
    if not _is_whole(depth) or depth < 0 or depth > 20:
        return {"error": 'The depth must be a whole number from zero to twenty.'}
    if not _is_num(work_per_call) or work_per_call < 0 or work_per_call > 1000000:
        return {"error": 'The work for each call must be a number zero or larger.'}
    if branching_factor == 1:
        total_calls = depth + 1
    else:
        total_calls = (branching_factor ** (depth + 1) - 1) / (branching_factor - 1)
    leaf_calls = branching_factor ** depth
    total_work = total_calls * work_per_call
    max_stack_depth = depth + 1
    return {"branching_factor": branching_factor, "depth": depth, "work_per_call": work_per_call, "total_calls": _r5(total_calls), "leaf_calls": _r5(leaf_calls), "total_work": _r5(total_work), "max_stack_depth": _r5(max_stack_depth)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"branches {_fmt(inp.get('branching_factor'))}")
    _parts.append(f"depth {_fmt(inp.get('depth'))}")
    _parts.append(f"work for each call {_fmt(inp.get('work_per_call'))}")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the calls in all is "
            f"{_fmt(res['total_calls'])} calls.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The calls in all is {_fmt(res['total_calls'])} calls.",
            f"The calls at the deepest level is {_fmt(res['leaf_calls'])} calls.",
            f"The work in all is {_fmt(res['total_work'])} units of work.",
            f"The deepest stack is {_fmt(res['max_stack_depth'])} levels.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(((res["leaf_calls"] * inp["branching_factor"] - 1) / (inp["branching_factor"] - 1)) if inp["branching_factor"] > 1 else (inp["depth"] + 1))
    return (f"Work it a second way: the calls from the deepest level is "
            f"{_fmt(_v)} calls, the same calls in all.")

def alt_agrees(inp, res):
    _v = _r5(((res["leaf_calls"] * inp["branching_factor"] - 1) / (inp["branching_factor"] - 1)) if inp["branching_factor"] > 1 else (inp["depth"] + 1))
    return abs(_v - res['total_calls']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"calls in all {_fmt(res['total_calls'])} calls",
        f"calls at the deepest level {_fmt(res['leaf_calls'])} calls",
        f"work in all {_fmt(res['total_work'])} units of work",
        f"deepest stack {_fmt(res['max_stack_depth'])} levels",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'branching_factor': rng.choice([1, 2, 3, 5]),
            'depth': rng.choice([0, 2, 5, 10]),
            'work_per_call': rng.choice([0, 1, 3, 10]),
        }
        res = calc_compute(inp)
        if res.get('total_calls') is not None and res['total_calls'] > 100:
            over += 1
    return f"100 seeded recursive computation calculators: {over} with over one hundred calls and {100 - over} at or under it."

inputs = {'branching_factor': 2, 'depth': 10, 'work_per_call': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

