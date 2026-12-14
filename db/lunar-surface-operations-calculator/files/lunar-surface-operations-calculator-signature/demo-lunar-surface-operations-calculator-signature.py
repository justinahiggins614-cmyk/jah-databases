"""Demo program for the Lunar Surface Operations Calculator Database (lunar-surface-operations-calculator-signature).
Run: python3 demo-lunar-surface-operations-calculator-signature.py
The calculator computes from the numbers given.
"""
# lunar-surface-operations-calculator-signature record 1: What A Lunar Surface Operations Calculator Is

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
    crew = inp.get("crew")
    days = inp.get("days")
    wpp = inp.get("water_per_person")
    ppp = inp.get("power_per_person")
    for k, val, lo, hi in (("crew", crew, 1, 100), ("days", days, 1, 365), ("water per person", wpp, 1, 20), ("power per person", ppp, 1, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    water = _r5(crew * days * wpp)
    power = _r5(crew * days * ppp)
    oxy = _r5(crew * days * 0.8)
    waste = _r5(crew * days * 1.5)
    return {"crew": crew, "days": days, "water_per_person": wpp, "power_per_person": ppp,
            "total_water": water, "total_power": power, "total_oxygen": oxy, "total_waste": waste}
def _inputs_phrase(inp):
    return f"crew {_fmt(inp.get('crew'))}, days {_fmt(inp.get('days'))}, water {_fmt(inp.get('water_per_person'))}, and power {_fmt(inp.get('power_per_person'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The water is the crew times the days times the water per person, which is {_fmt(res['total_water'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The water is the crew times the days times the water per person, which is {_fmt(res['total_water'])}." , f"The power is the crew times the days times the power per person, which is {_fmt(res['total_power'])}." , f"The oxygen is the crew times the days times nought point eight, which is {_fmt(res['total_oxygen'])}." ]
def alt_line(inp, res):
    return f"Check the oxygen the other way: the crew times the days times nought point eight is {_fmt(res['total_oxygen'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["crew"] * res["days"] * 0.8) - res["total_oxygen"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"water {_fmt(res['total_water'])}", f"power {_fmt(res['total_power'])}", f"oxygen {_fmt(res['total_oxygen'])}", f"waste {_fmt(res['total_waste'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        crew = rng.randrange(1, 101)
        days = rng.randrange(1, 366)
        wpp = rng.randrange(100, 2001) / 100
        if crew * days * wpp > 500:
            over += 1
    return f'100 seeded stays: {over} need more than five hundred of water and {100 - over} need five hundred or less.'

inputs = {'crew': 6, 'days': 30, 'water_per_person': 3, 'power_per_person': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

