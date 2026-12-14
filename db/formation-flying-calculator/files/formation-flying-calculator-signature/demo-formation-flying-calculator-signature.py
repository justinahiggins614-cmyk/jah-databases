"""Demo program for the Formation Flying Calculator Database (formation-flying-calculator-signature).
Run: python3 demo-formation-flying-calculator-signature.py
The calculator computes from the numbers given.
"""
# formation-flying-calculator-signature record 1: What A Formation Flying Calculator Is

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
    semi_major_axis_km = inp.get("semi_major_axis_km")
    phase_diff_deg = inp.get("phase_diff_deg")
    eccentricity = inp.get("eccentricity")
    satellites = inp.get("satellites")
    if not _is_whole(semi_major_axis_km) or semi_major_axis_km < 7000 or semi_major_axis_km > 500000:
        return {"error": "The semi-major axis must be a whole number from seven thousand to five hundred thousand."}
    if not _is_num(phase_diff_deg) or phase_diff_deg < 0.1 or phase_diff_deg > 180:
        return {"error": "The phase difference must be a number from one tenth to one hundred and eighty."}
    if not _is_num(eccentricity) or eccentricity < 0 or eccentricity > 0.5:
        return {"error": "The eccentricity must be a number from zero to five tenths."}
    if not _is_whole(satellites) or satellites < 2 or satellites > 100:
        return {"error": "The satellites must be a whole number from two to one hundred."}
    separation_km = _r5(2 * semi_major_axis_km * math.sin(phase_diff_deg * math.pi / 360))
    relative_speed_ms = _r5(math.sqrt(398600.4418 / semi_major_axis_km ** 3) * separation_km * 1000)
    formation_period_hours = _r5(2 * math.pi * math.sqrt(semi_major_axis_km ** 3 / 398600.4418) / 3600)
    along_track_spacing_km = _r5(2 * math.pi * semi_major_axis_km / satellites)
    return {"semi_major_axis_km": int(semi_major_axis_km), "phase_diff_deg": phase_diff_deg, "eccentricity": eccentricity, "satellites": int(satellites), "separation_km": separation_km, "relative_speed_ms": relative_speed_ms, "formation_period_hours": formation_period_hours, "along_track_spacing_km": along_track_spacing_km}
def _inputs_phrase(inp):
    return f"a formation flying calculator with semi-major axis {_fmt(inp.get('semi_major_axis_km'))} kilometres, phase difference {_fmt(inp.get('phase_diff_deg'))} degrees, eccentricity {_fmt(inp.get('eccentricity'))} and satellites {_fmt(inp.get('satellites'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From semi-major axis {_fmt(inp.get('semi_major_axis_km'))} kilometres, phase difference {_fmt(inp.get('phase_diff_deg'))} degrees, eccentricity {_fmt(inp.get('eccentricity'))} and satellites {_fmt(inp.get('satellites'))}, the separation is {_fmt(res['separation_km'])} kilometres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Separation is twice the semi-major axis times the sine of half the phase difference, which is {_fmt(res['separation_km'])} kilometres." , f"Relative speed is the mean motion times the separation in metres, which is {_fmt(res['relative_speed_ms'])} metres per second." , f"Formation period is two pi times the root of the semi-major axis cubed over the gravitational parameter, over thirty-six hundred, which is {_fmt(res['formation_period_hours'])} hours." ]
def alt_line(inp, res):
    return f"Check the separation the other way: twice the semi-major axis times the sine of half the phase difference, which is {_fmt(2 * res['semi_major_axis_km'] * math.sin(res['phase_diff_deg'] * math.pi / 360))}." 
def alt_agrees(inp, res):
    return abs(res["separation_km"] - (2 * res['semi_major_axis_km'] * math.sin(res['phase_diff_deg'] * math.pi / 360))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"separation {_fmt(res['separation_km'])}", f"relative speed {_fmt(res['relative_speed_ms'])}", f"formation period {_fmt(res['formation_period_hours'])}", f"along-track spacing {_fmt(res['along_track_spacing_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(7000, 500001)
        if s > 20000:
            over += 1
    return f'100 seeded formation flying calculators: {over} above 20000 and {100 - over} at or under it.'

inputs = {'semi_major_axis_km': 20000, 'phase_diff_deg': 10, 'eccentricity': 0, 'satellites': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

