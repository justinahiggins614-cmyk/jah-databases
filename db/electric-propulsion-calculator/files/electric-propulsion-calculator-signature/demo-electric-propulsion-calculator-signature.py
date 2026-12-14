"""Demo program for the Electric Propulsion Calculator Database (electric-propulsion-calculator-signature).
Run: python3 demo-electric-propulsion-calculator-signature.py
The calculator computes from the numbers given.
"""
# electric-propulsion-calculator-signature record 1: What An Electric Propulsion Calculator Is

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
    power_kw = inp.get("power_kw")
    isp_s = inp.get("isp_s")
    efficiency_pct = inp.get("efficiency_pct")
    spacecraft_mass_kg = inp.get("spacecraft_mass_kg")
    if not _is_num(power_kw) or power_kw < 0.1 or power_kw > 10000:
        return {"error": "The power must be a number from one tenth to ten thousand."}
    if not _is_num(isp_s) or isp_s < 100 or isp_s > 10000:
        return {"error": "The specific impulse must be a number from one hundred to ten thousand."}
    if not _is_num(efficiency_pct) or efficiency_pct < 1 or efficiency_pct > 100:
        return {"error": "The efficiency must be a number from one to one hundred."}
    if not _is_num(spacecraft_mass_kg) or spacecraft_mass_kg < 1 or spacecraft_mass_kg > 100000:
        return {"error": "The spacecraft mass must be a number from one to one hundred thousand."}
    thrust_n = _r5(2 * (efficiency_pct / 100) * power_kw * 1000 / (isp_s * 9.80665))
    mass_flow_mgs = _r5(thrust_n / (isp_s * 9.80665) * 1000000)
    acceleration_ms2 = _r5(thrust_n / spacecraft_mass_kg)
    dv_per_day_ms = _r5(acceleration_ms2 * 86400)
    return {"power_kw": power_kw, "isp_s": isp_s, "efficiency_pct": efficiency_pct, "spacecraft_mass_kg": spacecraft_mass_kg, "thrust_n": thrust_n, "mass_flow_mgs": mass_flow_mgs, "acceleration_ms2": acceleration_ms2, "dv_per_day_ms": dv_per_day_ms}
def _inputs_phrase(inp):
    return f"a electric propulsion calculator with power {_fmt(inp.get('power_kw'))} kilowatts, specific impulse {_fmt(inp.get('isp_s'))} seconds, efficiency {_fmt(inp.get('efficiency_pct'))} percent and spacecraft mass {_fmt(inp.get('spacecraft_mass_kg'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From power {_fmt(inp.get('power_kw'))} kilowatts, specific impulse {_fmt(inp.get('isp_s'))} seconds, efficiency {_fmt(inp.get('efficiency_pct'))} percent and spacecraft mass {_fmt(inp.get('spacecraft_mass_kg'))} kilograms, the thrust is {_fmt(res['thrust_n'])} newtons." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Thrust is twice the efficiency times the power over the exhaust velocity, which is {_fmt(res['thrust_n'])} newtons." , f"Mass flow is the thrust over the exhaust velocity, in milligrams, which is {_fmt(res['mass_flow_mgs'])} milligrams per second." , f"Acceleration is the thrust over the spacecraft mass, which is {_fmt(res['acceleration_ms2'])} metres per square second." ]
def alt_line(inp, res):
    return f"Check the thrust the other way: twice the efficiency times the power over the exhaust velocity, which is {_fmt(2 * (res['efficiency_pct'] / 100) * res['power_kw'] * 1000 / (res['isp_s'] * 9.80665))}." 
def alt_agrees(inp, res):
    return abs(res["thrust_n"] - (2 * (res['efficiency_pct'] / 100) * res['power_kw'] * 1000 / (res['isp_s'] * 9.80665))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thrust {_fmt(res['thrust_n'])}", f"mass flow {_fmt(res['mass_flow_mgs'])}", f"acceleration {_fmt(res['acceleration_ms2'])}", f"speed gain per day {_fmt(res['dv_per_day_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 10
        if s > 5:
            over += 1
    return f'100 seeded electric propulsion calculators: {over} above 5 and {100 - over} at or under it.'

inputs = {'power_kw': 5, 'isp_s': 3000, 'efficiency_pct': 40, 'spacecraft_mass_kg': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

