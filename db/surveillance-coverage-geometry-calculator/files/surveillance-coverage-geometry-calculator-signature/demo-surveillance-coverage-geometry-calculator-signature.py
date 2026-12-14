"""Demo program for the Surveillance Coverage Geometry Calculator Database (surveillance-coverage-geometry-calculator-signature).
Run: python3 demo-surveillance-coverage-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# surveillance-coverage-geometry-calculator-signature record 1: What A Surveillance Coverage Geometry Calculator Is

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
    cameras = inp.get("cameras")
    rng = inp.get("range_m")
    angle = inp.get("angle_deg")
    area = inp.get("area_km2")
    if not _is_whole(cameras) or cameras < 1 or cameras > 10000:
        return {"error": "The cameras must be a whole number from one to ten thousand."}
    if not _is_num(rng) or rng < 0 or rng > 10000:
        return {"error": "The range must be a number from zero to ten thousand."}
    if not _is_num(angle) or angle < 0 or angle > 360:
        return {"error": "The angle must be a number from zero to three hundred and sixty."}
    if not _is_num(area) or area <= 0 or area > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    sector = _r5(angle / 360 * math.pi * rng * rng / 1000000)
    total = _r5(cameras * sector)
    pct = _r5(total / area * 100)
    cpk = _r5(cameras / area)
    return {"cameras": int(cameras), "range_m": rng,
            "angle_deg": angle, "area_km2": area,
            "sector_area_km2": sector, "total_coverage_km2": total,
            "coverage_pct": pct, "cameras_per_km2": cpk}
def _inputs_phrase(inp):
    return f"a surveillance geometry of {_fmt(inp.get('cameras'))} cameras with range {_fmt(inp.get('range_m'))} metres and angle {_fmt(inp.get('angle_deg'))} degrees over {_fmt(inp.get('area_km2'))} square kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sector area is {_fmt(inp.get('angle_deg'))} over three hundred and sixty times pi times {_fmt(inp.get('range_m'))} squared over one million, which is {_fmt(res['sector_area_km2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sector area is {_fmt(inp.get('angle_deg'))} over three hundred and sixty times pi times {_fmt(inp.get('range_m'))} squared over one million, which is {_fmt(res['sector_area_km2'])}." , f"The total coverage is {_fmt(inp.get('cameras'))} times {_fmt(res['sector_area_km2'])}, which is {_fmt(res['total_coverage_km2'])}." , f"The coverage is {_fmt(res['total_coverage_km2'])} over {_fmt(inp.get('area_km2'))} times one hundred, which is {_fmt(res['coverage_pct'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the total coverage over the cameras is {_fmt(_r5(res['total_coverage_km2'] / res['cameras']))}, which is the sector area." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_coverage_km2"] / res["cameras"]) - res["sector_area_km2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sector area {_fmt(res['sector_area_km2'])}", f"total coverage {_fmt(res['total_coverage_km2'])}", f"coverage {_fmt(res['coverage_pct'])}", f"cameras per square kilometre {_fmt(res['cameras_per_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 3601) / 10
        if a >= 180:
            over += 1
    return f'100 seeded geometries: {over} with an angle of one hundred and eighty or more and {100 - over} under it.'

inputs = {'cameras': 8, 'range_m': 100, 'angle_deg': 90, 'area_km2': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

