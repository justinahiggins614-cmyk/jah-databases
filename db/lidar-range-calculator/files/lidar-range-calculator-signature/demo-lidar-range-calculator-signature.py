"""Demo program for the Lidar Range Calculator Database (lidar-range-calculator-signature).
Run: python3 demo-lidar-range-calculator-signature.py
The calculator computes from the numbers given.
"""
# lidar-range-calculator-signature record 1: What A Lidar Range Calculator Is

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
    pulse_time_ns = inp.get("pulse_time_ns")
    pulses = inp.get("pulses")
    beam_div_mrad = inp.get("beam_div_mrad")
    if not _is_num(pulse_time_ns) or pulse_time_ns < 1 or pulse_time_ns > 1000:
        return {"error": "The pulse time must be a number from one to one thousand."}
    if not _is_whole(pulses) or pulses < 1 or pulses > 100:
        return {"error": "The pulses must be a whole number from one to one hundred."}
    if not _is_num(beam_div_mrad) or beam_div_mrad < 0.1 or beam_div_mrad > 10:
        return {"error": "The beam divergence must be a number from one tenth to ten."}
    range_m = _r5(299792458 * pulse_time_ns / 1000000000 / 2)
    range_km = _r5(range_m / 1000)
    footprint_m = _r5(range_m * beam_div_mrad / 1000)
    total_time_us = _r5(pulses * pulse_time_ns / 1000)
    return {"pulse_time_ns": pulse_time_ns, "pulses": int(pulses), "beam_div_mrad": beam_div_mrad, "range_m": range_m, "range_km": range_km, "footprint_m": footprint_m, "total_time_us": total_time_us}
def _inputs_phrase(inp):
    return f"A lidar range calculator with pulse time {_fmt(inp.get('pulse_time_ns'))} nanoseconds, pulses {_fmt(inp.get('pulses'))}, beam divergence {_fmt(inp.get('beam_div_mrad'))} milliradians"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The range is the speed of light times {_fmt(inp.get('pulse_time_ns'))} nanoseconds, halved, which is {_fmt(res['range_m'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The range is the speed of light times {_fmt(inp.get('pulse_time_ns'))} nanoseconds, halved, which is {_fmt(res['range_m'])}.", f"The range in kilometres is {_fmt(res['range_m'])} over one thousand, which is {_fmt(res['range_km'])}.", f"The footprint is {_fmt(res['range_m'])} times {_fmt(inp.get('beam_div_mrad'))} over one thousand, which is {_fmt(res['footprint_m'])}."]
def alt_line(inp, res):
    return f"Check the range the other way: the speed of light times the pulse time, halved is {_fmt(_r5(299792458 * res['pulse_time_ns'] / 1000000000 / 2))}, which is the range."
def alt_agrees(inp, res):
    return abs(res['range_m'] - (299792458 * res['pulse_time_ns'] / 1000000000 / 2)) <= 0.00001 * max(1, abs(res['range_m']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"range {_fmt(res['range_m'])}", f"range in kilometres {_fmt(res['range_km'])}", f"footprint {_fmt(res['footprint_m'])}", f"total time {_fmt(res['total_time_us'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"pulse_time_ns": rng.randrange(100, 100001) / 100, "pulses": rng.randrange(1, 101), "beam_div_mrad": rng.randrange(10, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['range_m'] > 15:
            over += 1
    return f'100 seeded lidar range calculators: {over} with range over 15 and {100 - over} at or under it.'

inputs = {'pulse_time_ns': 100, 'pulses': 10, 'beam_div_mrad': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

