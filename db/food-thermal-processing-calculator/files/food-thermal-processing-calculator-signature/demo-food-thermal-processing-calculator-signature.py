"""Demo program for the Food Thermal Processing Calculator Database (food-thermal-processing-calculator-signature).
Run: python3 demo-food-thermal-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-thermal-processing-calculator-signature record 1: What A Food Thermal Processing Calculator Is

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
    mass = inp.get("mass_kg")
    start = inp.get("temp_start_c")
    target = inp.get("temp_target_c")
    cp = inp.get("heat_capacity")
    if not _is_num(mass) or mass < 0 or mass > 1000:
        return {"error": "The mass must be a number from zero to one thousand."}
    if not _is_num(start) or start < 0 or start > 100:
        return {"error": "The start temperature must be a number from zero to one hundred."}
    if not _is_num(target) or target < 0 or target > 150:
        return {"error": "The target temperature must be a number from zero to one hundred fifty."}
    if not _is_num(cp) or cp < 0.5 or cp > 10:
        return {"error": "The heat capacity must be a number from one half to ten."}
    if target <= start:
        return {"error": "The target temperature must be above the start temperature."}
    dt = _r5(target - start)
    energy = _r5(mass * cp * dt)
    kwh = _r5(energy / 3600)
    mins = _r5(energy / 600)
    return {"mass_kg": mass, "temp_start_c": start, "temp_target_c": target,
            "heat_capacity": cp, "temp_rise_c": dt, "energy_kj": energy,
            "energy_kwh": kwh, "time_min": mins}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('mass_kg'))} kilograms heated from {_fmt(inp.get('temp_start_c'))} to {_fmt(inp.get('temp_target_c'))} degrees with a heat capacity of {_fmt(inp.get('heat_capacity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy is the mass times the heat capacity times the rise, which is {_fmt(res['energy_kj'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rise is {_fmt(inp.get('temp_target_c'))} minus {_fmt(inp.get('temp_start_c'))}, which is {_fmt(res['temp_rise_c'])}." , f"The energy is {_fmt(inp.get('mass_kg'))} times {_fmt(inp.get('heat_capacity'))} times {_fmt(res['temp_rise_c'])}, which is {_fmt(res['energy_kj'])}." , f"The kilowatt hours are {_fmt(res['energy_kj'])} over thirty-six hundred, which is {_fmt(res['energy_kwh'])}." ]
def alt_line(inp, res):
    return f"Check the minutes the other way: the energy over six hundred is {_fmt(_r5(res['energy_kj'] / 600))}, which is the time." 
def alt_agrees(inp, res):
    return abs(res["time_min"] - res["energy_kj"] / 600) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rise {_fmt(res['temp_rise_c'])}", f"energy {_fmt(res['energy_kj'])}", f"kilowatt hours {_fmt(res['energy_kwh'])}", f"time {_fmt(res['time_min'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(0, 10001) / 10
        s = rng.randrange(0, 1001) / 10
        t = s + rng.randrange(1, 1001) / 10
        c = rng.randrange(5, 101) / 10
        if m * c * (t - s) > 2000:
            over += 1
    return f'100 seeded batches: {over} with energy over two thousand and {100 - over} at or under it.'

inputs = {'mass_kg': 10, 'temp_start_c': 20, 'temp_target_c': 60, 'heat_capacity': 3.9}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

