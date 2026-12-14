"""Demo program for the Nuclear Propulsion Analysis Calculator Database (nuclear-propulsion-analysis-calculator-signature).
Run: python3 demo-nuclear-propulsion-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-propulsion-analysis-calculator-signature record 1: What A Nuclear Propulsion Analysis Calculator Is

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
    reactor_power_mw = inp.get("reactor_power_mw")
    isp_s = inp.get("isp_s")
    thrust_n = inp.get("thrust_n")
    propellant_mass_t = inp.get("propellant_mass_t")
    if not _is_num(reactor_power_mw) or reactor_power_mw < 1 or reactor_power_mw > 10000:
        return {"error": "The reactor power must be a number from one to ten thousand."}
    if not _is_num(isp_s) or isp_s < 100 or isp_s > 10000:
        return {"error": "The specific impulse must be a number from one hundred to ten thousand."}
    if not _is_num(thrust_n) or thrust_n < 0.1 or thrust_n > 100000:
        return {"error": "The thrust must be a number from one tenth to one hundred thousand."}
    if not _is_num(propellant_mass_t) or propellant_mass_t < 100 or propellant_mass_t > 1000000:
        return {"error": "The propellant mass must be a number from one hundred to one million."}
    exhaust_velocity_ms = _r5(isp_s * 9.80665)
    mass_flow_kgs = _r5(thrust_n / (isp_s * 9.80665))
    burn_time_hours = _r5(propellant_mass_t * 1000 / (thrust_n / (isp_s * 9.80665)) / 3600)
    delta_v_ms = _r5(exhaust_velocity_ms * math.log(2))
    return {"reactor_power_mw": reactor_power_mw, "isp_s": isp_s, "thrust_n": thrust_n, "propellant_mass_t": propellant_mass_t, "exhaust_velocity_ms": exhaust_velocity_ms, "mass_flow_kgs": mass_flow_kgs, "burn_time_hours": burn_time_hours, "delta_v_ms": delta_v_ms}
def _inputs_phrase(inp):
    return f"a nuclear propulsion analysis calculator with reactor power {_fmt(inp.get('reactor_power_mw'))} megawatts, specific impulse {_fmt(inp.get('isp_s'))} seconds, thrust {_fmt(inp.get('thrust_n'))} newtons and propellant mass {_fmt(inp.get('propellant_mass_t'))} tonnes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From reactor power {_fmt(inp.get('reactor_power_mw'))} megawatts, specific impulse {_fmt(inp.get('isp_s'))} seconds, thrust {_fmt(inp.get('thrust_n'))} newtons and propellant mass {_fmt(inp.get('propellant_mass_t'))} tonnes, the delta-v is {_fmt(res['delta_v_ms'])} metres per second." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Exhaust velocity is the specific impulse times gravity, which is {_fmt(res['exhaust_velocity_ms'])} metres per second." , f"Mass flow is the thrust over the exhaust velocity, which is {_fmt(res['mass_flow_kgs'])} kilograms per second." , f"Burn time is the propellant mass over the mass flow, over thirty-six hundred, which is {_fmt(res['burn_time_hours'])} hours." ]
def alt_line(inp, res):
    return f"Check the delta-v the other way: the exhaust velocity times the log of two, which is {_fmt(res['exhaust_velocity_ms'] * math.log(2))}." 
def alt_agrees(inp, res):
    return abs(res["delta_v_ms"] - (res['exhaust_velocity_ms'] * math.log(2))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"exhaust velocity {_fmt(res['exhaust_velocity_ms'])}", f"mass flow {_fmt(res['mass_flow_kgs'])}", f"burn time {_fmt(res['burn_time_hours'])}", f"delta-v {_fmt(res['delta_v_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001) / 1
        if s > 100:
            over += 1
    return f'100 seeded nuclear propulsion analysis calculators: {over} above 100 and {100 - over} at or under it.'

inputs = {'reactor_power_mw': 100, 'isp_s': 900, 'thrust_n': 10, 'propellant_mass_t': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

