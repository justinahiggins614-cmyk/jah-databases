"""Demo program for the Work Calculator Database (work-calculator-signature).
Run: python3 demo-work-calculator-signature.py
The calculator computes from the numbers given.
"""
# work-calculator-signature record 1: What A Work Calculator Is

import math, re, random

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
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _close(a, b):
    return abs(a - b) <= 0.0001 * max(1.0, abs(b))


G_CONST = 6.67430e-11
C_LIGHT = 299792458
M_EARTH = 5.972e24
M_SUN = 1.98847e30
GM_EARTH = G_CONST * M_EARTH
H_PLANCK = 6.62607015e-34
H_BAR = 1.054571817e-34
M_ELECTRON = 9.1093837015e-31
E_CHARGE = 1.602176634e-19


def calc_compute(inp):
    F = inp.get("F")
    d = inp.get("d")
    th = inp.get("theta_deg")
    t = inp.get("t")
    if not _is_num(F):
        return {"error": "The force must be a number."}
    if not _is_num(d) or d < 0:
        return {"error": "The distance must be a number zero or larger."}
    if not _is_num(th):
        return {"error": "The angle must be a number."}
    if not _is_num(t) or t <= 0:
        return {"error": "The time must be a number greater than zero."}
    W = F * d * math.cos(math.radians(th))
    return {"F": F, "d": d, "theta_deg": th, "t": t, "W": _r5(W), "P": _r5(W / t)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Force {_fmt(res['F'])} over distance {_fmt(res['d'])} at angle "
            f"{_fmt(res['theta_deg'])} degrees in time {_fmt(res['t'])} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Work is force times distance times the cosine of the angle; power "
            "is work over time.")

def reject_line(inp, res):
    return (f"A force of {_fmt(inp.get('F'))} over distance {_fmt(inp.get('d'))} "
            f"in time {_fmt(inp.get('t'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"Work is force {_fmt(res['F'])} times distance {_fmt(res['d'])} times the cosine of the angle {_fmt(res['theta_deg'])} degrees, which is {_fmt(res['W'])}.",
            f"Power is work {_fmt(res['W'])} over time {_fmt(res['t'])}, which is {_fmt(res['P'])}.",
            f"When the angle is a right angle the cosine is zero, so the work is zero."]

def alt_line(inp, res):
    return (f"Check by power: force {_fmt(res['F'])} times distance {_fmt(res['d'])} "
            f"over time {_fmt(res['t'])} times the cosine is {_fmt(res['P'])}.")

def alt_agrees(inp, res):
    return _r5(res["F"] * math.cos(math.radians(res["theta_deg"])) * res["d"] / res["t"]) == _r5(res["P"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"work {_fmt(res['W'])}", f"power {_fmt(res['P'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        F = rng.randrange(1, 101)
        d = rng.randrange(1, 11)
        if F * d > 500:
            over += 1
    return f"100 seeded pushes: {over} with work over 500 and {100 - over} at or under it."

inputs = {'F': 100, 'd': 5, 'theta_deg': 0, 't': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

