"""Demo program for the Aquaponics Calculator Database (aquaponics-calculator-signature).
Run: python3 demo-aquaponics-calculator-signature.py
The calculator computes from the numbers given.
"""
# aquaponics-calculator-signature record 1: What An Aquaponics Calculator Is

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
    fish = inp.get("fish_kg")
    feed = inp.get("feed_g_day")
    tank = inp.get("tank_l")
    plants = inp.get("plants")
    if not _is_num(fish) or fish < 0 or fish > 1000:
        return {"error": "The fish must be a number from zero to one thousand."}
    if not _is_num(feed) or feed < 0 or feed > 10000:
        return {"error": "The feed must be a number from zero to ten thousand."}
    if not _is_num(tank) or tank < 1 or tank > 10000:
        return {"error": "The tank must be a number from one to ten thousand."}
    if not _is_whole(plants) or plants < 1 or plants > 10000:
        return {"error": "The plants must be a whole number from one to ten thousand."}
    ammonia = _r5(feed * 0.03)
    biofilter = _r5(ammonia * 10)
    supported = _r5(ammonia * 50)
    per_kg = _r5(feed / fish) if fish > 0 else 0.0
    return {"fish_kg": fish, "feed_g_day": feed, "tank_l": tank,
            "plants": int(plants), "ammonia_g_day": ammonia,
            "biofilter_l": biofilter, "plants_supported": supported,
            "feed_per_kg": per_kg}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('fish_kg'))} kilograms of fish fed {_fmt(inp.get('feed_g_day'))} grams a day in a tank of {_fmt(inp.get('tank_l'))} litres with {_fmt(inp.get('plants'))} plants" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ammonia is the feed times three hundredths, which is {_fmt(res['ammonia_g_day'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ammonia is {_fmt(inp.get('feed_g_day'))} times three hundredths, which is {_fmt(res['ammonia_g_day'])}." , f"The biofilter is {_fmt(res['ammonia_g_day'])} times ten, which is {_fmt(res['biofilter_l'])}." , f"The plants supported are {_fmt(res['ammonia_g_day'])} times fifty, which is {_fmt(res['plants_supported'])}." ]
def alt_line(inp, res):
    return f"Check the biofilter the other way: the ammonia times ten is {_fmt(_r5(res['ammonia_g_day'] * 10))}, which is the biofilter." 
def alt_agrees(inp, res):
    return abs(res["biofilter_l"] - res["ammonia_g_day"] * 10) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ammonia {_fmt(res['ammonia_g_day'])}", f"biofilter {_fmt(res['biofilter_l'])}", f"plants supported {_fmt(res['plants_supported'])}", f"feed per kilogram {_fmt(res['feed_per_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        feed = rng.randrange(0, 100001) / 10
        if feed * 0.03 > 100:
            over += 1
    return f'100 seeded systems: {over} with ammonia over one hundred and {100 - over} at or under it.'

inputs = {'fish_kg': 50, 'feed_g_day': 1000, 'tank_l': 5000, 'plants': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

