"""Demo program for the Electromagnetic Wave Calculator Database (electromagnetic-wave-calculator-signature).
Run: python3 demo-electromagnetic-wave-calculator-signature.py
The calculator computes from the numbers given.
"""
# electromagnetic-wave-calculator-signature record 1: What An Electromagnetic Wave Calculator Is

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


C_LIGHT = 299792458.0
H_EV = 4.135667696e-15

def calc_compute(inp):
    freq = inp.get("frequency_mhz")
    dist = inp.get("distance_km")
    if not _is_num(freq) or freq <= 0:
        return {"error": "The frequency must be a number larger than zero."}
    if not _is_num(dist) or dist < 0:
        return {"error": "The distance must be a number zero or larger."}
    lam = C_LIGHT / (freq * 1e6)
    period_us = 1.0 / freq
    photon_nev = H_EV * freq * 1e6 / 1e-9
    travel_us = dist * 1000.0 / C_LIGHT * 1e6
    return {"frequency_mhz": freq, "distance_km": dist,
            "wavelength_m": _r5(lam), "period_us": _r5(period_us),
            "photon_energy_nev": _r5(photon_nev), "travel_time_us": _r5(travel_us)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A wave at " + _fmt(res["frequency_mhz"]) + " MHz gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The wavelength of a wave at " + _fmt(res["frequency_mhz"]) + " MHz is " +
            _fmt(res["wavelength_m"]) + " m.")

def reject_line(inp, res):
    return ("A wave at " + _fmt(inp.get("frequency_mhz")) + " MHz over " +
            _fmt(inp.get("distance_km")) + " km is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The frequency is " + _fmt(inp["frequency_mhz"]) + " MHz and the distance is " +
            _fmt(inp["distance_km"]) + " km.",
            "The wavelength is the speed of light over the frequency: " +
            _fmt(res["wavelength_m"]) + " m.",
            "The period is one over the frequency: " + _fmt(res["period_us"]) + " microseconds.",
            "The photon energy is " + _fmt(res["photon_energy_nev"]) +
            " nanoelectronvolts, and the travel time over the distance is " +
            _fmt(res["travel_time_us"]) + " microseconds."]

def alt_line(inp, res):
    return ("The speed of light times the period is " +
            _fmt(299792458.0 * res["period_us"] * 1e-6) +
            " m, the same wavelength.")

def alt_agrees(inp, res):
    return abs(299792458.0 * res["period_us"] * 1e-6 - res["wavelength_m"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"wavelength {_fmt(res['wavelength_m'])} m",
            f"period {_fmt(res['period_us'])} microseconds",
            f"photon energy {_fmt(res['photon_energy_nev'])} nanoelectronvolts",
            f"travel time {_fmt(res['travel_time_us'])} microseconds"]

def seeded_hundred():
    rng = random.Random(237)
    over = 0
    for _ in range(100):
        f = rng.uniform(1.0, 1000.0)
        if 299792458.0 / (f * 1e6) > 10.0:
            over += 1
    return f"100 seeded waves: {over} with a wavelength over 10 and {100 - over} at or under it."

inputs = {'frequency_mhz': 100, 'distance_km': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

