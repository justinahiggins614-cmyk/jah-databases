"""Demo program for the Newtonian Mechanics Calculator Database (newtonian-mechanics-calculator-signature).
Run: python3 demo-newtonian-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# newtonian-mechanics-calculator-signature record 1: What A Newtonian Mechanics Calculator Is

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
    m1 = inp.get("m1_earth")
    m2 = inp.get("m2")
    r = inp.get("r_km")
    m = inp.get("m")
    a = inp.get("a")
    if not _is_num(m1) or m1 < 0:
        return {"error": "The first mass must be a number zero or larger, in Earth masses."}
    if not _is_num(m2) or m2 < 0:
        return {"error": "The second mass must be a number zero or larger."}
    if not _is_num(r) or r <= 0:
        return {"error": "The distance must be a number greater than zero, in kilometres."}
    if not _is_num(m) or m < 0:
        return {"error": "The mass must be a number zero or larger."}
    if not _is_num(a):
        return {"error": "The acceleration must be a number."}
    fg = GM_EARTH * m1 * m2 / ((r * 1000.0) ** 2)
    return {"m1_earth": m1, "m2": m2, "r_km": r, "m": m, "a": a,
            "F_grav": _r5(fg), "F_net": _r5(m * a)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A first mass of {_fmt(res['m1_earth'])} Earth masses and a second mass "
            f"of {_fmt(res['m2'])} at distance {_fmt(res['r_km'])} kilometres, with "
            f"mass {_fmt(res['m'])} and acceleration {_fmt(res['a'])}, give "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The gravitational force is the gravitational constant times the two "
            "masses over the distance squared; the net force is mass times "
            "acceleration.")

def reject_line(inp, res):
    return (f"A first mass of {_fmt(inp.get('m1_earth'))} Earth masses at distance "
            f"{_fmt(inp.get('r_km'))} kilometres is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"The gravitational force is the product of the gravitational constant and the mass of the Earth, times the first mass in Earth masses and the second mass, over the distance squared, which is {_fmt(res['F_grav'])}.",
            f"The net force is the mass {_fmt(res['m'])} times the acceleration {_fmt(res['a'])}, which is {_fmt(res['F_net'])}.",
            f"Both forces come from the same rules: one pulls masses together, the other speeds a mass up."]

def alt_line(inp, res):
    return (f"Check by surface gravity: the gravity at the distance times the "
            f"second mass {_fmt(res['m2'])} is {_fmt(res['F_grav'])}.")

def alt_agrees(inp, res):
    g = GM_EARTH * res["m1_earth"] / ((res["r_km"] * 1000.0) ** 2)
    return _close(g * res["m2"], res["F_grav"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gravitational force {_fmt(res['F_grav'])}",
            f"net force {_fmt(res['F_net'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m1 = rng.randrange(1, 6)
        m2 = rng.randrange(1, 101)
        r = rng.randrange(1000, 10000)
        if GM_EARTH * m1 * m2 / ((r * 1000.0) ** 2) > 100:
            over += 1
    return f"100 seeded pairs: {over} with a gravitational force over 100 and {100 - over} at or under it."

inputs = {'m1_earth': 1, 'm2': 70, 'r_km': 6371, 'm': 10, 'a': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

