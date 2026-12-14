"""Demo program for the Reservoir Computing Calculator Database (reservoir-computing-calculator-signature).
Run: python3 demo-reservoir-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# reservoir-computing-calculator-signature record 1: What A Reservoir Computing Calculator Is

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
    n = inp.get("neurons")
    d = inp.get("input_dimension")
    r = inp.get("spectral_radius")
    if not _is_whole(n) or n < 1 or n > 1000:
        return {"error": "The neurons must be a whole number from one to one thousand."}
    if not _is_whole(d) or d < 1 or d > 1000:
        return {"error": "The input dimension must be a whole number from one to one thousand."}
    if not _is_num(r) or r <= 0 or r >= 1:
        return {"error": "The spectral radius must be a number more than zero and less than one."}
    n = int(n)
    d = int(d)
    r = float(r)
    return {"neurons": n, "input_dimension": d, "spectral_radius": r,
            "connections": n * n,
            "input_weights": n * d,
            "state_size": n,
            "stability_margin": _r5(1 - r)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('neurons'))} neurons with input dimension {_fmt(inp.get('input_dimension'))} "
            f"and spectral radius {_fmt(inp.get('spectral_radius'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The connections are {_fmt(inp.get('neurons'))} times "
            f"{_fmt(inp.get('neurons'))}, which is {_fmt(res['connections'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The connections are {_fmt(inp.get('neurons'))} times {_fmt(inp.get('neurons'))}, which is {_fmt(res['connections'])}.",
            f"The input weights are {_fmt(inp.get('neurons'))} times {_fmt(inp.get('input_dimension'))}, which is {_fmt(res['input_weights'])}.",
            f"The stability margin is one minus {_fmt(inp.get('spectral_radius'))}, which is {_fmt(res['stability_margin'])}."]

def alt_line(inp, res):
    return (f"Divide back: the connections over the neurons are "
            f"{_fmt(res['connections'])} over {_fmt(inp.get('neurons'))}, which is "
            f"{_fmt(res['connections'] // int(inp.get('neurons')))}, the neurons.")

def alt_agrees(inp, res):
    return res["connections"] // int(inp.get("neurons")) == int(inp.get("neurons"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"connections {_fmt(res['connections'])}",
            f"input weights {_fmt(res['input_weights'])}",
            f"state size {_fmt(res['state_size'])}",
            f"stability margin {_fmt(res['stability_margin'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 501)
        if n * n > 100000:
            over += 1
    return f"100 seeded reservoirs: {over} with connections over a hundred thousand and {100 - over} at or under it."

inputs = {'neurons': 100, 'input_dimension': 10, 'spectral_radius': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

