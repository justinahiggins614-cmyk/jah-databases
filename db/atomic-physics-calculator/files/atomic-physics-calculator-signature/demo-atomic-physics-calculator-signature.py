"""Demo program for the Atomic Physics Calculator Database (atomic-physics-calculator-signature).
Run: python3 demo-atomic-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# atomic-physics-calculator-signature record 1: What An Atomic Physics Calculator Is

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


RYDBERG = 1.0973732e7
C_LIGHT = 299792458.0

def calc_compute(inp):
    n1 = inp.get("n_lower")
    n2 = inp.get("n_upper")
    photons = inp.get("photons")
    if not _is_num(n1) or n1 < 1 or n1 != int(n1):
        return {"error": "The lower level must be a whole number of one or more."}
    if not _is_num(n2) or n2 <= n1 or n2 != int(n2):
        return {"error": "The upper level must be a whole number above the lower level."}
    if not _is_num(photons) or photons < 0:
        return {"error": "The photon count must be a number zero or larger."}
    diff = 1.0 / (n1 * n1) - 1.0 / (n2 * n2)
    lam_nm = 1.0 / (RYDBERG * diff) * 1e9
    energy_ev = 13.605693122994 * diff
    freq_thz = C_LIGHT / (lam_nm * 1e-9) / 1e12
    return {"n_lower": n1, "n_upper": n2, "photons": photons,
            "wavelength_nm": _r5(lam_nm), "photon_energy_ev": _r5(energy_ev),
            "frequency_thz": _r5(freq_thz), "total_energy_ev": _r5(energy_ev * photons)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A jump from level " + _fmt(res["n_lower"]) + " to level " + _fmt(res["n_upper"]) +
            " gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The wavelength of a jump from level " + _fmt(res["n_lower"]) + " to level " +
            _fmt(res["n_upper"]) + " is " + _fmt(res["wavelength_nm"]) + " nanometres.")

def reject_line(inp, res):
    return ("A jump from level " + _fmt(inp.get("n_lower")) + " to level " +
            _fmt(inp.get("n_upper")) + " is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The lower level is " + _fmt(inp["n_lower"]) + " and the upper level is " + _fmt(inp["n_upper"]) + ".",
            "The difference of the inverse squares is " +
            _fmt(1.0 / (inp["n_lower"] * inp["n_lower"]) - 1.0 / (inp["n_upper"] * inp["n_upper"])) + ".",
            "The wavelength is one over the Rydberg constant times that difference: " +
            _fmt(res["wavelength_nm"]) + " nanometres.",
            "The photon energy is " + _fmt(res["photon_energy_ev"]) + " electronvolts, and " +
            _fmt(inp["photons"]) + " such photons carry " + _fmt(res["total_energy_ev"]) + " electronvolts."]

def alt_line(inp, res):
    return ("The photon energy from the wavelength is " +
            _fmt(1239.84193 / res["wavelength_nm"]) +
            " electronvolts, the same photon energy.")

def alt_agrees(inp, res):
    return abs(1239.84193 / res["wavelength_nm"] - res["photon_energy_ev"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"wavelength {_fmt(res['wavelength_nm'])} nanometres",
            f"photon energy {_fmt(res['photon_energy_ev'])} electronvolts",
            f"frequency {_fmt(res['frequency_thz'])} terahertz",
            f"total energy {_fmt(res['total_energy_ev'])} electronvolts"]

def seeded_hundred():
    rng = random.Random(240)
    over = 0
    for _ in range(100):
        n1 = rng.randint(1, 3)
        n2 = rng.randint(n1 + 1, 6)
        diff = 1.0 / (n1 * n1) - 1.0 / (n2 * n2)
        if 13.605693122994 * diff > 5.0:
            over += 1
    return f"100 seeded jumps: {over} with a photon energy over 5 and {100 - over} at or under it."

inputs = {'n_lower': 2, 'n_upper': 4, 'photons': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

