"""Demo program for the Ship Maneuverability Calculator Database (ship-maneuverability-calculator-signature).
Run: python3 demo-ship-maneuverability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ship-maneuverability-calculator-signature record 1: What A Ship Maneuverability Calculator Is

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
    L = inp.get("length_m")
    v = inp.get("speed_m_s")
    rudder = inp.get("rudder_deg")
    t = inp.get("time_s")
    if not _is_num(L) or L < 1 or L > 500:
        return {"error": "The length must be a number from one to five hundred."}
    if not _is_num(v) or v < 0 or v > 30:
        return {"error": "The speed must be a number from zero to thirty."}
    if not _is_num(rudder) or rudder < 1 or rudder > 45:
        return {"error": "The rudder angle must be a number from one to forty-five."}
    if not _is_num(t) or t < 0 or t > 3600:
        return {"error": "The time must be a number from zero to three thousand six hundred."}
    radius = _r5(L / math.tan(math.radians(rudder)))
    rate = _r5(v / radius * 57.29578)
    heading = _r5(rate * t)
    circle = _r5(2 * math.pi * radius / v) if v > 0 else 0.0
    return {"length_m": L, "speed_m_s": v, "rudder_deg": rudder, "time_s": t,
            "turn_radius_m": radius, "turn_rate_deg_s": rate, "heading_deg": heading,
            "circle_time_s": circle}
def _inputs_phrase(inp):
    return f"a ship {_fmt(inp.get('length_m'))} long at {_fmt(inp.get('speed_m_s'))} with the rudder at {_fmt(inp.get('rudder_deg'))} degrees for {_fmt(inp.get('time_s'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The turning radius is the length over the tangent of the rudder angle, which is {_fmt(res['turn_radius_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The turning radius is {_fmt(inp.get('length_m'))} over the tangent of {_fmt(inp.get('rudder_deg'))} degrees, which is {_fmt(res['turn_radius_m'])}." , f"The turn rate is {_fmt(inp.get('speed_m_s'))} over {_fmt(res['turn_radius_m'])} times fifty-seven and twenty-nine thousand five hundred seventy-eight hundred thousandths, which is {_fmt(res['turn_rate_deg_s'])}." , f"The heading is {_fmt(res['turn_rate_deg_s'])} times {_fmt(inp.get('time_s'))}, which is {_fmt(res['heading_deg'])}." ]
def alt_line(inp, res):
    return f"Check the circle time the other way: two pi times the radius over the speed is {_fmt(_r5(2 * math.pi * res['turn_radius_m'] / inp.get('speed_m_s'))) if inp.get('speed_m_s') > 0 else 0}, which is the circle time." 
def alt_agrees(inp, res):
    return abs(res["circle_time_s"] - 2 * math.pi * res["turn_radius_m"] / inp["speed_m_s"]) <= 0.00001 if inp["speed_m_s"] > 0 else res["circle_time_s"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"turn radius {_fmt(res['turn_radius_m'])}", f"turn rate {_fmt(res['turn_rate_deg_s'])}", f"heading {_fmt(res['heading_deg'])}", f"circle time {_fmt(res['circle_time_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(10, 5001) / 10
        r = rng.randrange(10, 451) / 10
        if L / math.tan(math.radians(r)) > 1000:
            over += 1
    return f'100 seeded ships: {over} with a turning radius over one thousand and {100 - over} at or under it.'

inputs = {'length_m': 100, 'speed_m_s': 10, 'rudder_deg': 15, 'time_s': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

