"""Demo program for the Gravitational Potential Calculator Database (gravitational-potential-calculator-signature).
Run: python3 demo-gravitational-potential-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravitational-potential-calculator-signature record 1: What A Gravitational Potential Calculator Is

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
    m = inp.get("m_kg")
    r = inp.get("r_km")
    h = inp.get("h_km")
    if not _is_num(M) or M <= 0:
        return {"error": "The mass must be a number greater than zero, in Earth masses."}
    if not _is_num(m) or m < 0:
        return {"error": "The test mass must be a number zero or larger."}
    if not _is_num(r) or r <= 0:
        return {"error": "The radius must be a number greater than zero, in kilometres."}
    if not _is_num(h) or h < 0:
        return {"error": "The height must be a number zero or larger, in kilometres."}
    phi = -GM_EARTH * M / (r * 1000.0) / 1e6
    U = phi * m
    g = GM_EARTH * M / ((r * 1000.0) ** 2)
    dU = GM_EARTH * M * m * (1.0 / (r * 1000.0) - 1.0 / ((r + h) * 1000.0)) / 1e6
    return {"M_earth": M, "m_kg": m, "r_km": r, "h_km": h,
            "phi_MJkg": _r5(phi), "U_MJ": _r5(U), "g": _r5(g), "dU_MJ": _r5(dU)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A mass of {_fmt(res['M_earth'])} Earth masses with a test mass of "
            f"{_fmt(res['m_kg'])} at radius {_fmt(res['r_km'])} kilometres and height "
            f"{_fmt(res['h_km'])} kilometres gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The potential is minus the product of the gravitational constant "
            "and the mass of the Earth, times the mass in Earth masses, over the "
            "radius; the potential energy is the potential times the test mass; "
            "the change in energy is the difference of the potentials at the two "
            "heights.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('M_earth'))} Earth masses at radius "
            f"{_fmt(inp.get('r_km'))} kilometres is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"The potential is minus the product of the gravitational constant and the mass of the Earth, times the mass in Earth masses, over the radius, which is {_fmt(res['phi_MJkg'])} megajoules per kilogram.",
            f"The potential energy is the potential {_fmt(res['phi_MJkg'])} times the test mass {_fmt(res['m_kg'])}, which is {_fmt(res['U_MJ'])} megajoules.",
            f"The change in energy is the potential at the higher radius minus the potential at the lower radius, which is {_fmt(res['dU_MJ'])} megajoules."]

def alt_line(inp, res):
    return (f"Check by the product: the product of the gravitational constant and "
            f"the mass of the Earth, times the mass in Earth masses and the test "
            f"mass and the height, over the radius times the radius plus the "
            f"height, is {_fmt(res['dU_MJ'])} megajoules.")

def alt_agrees(inp, res):
    num = GM_EARTH * res["M_earth"] * res["m_kg"] * (res["h_km"] * 1000.0)
    den = (res["r_km"] * 1000.0) * ((res["r_km"] + res["h_km"]) * 1000.0)
    return _close(num / den / 1e6, res["dU_MJ"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"potential {_fmt(res['phi_MJkg'])} megajoules per kilogram",
            f"potential energy {_fmt(res['U_MJ'])} megajoules",
            f"surface gravity {_fmt(res['g'])}",
            f"change in energy {_fmt(res['dU_MJ'])} megajoules"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        M = rng.randrange(1, 11)
        r = rng.randrange(1000, 10000)
        if GM_EARTH * M / (r * 1000.0) / 1e6 > 50:
            over += 1
    return f"100 seeded bodies: {over} with a potential magnitude over 50 and {100 - over} at or under it."

inputs = {'M_earth': 1, 'm_kg': 70, 'r_km': 6371, 'h_km': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

