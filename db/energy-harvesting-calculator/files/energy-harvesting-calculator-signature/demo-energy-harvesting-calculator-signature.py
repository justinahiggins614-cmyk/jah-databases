"""Demo program for the Energy Harvesting Calculator Database (energy-harvesting-calculator-signature).
Run: python3 demo-energy-harvesting-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-harvesting-calculator-signature record 1: What An Energy Harvesting Calculator Is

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
    dens = inp.get("power_density")
    area = inp.get("area")
    hrs = inp.get("hours")
    if not _is_num(dens) or dens < 0 or dens > 1000:
        return {"error": "The power density must be a number from zero to one thousand."}
    if not _is_num(area) or area <= 0 or area > 1000:
        return {"error": "The area must be a number greater than zero and no more than one thousand."}
    if not _is_num(hrs) or hrs < 0 or hrs > 24:
        return {"error": "The hours must be a number from zero to twenty-four."}
    power = _r5(dens * area)
    energy = _r5(power * hrs)
    mwh = _r5(energy / 1000)
    daily = _r5(power * 24 / 1000)
    return {"power_density": dens, "area": area, "hours": hrs,
            "power_uw": power, "energy_uwh": energy,
            "energy_mwh": mwh, "daily_mwh": daily}
def _inputs_phrase(inp):
    return f"a harvester of {_fmt(inp.get('power_density'))} microwatts per square centimetre over {_fmt(inp.get('area'))} square centimetres for {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy is {_fmt(inp.get('power_density'))} times {_fmt(inp.get('area'))} times {_fmt(inp.get('hours'))}, which is {_fmt(res['energy_uwh'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The power is {_fmt(inp.get('power_density'))} times {_fmt(inp.get('area'))}, which is {_fmt(res['power_uw'])}." , f"The energy is {_fmt(res['power_uw'])} times {_fmt(inp.get('hours'))}, which is {_fmt(res['energy_uwh'])}." , f"The energy in milliwatt hours is {_fmt(res['energy_uwh'])} over one thousand, which is {_fmt(res['energy_mwh'])}." ]
def alt_line(inp, res):
    return f"Check the daily energy the other way: the power times a full day over one thousand is {_fmt(_r5(res['power_uw'] * 24 / 1000))}, which is the daily energy." 
def alt_agrees(inp, res):
    return abs(res["daily_mwh"] - res["power_uw"] * 24 / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power {_fmt(res['power_uw'])}", f"energy {_fmt(res['energy_uwh'])}", f"energy in milliwatt hours {_fmt(res['energy_mwh'])}", f"daily energy {_fmt(res['daily_mwh'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 100001) / 100
        a = rng.randrange(1, 100001) / 100
        if d * a > 1000:
            over += 1
    return f'100 seeded harvesters: {over} with a power over one thousand and {100 - over} at or under it.'

inputs = {'power_density': 50, 'area': 10, 'hours': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

