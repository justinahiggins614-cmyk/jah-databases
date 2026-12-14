"""Demo program for the Launch Window Optimization Calculator Database (launch-window-optimization-calculator-signature).
Run: python3 demo-launch-window-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# launch-window-optimization-calculator-signature record 1: What A Launch Window Optimization Calculator Is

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
    target_inclination_deg = inp.get("target_inclination_deg")
    site_latitude_deg = inp.get("site_latitude_deg")
    orbital_velocity_kms = inp.get("orbital_velocity_kms")
    if not _is_num(target_inclination_deg) or target_inclination_deg < 0 or target_inclination_deg > 180:
        return {"error": "The target inclination must be a number from zero to one hundred and eighty."}
    if not _is_num(site_latitude_deg) or site_latitude_deg < -90 or site_latitude_deg > 90:
        return {"error": "The site latitude must be a number from minus ninety to ninety."}
    if not _is_num(orbital_velocity_kms) or orbital_velocity_kms < 1 or orbital_velocity_kms > 20:
        return {"error": "The orbital velocity must be a number from one to twenty."}
    launch_azimuth_deg = _r5(math.asin(max(-1.0, min(1.0, math.cos(target_inclination_deg * math.pi / 180) / math.cos(site_latitude_deg * math.pi / 180)))) * 180 / math.pi)
    plane_change_deg = _r5(abs(target_inclination_deg - site_latitude_deg))
    plane_change_dv_kms = _r5(2 * orbital_velocity_kms * math.sin(plane_change_deg * math.pi / 360))
    nodal_wait_hours = _r5(plane_change_deg / 15)
    return {"target_inclination_deg": target_inclination_deg, "site_latitude_deg": site_latitude_deg, "orbital_velocity_kms": orbital_velocity_kms, "launch_azimuth_deg": launch_azimuth_deg, "plane_change_deg": plane_change_deg, "plane_change_dv_kms": plane_change_dv_kms, "nodal_wait_hours": nodal_wait_hours}
def _inputs_phrase(inp):
    return f"a launch window optimization calculator with target inclination {_fmt(inp.get('target_inclination_deg'))} degrees, site latitude {_fmt(inp.get('site_latitude_deg'))} degrees and orbital velocity {_fmt(inp.get('orbital_velocity_kms'))} kilometres per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From target inclination {_fmt(inp.get('target_inclination_deg'))} degrees, site latitude {_fmt(inp.get('site_latitude_deg'))} degrees and orbital velocity {_fmt(inp.get('orbital_velocity_kms'))} kilometres per second, the launch azimuth is {_fmt(res['launch_azimuth_deg'])} degrees." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Launch azimuth is the angle whose sine is the cosine of the inclination over the cosine of the latitude, which is {_fmt(res['launch_azimuth_deg'])} degrees." , f"Plane change is the gap between the inclination and the latitude, which is {_fmt(res['plane_change_deg'])} degrees." , f"Plane change cost is twice the orbital velocity times the sine of half the plane change, which is {_fmt(res['plane_change_dv_kms'])} kilometres per second." ]
def alt_line(inp, res):
    return f"Check the launch azimuth the other way: the angle whose sine is the cosine of the inclination over the cosine of the latitude, which is {_fmt(math.asin(max(-1.0, min(1.0, math.cos(res['target_inclination_deg'] * math.pi / 180) / math.cos(res['site_latitude_deg'] * math.pi / 180)))) * 180 / math.pi)}." 
def alt_agrees(inp, res):
    return abs(res["launch_azimuth_deg"] - (math.asin(max(-1.0, min(1.0, math.cos(res['target_inclination_deg'] * math.pi / 180) / math.cos(res['site_latitude_deg'] * math.pi / 180)))) * 180 / math.pi)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"launch azimuth {_fmt(res['launch_azimuth_deg'])}", f"plane change {_fmt(res['plane_change_deg'])}", f"plane change cost {_fmt(res['plane_change_dv_kms'])}", f"nodal wait {_fmt(res['nodal_wait_hours'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 181) / 1
        if s > 51.6:
            over += 1
    return f'100 seeded launch window optimization calculators: {over} above 51.6 and {100 - over} at or under it.'

inputs = {'target_inclination_deg': 51.6, 'site_latitude_deg': 28.5, 'orbital_velocity_kms': 7.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

