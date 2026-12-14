"""Demo program for the Fuel Burnup Calculator Database (fuel-burnup-calculator-signature).
Run: python3 demo-fuel-burnup-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuel-burnup-calculator-signature record 1: What A Fuel Burnup Calculator Is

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
    power_mw = inp.get("power_mw")
    mass_t = inp.get("mass_t")
    days = inp.get("days")
    if not _is_num(power_mw) or power_mw < 10 or power_mw > 5000:
        return {"error": "The power must be a number from ten to five thousand."}
    if not _is_num(mass_t) or mass_t < 1 or mass_t > 500:
        return {"error": "The mass must be a number from one to five hundred."}
    if not _is_whole(days) or days < 1 or days > 2000:
        return {"error": "The days must be a whole number from one to two thousand."}
    burnup_gwd_t = _r5(power_mw * days / (mass_t * 1000))
    total_energy_gwh = _r5(power_mw * days * 24 / 1000)
    specific_power_mw_t = _r5(power_mw / mass_t)
    capacity_factor = _r5(days / 365)
    return {"power_mw": power_mw, "mass_t": mass_t, "days": int(days), "burnup_gwd_t": burnup_gwd_t, "total_energy_gwh": total_energy_gwh, "specific_power_mw_t": specific_power_mw_t, "capacity_factor": capacity_factor}
def _inputs_phrase(inp):
    return f"A fuel burnup calculator with power {_fmt(inp.get('power_mw'))} megawatts, mass {_fmt(inp.get('mass_t'))} tonnes, days {_fmt(inp.get('days'))} days"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The burnup is {_fmt(inp.get('power_mw'))} times {_fmt(inp.get('days'))} over {_fmt(inp.get('mass_t'))} times one thousand, which is {_fmt(res['burnup_gwd_t'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The burnup is {_fmt(inp.get('power_mw'))} times {_fmt(inp.get('days'))} over {_fmt(inp.get('mass_t'))} times one thousand, which is {_fmt(res['burnup_gwd_t'])}.", f"The total energy is {_fmt(inp.get('power_mw'))} times {_fmt(inp.get('days'))} times twenty-four over one thousand, which is {_fmt(res['total_energy_gwh'])}.", f"The specific power is {_fmt(inp.get('power_mw'))} over {_fmt(inp.get('mass_t'))}, which is {_fmt(res['specific_power_mw_t'])}."]
def alt_line(inp, res):
    return f"Check the burnup the other way: the power times the days over the mass times one thousand is {_fmt(_r5(res['power_mw'] * res['days'] / (res['mass_t'] * 1000)))}, which is the burnup."
def alt_agrees(inp, res):
    return abs(res['burnup_gwd_t'] - (res['power_mw'] * res['days'] / (res['mass_t'] * 1000))) <= 0.00001 * max(1, abs(res['burnup_gwd_t']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"burnup {_fmt(res['burnup_gwd_t'])}", f"total energy {_fmt(res['total_energy_gwh'])}", f"specific power {_fmt(res['specific_power_mw_t'])}", f"capacity factor {_fmt(res['capacity_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"power_mw": rng.randrange(1000, 500001) / 100, "mass_t": rng.randrange(100, 50001) / 100, "days": rng.randrange(1, 2001)}
        res = calc_compute(inp)
        if "error" not in res and res['burnup_gwd_t'] > 5:
            over += 1
    return f'100 seeded fuel burnup calculators: {over} with burnup over 5 and {100 - over} at or under it.'

inputs = {'power_mw': 1000, 'mass_t': 100, 'days': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

