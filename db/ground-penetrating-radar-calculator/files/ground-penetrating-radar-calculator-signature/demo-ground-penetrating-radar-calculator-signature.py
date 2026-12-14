"""Demo program for the Ground Penetrating Radar Calculator Database (ground-penetrating-radar-calculator-signature).
Run: python3 demo-ground-penetrating-radar-calculator-signature.py
The calculator computes from the numbers given.
"""
# ground-penetrating-radar-calculator-signature record 1: What A Ground Penetrating Radar Calculator Is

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
    frequency_mhz = inp.get("frequency_mhz")
    permittivity = inp.get("permittivity")
    depth_m = inp.get("depth_m")
    if not _is_num(frequency_mhz) or frequency_mhz <= 0 or frequency_mhz > 3000:
        return {"error": "The frequency must be a number greater than zero and no more than three thousand."}
    if not _is_num(permittivity) or permittivity <= 0 or permittivity > 81:
        return {"error": "The permittivity must be a number greater than zero and no more than eighty-one."}
    if not _is_num(depth_m) or depth_m <= 0 or depth_m > 100:
        return {"error": "The depth must be a number greater than zero and no more than one hundred."}
    velocity_m_ns = _r5(0.3 / math.sqrt(permittivity))
    wavelength_m = _r5(velocity_m_ns / (frequency_mhz / 1000))
    travel_time_ns = _r5(2 * depth_m / velocity_m_ns)
    resolution_m = _r5(wavelength_m / 4)
    return {"frequency_mhz": frequency_mhz, "permittivity": permittivity, "depth_m": depth_m, "velocity_m_ns": velocity_m_ns, "wavelength_m": wavelength_m, "travel_time_ns": travel_time_ns, "resolution_m": resolution_m}
def _inputs_phrase(inp):
    return f"a ground penetrating radar with {_fmt(inp.get('frequency_mhz'))} megahertz, {_fmt(inp.get('permittivity'))} relative and {_fmt(inp.get('depth_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The velocity is three tenths over the square root of the permittivity, which is {_fmt(res['velocity_m_ns'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The velocity is three tenths over the square root of the permittivity, which is {_fmt(res['velocity_m_ns'])}" , f"The wavelength is the velocity over the frequency in gigahertz, which is {_fmt(res['wavelength_m'])}" , f"The travel time is twice the depth over the velocity, which is {_fmt(res['travel_time_ns'])}" ]
def alt_line(inp, res):
    return f"Check the travel time the other way: twice the depth over the velocity is {_fmt(_r5(2 * res['depth_m'] / res['velocity_m_ns']))}, which is the travel time." 
def alt_agrees(inp, res):
    return abs(res["travel_time_ns"] - 2 * res["depth_m"] / res["velocity_m_ns"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"velocity {_fmt(res['velocity_m_ns'])}", f"wavelength {_fmt(res['wavelength_m'])}", f"travel time {_fmt(res['travel_time_ns'])}", f"resolution {_fmt(res['resolution_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['frequency_mhz'] = rng.randrange(int(10 * 100), int(3000 * 100) + 1) / 100.0
        d['permittivity'] = rng.randrange(int(1 * 100), int(81 * 100) + 1) / 100.0
        d['depth_m'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['velocity_m_ns'] > 0.1:
            over += 1
    return f'100 seeded ground penetrating radar: {over} with velocity over {_fmt(0.1)} and {100 - over} at or under it.'

inputs = {'frequency_mhz': 500, 'permittivity': 9, 'depth_m': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

