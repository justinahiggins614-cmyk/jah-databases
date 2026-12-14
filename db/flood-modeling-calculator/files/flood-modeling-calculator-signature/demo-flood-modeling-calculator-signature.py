"""Demo program for the Flood Modeling Calculator Database (flood-modeling-calculator-signature).
Run: python3 demo-flood-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# flood-modeling-calculator-signature record 1: What A Flood Modeling Calculator Is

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
    rain = inp.get("rainfall_mm")
    area = inp.get("area_km2")
    coeff = inp.get("runoff_coefficient")
    dur = inp.get("duration_h")
    if not _is_num(rain) or rain <= 0 or rain > 10000:
        return {"error": "The rainfall must be a number greater than zero and no more than ten thousand."}
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(coeff) or coeff < 0 or coeff > 1:
        return {"error": "The runoff coefficient must be a number from zero to one."}
    if not _is_num(dur) or dur <= 0 or dur > 1000:
        return {"error": "The duration must be a number greater than zero and no more than one thousand."}
    depth = _r5(rain * coeff)
    vol = _r5(rain / 1000 * area * 1000000 * coeff)
    peak = _r5(vol / (dur * 3600))
    mil = _r5(vol / 1000000)
    return {"rainfall_mm": rain, "area_km2": area,
            "runoff_coefficient": coeff, "duration_h": dur,
            "runoff_depth_mm": depth, "runoff_volume_m3": vol,
            "peak_flow_m3_s": peak, "volume_million_m3": mil}
def _inputs_phrase(inp):
    return f"rain of {_fmt(inp.get('rainfall_mm'))} millimetres over {_fmt(inp.get('area_km2'))} square kilometres, runoff share {_fmt(inp.get('runoff_coefficient'))}, lasting {_fmt(inp.get('duration_h'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The runoff depth is {_fmt(inp.get('rainfall_mm'))} times {_fmt(inp.get('runoff_coefficient'))}, which is {_fmt(res['runoff_depth_mm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The runoff depth is {_fmt(inp.get('rainfall_mm'))} times {_fmt(inp.get('runoff_coefficient'))}, which is {_fmt(res['runoff_depth_mm'])}." , f"The runoff volume is {_fmt(inp.get('rainfall_mm'))} over one thousand times {_fmt(inp.get('area_km2'))} times one million times {_fmt(inp.get('runoff_coefficient'))}, which is {_fmt(res['runoff_volume_m3'])}." , f"The peak flow is {_fmt(res['runoff_volume_m3'])} over {_fmt(inp.get('duration_h'))} times three thousand six hundred, which is {_fmt(res['peak_flow_m3_s'])}." ]
def alt_line(inp, res):
    return f"Check the volume the other way: the runoff volume over one million is {_fmt(_r5(res['runoff_volume_m3'] / 1000000))}, which is the volume in millions." 
def alt_agrees(inp, res):
    return abs(res["runoff_volume_m3"] / 1000000 - res["volume_million_m3"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"runoff depth {_fmt(res['runoff_depth_mm'])}", f"runoff volume {_fmt(res['runoff_volume_m3'])}", f"peak flow {_fmt(res['peak_flow_m3_s'])}", f"volume in millions {_fmt(res['volume_million_m3'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rain = rng.randrange(1, 1000001) / 100
        area = rng.randrange(1, 10000001) / 100
        coeff = rng.randrange(0, 101) / 100
        if rain / 1000 * area * 1000000 * coeff > 1000000:
            over += 1
    return f'100 seeded storms: {over} with a runoff volume over a million and {100 - over} at or under it.'

inputs = {'rainfall_mm': 100, 'area_km2': 10, 'runoff_coefficient': 0.5, 'duration_h': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

