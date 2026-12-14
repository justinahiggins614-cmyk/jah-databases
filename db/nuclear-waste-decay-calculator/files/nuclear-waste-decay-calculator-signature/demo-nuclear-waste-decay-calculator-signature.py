"""Demo program for the Nuclear Waste Decay Calculator Database (nuclear-waste-decay-calculator-signature).
Run: python3 demo-nuclear-waste-decay-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-waste-decay-calculator-signature record 1: What A Nuclear Waste Decay Calculator Is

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
    half_life_y = inp.get("half_life_y")
    initial_kg = inp.get("initial_kg")
    years = inp.get("years")
    if not _is_num(half_life_y) or half_life_y < 1 or half_life_y > 100000:
        return {"error": "The half life must be a number from one to one hundred thousand."}
    if not _is_num(initial_kg) or initial_kg < 1 or initial_kg > 10000:
        return {"error": "The initial mass must be a number from one to ten thousand."}
    if not _is_whole(years) or years < 1 or years > 10000:
        return {"error": "The years must be a whole number from one to ten thousand."}
    remaining_kg = _r5(initial_kg * math.pow(0.5, years / half_life_y))
    decayed_kg = _r5(initial_kg - remaining_kg)
    activity_pct = _r5(100 * math.pow(0.5, years / half_life_y))
    half_lives = _r5(years / half_life_y)
    return {"half_life_y": half_life_y, "initial_kg": initial_kg, "years": int(years), "remaining_kg": remaining_kg, "decayed_kg": decayed_kg, "activity_pct": activity_pct, "half_lives": half_lives}
def _inputs_phrase(inp):
    return f"A nuclear waste decay calculator with half life {_fmt(inp.get('half_life_y'))} years, initial mass {_fmt(inp.get('initial_kg'))} kilograms, years {_fmt(inp.get('years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The remaining mass is {_fmt(inp.get('initial_kg'))} times one half to the power of {_fmt(inp.get('years'))} over {_fmt(inp.get('half_life_y'))}, which is {_fmt(res['remaining_kg'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The remaining mass is {_fmt(inp.get('initial_kg'))} times one half to the power of {_fmt(inp.get('years'))} over {_fmt(inp.get('half_life_y'))}, which is {_fmt(res['remaining_kg'])}.", f"The decayed mass is {_fmt(inp.get('initial_kg'))} minus {_fmt(res['remaining_kg'])}, which is {_fmt(res['decayed_kg'])}.", f"The half lives are {_fmt(inp.get('years'))} over {_fmt(inp.get('half_life_y'))}, which is {_fmt(res['half_lives'])}."]
def alt_line(inp, res):
    return f"Check the remaining mass the other way: the initial mass times one half to the power of the years over the half life is {_fmt(_r5(res['initial_kg'] * math.pow(0.5, res['years'] / res['half_life_y'])))}, which is the remaining mass."
def alt_agrees(inp, res):
    return abs(res['remaining_kg'] - (res['initial_kg'] * math.pow(0.5, res['years'] / res['half_life_y']))) <= 0.00001 * max(1, abs(res['remaining_kg']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"remaining mass {_fmt(res['remaining_kg'])}", f"decayed mass {_fmt(res['decayed_kg'])}", f"activity {_fmt(res['activity_pct'])}", f"half lives {_fmt(res['half_lives'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"half_life_y": rng.randrange(100, 10000001) / 100, "initial_kg": rng.randrange(100, 1000001) / 100, "years": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if "error" not in res and res['remaining_kg'] > 90:
            over += 1
    return f'100 seeded nuclear waste decay calculators: {over} with remaining mass over 90 and {100 - over} at or under it.'

inputs = {'half_life_y': 1000, 'initial_kg': 100, 'years': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

