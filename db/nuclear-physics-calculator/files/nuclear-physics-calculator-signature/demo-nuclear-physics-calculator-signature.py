"""Demo program for the Nuclear Physics Calculator Database (nuclear-physics-calculator-signature).
Run: python3 demo-nuclear-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-physics-calculator-signature record 1: What A Nuclear Physics Calculator Is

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


MEV_PER_U = 931.5

def calc_compute(inp):
    defect = inp.get("mass_defect_u")
    nucleons = inp.get("nucleons")
    half = inp.get("half_life_y")
    elapsed = inp.get("elapsed_y")
    if not _is_num(defect) or defect < 0:
        return {"error": "The mass defect must be a number zero or larger."}
    if not _is_num(nucleons) or nucleons <= 0:
        return {"error": "The nucleon count must be a number larger than zero."}
    if not _is_num(half) or half <= 0:
        return {"error": "The half-life must be a number larger than zero."}
    if not _is_num(elapsed) or elapsed < 0:
        return {"error": "The elapsed time must be a number zero or larger."}
    be = defect * MEV_PER_U
    remain = (0.5) ** (elapsed / half)
    return {"mass_defect_u": defect, "nucleons": nucleons, "half_life_y": half,
            "elapsed_y": elapsed, "binding_energy_mev": _r5(be),
            "binding_per_nucleon_mev": _r5(be / nucleons),
            "remaining_fraction": _r5(remain)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A nucleus with a mass defect of " + _fmt(res["mass_defect_u"]) +
            " atomic mass units gives, in megaelectronvolts, " + ", ".join(segments(res)) +
            "; after " + _fmt(res["elapsed_y"]) + " years the remaining fraction is " +
            _fmt(res["remaining_fraction"]) + ".")

def record_equation(inp, res):
    return ("The binding energy for a mass defect of " + _fmt(res["mass_defect_u"]) +
            " atomic mass units is " + _fmt(res["binding_energy_mev"]) + " MeV.")

def reject_line(inp, res):
    return ("A mass defect of " + _fmt(inp.get("mass_defect_u")) +
            " atomic mass units is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The mass defect is " + _fmt(inp["mass_defect_u"]) + " atomic mass units and the nucleon count is " +
            _fmt(inp["nucleons"]) + ".",
            "The binding energy is the mass defect times the energy per atomic mass unit: " +
            _fmt(res["binding_energy_mev"]) + " MeV.",
            "The binding energy per nucleon is the binding energy divided by the nucleon count: " +
            _fmt(res["binding_per_nucleon_mev"]) + " MeV.",
            "The half-life is " + _fmt(inp["half_life_y"]) + " years and the elapsed time is " +
            _fmt(inp["elapsed_y"]) + " years, so the remaining fraction is " +
            _fmt(res["remaining_fraction"]) + "."]

def alt_line(inp, res):
    return ("The exponential form gives a remaining fraction of " +
            _fmt(math.exp(-math.log(2.0) * inp["elapsed_y"] / inp["half_life_y"])) +
            ", the same remaining fraction.")

def alt_agrees(inp, res):
    return abs(math.exp(-math.log(2.0) * inp["elapsed_y"] / inp["half_life_y"]) - res["remaining_fraction"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"binding energy {_fmt(res['binding_energy_mev'])} MeV",
            f"binding energy per nucleon {_fmt(res['binding_per_nucleon_mev'])} MeV"]

def seeded_hundred():
    rng = random.Random(238)
    over = 0
    for _ in range(100):
        d = rng.uniform(0.01, 0.5)
        if d * 931.5 > 100.0:
            over += 1
    return f"100 seeded nuclei: {over} with a binding energy over 100 and {100 - over} at or under it."

inputs = {'mass_defect_u': 0.1, 'nucleons': 4, 'half_life_y': 5730, 'elapsed_y': 5730}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

