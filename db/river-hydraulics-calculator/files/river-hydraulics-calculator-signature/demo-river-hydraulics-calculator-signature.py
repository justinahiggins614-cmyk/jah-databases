"""Demo program for the River Hydraulics Calculator Database (river-hydraulics-calculator-signature).
Run: python3 demo-river-hydraulics-calculator-signature.py
The calculator computes from the numbers given.
"""
# river-hydraulics-calculator-signature record 1: What A River Hydraulics Calculator Is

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
    width_m = inp.get("width_m")
    depth_m = inp.get("depth_m")
    velocity_ms = inp.get("velocity_ms")
    if not _is_num(width_m) or width_m <= 0 or width_m > 1000:
        return {"error": "The width must be a number greater than zero and no more than one thousand."}
    if not _is_num(depth_m) or depth_m <= 0 or depth_m > 100:
        return {"error": "The depth must be a number greater than zero and no more than one hundred."}
    if not _is_num(velocity_ms) or velocity_ms <= 0 or velocity_ms > 20:
        return {"error": "The velocity must be a number greater than zero and no more than twenty."}
    cross_section_m2 = _r5(width_m * depth_m)
    flow_m3s = _r5(cross_section_m2 * velocity_ms)
    wetted_perimeter_m = _r5(width_m + 2 * depth_m)
    hydraulic_radius_m = _r5(cross_section_m2 / wetted_perimeter_m)
    return {"width_m": width_m, "depth_m": depth_m, "velocity_ms": velocity_ms, "cross_section_m2": cross_section_m2, "flow_m3s": flow_m3s, "wetted_perimeter_m": wetted_perimeter_m, "hydraulic_radius_m": hydraulic_radius_m}
def _inputs_phrase(inp):
    return f"a river hydraulics with {_fmt(inp.get('width_m'))} metres, {_fmt(inp.get('depth_m'))} metres and {_fmt(inp.get('velocity_ms'))} metres per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cross-section is the width times the depth, which is {_fmt(res['cross_section_m2'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cross-section is the width times the depth, which is {_fmt(res['cross_section_m2'])}" , f"The flow is the cross-section times the velocity, which is {_fmt(res['flow_m3s'])}" , f"The wetted perimeter is the width plus twice the depth, which is {_fmt(res['wetted_perimeter_m'])}" ]
def alt_line(inp, res):
    return f"Check the flow the other way: the cross-section times the velocity is {_fmt(_r5(res['cross_section_m2'] * res['velocity_ms']))}, which is the flow." 
def alt_agrees(inp, res):
    return abs(res["flow_m3s"] - res["cross_section_m2"] * res["velocity_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cross-section {_fmt(res['cross_section_m2'])}", f"flow {_fmt(res['flow_m3s'])}", f"wetted perimeter {_fmt(res['wetted_perimeter_m'])}", f"hydraulic radius {_fmt(res['hydraulic_radius_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['width_m'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['depth_m'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        d['velocity_ms'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['cross_section_m2'] > 20.0:
            over += 1
    return f'100 seeded river hydraulics: {over} with cross-section over {_fmt(20.0)} and {100 - over} at or under it.'

inputs = {'width_m': 10, 'depth_m': 2, 'velocity_ms': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

