"""Demo program for the Marine Propulsion Calculator Database (marine-propulsion-calculator-signature).
Run: python3 demo-marine-propulsion-calculator-signature.py
The calculator computes from the numbers given.
"""
# marine-propulsion-calculator-signature record 1: What A Marine Propulsion Calculator Is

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
    power = inp.get("power_kw")
    rate = inp.get("fuel_rate_g_kwh")
    speed = inp.get("speed_knots")
    hours = inp.get("hours")
    if not _is_num(power) or power < 1 or power > 100000:
        return {"error": "The power must be a number from one to one hundred thousand."}
    if not _is_num(rate) or rate < 100 or rate > 400:
        return {"error": "The fuel rate must be a number from one hundred to four hundred."}
    if not _is_num(speed) or speed < 0 or speed > 30:
        return {"error": "The speed must be a number from zero to thirty."}
    if not _is_num(hours) or hours < 0 or hours > 8760:
        return {"error": "The hours must be a number from zero to eight thousand seven hundred sixty."}
    fuel = _r5(power * rate * hours / 1000)
    tonnes = _r5(fuel / 1000)
    rng = _r5(speed * hours * 3.6)
    co2 = _r5(tonnes * 3.114)
    return {"power_kw": power, "fuel_rate_g_kwh": rate, "speed_knots": speed,
            "hours": hours, "fuel_kg": fuel, "fuel_t": tonnes, "range_km": rng,
            "co2_t": co2}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('power_kw'))} kilowatts at {_fmt(inp.get('fuel_rate_g_kwh'))} grams per kilowatt hour, sailing at {_fmt(inp.get('speed_knots'))} knots for {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fuel is the power times the fuel rate times the hours over one thousand, which is {_fmt(res['fuel_kg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fuel is {_fmt(inp.get('power_kw'))} times {_fmt(inp.get('fuel_rate_g_kwh'))} times {_fmt(inp.get('hours'))} over one thousand, which is {_fmt(res['fuel_kg'])}." , f"The tonnes are {_fmt(res['fuel_kg'])} over one thousand, which is {_fmt(res['fuel_t'])}." , f"The range is {_fmt(inp.get('speed_knots'))} times {_fmt(inp.get('hours'))} times three and six tenths, which is {_fmt(res['range_km'])}." ]
def alt_line(inp, res):
    return f"Check the carbon dioxide the other way: the tonnes times three and one hundred fourteen thousandths is {_fmt(_r5(res['fuel_t'] * 3.114))}, which is the carbon dioxide." 
def alt_agrees(inp, res):
    return abs(res["co2_t"] - res["fuel_t"] * 3.114) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fuel {_fmt(res['fuel_kg'])}", f"fuel tonnes {_fmt(res['fuel_t'])}", f"range {_fmt(res['range_km'])}", f"carbon dioxide {_fmt(res['co2_t'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 100001)
        r = rng.randrange(1000, 4001) / 10
        h = rng.randrange(0, 87601) / 10
        if p * r * h / 1000 / 1000 > 100:
            over += 1
    return f'100 seeded voyages: {over} with fuel over one hundred tonnes and {100 - over} at or under it.'

inputs = {'power_kw': 5000, 'fuel_rate_g_kwh': 200, 'speed_knots': 12, 'hours': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

