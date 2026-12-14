"""Demo program for the Gravity Calculator Database (gravity-calculator-signature).
Run: python3 demo-gravity-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravity-calculator-signature record 1: What A Gravity Calculator Is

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
    M = inp.get("M_earth")
    r = inp.get("r_km")
    m = inp.get("m_kg")
    if not _is_num(M) or M <= 0:
        return {"error": "The mass must be a number greater than zero, in Earth masses."}
    if not _is_num(r) or r <= 0:
        return {"error": "The radius must be a number greater than zero, in kilometres."}
    if not _is_num(m) or m < 0:
        return {"error": "The test mass must be a number zero or larger."}
    g = GM_EARTH * M / ((r * 1000.0) ** 2)
    ve = math.sqrt(2.0 * GM_EARTH * M / (r * 1000.0)) / 1000.0
    return {"M_earth": M, "r_km": r, "m_kg": m, "g": _r5(g),
            "W": _r5(m * g), "v_esc_kms": _r5(ve)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A mass of {_fmt(res['M_earth'])} Earth masses at radius {_fmt(res['r_km'])} "
            f"kilometres with a test mass of {_fmt(res['m_kg'])} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Surface gravity is the product of the gravitational constant and "
            "the mass of the Earth, times the mass in Earth masses, over the "
            "radius squared; weight is the test mass times gravity; escape "
            "velocity is the square root of twice that product over the radius.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('M_earth'))} Earth masses at radius "
            f"{_fmt(inp.get('r_km'))} kilometres is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"Surface gravity is the product of the gravitational constant and the mass of the Earth, times the mass in Earth masses, over the radius squared, which is {_fmt(res['g'])}.",
            f"Weight is the test mass {_fmt(res['m_kg'])} times gravity {_fmt(res['g'])}, which is {_fmt(res['W'])}.",
            f"Escape velocity is the square root of twice the product over the radius, which is {_fmt(res['v_esc_kms'])} kilometres per second."]

def alt_line(inp, res):
    return (f"Check by the force: the product of the gravitational constant and "
            f"the mass of the Earth, times the mass in Earth masses and the test "
            f"mass, over the radius squared, is {_fmt(res['W'])}.")

def alt_agrees(inp, res):
    return _close(GM_EARTH * res["M_earth"] * res["m_kg"] / ((res["r_km"] * 1000.0) ** 2), res["W"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gravity {_fmt(res['g'])}", f"weight {_fmt(res['W'])}",
            f"escape velocity {_fmt(res['v_esc_kms'])} kilometres per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        M = rng.randrange(1, 11)
        r = rng.randrange(1000, 10000)
        if GM_EARTH * M / ((r * 1000.0) ** 2) > 10:
            over += 1
    return f"100 seeded bodies: {over} with a gravity over 10 and {100 - over} at or under it."

inputs = {'M_earth': 1, 'r_km': 6371, 'm_kg': 70}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

