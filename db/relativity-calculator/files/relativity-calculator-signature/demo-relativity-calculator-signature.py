"""Demo program for the Relativity Calculator Database (relativity-calculator-signature).
Run: python3 demo-relativity-calculator-signature.py
The calculator computes from the numbers given.
"""
# relativity-calculator-signature record 1: What A Relativity Calculator Is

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
    vf = inp.get("v_frac")
    m = inp.get("m")
    t0 = inp.get("t0")
    L0 = inp.get("L0")
    if not _is_num(vf) or vf < 0 or vf >= 1:
        return {"error": "The speed must be a number zero or larger and less than one, as a fraction of the speed of light."}
    if not _is_num(m) or m < 0:
        return {"error": "The mass must be a number zero or larger."}
    if not _is_num(t0) or t0 < 0:
        return {"error": "The time must be a number zero or larger."}
    if not _is_num(L0) or L0 < 0:
        return {"error": "The length must be a number zero or larger."}
    g = 1.0 / math.sqrt(1.0 - vf * vf)
    return {"v_frac": vf, "m": m, "t0": t0, "L0": L0, "gamma": _r5(g),
            "t": _r5(g * t0), "L": _r5(L0 / g),
            "E_EJ": _r5(m * C_LIGHT * C_LIGHT / 1e18), "m_rel": _r5(g * m)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"At {_fmt(res['v_frac'])} of the speed of light, mass {_fmt(res['m'])} "
            f"with time {_fmt(res['t0'])} and length {_fmt(res['L0'])} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Gamma is one over the square root of one minus the speed squared; "
            "the dilated time is gamma times the rest time; the contracted length "
            "is the rest length over gamma; the rest energy is the mass times the "
            "speed of light squared.")

def reject_line(inp, res):
    return (f"A speed of {_fmt(inp.get('v_frac'))} of the speed of light with mass "
            f"{_fmt(inp.get('m'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"Gamma is one over the square root of one minus {_fmt(res['v_frac'])} squared, which is {_fmt(res['gamma'])}.",
            f"The dilated time is gamma {_fmt(res['gamma'])} times the rest time {_fmt(res['t0'])}, which is {_fmt(res['t'])}.",
            f"The contracted length is the rest length {_fmt(res['L0'])} over gamma {_fmt(res['gamma'])}, which is {_fmt(res['L'])}."]

def alt_line(inp, res):
    return (f"Check by length: the contracted length {_fmt(res['L'])} times gamma "
            f"{_fmt(res['gamma'])} is {_fmt(res['L0'])}.")

def alt_agrees(inp, res):
    return _close(res["L"] * res["gamma"], res["L0"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gamma {_fmt(res['gamma'])}", f"dilated time {_fmt(res['t'])}",
            f"contracted length {_fmt(res['L'])}",
            f"rest energy {_fmt(res['E_EJ'])} exajoules",
            f"relativistic mass {_fmt(res['m_rel'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vf = rng.randrange(0, 90) / 100.0
        g = 1.0 / math.sqrt(1.0 - vf * vf)
        if g > 2:
            over += 1
    return f"100 seeded speeds: {over} with a gamma over 2 and {100 - over} at or under it."

inputs = {'v_frac': 0.4, 'm': 1, 't0': 10, 'L0': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

