"""Demo program for the Hall Effect Thruster Calculator Database (hall-effect-thruster-calculator-signature).
Run: python3 demo-hall-effect-thruster-calculator-signature.py
The calculator computes from the numbers given.
"""
# hall-effect-thruster-calculator-signature record 1: What A Hall Effect Thruster Calculator Is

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
    beam_voltage_v = inp.get("beam_voltage_v")
    power_w = inp.get("power_w")
    efficiency_pct = inp.get("efficiency_pct")
    spacecraft_mass_kg = inp.get("spacecraft_mass_kg")
    if not _is_whole(beam_voltage_v) or beam_voltage_v < 100 or beam_voltage_v > 10000:
        return {"error": "The beam voltage must be a whole number from one hundred to ten thousand."}
    if not _is_num(power_w) or power_w < 10 or power_w > 100000:
        return {"error": "The power must be a number from ten to one hundred thousand."}
    if not _is_num(efficiency_pct) or efficiency_pct < 1 or efficiency_pct > 100:
        return {"error": "The efficiency must be a number from one to one hundred."}
    if not _is_num(spacecraft_mass_kg) or spacecraft_mass_kg < 1 or spacecraft_mass_kg > 100000:
        return {"error": "The spacecraft mass must be a number from one to one hundred thousand."}
    exhaust_velocity_ms = _r5(math.sqrt(2 * 1.602176634e-19 * beam_voltage_v / 2.1801714e-25))
    thrust_mn = _r5(2 * (efficiency_pct / 100) * power_w / exhaust_velocity_ms * 1000)
    isp_s = _r5(exhaust_velocity_ms / 9.80665)
    mass_flow_ug_s = _r5(thrust_mn / 1000 / exhaust_velocity_ms * 1000000000)
    return {"beam_voltage_v": int(beam_voltage_v), "power_w": power_w, "efficiency_pct": efficiency_pct, "spacecraft_mass_kg": spacecraft_mass_kg, "exhaust_velocity_ms": exhaust_velocity_ms, "thrust_mn": thrust_mn, "isp_s": isp_s, "mass_flow_ug_s": mass_flow_ug_s}
def _inputs_phrase(inp):
    return f"a hall effect thruster calculator with beam voltage {_fmt(inp.get('beam_voltage_v'))} volts, power {_fmt(inp.get('power_w'))} watts, efficiency {_fmt(inp.get('efficiency_pct'))} percent and spacecraft mass {_fmt(inp.get('spacecraft_mass_kg'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From beam voltage {_fmt(inp.get('beam_voltage_v'))} volts, power {_fmt(inp.get('power_w'))} watts, efficiency {_fmt(inp.get('efficiency_pct'))} percent and spacecraft mass {_fmt(inp.get('spacecraft_mass_kg'))} kilograms, the thrust is {_fmt(res['thrust_mn'])} millinewtons." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Exhaust velocity is the root of twice the charge times the voltage over the ion mass, which is {_fmt(res['exhaust_velocity_ms'])} metres per second." , f"Thrust is twice the efficiency times the power over the exhaust velocity, in millinewtons, which is {_fmt(res['thrust_mn'])} millinewtons." , f"Specific impulse is the exhaust velocity over gravity, which is {_fmt(res['isp_s'])} seconds." ]
def alt_line(inp, res):
    return f"Check the thrust the other way: twice the efficiency times the power over the exhaust velocity, in millinewtons, which is {_fmt(2 * (res['efficiency_pct'] / 100) * res['power_w'] / res['exhaust_velocity_ms'] * 1000)}." 
def alt_agrees(inp, res):
    return abs(res["thrust_mn"] - (2 * (res['efficiency_pct'] / 100) * res['power_w'] / res['exhaust_velocity_ms'] * 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"exhaust velocity {_fmt(res['exhaust_velocity_ms'])}", f"thrust {_fmt(res['thrust_mn'])}", f"specific impulse {_fmt(res['isp_s'])}", f"mass flow {_fmt(res['mass_flow_ug_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 10001)
        if s > 300:
            over += 1
    return f'100 seeded hall effect thruster calculators: {over} above 300 and {100 - over} at or under it.'

inputs = {'beam_voltage_v': 300, 'power_w': 1000, 'efficiency_pct': 50, 'spacecraft_mass_kg': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

