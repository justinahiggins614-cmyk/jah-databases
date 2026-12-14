"""Demo program for the Propellant Feed System Calculator Database (propellant-feed-system-calculator-signature).
Run: python3 demo-propellant-feed-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# propellant-feed-system-calculator-signature record 1: What A Propellant Feed System Calculator Is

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
    flow_lps = inp.get("flow_lps")
    diameter_mm = inp.get("diameter_mm")
    length_m = inp.get("length_m")
    tank_pressure_kpa = inp.get("tank_pressure_kpa")
    if not _is_num(flow_lps) or flow_lps < 0.1 or flow_lps > 10000:
        return {"error": "The flow must be a number from one tenth to ten thousand."}
    if not _is_num(diameter_mm) or diameter_mm < 10 or diameter_mm > 1000:
        return {"error": "The pipe diameter must be a number from ten to one thousand."}
    if not _is_num(length_m) or length_m < 0.1 or length_m > 10000:
        return {"error": "The pipe length must be a number from one tenth to ten thousand."}
    if not _is_whole(tank_pressure_kpa) or tank_pressure_kpa < 100 or tank_pressure_kpa > 50000:
        return {"error": "The tank pressure must be a whole number from one hundred to fifty thousand."}
    velocity_ms = _r5((flow_lps / 1000) / (math.pi * (diameter_mm / 2000) * (diameter_mm / 2000)))
    reynolds = _r5(1000 * velocity_ms * (diameter_mm / 1000) / 0.001)
    pressure_drop_kpa = _r5(0.02 * (length_m / (diameter_mm / 1000)) * (1000 * velocity_ms * velocity_ms / 2) / 1000)
    outlet_pressure_kpa = _r5(tank_pressure_kpa - pressure_drop_kpa)
    return {"flow_lps": flow_lps, "diameter_mm": diameter_mm, "length_m": length_m, "tank_pressure_kpa": int(tank_pressure_kpa), "velocity_ms": velocity_ms, "reynolds": reynolds, "pressure_drop_kpa": pressure_drop_kpa, "outlet_pressure_kpa": outlet_pressure_kpa}
def _inputs_phrase(inp):
    return f"a propellant feed system calculator with flow {_fmt(inp.get('flow_lps'))} litres per second, pipe diameter {_fmt(inp.get('diameter_mm'))} millimetres, pipe length {_fmt(inp.get('length_m'))} metres and tank pressure {_fmt(inp.get('tank_pressure_kpa'))} kilopascals" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From flow {_fmt(inp.get('flow_lps'))} litres per second, pipe diameter {_fmt(inp.get('diameter_mm'))} millimetres, pipe length {_fmt(inp.get('length_m'))} metres and tank pressure {_fmt(inp.get('tank_pressure_kpa'))} kilopascals, the velocity is {_fmt(res['velocity_ms'])} metres per second." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Velocity is the volume flow over the pipe area, which is {_fmt(res['velocity_ms'])} metres per second." , f"Reynolds number is the density times the velocity times the diameter over the viscosity, which is {_fmt(res['reynolds'])}." , f"Pressure drop is the friction factor times the length over the diameter times the dynamic pressure, which is {_fmt(res['pressure_drop_kpa'])} kilopascals." ]
def alt_line(inp, res):
    return f"Check the velocity the other way: the volume flow over the pipe area, which is {_fmt((res['flow_lps'] / 1000) / (math.pi * (res['diameter_mm'] / 2000) * (res['diameter_mm'] / 2000)))}." 
def alt_agrees(inp, res):
    return abs(res["velocity_ms"] - ((res['flow_lps'] / 1000) / (math.pi * (res['diameter_mm'] / 2000) * (res['diameter_mm'] / 2000)))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"velocity {_fmt(res['velocity_ms'])}", f"Reynolds number {_fmt(res['reynolds'])}", f"pressure drop {_fmt(res['pressure_drop_kpa'])}", f"outlet pressure {_fmt(res['outlet_pressure_kpa'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 10
        if s > 10:
            over += 1
    return f'100 seeded propellant feed system calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'flow_lps': 10, 'diameter_mm': 50, 'length_m': 10, 'tank_pressure_kpa': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

