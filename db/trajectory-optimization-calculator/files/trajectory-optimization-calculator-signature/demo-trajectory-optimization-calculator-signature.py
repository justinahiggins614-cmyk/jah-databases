"""Demo program for the Trajectory Optimization Calculator Database (trajectory-optimization-calculator-signature).
Run: python3 demo-trajectory-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# trajectory-optimization-calculator-signature record 1: What A Trajectory Optimization Calculator Is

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
    d = inp.get("distance")
    t = inp.get("time")
    m = inp.get("mass")
    if not _is_num(d) or d <= 0:
        return {"error": "The distance must be a number greater than zero."}
    if not _is_num(t) or t <= 0:
        return {"error": "The time must be a number greater than zero."}
    if not _is_num(m) or m <= 0:
        return {"error": "The mass must be a number greater than zero."}
    peak = _r5(2 * d / t)
    return {"distance": d, "time": t, "mass": m,
            "peak_velocity": peak, "avg_velocity": _r5(d / t),
            "energy": _r5(0.5 * m * peak * peak)}

def _inputs_phrase(inp):
    return (f"A distance of {_fmt(inp.get('distance'))} in a time of {_fmt(inp.get('time'))} "
            f"with a mass of {_fmt(inp.get('mass'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The peak velocity is twice the distance over the time, which is "
            f"{_fmt(res['peak_velocity'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The peak velocity is twice the distance over the time, which is {_fmt(res['peak_velocity'])}.",
            f"The average velocity is the distance over the time, which is {_fmt(res['avg_velocity'])}.",
            f"The energy is half the mass times the peak velocity squared, which is {_fmt(res['energy'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the peak velocity times the time over two is "
            f"{_fmt(_r5(res['peak_velocity'] * inp.get('time') / 2))}, the distance.")

def alt_agrees(inp, res):
    return _r5(res["peak_velocity"] * inp.get("time") / 2) == inp.get("distance")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"peak velocity {_fmt(res['peak_velocity'])}",
            f"energy {_fmt(res['energy'])}",
            f"average velocity {_fmt(res['avg_velocity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = (rng.randrange(10, 60)) * 10
        t = rng.randrange(1, 10)
        if 2 * d / t > 100:
            over += 1
    return f"100 seeded trips: {over} with a peak velocity above one hundred and {100 - over} at or under it."

inputs = {'distance': 100, 'time': 10, 'mass': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

