"""Demo program for the Wave Mechanics Calculator Database (wave-mechanics-calculator-signature).
Run: python3 demo-wave-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# wave-mechanics-calculator-signature record 1: What A Wave Mechanics Calculator Is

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
    freq = inp.get("frequency")
    lam = inp.get("wavelength")
    if not _is_num(freq) or freq < 0:
        return {"error": "The frequency must be a number zero or larger."}
    if not _is_num(lam) or lam <= 0:
        return {"error": "The wavelength must be a number larger than zero."}
    speed = freq * lam
    k = 2.0 * math.pi / lam
    if freq == 0:
        return {"frequency": freq, "wavelength": lam, "speed": _r5(speed),
                "period": None, "wavenumber": _r5(k)}
    return {"frequency": freq, "wavelength": lam, "speed": _r5(speed),
            "period": _r5(1.0 / freq), "wavenumber": _r5(k)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["period"] is None:
        return ("A wave of frequency 0 and wavelength " + _fmt(res["wavelength"]) +
                " m has no motion: speed 0, period none, wavenumber " +
                _fmt(res["wavenumber"]) + " per metre.")
    return ("A wave of frequency " + _fmt(res["frequency"]) +
            " per second and wavelength " + _fmt(res["wavelength"]) +
            " m gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["period"] is None:
        return "A wave of frequency zero has no speed: the frequency is zero."
    return ("The speed is the frequency times the wavelength: " +
            _fmt(res["frequency"]) + " times " + _fmt(res["wavelength"]) +
            " is " + _fmt(res["speed"]) + " m/s.")

def reject_line(inp, res):
    return (f"A wave of frequency {_fmt(inp.get('frequency'))} per second and "
            f"wavelength {_fmt(inp.get('wavelength'))} m is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A sound wave has a frequency of 440 per second and a wavelength of 0.78 m.",
            "The speed is 440 times 0.78, which is 343.2 m/s.",
            "The period is 1 over 440, which is 0.00227 s.",
            "The wavenumber is two times pi over 0.78, which is 8.05537 per metre."]

def alt_line(inp, res):
    return ("The speed over the wavelength is " +
            _fmt(res["speed"] / res["wavelength"]) +
            " per second, the same frequency.")

def alt_agrees(inp, res):
    return abs(res["speed"] / res["wavelength"] - res["frequency"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    per = "none" if res["period"] is None else _fmt(res["period"])
    return [f"speed {_fmt(res['speed'])} m/s",
            f"period {per} s",
            f"wavenumber {_fmt(res['wavenumber'])} per metre"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        freq = rng.uniform(0.0, 1000.0)
        lam = rng.uniform(0.1, 2.0)
        if freq * lam > 343.0:
            over += 1
    return f"100 seeded waves: {over} faster than sound in air and {100 - over} at or under it."

inputs = {'frequency': 440, 'wavelength': 0.78}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

