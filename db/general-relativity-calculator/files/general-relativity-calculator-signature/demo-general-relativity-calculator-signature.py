"""Demo program for the General Relativity Calculator Database (general-relativity-calculator-signature).
Run: python3 demo-general-relativity-calculator-signature.py
The calculator computes from the numbers given.
"""
# general-relativity-calculator-signature record 1: What A General Relativity Calculator Is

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
    M = inp.get("M_solar")
    r = inp.get("r_km")
    t0 = inp.get("t0")
    if not _is_num(M) or M <= 0:
        return {"error": "The mass must be a number greater than zero, in suns."}
    if not _is_num(r) or r <= 0:
        return {"error": "The radius must be a number greater than zero, in kilometres."}
    if not _is_num(t0) or t0 < 0:
        return {"error": "The time must be a number zero or larger."}
    rs = 2.0 * G_CONST * M * M_SUN / (C_LIGHT * C_LIGHT) / 1000.0
    if r <= rs:
        return {"error": "The radius must be larger than the Schwarzschild radius: inside it the formula gives no real time."}
    f = math.sqrt(1.0 - rs / r)
    return {"M_solar": M, "r_km": r, "t0": t0, "rs_km": _r5(rs),
            "factor": _r5(f), "t": _r5(t0 / f), "z": _r5(1.0 / f - 1.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A mass of {_fmt(res['M_solar'])} suns at radius {_fmt(res['r_km'])} "
            f"kilometres with time {_fmt(res['t0'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The Schwarzschild radius is twice the gravitational constant times "
            "the mass over the speed of light squared; the time factor is the "
            "square root of one minus the Schwarzschild radius over the radius; "
            "the dilated time is the rest time over the factor.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('M_solar'))} suns at radius "
            f"{_fmt(inp.get('r_km'))} kilometres is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"The Schwarzschild radius is twice the gravitational constant times the mass over the speed of light squared, which is {_fmt(res['rs_km'])} kilometres.",
            f"The time factor is the square root of one minus the Schwarzschild radius {_fmt(res['rs_km'])} over the radius {_fmt(res['r_km'])}, which is {_fmt(res['factor'])}.",
            f"The dilated time is the rest time {_fmt(res['t0'])} over the factor {_fmt(res['factor'])}, which is {_fmt(res['t'])}."]

def alt_line(inp, res):
    return (f"Check by the ratio: the factor squared plus the Schwarzschild radius "
            f"over the radius is one.")

def alt_agrees(inp, res):
    return _close(res["factor"] ** 2 + res["rs_km"] / res["r_km"], 1.0)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Schwarzschild radius {_fmt(res['rs_km'])} kilometres",
            f"time factor {_fmt(res['factor'])}",
            f"dilated time {_fmt(res['t'])}",
            f"redshift {_fmt(res['z'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        M = rng.randrange(1, 10)
        r = rng.randrange(1000, 100000)
        rs = 2.0 * G_CONST * M * M_SUN / (C_LIGHT * C_LIGHT) / 1000.0
        f = math.sqrt(1.0 - rs / r)
        if f < 0.999:
            over += 1
    return f"100 seeded masses: {over} with a time factor under 0.999 and {100 - over} at or over it."

inputs = {'M_solar': 1, 'r_km': 10000, 't0': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

