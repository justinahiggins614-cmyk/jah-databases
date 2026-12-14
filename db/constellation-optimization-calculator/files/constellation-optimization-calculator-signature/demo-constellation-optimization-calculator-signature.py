"""Demo program for the Constellation Optimization Calculator Database (constellation-optimization-calculator-signature).
Run: python3 demo-constellation-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# constellation-optimization-calculator-signature record 1: What A Constellation Optimization Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    satellites_per_plane = inp.get("satellites_per_plane")
    planes = inp.get("planes")
    altitude_km = inp.get("altitude_km")
    coverage_angle_deg = inp.get("coverage_angle_deg")
    if not _is_whole(satellites_per_plane) or satellites_per_plane < 2 or satellites_per_plane > 100:
        return {"error": "The satellites per plane must be a whole number from two to one hundred."}
    if not _is_whole(planes) or planes < 2 or planes > 100:
        return {"error": "The planes must be a whole number from two to one hundred."}
    if not _is_num(altitude_km) or altitude_km < 200 or altitude_km > 50000:
        return {"error": "The altitude must be a number from two hundred to fifty thousand."}
    if not _is_num(coverage_angle_deg) or coverage_angle_deg < 1 or coverage_angle_deg > 90:
        return {"error": "The coverage angle must be a number from one to ninety."}
    total_satellites = _r5(satellites_per_plane * planes)
    in_plane_spacing_deg = _r5(360 / satellites_per_plane)
    plane_spacing_deg = _r5(360 / planes)
    revisit_minutes = _r5(2 * math.pi * math.sqrt((6371 + altitude_km) ** 3 / 398600.4418) / 60 / satellites_per_plane)
    return {"satellites_per_plane": int(satellites_per_plane), "planes": int(planes), "altitude_km": altitude_km, "coverage_angle_deg": coverage_angle_deg, "total_satellites": total_satellites, "in_plane_spacing_deg": in_plane_spacing_deg, "plane_spacing_deg": plane_spacing_deg, "revisit_minutes": revisit_minutes}
def _inputs_phrase(inp):
    return f"a constellation optimization calculator with satellites per plane {_fmt(inp.get('satellites_per_plane'))}, planes {_fmt(inp.get('planes'))}, altitude {_fmt(inp.get('altitude_km'))} kilometres and coverage angle {_fmt(inp.get('coverage_angle_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From satellites per plane {_fmt(inp.get('satellites_per_plane'))}, planes {_fmt(inp.get('planes'))}, altitude {_fmt(inp.get('altitude_km'))} kilometres and coverage angle {_fmt(inp.get('coverage_angle_deg'))} degrees, the total satellites is {_fmt(res['total_satellites'])} satellites." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Total satellites is the satellites per plane times the planes, which is {_fmt(res['total_satellites'])} satellites." , f"In-plane spacing is a full circle over the satellites per plane, which is {_fmt(res['in_plane_spacing_deg'])} degrees." , f"Plane spacing is a full circle over the planes, which is {_fmt(res['plane_spacing_deg'])} degrees." ]
def alt_line(inp, res):
    return f"Check the total satellites the other way: the satellites per plane times the planes, which is {_fmt(res['satellites_per_plane'] * res['planes'])}." 
def alt_agrees(inp, res):
    return abs(res["total_satellites"] - (res['satellites_per_plane'] * res['planes'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total satellites {_fmt(res['total_satellites'])}", f"in-plane spacing {_fmt(res['in_plane_spacing_deg'])}", f"plane spacing {_fmt(res['plane_spacing_deg'])}", f"revisit time {_fmt(res['revisit_minutes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(2, 101)
        if s > 10:
            over += 1
    return f'100 seeded constellation optimization calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'satellites_per_plane': 10, 'planes': 6, 'altitude_km': 550, 'coverage_angle_deg': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

