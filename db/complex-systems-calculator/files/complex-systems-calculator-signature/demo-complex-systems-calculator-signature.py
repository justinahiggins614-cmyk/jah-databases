"""Demo program for the Complex Systems Calculator Database (complex-systems-calculator-signature).
Run: python3 demo-complex-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# complex-systems-calculator-signature record 1: What A Complex Systems Calculator Is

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
    d = inp.get("density")
    c = inp.get("coupling")
    if not _is_whole(n) or n < 0:
        return {"error": "The agent count must be a whole number that is not negative."}
    if not _is_num(d) or d < 0 or d > 1:
        return {"error": "The density must be a number from zero to one."}
    if not _is_num(c) or c < 0 or c > 1:
        return {"error": "The coupling must be a number from zero to one."}
    possible = int(n) * (int(n) - 1) // 2
    inter = _r5(possible * d)
    return {"agents": int(n), "density": d, "coupling": c,
            "possible_pairs": possible, "interactions": inter,
            "emergence": _r5(inter * c)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('agents'))} agents at density {_fmt(inp.get('density'))} "
            f"and coupling {_fmt(inp.get('coupling'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(res['possible_pairs'])} possible pairs at a density of "
            f"{_fmt(inp.get('density'))} give {_fmt(res['interactions'])} interactions.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("agents")
    return [f"The possible pairs from {_fmt(n)} agents are {_fmt(n)} times {_fmt(n - 1)} over 2, which is {_fmt(res['possible_pairs'])}.",
            f"The interactions are {_fmt(res['possible_pairs'])} times {_fmt(inp.get('density'))}, which is {_fmt(res['interactions'])}.",
            f"The emergence is {_fmt(res['interactions'])} times {_fmt(inp.get('coupling'))}, which is {_fmt(res['emergence'])}."]

def alt_line(inp, res):
    return (f"Work it back from the interactions: {_fmt(res['interactions'])} over "
            f"{_fmt(inp.get('density'))} is {_fmt(_r5(res['interactions'] / inp.get('density')))} possible pairs, "
            f"the same count.")

def alt_agrees(inp, res):
    d = inp.get("density")
    if d == 0:
        return res["interactions"] == 0
    return abs(res["interactions"] / d - res["possible_pairs"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible pairs {_fmt(res['possible_pairs'])}",
            f"interactions {_fmt(res['interactions'])}",
            f"emergence {_fmt(res['emergence'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = 2 + rng.randrange(0, 49)
        d = rng.randrange(0, 101) / 100.0
        c = rng.randrange(0, 101) / 100.0
        if n * (n - 1) // 2 * d * c > 20:
            over += 1
    return f"100 seeded complex systems: {over} with an emergence over 20 and {100 - over} at or under it."

inputs = {'agents': 10, 'density': 0.5, 'coupling': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

