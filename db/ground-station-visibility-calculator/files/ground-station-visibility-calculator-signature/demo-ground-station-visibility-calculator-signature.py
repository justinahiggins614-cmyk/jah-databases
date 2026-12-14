"""Demo program for the Ground Station Visibility Calculator Database (ground-station-visibility-calculator-signature).
Run: python3 demo-ground-station-visibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# ground-station-visibility-calculator-signature record 1: What A Ground Station Visibility Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    altitude_km = inp.get("altitude_km")
    if not _is_whole(altitude_km) or altitude_km < 100 or altitude_km > 100000:
        return {"error": "The altitude must be a whole number from one hundred to one hundred thousand."}
    passes = inp.get("passes")
    if not _is_whole(passes) or passes < 1 or passes > 50:
        return {"error": "The passes must be a whole number from one to fifty."}
    pass_min = inp.get("pass_min")
    if not _is_whole(pass_min) or pass_min < 1 or pass_min > 100:
        return {"error": "The pass length must be a whole number from one to one hundred."}
    gap_min = inp.get("gap_min")
    if not _is_whole(gap_min) or gap_min < 1 or gap_min > 1000:
        return {"error": "The gap must be a whole number from one to one thousand."}
    period_min = _r5(2 * math.pi * math.sqrt((6371 + altitude_km) ** 3 / 398600) / 60)
    daily_contact = _r5(passes * pass_min)
    coverage = _r5(daily_contact / 1440 * 100)
    gap_total = _r5(passes * gap_min)
    return {"altitude_km": int(altitude_km), "passes": int(passes), "pass_min": int(pass_min), "gap_min": int(gap_min), "period_min": period_min, "daily_contact": daily_contact, "coverage": coverage, "gap_total": gap_total}
def _inputs_phrase(inp):
    return f"a ground station visibility calculator with altitude {_fmt(inp.get('altitude_km'))} kilometres, passes {_fmt(inp.get('passes'))} passes, pass length {_fmt(inp.get('pass_min'))} minutes and gap {_fmt(inp.get('gap_min'))} minutes"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The orbital period is two pi times the square root of the orbit radius cubed over the gravity constant, over sixty, which is {_fmt(res['period_min'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The orbital period is two pi times the square root of the orbit radius cubed over the gravity constant, over sixty, which is {_fmt(res['period_min'])}.", f"The daily contact is the passes times the pass minutes, which is {_fmt(res['daily_contact'])}.", f"The coverage is the daily contact over one thousand four hundred forty times one hundred, which is {_fmt(res['coverage'])}."]
def alt_line(inp, res):
    return f"Check the daily contact the other way: the passes times the pass minutes, which is {_fmt(_r5(res['passes'] * res['pass_min']))}."
def alt_agrees(inp, res):
    return abs(res['daily_contact'] - (_r5(res['passes'] * res['pass_min']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"orbital period {_fmt(res['period_min'])}", f"daily contact {_fmt(res['daily_contact'])}", f"coverage {_fmt(res['coverage'])}", f"total gap {_fmt(res['gap_total'])}"]
def seeded_hundred():
    rng = random.Random(1362)
    over = 0
    for _ in range(100):
        altitude_km = rng.randrange(100, 100001)
        passes = rng.randrange(1, 51)
        pass_min = rng.randrange(1, 101)
        gap_min = rng.randrange(1, 1001)
        s = calc_compute({'altitude_km': altitude_km, 'passes': passes, 'pass_min': pass_min, 'gap_min': gap_min})
        if s['period_min'] > 60:
            over += 1
    return f'100 seeded ground station visibility calculators: {over} with orbital period over sixty and {100 - over} at or under it.'

inputs = {'altitude_km': 500, 'passes': 6, 'pass_min': 10, 'gap_min': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

