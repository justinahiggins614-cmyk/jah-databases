"""Demo program for the Spacecraft Rendezvous Calculator Database (spacecraft-rendezvous-calculator-signature).
Run: python3 demo-spacecraft-rendezvous-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-rendezvous-calculator-signature record 1: What A Spacecraft Rendezvous Calculator Is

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
    separation_km = inp.get("separation_km")
    closing_speed_ms = inp.get("closing_speed_ms")
    orbit_altitude_km = inp.get("orbit_altitude_km")
    phase_angle_deg = inp.get("phase_angle_deg")
    if not _is_num(separation_km) or separation_km < 0.1 or separation_km > 10000:
        return {"error": "The separation must be a number from one tenth to ten thousand."}
    if not _is_num(closing_speed_ms) or closing_speed_ms < 0.1 or closing_speed_ms > 1000:
        return {"error": "The closing speed must be a number from one tenth to one thousand."}
    if not _is_num(orbit_altitude_km) or orbit_altitude_km < 200 or orbit_altitude_km > 50000:
        return {"error": "The orbit altitude must be a number from two hundred to fifty thousand."}
    if not _is_num(phase_angle_deg) or phase_angle_deg < 0 or phase_angle_deg > 360:
        return {"error": "The phase angle must be a number from zero to three hundred and sixty."}
    closing_time_hours = _r5(separation_km * 1000 / closing_speed_ms / 3600)
    orbit_period_hours = _r5(2 * math.pi * math.sqrt((6371 + orbit_altitude_km) ** 3 / 398600.4418) / 3600)
    orbits_to_close = _r5(closing_time_hours / orbit_period_hours)
    phase_distance_km = _r5(2 * math.pi * (6371 + orbit_altitude_km) * phase_angle_deg / 360)
    return {"separation_km": separation_km, "closing_speed_ms": closing_speed_ms, "orbit_altitude_km": orbit_altitude_km, "phase_angle_deg": phase_angle_deg, "closing_time_hours": closing_time_hours, "orbit_period_hours": orbit_period_hours, "orbits_to_close": orbits_to_close, "phase_distance_km": phase_distance_km}
def _inputs_phrase(inp):
    return f"a spacecraft rendezvous calculator with separation {_fmt(inp.get('separation_km'))} kilometres, closing speed {_fmt(inp.get('closing_speed_ms'))} metres per second, orbit altitude {_fmt(inp.get('orbit_altitude_km'))} kilometres and phase angle {_fmt(inp.get('phase_angle_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From separation {_fmt(inp.get('separation_km'))} kilometres, closing speed {_fmt(inp.get('closing_speed_ms'))} metres per second, orbit altitude {_fmt(inp.get('orbit_altitude_km'))} kilometres and phase angle {_fmt(inp.get('phase_angle_deg'))} degrees, the closing time is {_fmt(res['closing_time_hours'])} hours." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Closing time is the separation in metres over the closing speed, over thirty-six hundred, which is {_fmt(res['closing_time_hours'])} hours." , f"Orbit period is two pi times the root of the orbit radius cubed over the gravitational parameter, over thirty-six hundred, which is {_fmt(res['orbit_period_hours'])} hours." , f"Orbits to close is the closing time over the orbit period, which is {_fmt(res['orbits_to_close'])} orbits." ]
def alt_line(inp, res):
    return f"Check the closing time the other way: the separation in metres over the closing speed, over thirty-six hundred, which is {_fmt(res['separation_km'] * 1000 / res['closing_speed_ms'] / 3600)}." 
def alt_agrees(inp, res):
    return abs(res["closing_time_hours"] - (res['separation_km'] * 1000 / res['closing_speed_ms'] / 3600)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"closing time {_fmt(res['closing_time_hours'])}", f"orbit period {_fmt(res['orbit_period_hours'])}", f"orbits to close {_fmt(res['orbits_to_close'])}", f"phase distance {_fmt(res['phase_distance_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 10
        if s > 100:
            over += 1
    return f'100 seeded spacecraft rendezvous calculators: {over} above 100 and {100 - over} at or under it.'

inputs = {'separation_km': 100, 'closing_speed_ms': 10, 'orbit_altitude_km': 400, 'phase_angle_deg': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

