"""Demo program for the Lighting Simulation Calculator Database (lighting-simulation-calculator-signature).
Run: python3 demo-lighting-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# lighting-simulation-calculator-signature record 1: What A Lighting Simulation Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    intensity = inp.get("intensity_cd")
    distance = inp.get("distance_m")
    angle = inp.get("angle_deg")
    area = inp.get("area_m2")
    if not _is_num(intensity) or intensity < 0 or intensity > 100000:
        return {"error": "The intensity must be a number from zero to one hundred thousand."}
    if not _is_num(distance) or distance < 0.1 or distance > 1000:
        return {"error": "The distance must be a number from one tenth to one thousand."}
    if not _is_num(angle) or angle < 0 or angle > 90:
        return {"error": "The angle must be a number from zero to ninety."}
    if not _is_num(area) or area < 0 or area > 10000:
        return {"error": "The area must be a number from zero to ten thousand."}
    illuminance = _r5(intensity * math.cos(math.radians(angle)) / (distance * distance))
    flux = _r5(illuminance * area)
    return {"intensity_cd": _r5(intensity), "distance_m": _r5(distance),
            "angle_deg": _r5(angle), "area_m2": _r5(area),
            "illuminance_lux": illuminance, "flux_lumens": flux}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('intensity_cd'))} candela at {_fmt(inp.get('distance_m'))} metres, "
            f"an angle of {_fmt(inp.get('angle_deg'))} degrees, and {_fmt(inp.get('area_m2'))} square metres")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The illuminance is the intensity times the cosine of the angle over the distance "
            f"squared, which is {_fmt(res['intensity_cd'])} times the cosine over "
            f"{_fmt(res['distance_m'])} squared, which is {_fmt(res['illuminance_lux'])} lux.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The illuminance is {_fmt(inp.get('intensity_cd'))} times the cosine of {_fmt(inp.get('angle_deg'))} degrees over {_fmt(inp.get('distance_m'))} squared, which is {_fmt(res['illuminance_lux'])} lux.",
            f"The flux is {_fmt(res['illuminance_lux'])} times {_fmt(inp.get('area_m2'))}, which is {_fmt(res['flux_lumens'])} lumens."]

def alt_line(inp, res):
    return (f"Work it from the illuminance: {_fmt(res['illuminance_lux'])} times {_fmt(res['area_m2'])} "
            f"is {_fmt(res['flux_lumens'])}, the flux.")

def alt_agrees(inp, res):
    return _r5(res["illuminance_lux"] * res["area_m2"]) == res["flux_lumens"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"illuminance {_fmt(res['illuminance_lux'])} lux",
            f"flux {_fmt(res['flux_lumens'])} lumens"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        intensity = rng.randrange(100, 2001)
        distance = rng.randrange(1, 11)
        angle = rng.randrange(0, 91)
        e = _r5(intensity * math.cos(math.radians(angle)) / (distance * distance))
        if e > 100:
            over += 1
    return f"100 seeded lamps: {over} with an illuminance over one hundred lux and {100 - over} at or under it."

inputs = {'intensity_cd': 1000, 'distance_m': 2, 'angle_deg': 30, 'area_m2': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

