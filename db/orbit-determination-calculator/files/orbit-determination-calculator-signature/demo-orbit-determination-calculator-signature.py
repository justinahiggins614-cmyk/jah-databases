"""Demo program for the Orbit Determination Calculator Database (orbit-determination-calculator-signature).
Run: python3 demo-orbit-determination-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbit-determination-calculator-signature record 1: What An Orbit Determination Calculator Is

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
    range1_km = inp.get("range1_km")
    range2_km = inp.get("range2_km")
    transfer_angle_deg = inp.get("transfer_angle_deg")
    time_hours = inp.get("time_hours")
    if not _is_whole(range1_km) or range1_km < 6600 or range1_km > 500000:
        return {"error": "The first range must be a whole number from six thousand six hundred to five hundred thousand."}
    if not _is_whole(range2_km) or range2_km < 6600 or range2_km > 500000:
        return {"error": "The second range must be a whole number from six thousand six hundred to five hundred thousand."}
    if not _is_num(transfer_angle_deg) or transfer_angle_deg < 1 or transfer_angle_deg > 359:
        return {"error": "The transfer angle must be a number from one to three hundred and fifty-nine."}
    if not _is_num(time_hours) or time_hours < 0.1 or time_hours > 100:
        return {"error": "The time between sightings must be a number from one tenth to one hundred."}
    chord_km = _r5(math.sqrt(range1_km * range1_km + range2_km * range2_km - 2 * range1_km * range2_km * math.cos(transfer_angle_deg * math.pi / 180)))
    mean_radius_km = _r5((range1_km + range2_km) / 2)
    period_hours = _r5(2 * math.pi * math.sqrt(mean_radius_km ** 3 / 398600.4418) / 3600)
    transfer_fraction = _r5(transfer_angle_deg / 360)
    return {"range1_km": int(range1_km), "range2_km": int(range2_km), "transfer_angle_deg": transfer_angle_deg, "time_hours": time_hours, "chord_km": chord_km, "mean_radius_km": mean_radius_km, "period_hours": period_hours, "transfer_fraction": transfer_fraction}
def _inputs_phrase(inp):
    return f"a orbit determination calculator with first range {_fmt(inp.get('range1_km'))} kilometres, second range {_fmt(inp.get('range2_km'))} kilometres, transfer angle {_fmt(inp.get('transfer_angle_deg'))} degrees and time between sightings {_fmt(inp.get('time_hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From first range {_fmt(inp.get('range1_km'))} kilometres, second range {_fmt(inp.get('range2_km'))} kilometres, transfer angle {_fmt(inp.get('transfer_angle_deg'))} degrees and time between sightings {_fmt(inp.get('time_hours'))} hours, the chord is {_fmt(res['chord_km'])} kilometres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Chord is the root of the two ranges squared, less twice their product times the cosine of the transfer angle, which is {_fmt(res['chord_km'])} kilometres." , f"Mean radius is the first range plus the second range, over two, which is {_fmt(res['mean_radius_km'])} kilometres." , f"Period is two pi times the root of the mean radius cubed over the gravitational parameter, over thirty-six hundred, which is {_fmt(res['period_hours'])} hours." ]
def alt_line(inp, res):
    return f"Check the chord the other way: the root of the two ranges squared, less twice their product times the cosine of the transfer angle, which is {_fmt(math.sqrt(res['range1_km'] * res['range1_km'] + res['range2_km'] * res['range2_km'] - 2 * res['range1_km'] * res['range2_km'] * math.cos(res['transfer_angle_deg'] * math.pi / 180)))}." 
def alt_agrees(inp, res):
    return abs(res["chord_km"] - (math.sqrt(res['range1_km'] * res['range1_km'] + res['range2_km'] * res['range2_km'] - 2 * res['range1_km'] * res['range2_km'] * math.cos(res['transfer_angle_deg'] * math.pi / 180)))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"chord {_fmt(res['chord_km'])}", f"mean radius {_fmt(res['mean_radius_km'])}", f"period {_fmt(res['period_hours'])}", f"transfer fraction {_fmt(res['transfer_fraction'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(6600, 500001)
        if s > 20000:
            over += 1
    return f'100 seeded orbit determination calculators: {over} above 20000 and {100 - over} at or under it.'

inputs = {'range1_km': 20000, 'range2_km': 21000, 'transfer_angle_deg': 60, 'time_hours': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

