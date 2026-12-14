"""Demo program for the Particle Collision Calculator Database (particle-collision-calculator-signature).
Run: python3 demo-particle-collision-calculator-signature.py
The calculator computes from the numbers given.
"""
# particle-collision-calculator-signature record 1: What A Particle Collision Calculator Is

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
    m1 = inp.get("mass_1")
    v1 = inp.get("velocity_1")
    m2 = inp.get("mass_2")
    v2 = inp.get("velocity_2")
    if not _is_num(m1) or m1 <= 0:
        return {"error": "The first mass must be a number greater than zero."}
    if not _is_num(m2) or m2 <= 0:
        return {"error": "The second mass must be a number greater than zero."}
    if not _is_num(v1):
        return {"error": "The first velocity must be a number."}
    if not _is_num(v2):
        return {"error": "The second velocity must be a number."}
    total = m1 + m2
    w1 = _r5(((m1 - m2) * v1 + 2 * m2 * v2) / total)
    w2 = _r5(((m2 - m1) * v2 + 2 * m1 * v1) / total)
    return {"mass_1": m1, "velocity_1": v1, "mass_2": m2, "velocity_2": v2,
            "final_velocity_1": w1, "final_velocity_2": w2,
            "momentum_before": _r5(m1 * v1 + m2 * v2),
            "momentum_after": _r5(m1 * w1 + m2 * w2),
            "energy_before": _r5(0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2),
            "energy_after": _r5(0.5 * m1 * w1 * w1 + 0.5 * m2 * w2 * w2)}

def _inputs_phrase(inp):
    return (f"A mass of {_fmt(inp.get('mass_1'))} at {_fmt(inp.get('velocity_1'))} meeting "
            f"a mass of {_fmt(inp.get('mass_2'))} at {_fmt(inp.get('velocity_2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first final speed is the masses and speeds combined, "
            f"which is {_fmt(res['final_velocity_1'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first final speed is {_fmt(res['final_velocity_1'])} and the second final speed is {_fmt(res['final_velocity_2'])}.",
            f"The momentum before is {_fmt(res['momentum_before'])} and the momentum after is {_fmt(res['momentum_after'])}.",
            f"The energy before is {_fmt(res['energy_before'])} and the energy after is {_fmt(res['energy_after'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the momentum after minus the momentum before is "
            f"{_fmt(res['momentum_after'])} minus {_fmt(res['momentum_before'])}, which is "
            f"{_fmt(_r5(res['momentum_after'] - res['momentum_before']))}, no momentum lost.")

def alt_agrees(inp, res):
    return _r5(res["momentum_after"] - res["momentum_before"]) == 0.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first final speed {_fmt(res['final_velocity_1'])}",
            f"second final speed {_fmt(res['final_velocity_2'])}",
            f"momentum before {_fmt(res['momentum_before'])}",
            f"momentum after {_fmt(res['momentum_after'])}",
            f"energy before {_fmt(res['energy_before'])}",
            f"energy after {_fmt(res['energy_after'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m1 = rng.randrange(1, 10)
        v1 = rng.randrange(1, 10)
        m2 = rng.randrange(1, 10)
        v2 = rng.randrange(0, 5)
        w1 = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2)
        if w1 > 5:
            over += 1
    return f"100 seeded collisions: {over} with a first final speed above five and {100 - over} at or under it."

inputs = {'mass_1': 2, 'velocity_1': 3, 'mass_2': 1, 'velocity_2': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

