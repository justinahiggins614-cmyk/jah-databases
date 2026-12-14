"""Demo program for the Offshore Platform Calculator Database (offshore-platform-calculator-signature).
Run: python3 demo-offshore-platform-calculator-signature.py
The calculator computes from the numbers given.
"""
# offshore-platform-calculator-signature record 1: What An Offshore Platform Calculator Is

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
    deck = inp.get("deck_load_kn")
    legs = inp.get("legs")
    depth = inp.get("depth_m")
    wind = inp.get("wind_speed_m_s")
    if not _is_num(deck) or deck < 0 or deck > 1000000:
        return {"error": "The deck load must be a number from zero to one million."}
    if not _is_whole(legs) or legs < 2 or legs > 16:
        return {"error": "The legs must be a whole number from two to sixteen."}
    if not _is_num(depth) or depth < 0 or depth > 11000:
        return {"error": "The depth must be a number from zero to eleven thousand."}
    if not _is_num(wind) or wind < 0 or wind > 200:
        return {"error": "The wind speed must be a number from zero to two hundred."}
    per_leg = _r5(deck / legs)
    wind_f = _r5(0.613 * wind * wind * 100 / 1000)
    moment = _r5(wind_f * depth)
    foundation = _r5(deck + depth * 2)
    margin = _r5(legs * 20000 - foundation)
    return {"deck_load_kn": deck, "legs": int(legs), "depth_m": depth, "wind_speed_m_s": wind,
            "load_per_leg_kn": per_leg, "wind_force_kn": wind_f, "overturning_moment_knm": moment,
            "foundation_load_kn": foundation, "safety_margin_kn": margin}
def _inputs_phrase(inp):
    return f"a platform with a deck load of {_fmt(inp.get('deck_load_kn'))} on {_fmt(inp.get('legs'))} legs at {_fmt(inp.get('depth_m'))} depth in wind of {_fmt(inp.get('wind_speed_m_s'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The load per leg is the deck load over the legs, which is {_fmt(res['load_per_leg_kn'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The load per leg is {_fmt(inp.get('deck_load_kn'))} over {_fmt(inp.get('legs'))}, which is {_fmt(res['load_per_leg_kn'])}." , f"The wind force is sixty-one and three hundredths hundredths times {_fmt(inp.get('wind_speed_m_s'))} squared times one hundred over one thousand, which is {_fmt(res['wind_force_kn'])}." , f"The moment is {_fmt(res['wind_force_kn'])} times {_fmt(inp.get('depth_m'))}, which is {_fmt(res['overturning_moment_knm'])}." ]
def alt_line(inp, res):
    return f"Check the margin the other way: the legs times twenty thousand minus the foundation load is {_fmt(_r5(inp.get('legs') * 20000 - res['foundation_load_kn']))}, which is the safety margin." 
def alt_agrees(inp, res):
    return abs(res["safety_margin_kn"] - (inp["legs"] * 20000 - res["foundation_load_kn"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"load per leg {_fmt(res['load_per_leg_kn'])}", f"wind force {_fmt(res['wind_force_kn'])}", f"overturning moment {_fmt(res['overturning_moment_knm'])}", f"foundation load {_fmt(res['foundation_load_kn'])}", f"safety margin {_fmt(res['safety_margin_kn'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 10000001) / 10
        dep = rng.randrange(0, 11001) / 10
        if d + dep * 2 > 500000:
            over += 1
    return f'100 seeded platforms: {over} with a foundation load over five hundred thousand and {100 - over} at or under it.'

inputs = {'deck_load_kn': 20000, 'legs': 4, 'depth_m': 100, 'wind_speed_m_s': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

