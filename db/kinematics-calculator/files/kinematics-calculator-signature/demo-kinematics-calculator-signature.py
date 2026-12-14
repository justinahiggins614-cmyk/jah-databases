"""Demo program for the Kinematics Calculator Database (kinematics-calculator-signature).
Run: python3 demo-kinematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# kinematics-calculator-signature record 1: What A Kinematics Calculator Is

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
    u = inp.get("u")
    a = inp.get("a")
    t = inp.get("t")
    if not _is_num(u):
        return {"error": "The initial velocity must be a number."}
    if not _is_num(a):
        return {"error": "The acceleration must be a number."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number zero or larger."}
    v = u + a * t
    return {"u": u, "a": a, "t": t, "v": _r5(v),
            "s": _r5(u * t + 0.5 * a * t * t), "avg_v": _r5((u + v) / 2.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Starting at velocity {_fmt(res['u'])} with acceleration {_fmt(res['a'])} "
            f"for time {_fmt(res['t'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The final velocity is the initial velocity plus acceleration times "
            "time; the distance is the initial velocity times time plus half the "
            "acceleration times time squared.")

def reject_line(inp, res):
    return (f"An initial velocity of {_fmt(inp.get('u'))} with acceleration "
            f"{_fmt(inp.get('a'))} for time {_fmt(inp.get('t'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"The final velocity is the initial velocity {_fmt(res['u'])} plus acceleration {_fmt(res['a'])} times time {_fmt(res['t'])}, which is {_fmt(res['v'])}.",
            f"The distance is the initial velocity {_fmt(res['u'])} times time {_fmt(res['t'])} plus half the acceleration {_fmt(res['a'])} times time squared, which is {_fmt(res['s'])}.",
            f"The average velocity is the initial velocity plus the final velocity, halved, which is {_fmt(res['avg_v'])}."]

def alt_line(inp, res):
    return (f"Check by average velocity: the average velocity {_fmt(res['avg_v'])} "
            f"times the time {_fmt(res['t'])} is {_fmt(res['s'])}.")

def alt_agrees(inp, res):
    return _close(res["avg_v"] * res["t"], res["s"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"final velocity {_fmt(res['v'])}", f"distance {_fmt(res['s'])}",
            f"average velocity {_fmt(res['avg_v'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(0, 11)
        a = rng.randrange(1, 11)
        t = rng.randrange(1, 6)
        if u * t + 0.5 * a * t * t > 100:
            over += 1
    return f"100 seeded motions: {over} with a distance over 100 and {100 - over} at or under it."

inputs = {'u': 0, 'a': 9.80665, 't': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

