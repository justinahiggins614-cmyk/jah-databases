"""Demo program for the Reactor Thermal Hydraulics Calculator Database (reactor-thermal-hydraulics-calculator-signature).
Run: python3 demo-reactor-thermal-hydraulics-calculator-signature.py
The calculator computes from the numbers given.
"""
# reactor-thermal-hydraulics-calculator-signature record 1: What A Reactor Thermal Hydraulics Calculator Is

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
    flow_kgs = inp.get("flow_kgs")
    cp_kj = inp.get("cp_kj")
    if not _is_num(power_mw) or power_mw < 10 or power_mw > 5000:
        return {"error": "The power must be a number from ten to five thousand."}
    if not _is_num(flow_kgs) or flow_kgs < 10 or flow_kgs > 10000:
        return {"error": "The flow must be a number from ten to ten thousand."}
    if not _is_num(cp_kj) or cp_kj < 1 or cp_kj > 10:
        return {"error": "The heat capacity must be a number from one to ten."}
    temp_rise_c = _r5(power_mw * 1000 / (flow_kgs * cp_kj))
    heat_flux_kw_m2 = _r5(power_mw * 1000 / 50)
    outlet_temp_c = _r5(20 + temp_rise_c)
    coolant_velocity = _r5(flow_kgs / 100)
    return {"power_mw": power_mw, "flow_kgs": flow_kgs, "cp_kj": cp_kj, "temp_rise_c": temp_rise_c, "heat_flux_kw_m2": heat_flux_kw_m2, "outlet_temp_c": outlet_temp_c, "coolant_velocity": coolant_velocity}
def _inputs_phrase(inp):
    return f"A reactor thermal hydraulics calculator with power {_fmt(inp.get('power_mw'))} megawatts, flow {_fmt(inp.get('flow_kgs'))} kilograms per second, heat capacity {_fmt(inp.get('cp_kj'))} kilojoules per kilogram kelvin"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The temperature rise is {_fmt(inp.get('power_mw'))} times one thousand over {_fmt(inp.get('flow_kgs'))} times {_fmt(inp.get('cp_kj'))}, which is {_fmt(res['temp_rise_c'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The temperature rise is {_fmt(inp.get('power_mw'))} times one thousand over {_fmt(inp.get('flow_kgs'))} times {_fmt(inp.get('cp_kj'))}, which is {_fmt(res['temp_rise_c'])}.", f"The heat flux is {_fmt(inp.get('power_mw'))} times one thousand over fifty, which is {_fmt(res['heat_flux_kw_m2'])}.", f"The outlet temperature is twenty plus {_fmt(res['temp_rise_c'])}, which is {_fmt(res['outlet_temp_c'])}."]
def alt_line(inp, res):
    return f"Check the temperature rise the other way: the power times one thousand over the flow times the heat capacity is {_fmt(_r5(res['power_mw'] * 1000 / (res['flow_kgs'] * res['cp_kj'])))}, which is the temperature rise."
def alt_agrees(inp, res):
    return abs(res['temp_rise_c'] - (res['power_mw'] * 1000 / (res['flow_kgs'] * res['cp_kj']))) <= 0.00001 * max(1, abs(res['temp_rise_c']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"temperature rise {_fmt(res['temp_rise_c'])}", f"heat flux {_fmt(res['heat_flux_kw_m2'])}", f"outlet temperature {_fmt(res['outlet_temp_c'])}", f"coolant velocity {_fmt(res['coolant_velocity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"power_mw": rng.randrange(1000, 500001) / 100, "flow_kgs": rng.randrange(1000, 1000001) / 100, "cp_kj": rng.randrange(100, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['temp_rise_c'] > 40:
            over += 1
    return f'100 seeded reactor thermal hydraulics calculators: {over} with temperature rise over 40 and {100 - over} at or under it.'

inputs = {'power_mw': 1000, 'flow_kgs': 5000, 'cp_kj': 4.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

