"""Demo program for the Turbopump Calculator Database (turbopump-calculator-signature).
Run: python3 demo-turbopump-calculator-signature.py
The calculator computes from the numbers given.
"""
# turbopump-calculator-signature record 1: What A Turbopump Calculator Is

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
    mass_flow_kgs = inp.get("mass_flow_kgs")
    delta_p_kpa = inp.get("delta_p_kpa")
    efficiency_pct = inp.get("efficiency_pct")
    rpm = inp.get("rpm")
    if not _is_num(mass_flow_kgs) or mass_flow_kgs < 0.1 or mass_flow_kgs > 10000:
        return {"error": "The mass flow must be a number from one tenth to ten thousand."}
    if not _is_whole(delta_p_kpa) or delta_p_kpa < 10 or delta_p_kpa > 50000:
        return {"error": "The pressure rise must be a whole number from ten to fifty thousand."}
    if not _is_num(efficiency_pct) or efficiency_pct < 1 or efficiency_pct > 100:
        return {"error": "The efficiency must be a number from one to one hundred."}
    if not _is_whole(rpm) or rpm < 100 or rpm > 20000:
        return {"error": "The shaft speed must be a whole number from one hundred to twenty thousand."}
    power_kw = _r5(mass_flow_kgs * delta_p_kpa / (efficiency_pct / 100) / 1000)
    torque_nm = _r5(power_kw * 1000 / (rpm * 2 * math.pi / 60))
    head_m = _r5(delta_p_kpa / 9.80665)
    specific_power = _r5(power_kw / mass_flow_kgs)
    return {"mass_flow_kgs": mass_flow_kgs, "delta_p_kpa": int(delta_p_kpa), "efficiency_pct": efficiency_pct, "rpm": int(rpm), "power_kw": power_kw, "torque_nm": torque_nm, "head_m": head_m, "specific_power": specific_power}
def _inputs_phrase(inp):
    return f"a turbopump calculator with mass flow {_fmt(inp.get('mass_flow_kgs'))} kilograms per second, pressure rise {_fmt(inp.get('delta_p_kpa'))} kilopascals, efficiency {_fmt(inp.get('efficiency_pct'))} percent and shaft speed {_fmt(inp.get('rpm'))} revolutions per minute" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mass flow {_fmt(inp.get('mass_flow_kgs'))} kilograms per second, pressure rise {_fmt(inp.get('delta_p_kpa'))} kilopascals, efficiency {_fmt(inp.get('efficiency_pct'))} percent and shaft speed {_fmt(inp.get('rpm'))} revolutions per minute, the power is {_fmt(res['power_kw'])} kilowatts." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Power is the mass flow times the pressure rise over the efficiency, in kilowatts, which is {_fmt(res['power_kw'])} kilowatts." , f"Torque is the power over the shaft speed in radians per second, which is {_fmt(res['torque_nm'])} newton metres." , f"Head is the pressure rise over gravity, which is {_fmt(res['head_m'])} metres." ]
def alt_line(inp, res):
    return f"Check the power the other way: the mass flow times the pressure rise over the efficiency, in kilowatts, which is {_fmt(res['mass_flow_kgs'] * res['delta_p_kpa'] / (res['efficiency_pct'] / 100) / 1000)}." 
def alt_agrees(inp, res):
    return abs(res["power_kw"] - (res['mass_flow_kgs'] * res['delta_p_kpa'] / (res['efficiency_pct'] / 100) / 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power {_fmt(res['power_kw'])}", f"torque {_fmt(res['torque_nm'])}", f"head {_fmt(res['head_m'])}", f"specific power {_fmt(res['specific_power'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 10
        if s > 10:
            over += 1
    return f'100 seeded turbopump calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'mass_flow_kgs': 10, 'delta_p_kpa': 1000, 'efficiency_pct': 40, 'rpm': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

