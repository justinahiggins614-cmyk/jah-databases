"""Demo program for the Remote Sensing Analysis Calculator Database (remote-sensing-analysis-calculator-signature).
Run: python3 demo-remote-sensing-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# remote-sensing-analysis-calculator-signature record 1: What A Remote Sensing Analysis Calculator Is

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
    pixels = inp.get("pixels")
    bands = inp.get("bands")
    res = inp.get("resolution_m")
    scenes = inp.get("scenes")
    if not _is_whole(pixels) or pixels < 1 or pixels > 10000000:
        return {"error": "The pixels must be a whole number from one to ten million."}
    if not _is_whole(bands) or bands < 1 or bands > 100:
        return {"error": "The bands must be a whole number from one to one hundred."}
    if not _is_num(res) or res < 0 or res > 1000:
        return {"error": "The resolution must be a number from zero to one thousand."}
    if not _is_whole(scenes) or scenes < 1 or scenes > 10000:
        return {"error": "The scenes must be a whole number from one to ten thousand."}
    total = _r5(pixels * bands)
    pps = _r5(pixels / scenes)
    rarea = _r5(res * res)
    tarea = _r5(pixels * res * res / 1000000)
    return {"pixels": int(pixels), "bands": int(bands),
            "resolution_m": res, "scenes": int(scenes),
            "total_band_values": total, "pixels_per_scene": pps,
            "resolution_area_m2": rarea, "total_area_km2": tarea}
def _inputs_phrase(inp):
    return f"a sensing analysis of {_fmt(inp.get('pixels'))} pixels in {_fmt(inp.get('bands'))} bands at {_fmt(inp.get('resolution_m'))} metres over {_fmt(inp.get('scenes'))} scenes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total band values are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))}, which is {_fmt(res['total_band_values'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total band values are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))}, which is {_fmt(res['total_band_values'])}." , f"The pixels per scene are {_fmt(inp.get('pixels'))} over {_fmt(inp.get('scenes'))}, which is {_fmt(res['pixels_per_scene'])}." , f"The resolution area is {_fmt(inp.get('resolution_m'))} times {_fmt(inp.get('resolution_m'))}, which is {_fmt(res['resolution_area_m2'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the total band values over the bands is {_fmt(_r5(res['total_band_values'] / res['bands']))}, which is the pixels." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_band_values"] / res["bands"]) - res["pixels"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total band values {_fmt(res['total_band_values'])}", f"pixels per scene {_fmt(res['pixels_per_scene'])}", f"resolution area {_fmt(res['resolution_area_m2'])}", f"total area {_fmt(res['total_area_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 1000001)
        b = rng.randrange(1, 101)
        if p * b > 10000000:
            over += 1
    return f'100 seeded analyses: {over} with more than ten million band values and {100 - over} at or under it.'

inputs = {'pixels': 1000000, 'bands': 4, 'resolution_m': 10, 'scenes': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

