"""Demo program for the Ecosystem Simulation Calculator Database (ecosystem-simulation-calculator-signature).
Run: python3 demo-ecosystem-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-simulation-calculator-signature record 1: What An Ecosystem Simulation Calculator Is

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
    s = inp.get("steps")
    a = inp.get("agents")
    i = inp.get("interactions_per_step")
    if not _is_whole(s) or s < 1 or s > 1000:
        return {"error": "The steps must be a whole number from one to one thousand."}
    if not _is_whole(a) or a < 1 or a > 1000:
        return {"error": "The agents must be a whole number from one to one thousand."}
    if not _is_whole(i) or i < 1 or i > 100:
        return {"error": "The interactions per step must be a whole number from one to one hundred."}
    s = int(s)
    a = int(a)
    i = int(i)
    total = s * a * i
    return {"steps": s, "agents": a, "interactions_per_step": i,
            "total_interactions": total,
            "interactions_per_step_total": a * i,
            "interactions_per_agent": s * i,
            "simulated_seconds": _r5(total / 1000)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('steps'))} steps with {_fmt(inp.get('agents'))} agents "
            f"and {_fmt(inp.get('interactions_per_step'))} interactions per step")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total interactions are {_fmt(inp.get('steps'))} times "
            f"{_fmt(inp.get('agents'))} times {_fmt(inp.get('interactions_per_step'))}, which is {_fmt(res['total_interactions'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total interactions are {_fmt(inp.get('steps'))} times {_fmt(inp.get('agents'))} times {_fmt(inp.get('interactions_per_step'))}, which is {_fmt(res['total_interactions'])}.",
            f"The interactions per step are {_fmt(inp.get('agents'))} times {_fmt(inp.get('interactions_per_step'))}, which is {_fmt(res['interactions_per_step_total'])}.",
            f"The simulated seconds are {_fmt(res['total_interactions'])} over one thousand, which is {_fmt(res['simulated_seconds'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total interactions over the steps are "
            f"{_fmt(res['total_interactions'])} over {_fmt(inp.get('steps'))}, which is "
            f"{_fmt(_r5(res['total_interactions'] / int(inp.get('steps'))))}, the agents times the interactions per step.")

def alt_agrees(inp, res):
    return _r5(res["total_interactions"] / int(inp.get("steps"))) == _r5(int(inp.get("agents")) * int(inp.get("interactions_per_step")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total interactions {_fmt(res['total_interactions'])}",
            f"interactions per step {_fmt(res['interactions_per_step_total'])}",
            f"interactions per agent {_fmt(res['interactions_per_agent'])}",
            f"simulated seconds {_fmt(res['simulated_seconds'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 501)
        a = rng.randrange(1, 101)
        i = rng.randrange(1, 51)
        if s * a * i > 100000:
            over += 1
    return f"100 seeded simulations: {over} with total interactions over a hundred thousand and {100 - over} at or under it."

inputs = {'steps': 100, 'agents': 10, 'interactions_per_step': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

