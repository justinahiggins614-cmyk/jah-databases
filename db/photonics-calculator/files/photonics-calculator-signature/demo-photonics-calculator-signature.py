"""Demo program for the Photonics Calculator Database (photonics-calculator-signature).
Run: python3 demo-photonics-calculator-signature.py
The calculator computes from the numbers given.
"""
# photonics-calculator-signature record 1: What A Photonics Calculator Is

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


HC_EV_NM = 1239.84193
E_J_PER_EV = 1.602176634e-19

def calc_compute(inp):
    lam = inp.get("wavelength_nm")
    power = inp.get("power_mw")
    if not _is_num(lam) or lam <= 0:
        return {"error": "The wavelength must be a number larger than zero."}
    if not _is_num(power) or power < 0:
        return {"error": "The power must be a number zero or larger."}
    e_ev = HC_EV_NM / lam
    flux = (power * 1e-3) / (e_ev * E_J_PER_EV) / 1e15
    freq_thz = 299792.458 / lam
    return {"wavelength_nm": lam, "power_mw": power,
            "photon_energy_ev": _r5(e_ev), "photon_flux_1e15": _r5(flux),
            "frequency_thz": _r5(freq_thz)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Light of wavelength " + _fmt(res["wavelength_nm"]) + " nanometres at " +
            _fmt(res["power_mw"]) + " milliwatts gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The photon energy of light of wavelength " + _fmt(res["wavelength_nm"]) +
            " nanometres is " + _fmt(res["photon_energy_ev"]) + " electronvolts.")

def reject_line(inp, res):
    return ("Light of wavelength " + _fmt(inp.get("wavelength_nm")) + " nanometres at " +
            _fmt(inp.get("power_mw")) + " milliwatts is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The wavelength is " + _fmt(inp["wavelength_nm"]) + " nanometres and the power is " +
            _fmt(inp["power_mw"]) + " milliwatts.",
            "The photon energy is the constant over the wavelength: " +
            _fmt(res["photon_energy_ev"]) + " electronvolts.",
            "The photon flux is the power over the energy of one photon: " +
            _fmt(res["photon_flux_1e15"]) + " in units of ten to the fifteenth photons per second.",
            "The frequency is the speed of light over the wavelength: " +
            _fmt(res["frequency_thz"]) + " terahertz."]

def alt_line(inp, res):
    return ("The power over the photon flux is " +
            _fmt(inp["power_mw"] * 1e-3 / (res["photon_flux_1e15"] * 1e15) / 1.602176634e-19) +
            " electronvolts, the same photon energy.")

def alt_agrees(inp, res):
    if res["photon_flux_1e15"] == 0:
        return res["photon_energy_ev"] == _r5(1239.84193 / inp["wavelength_nm"])
    other = inp["power_mw"] * 1e-3 / (res["photon_flux_1e15"] * 1e15) / 1.602176634e-19
    return abs(other - res["photon_energy_ev"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"photon energy {_fmt(res['photon_energy_ev'])} electronvolts",
            f"photon flux {_fmt(res['photon_flux_1e15'])} in units of 1e15 per second",
            f"frequency {_fmt(res['frequency_thz'])} terahertz"]

def seeded_hundred():
    rng = random.Random(243)
    over = 0
    for _ in range(100):
        lam = rng.uniform(400.0, 1600.0)
        if 1239.84193 / lam > 1.0:
            over += 1
    return f"100 seeded beams: {over} with a photon energy over 1 and {100 - over} at or under it."

inputs = {'wavelength_nm': 1550, 'power_mw': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

