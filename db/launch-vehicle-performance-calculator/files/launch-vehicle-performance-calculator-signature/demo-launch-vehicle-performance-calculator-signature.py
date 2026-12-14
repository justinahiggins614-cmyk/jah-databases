"""Demo program for the Launch Vehicle Performance Calculator Database (launch-vehicle-performance-calculator-signature).
Run: python3 demo-launch-vehicle-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# launch-vehicle-performance-calculator-signature record 1: What A Launch Vehicle Performance Calculator Is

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
    initial_mass_kg = inp.get("initial_mass_kg")
    final_mass_kg = inp.get("final_mass_kg")
    exhaust_velocity_ms = inp.get("exhaust_velocity_ms")
    thrust_kn = inp.get("thrust_kn")
    if not _is_whole(initial_mass_kg) or initial_mass_kg < 1000 or initial_mass_kg > 10000000:
        return {"error": "The initial mass must be a whole number from one thousand to ten million."}
    if not _is_whole(final_mass_kg) or final_mass_kg < 1000 or final_mass_kg > 10000000:
        return {"error": "The final mass must be a whole number from one thousand to ten million."}
    if not _is_num(exhaust_velocity_ms) or exhaust_velocity_ms < 1000 or exhaust_velocity_ms > 10000:
        return {"error": "The exhaust velocity must be a number from one thousand to ten thousand."}
    if not _is_num(thrust_kn) or thrust_kn < 10 or thrust_kn > 100000:
        return {"error": "The thrust must be a number from ten to one hundred thousand."}
    if final_mass_kg > initial_mass_kg:
        return {"error": "The final mass must not exceed the initial mass."}
    delta_v_ms = _r5(exhaust_velocity_ms * math.log(initial_mass_kg / final_mass_kg))
    mass_ratio = _r5(initial_mass_kg / final_mass_kg)
    thrust_to_weight = _r5(thrust_kn * 1000 / (initial_mass_kg * 9.80665))
    acceleration_ms2 = _r5(thrust_kn * 1000 / initial_mass_kg - 9.80665)
    return {"initial_mass_kg": int(initial_mass_kg), "final_mass_kg": int(final_mass_kg), "exhaust_velocity_ms": exhaust_velocity_ms, "thrust_kn": thrust_kn, "delta_v_ms": delta_v_ms, "mass_ratio": mass_ratio, "thrust_to_weight": thrust_to_weight, "acceleration_ms2": acceleration_ms2}
def _inputs_phrase(inp):
    return f"a launch vehicle performance calculator with initial mass {_fmt(inp.get('initial_mass_kg'))} kilograms, final mass {_fmt(inp.get('final_mass_kg'))} kilograms, exhaust velocity {_fmt(inp.get('exhaust_velocity_ms'))} metres per second and thrust {_fmt(inp.get('thrust_kn'))} kilonewtons" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From initial mass {_fmt(inp.get('initial_mass_kg'))} kilograms, final mass {_fmt(inp.get('final_mass_kg'))} kilograms, exhaust velocity {_fmt(inp.get('exhaust_velocity_ms'))} metres per second and thrust {_fmt(inp.get('thrust_kn'))} kilonewtons, the delta-v is {_fmt(res['delta_v_ms'])} metres per second." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Delta-v is the exhaust velocity times the log of the mass ratio, which is {_fmt(res['delta_v_ms'])} metres per second." , f"Mass ratio is the initial mass over the final mass, which is {_fmt(res['mass_ratio'])}." , f"Thrust-to-weight is the thrust over the weight of the vehicle, which is {_fmt(res['thrust_to_weight'])}." ]
def alt_line(inp, res):
    return f"Check the delta-v the other way: the exhaust velocity times the log of the mass ratio, which is {_fmt(res['exhaust_velocity_ms'] * math.log(res['initial_mass_kg'] / res['final_mass_kg']))}." 
def alt_agrees(inp, res):
    return abs(res["delta_v_ms"] - (res['exhaust_velocity_ms'] * math.log(res['initial_mass_kg'] / res['final_mass_kg']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"delta-v {_fmt(res['delta_v_ms'])}", f"mass ratio {_fmt(res['mass_ratio'])}", f"thrust-to-weight {_fmt(res['thrust_to_weight'])}", f"acceleration {_fmt(res['acceleration_ms2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1000, 10000001)
        if s > 500000:
            over += 1
    return f'100 seeded launch vehicle performance calculators: {over} above 500000 and {100 - over} at or under it.'

inputs = {'initial_mass_kg': 500000, 'final_mass_kg': 100000, 'exhaust_velocity_ms': 3000, 'thrust_kn': 7000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

