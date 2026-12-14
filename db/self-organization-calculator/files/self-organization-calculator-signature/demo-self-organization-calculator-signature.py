"""Demo program for the Self-Organization Calculator Database (self-organization-calculator-signature).
Run: python3 demo-self-organization-calculator-signature.py
The calculator computes from the numbers given.
"""
# self-organization-calculator-signature record 1: What A Self-Organization Calculator Is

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

def calc_compute(inp):
    n = inp.get("agents")
    r = inp.get("rate")
    t = inp.get("steps")
    if not _is_whole(n) or n < 0:
        return {"error": "The agent count must be a whole number that is not negative."}
    if not _is_num(r) or r < 0 or r > 1:
        return {"error": "The ordering rate must be a number from zero to one."}
    if not _is_whole(t) or t < 0:
        return {"error": "The step count must be a whole number that is not negative."}
    remaining = _r5((1.0 - r) ** int(t))
    order = _r5(1.0 - remaining)
    return {"agents": int(n), "rate": r, "steps": int(t),
            "entropy_remaining": remaining, "order": order,
            "organized": _r5(int(n) * order)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('agents'))} agents at an ordering rate of {_fmt(inp.get('rate'))} "
            f"for {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The disorder left after {_fmt(inp.get('steps'))} steps is "
            f"{_fmt(res['entropy_remaining'])}, so the order is {_fmt(res['order'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    r = inp.get("rate")
    return [f"The disorder left after {_fmt(inp.get('steps'))} steps is {_fmt(1.0 - r)} to the power of {_fmt(inp.get('steps'))}, which is {_fmt(res['entropy_remaining'])}.",
            f"The order is 1 minus {_fmt(res['entropy_remaining'])}, which is {_fmt(res['order'])}.",
            f"The organized agents are {_fmt(inp.get('agents'))} times {_fmt(res['order'])}, which is {_fmt(res['organized'])}."]

def alt_line(inp, res):
    return (f"Work it from the disorder left: 1 minus {_fmt(res['entropy_remaining'])} "
            f"is {_fmt(res['order'])}, the same order.")

def alt_agrees(inp, res):
    return abs((1.0 - res["entropy_remaining"]) - res["order"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"disorder left {_fmt(res['entropy_remaining'])}",
            f"order {_fmt(res['order'])}",
            f"organized agents {_fmt(res['organized'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 101) / 100.0
        t = rng.randrange(0, 21)
        if 1.0 - (1.0 - r) ** t > 0.5:
            over += 1
    return f"100 seeded self-organizing runs: {over} with an order over 0.5 and {100 - over} at or under it."

inputs = {'agents': 100, 'rate': 0.1, 'steps': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

