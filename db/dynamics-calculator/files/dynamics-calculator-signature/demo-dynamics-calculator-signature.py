"""Demo program for the Dynamics Calculator Database (dynamics-calculator-signature).
Run: python3 demo-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# dynamics-calculator-signature record 1: What A Dynamics Calculator Is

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
    m = inp.get("m")
    F = inp.get("F")
    t = inp.get("t")
    v0 = inp.get("v0")
    if not _is_num(m) or m <= 0:
        return {"error": "The mass must be a number greater than zero."}
    if not _is_num(F):
        return {"error": "The force must be a number."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    if not _is_num(v0):
        return {"error": "The starting velocity must be a number."}
    a = F / m
    dv = F * t / m
    return {"m": m, "F": F, "t": t, "v0": v0, "a": _r5(a),
            "dv": _r5(dv), "v1": _r5(v0 + dv), "dp": _r5(F * t)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Mass {_fmt(res['m'])} under force {_fmt(res['F'])} for time {_fmt(res['t'])} "
            f"from velocity {_fmt(res['v0'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Acceleration is force over mass; the change in velocity is force "
            "times time over mass; the change in momentum is force times time.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('m'))} under force {_fmt(inp.get('F'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"Acceleration is force {_fmt(res['F'])} over mass {_fmt(res['m'])}, which is {_fmt(res['a'])}.",
            f"The change in velocity is force {_fmt(res['F'])} times time {_fmt(res['t'])} over mass {_fmt(res['m'])}, which is {_fmt(res['dv'])}.",
            f"The final velocity is the starting velocity {_fmt(res['v0'])} plus the change {_fmt(res['dv'])}, which is {_fmt(res['v1'])}."]

def alt_line(inp, res):
    return (f"Check by momentum: the starting velocity {_fmt(res['v0'])} plus the "
            f"change in momentum {_fmt(res['dp'])} over the mass {_fmt(res['m'])} "
            f"is {_fmt(res['v1'])}.")

def alt_agrees(inp, res):
    return _r5(res["v0"] + res["dp"] / res["m"]) == _r5(res["v1"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"acceleration {_fmt(res['a'])}",
            f"change in velocity {_fmt(res['dv'])}",
            f"final velocity {_fmt(res['v1'])}",
            f"change in momentum {_fmt(res['dp'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 11)
        F = rng.randrange(1, 51)
        t = rng.randrange(1, 6)
        if F * t > 100:
            over += 1
    return f"100 seeded pushes: {over} with a change in momentum over 100 and {100 - over} at or under it."

inputs = {'m': 5, 'F': 10, 't': 2, 'v0': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

