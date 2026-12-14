"""Demo program for the Stormwater Management Calculator Database (stormwater-management-calculator-signature).
Run: python3 demo-stormwater-management-calculator-signature.py
The calculator computes from the numbers given.
"""
# stormwater-management-calculator-signature record 1: What A Stormwater Management Calculator Is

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
    c = inp.get("runoff_coefficient")
    i = inp.get("intensity_in_per_hr")
    a = inp.get("area_acres")
    d = inp.get("duration_hr")
    if not _is_num(c) or c < 0.05 or c > 0.95:
        return {"error": "The runoff coefficient must be a number from five hundredths to ninety-five hundredths."}
    if not _is_num(i) or i < 0.1 or i > 10:
        return {"error": "The intensity must be a number from one tenth to ten."}
    if not _is_num(a) or a < 0.1 or a > 1000:
        return {"error": "The area must be a number from one tenth to one thousand."}
    if not _is_num(d) or d < 0.1 or d > 24:
        return {"error": "The duration must be a number from one tenth to twenty-four."}
    q = _r5(c * i * a)
    vol = _r5(q * d * 3600)
    acreft = _r5(vol / 43560)
    depth = _r5(i * d)
    return {"runoff_coefficient": c, "intensity_in_per_hr": i, "area_acres": a,
            "duration_hr": d, "peak_flow_cfs": q, "volume_cuft": vol,
            "volume_acre_ft": acreft, "runoff_depth_in": depth}
def _inputs_phrase(inp):
    return f"a runoff coefficient of {_fmt(inp.get('runoff_coefficient'))}, an intensity of {_fmt(inp.get('intensity_in_per_hr'))} inches per hour, an area of {_fmt(inp.get('area_acres'))} acres, and a duration of {_fmt(inp.get('duration_hr'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak flow is {_fmt(res['peak_flow_cfs'])} cubic feet per second." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The peak flow is the runoff coefficient times the intensity times the area, which is {_fmt(res['peak_flow_cfs'])} cubic feet per second." , f"The volume is the peak flow times the duration times thirty-six hundred, which is {_fmt(res['volume_cuft'])} cubic feet." , f"The volume is {_fmt(res['volume_acre_ft'])} acre feet, and the runoff depth is {_fmt(res['runoff_depth_in'])} inches." ]
def alt_line(inp, res):
    return f"Check the volume the other way: the peak flow times the duration times thirty-six hundred is {_fmt(_r5(res['peak_flow_cfs'] * inp.get('duration_hr') * 3600))}, which is the volume." 
def alt_agrees(inp, res):
    return abs(res["volume_cuft"] - res["peak_flow_cfs"] * inp.get("duration_hr") * 3600) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"peak flow {_fmt(res['peak_flow_cfs'])}", f"volume {_fmt(res['volume_cuft'])}", f"volume in acre feet {_fmt(res['volume_acre_ft'])}", f"runoff depth {_fmt(res['runoff_depth_in'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(5, 96) / 100
        i = rng.randrange(1, 101) / 10
        a = rng.randrange(1, 10001) / 10
        d = rng.randrange(1, 241) / 10
        q = c * i * a
        if q > 100:
            over += 1
    return f'100 seeded storms: {over} peak over one hundred cubic feet per second and {100 - over} peak below it.'

inputs = {'runoff_coefficient': 0.4, 'intensity_in_per_hr': 2, 'area_acres': 10, 'duration_hr': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

