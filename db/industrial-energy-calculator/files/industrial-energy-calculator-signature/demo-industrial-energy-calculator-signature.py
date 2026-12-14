"""Demo program for the Industrial Energy Calculator Database (industrial-energy-calculator-signature).
Run: python3 demo-industrial-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# industrial-energy-calculator-signature record 1: What An Industrial Energy Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    p = inp.get("power_kw")
    h = inp.get("hours_per_day")
    r = inp.get("rate")
    if not _is_num(p) or p < 0.01 or p > 1000000:
        return {"error": "The power must be a number from one hundredth to one million kilowatts."}
    if not _is_num(h) or h < 0 or h > 24:
        return {"error": "The hours per day must be a number from zero to twenty-four."}
    if not _is_num(r) or r < 0 or r > 1000:
        return {"error": "The rate must be a number from zero to one thousand."}
    daily = _r5(p * h)
    return {"power_kw": p, "hours_per_day": h, "rate": r,
            "daily_kwh": daily,
            "daily_cost": _r5(daily * r),
            "annual_kwh": _r5(daily * 365)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('power_kw'))} kilowatts for {_fmt(inp.get('hours_per_day'))} hours a day "
            f"at {_fmt(inp.get('rate'))} a unit")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The daily energy is {_fmt(inp.get('power_kw'))} kilowatts times "
            f"{_fmt(inp.get('hours_per_day'))} hours, which is {_fmt(res['daily_kwh'])} kilowatt-hours.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The daily energy is {_fmt(inp.get('power_kw'))} kilowatts times {_fmt(inp.get('hours_per_day'))} hours, which is {_fmt(res['daily_kwh'])} kilowatt-hours.",
            f"The daily cost is {_fmt(res['daily_kwh'])} times {_fmt(inp.get('rate'))}, which is {_fmt(res['daily_cost'])}.",
            f"The annual energy is {_fmt(res['daily_kwh'])} times three hundred and sixty-five, which is {_fmt(res['annual_kwh'])} kilowatt-hours."]

def alt_line(inp, res):
    return ("Work the energy the other way, by taking the annual energy over three hundred "
            "and sixty-five, and the daily energy agrees.")

def alt_agrees(inp, res):
    return abs(res["annual_kwh"] / 365 - res["daily_kwh"]) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"daily energy {_fmt(res['daily_kwh'])}",
            f"daily cost {_fmt(res['daily_cost'])}",
            f"annual energy {_fmt(res['annual_kwh'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = (1 + rng.randrange(100000000)) / 100
        h = rng.randrange(0, 2401) / 100
        r = rng.randrange(0, 100001) / 100
        res = calc_compute({"power_kw": p, "hours_per_day": h, "rate": r})
        if "error" not in res and res["daily_cost"] > 1000:
            over += 1
    return f"100 seeded plants: {over} with a daily cost over a thousand and {100 - over} at or under it."

inputs = {'power_kw': 50, 'hours_per_day': 8, 'rate': 0.15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

