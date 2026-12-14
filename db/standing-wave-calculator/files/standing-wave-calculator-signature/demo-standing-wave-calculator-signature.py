"""Demo program for the Standing Wave Calculator Database (standing-wave-calculator-signature).
Run: python3 demo-standing-wave-calculator-signature.py
The calculator computes from the numbers given.
"""
# standing-wave-calculator-signature record 1: What A Standing Wave Calculator Is

import math, re, random
from fractions import Fraction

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
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for escape-velocity
    # masses/radii, where 3-decimal scientific loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _pt2(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ")"

def _pt3(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ", " + _fmt(p[2]) + ")"

def _pt4(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ", " + _fmt(p[2]) + ", " + _fmt(p[3]) + ")"

def _pts2_str(pts):
    return ", ".join(_pt2(p) for p in pts)

def _dist2(ax, ay, bx, by):
    return math.hypot(bx - ax, by - ay)

def _tri_area(ax, ay, bx, by, cx, cy):
    return abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2.0

def _circumcenter(ax, ay, bx, by, cx, cy):
    d = 2.0 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-12:
        return None
    sq = lambda x, y: x * x + y * y
    ux = (sq(ax, ay) * (by - cy) + sq(bx, by) * (cy - ay) + sq(cx, cy) * (ay - by)) / d
    uy = (sq(ax, ay) * (cx - bx) + sq(bx, by) * (ax - cx) + sq(cx, cy) * (bx - ax)) / d
    return (ux, uy)

def _tri_points(inp):
    return (inp.get("ax"), inp.get("ay"), inp.get("bx"), inp.get("by"),
            inp.get("cx"), inp.get("cy"))

def _check_tri(inp):
    ax, ay, bx, by, cx, cy = _tri_points(inp)
    for v in (ax, ay, bx, by, cx, cy):
        if not _is_num(v):
            return None, "Each vertex coordinate must be a number."
    if _tri_area(ax, ay, bx, by, cx, cy) < 1e-12:
        return None, "The three points must form a triangle: they must not lie on one line."
    return (ax, ay, bx, by, cx, cy), None


def calc_compute(inp):
    speed = inp.get("wave_speed")
    length = inp.get("length_m")
    mode = inp.get("mode")
    if not _is_num(speed) or speed < 0:
        return {"error": "The wave speed must be a number zero or larger."}
    if not _is_num(length) or length <= 0:
        return {"error": "The length must be a number larger than zero."}
    if not isinstance(mode, int) or isinstance(mode, bool) or mode < 1:
        return {"error": "The mode must be a whole number of one or more."}
    freq = mode * speed / (2.0 * length)
    lam = 2.0 * length / mode
    return {"wave_speed": speed, "length_m": length, "mode": mode,
            "frequency": _r5(freq), "wavelength": _r5(lam),
            "nodes": mode + 1, "antinodes": mode}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A string of length " + _fmt(res["length_m"]) +
            " m with wave speed " + _fmt(res["wave_speed"]) +
            " m/s in mode " + _fmt(res["mode"]) + " gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The frequency is the mode times the wave speed over twice the "
            "length: " + _fmt(res["mode"]) + " times " + _fmt(res["wave_speed"]) +
            " over twice " + _fmt(res["length_m"]) + " is " +
            _fmt(res["frequency"]) + " per second.")

def reject_line(inp, res):
    return (f"A string of length {_fmt(inp.get('length_m'))} m with wave speed "
            f"{_fmt(inp.get('wave_speed'))} m/s in mode {_fmt(inp.get('mode'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A string is 2 m long with a wave speed of 100 m/s, in mode 2.",
            "The frequency is 2 times 100 over twice 2, which is 50 per second.",
            "The wavelength is twice 2 over 2, which is 2 m.",
            "Mode 2 has 3 nodes and 2 antinodes."]

def alt_line(inp, res):
    return ("The frequency times the wavelength is " +
            _fmt(res["frequency"] * res["wavelength"]) +
            " m/s, the same wave speed.")

def alt_agrees(inp, res):
    return abs(res["frequency"] * res["wavelength"] - res["wave_speed"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"frequency {_fmt(res['frequency'])} per second",
            f"wavelength {_fmt(res['wavelength'])} m",
            f"nodes {res['nodes']}", f"antinodes {res['antinodes']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        speed = rng.uniform(50.0, 500.0)
        length = rng.uniform(0.5, 5.0)
        mode = rng.randrange(1, 6)
        if mode * speed / (2.0 * length) > 100.0:
            over += 1
    return f"100 seeded strings: {over} with a frequency over 100 and {100 - over} at or under it."

inputs = {'wave_speed': 100, 'length_m': 2, 'mode': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

