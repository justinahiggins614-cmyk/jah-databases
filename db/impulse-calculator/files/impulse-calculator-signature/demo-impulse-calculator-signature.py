"""Demo program for the Impulse Calculator Database (impulse-calculator-signature).
Run: python3 demo-impulse-calculator-signature.py
The calculator computes from the numbers given.
"""
# impulse-calculator-signature record 1: What An Impulse Calculator Is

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
    t = inp.get("t")
    m = inp.get("m")
    v0 = inp.get("v0")
    if not _is_num(F):
        return {"error": "The force must be a number."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    if not _is_num(m) or m <= 0:
        return {"error": "The mass must be a number greater than zero."}
    if not _is_num(v0):
        return {"error": "The starting velocity must be a number."}
    J = F * t
    dv = J / m
    return {"F": F, "t": t, "m": m, "v0": v0, "J": _r5(J),
            "dv": _r5(dv), "v1": _r5(v0 + dv), "dp": _r5(J)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Force {_fmt(res['F'])} for time {_fmt(res['t'])} on mass {_fmt(res['m'])} "
            f"from velocity {_fmt(res['v0'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Impulse is force times time; the change in velocity is the impulse "
            "over the mass; the change in momentum equals the impulse.")

def reject_line(inp, res):
    return (f"A force of {_fmt(inp.get('F'))} for time {_fmt(inp.get('t'))} on mass "
            f"{_fmt(inp.get('m'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"Impulse is force {_fmt(res['F'])} times time {_fmt(res['t'])}, which is {_fmt(res['J'])}.",
            f"The change in velocity is the impulse {_fmt(res['J'])} over the mass {_fmt(res['m'])}, which is {_fmt(res['dv'])}.",
            f"The final velocity is the starting velocity {_fmt(res['v0'])} plus the change {_fmt(res['dv'])}, which is {_fmt(res['v1'])}."]

def alt_line(inp, res):
    return (f"Check by momentum: the starting velocity {_fmt(res['v0'])} plus the "
            f"impulse {_fmt(res['J'])} over the mass {_fmt(res['m'])} "
            f"is {_fmt(res['v1'])}.")

def alt_agrees(inp, res):
    return _r5(res["v0"] + res["J"] / res["m"]) == _r5(res["v1"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"impulse {_fmt(res['J'])}",
            f"change in velocity {_fmt(res['dv'])}",
            f"final velocity {_fmt(res['v1'])}",
            f"change in momentum {_fmt(res['dp'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        F = rng.randrange(1, 101)
        t = rng.randrange(1, 11)
        if F * t / 10.0 > 100:
            over += 1
    return f"100 seeded pushes: {over} with an impulse over 100 and {100 - over} at or under it."

inputs = {'F': 50, 't': 0.2, 'm': 5, 'v0': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

