"""Demo program for the Orbital Debris Calculator Database (orbital-debris-calculator-signature).
Run: python3 demo-orbital-debris-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbital-debris-calculator-signature record 1: What An Orbital Debris Calculator Is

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
    debris_count = inp.get("debris_count")
    altitude_km = inp.get("altitude_km")
    cross_area_m2 = inp.get("cross_area_m2")
    rel_velocity_kms = inp.get("rel_velocity_kms")
    if not _is_whole(debris_count) or debris_count < 10 or debris_count > 1000000:
        return {"error": "The debris count must be a whole number from ten to one million."}
    if not _is_num(altitude_km) or altitude_km < 200 or altitude_km > 50000:
        return {"error": "The altitude must be a number from two hundred to fifty thousand."}
    if not _is_num(cross_area_m2) or cross_area_m2 < 0.1 or cross_area_m2 > 10000:
        return {"error": "The cross area must be a number from one tenth to ten thousand."}
    if not _is_num(rel_velocity_kms) or rel_velocity_kms < 0.1 or rel_velocity_kms > 20:
        return {"error": "The relative velocity must be a number from one tenth to twenty."}
    shell_volume_km3 = _r5(4 / 3 * math.pi * ((6371 + altitude_km + 50) ** 3 - (6371 + altitude_km - 50) ** 3))
    density_per_billion_km3 = _r5(debris_count / shell_volume_km3 * 1000000000)
    collision_rate_per_year = _r5(density_per_billion_km3 / 1000000000 * rel_velocity_kms * cross_area_m2 * 31557600 / 1000000)
    mean_time_between_hits_years = _r5(1 / (debris_count / (4 / 3 * math.pi * ((6371 + altitude_km + 50) ** 3 - (6371 + altitude_km - 50) ** 3)) * rel_velocity_kms * cross_area_m2 * 31557600 / 1000000))
    return {"debris_count": int(debris_count), "altitude_km": altitude_km, "cross_area_m2": cross_area_m2, "rel_velocity_kms": rel_velocity_kms, "shell_volume_km3": shell_volume_km3, "density_per_billion_km3": density_per_billion_km3, "collision_rate_per_year": collision_rate_per_year, "mean_time_between_hits_years": mean_time_between_hits_years}
def _inputs_phrase(inp):
    return f"a orbital debris calculator with debris count {_fmt(inp.get('debris_count'))} pieces, altitude {_fmt(inp.get('altitude_km'))} kilometres, cross area {_fmt(inp.get('cross_area_m2'))} square metres and relative velocity {_fmt(inp.get('rel_velocity_kms'))} kilometres per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From debris count {_fmt(inp.get('debris_count'))} pieces, altitude {_fmt(inp.get('altitude_km'))} kilometres, cross area {_fmt(inp.get('cross_area_m2'))} square metres and relative velocity {_fmt(inp.get('rel_velocity_kms'))} kilometres per second, the collision rate is {_fmt(res['collision_rate_per_year'])} collisions per year." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Shell volume is the volume of the shell fifty kilometres either side of the altitude, which is {_fmt(res['shell_volume_km3'])} cubic kilometres." , f"Debris density is the debris count over the shell volume, times one billion, which is {_fmt(res['density_per_billion_km3'])} pieces per billion cubic kilometres." , f"Collision rate is the density times the relative velocity times the cross area times a year, which is {_fmt(res['collision_rate_per_year'])} collisions per year." ]
def alt_line(inp, res):
    return f"Check the collision rate the other way: the density times the relative velocity times the cross area times a year, which is {_fmt(res['density_per_billion_km3'] / 1000000000 * res['rel_velocity_kms'] * res['cross_area_m2'] * 31557600 / 1000000)}." 
def alt_agrees(inp, res):
    return abs(res["collision_rate_per_year"] - (res['density_per_billion_km3'] / 1000000000 * res['rel_velocity_kms'] * res['cross_area_m2'] * 31557600 / 1000000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"shell volume {_fmt(res['shell_volume_km3'])}", f"debris density {_fmt(res['density_per_billion_km3'])}", f"collision rate {_fmt(res['collision_rate_per_year'])}", f"mean time between hits {_fmt(res['mean_time_between_hits_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 1000001)
        if s > 10000:
            over += 1
    return f'100 seeded orbital debris calculators: {over} above 10000 and {100 - over} at or under it.'

inputs = {'debris_count': 10000, 'altitude_km': 800, 'cross_area_m2': 10, 'rel_velocity_kms': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

