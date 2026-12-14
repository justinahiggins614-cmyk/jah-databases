"""Demo program for the Specific Impulse Calculator Database (specific-impulse-calculator-signature).
Run: python3 demo-specific-impulse-calculator-signature.py
The calculator computes from the numbers given.
"""
# specific-impulse-calculator-signature record 1: What A Specific Impulse Calculator Is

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
    thrust_n = inp.get("thrust_n")
    mass_flow_kgs = inp.get("mass_flow_kgs")
    burn_time_s = inp.get("burn_time_s")
    if not _is_num(thrust_n) or thrust_n < 1 or thrust_n > 10000000:
        return {"error": "The thrust must be a number from one to ten million."}
    if not _is_num(mass_flow_kgs) or mass_flow_kgs < 0.01 or mass_flow_kgs > 10000:
        return {"error": "The mass flow must be a number from one hundredth to ten thousand."}
    if not _is_num(burn_time_s) or burn_time_s < 1 or burn_time_s > 10000:
        return {"error": "The burn time must be a number from one to ten thousand."}
    isp_s = _r5(thrust_n / (mass_flow_kgs * 9.80665))
    exhaust_velocity_ms = _r5(isp_s * 9.80665)
    total_impulse_ns = _r5(thrust_n * burn_time_s)
    propellant_mass_kg = _r5(mass_flow_kgs * burn_time_s)
    return {"thrust_n": thrust_n, "mass_flow_kgs": mass_flow_kgs, "burn_time_s": burn_time_s, "isp_s": isp_s, "exhaust_velocity_ms": exhaust_velocity_ms, "total_impulse_ns": total_impulse_ns, "propellant_mass_kg": propellant_mass_kg}
def _inputs_phrase(inp):
    return f"a specific impulse calculator with thrust {_fmt(inp.get('thrust_n'))} newtons, mass flow {_fmt(inp.get('mass_flow_kgs'))} kilograms per second and burn time {_fmt(inp.get('burn_time_s'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From thrust {_fmt(inp.get('thrust_n'))} newtons, mass flow {_fmt(inp.get('mass_flow_kgs'))} kilograms per second and burn time {_fmt(inp.get('burn_time_s'))} seconds, the specific impulse is {_fmt(res['isp_s'])} seconds." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Specific impulse is the thrust over the mass flow times gravity, which is {_fmt(res['isp_s'])} seconds." , f"Exhaust velocity is the specific impulse times gravity, which is {_fmt(res['exhaust_velocity_ms'])} metres per second." , f"Total impulse is the thrust times the burn time, which is {_fmt(res['total_impulse_ns'])} newton seconds." ]
def alt_line(inp, res):
    return f"Check the specific impulse the other way: the thrust over the mass flow times gravity, which is {_fmt(res['thrust_n'] / (res['mass_flow_kgs'] * 9.80665))}." 
def alt_agrees(inp, res):
    return abs(res["isp_s"] - (res['thrust_n'] / (res['mass_flow_kgs'] * 9.80665))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"specific impulse {_fmt(res['isp_s'])}", f"exhaust velocity {_fmt(res['exhaust_velocity_ms'])}", f"total impulse {_fmt(res['total_impulse_ns'])}", f"propellant mass {_fmt(res['propellant_mass_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10000001) / 1
        if s > 10000:
            over += 1
    return f'100 seeded specific impulse calculators: {over} above 10000 and {100 - over} at or under it.'

inputs = {'thrust_n': 10000, 'mass_flow_kgs': 3, 'burn_time_s': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

