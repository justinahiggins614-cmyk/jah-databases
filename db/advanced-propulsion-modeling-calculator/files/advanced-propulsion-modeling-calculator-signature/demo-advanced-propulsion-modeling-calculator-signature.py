"""Demo program for the Advanced Propulsion Modeling Calculator Database (advanced-propulsion-modeling-calculator-signature).
Run: python3 demo-advanced-propulsion-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# advanced-propulsion-modeling-calculator-signature record 1: What An Advanced Propulsion Modeling Calculator Is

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
    mdot = inp.get("mass_flow")
    ve = inp.get("exhaust_velocity")
    mass = inp.get("vehicle_mass")
    if not _is_num(mdot) or mdot < 0 or mdot > 10:
        return {"error": "The mass flow must be a number from zero to ten."}
    if not _is_num(ve) or ve < 0 or ve > 10000:
        return {"error": "The exhaust velocity must be a number from zero to ten thousand."}
    if not _is_num(mass) or mass <= 0 or mass > 10000:
        return {"error": "The vehicle mass must be a number greater than zero and no more than ten thousand."}
    thrust = _r5(mdot * ve)
    isp = _r5(ve / 9.80665)
    power = _r5(0.5 * mdot * ve * ve)
    twr = _r5(thrust / (mass * 9.80665))
    return {"mass_flow": mdot, "exhaust_velocity": ve, "vehicle_mass": mass,
            "thrust": thrust, "specific_impulse": isp,
            "jet_power": power, "thrust_to_weight": twr}
def _inputs_phrase(inp):
    return f"a drive of {_fmt(inp.get('mass_flow'))} kilograms per second at {_fmt(inp.get('exhaust_velocity'))} metres per second pushing {_fmt(inp.get('vehicle_mass'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thrust is {_fmt(inp.get('mass_flow'))} times {_fmt(inp.get('exhaust_velocity'))}, which is {_fmt(res['thrust'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thrust is {_fmt(inp.get('mass_flow'))} times {_fmt(inp.get('exhaust_velocity'))}, which is {_fmt(res['thrust'])}." , f"The specific impulse is {_fmt(inp.get('exhaust_velocity'))} over standard gravity, which is {_fmt(res['specific_impulse'])}." , f"The jet power is half of {_fmt(inp.get('mass_flow'))} times {_fmt(inp.get('exhaust_velocity'))} squared, which is {_fmt(res['jet_power'])}." ]
def alt_line(inp, res):
    return f"Check the thrust to weight the other way: the thrust over the weight is {_fmt(_r5(res['thrust'] / (res['vehicle_mass'] * 9.80665)))}, which is the thrust to weight." 
def alt_agrees(inp, res):
    return abs(res["thrust_to_weight"] - res["thrust"] / (res["vehicle_mass"] * 9.80665)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thrust {_fmt(res['thrust'])}", f"specific impulse {_fmt(res['specific_impulse'])}", f"jet power {_fmt(res['jet_power'])}", f"thrust to weight {_fmt(res['thrust_to_weight'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        md = rng.randrange(0, 1001) / 100
        ve = rng.randrange(0, 10001)
        if md * ve > 5000:
            over += 1
    return f'100 seeded drives: {over} with a thrust over five thousand and {100 - over} at or under it.'

inputs = {'mass_flow': 2, 'exhaust_velocity': 3000, 'vehicle_mass': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

