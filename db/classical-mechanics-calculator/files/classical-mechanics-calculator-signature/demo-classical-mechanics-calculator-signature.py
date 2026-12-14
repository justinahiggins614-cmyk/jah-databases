"""Demo program for the Classical Mechanics Calculator Database (classical-mechanics-calculator-signature).
Run: python3 demo-classical-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# classical-mechanics-calculator-signature record 1: What A Classical Mechanics Calculator Is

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
    v = inp.get("v")
    a = inp.get("a")
    if not _is_num(m) or m < 0:
        return {"error": "The mass must be a number zero or larger."}
    if not _is_num(v):
        return {"error": "The velocity must be a number."}
    if not _is_num(a):
        return {"error": "The acceleration must be a number."}
    return {"m": m, "v": v, "a": a, "force": _r5(m * a),
            "momentum": _r5(m * v), "kinetic_energy": _r5(0.5 * m * v * v)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Mass {_fmt(res['m'])} with velocity {_fmt(res['v'])} and acceleration "
            f"{_fmt(res['a'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"Force is mass times acceleration; momentum is mass times velocity; "
            f"kinetic energy is half the mass times the velocity squared.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('m'))} with velocity {_fmt(inp.get('v'))} "
            f"and acceleration {_fmt(inp.get('a'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"Force is mass {_fmt(res['m'])} times acceleration {_fmt(res['a'])}, which is {_fmt(res['force'])}.",
            f"Momentum is mass {_fmt(res['m'])} times velocity {_fmt(res['v'])}, which is {_fmt(res['momentum'])}.",
            f"Kinetic energy is half of mass {_fmt(res['m'])} times velocity {_fmt(res['v'])} squared, which is {_fmt(res['kinetic_energy'])}."]

def alt_line(inp, res):
    return (f"Check by momentum: momentum {_fmt(res['momentum'])} squared over twice "
            f"mass {_fmt(res['m'])} is {_fmt(res['kinetic_energy'])}.")

def alt_agrees(inp, res):
    if res["m"] == 0:
        return res["kinetic_energy"] == 0
    return _r5(res["momentum"] ** 2 / (2.0 * res["m"])) == _r5(res["kinetic_energy"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"force {_fmt(res['force'])}", f"momentum {_fmt(res['momentum'])}",
            f"kinetic energy {_fmt(res['kinetic_energy'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 11)
        v = rng.randrange(1, 11)
        if 0.5 * m * v * v > 100:
            over += 1
    return f"100 seeded masses: {over} with a kinetic energy over 100 and {100 - over} at or under it."

inputs = {'m': 2, 'v': 3, 'a': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

