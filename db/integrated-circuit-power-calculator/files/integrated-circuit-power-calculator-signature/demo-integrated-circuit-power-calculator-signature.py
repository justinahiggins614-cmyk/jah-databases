"""Demo program for the Integrated Circuit Power Calculator Database (integrated-circuit-power-calculator-signature).
Run: python3 demo-integrated-circuit-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# integrated-circuit-power-calculator-signature record 1: What An Integrated Circuit Power Calculator Is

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
    activity = inp.get("activity")
    capacitance_pf = inp.get("capacitance_pf")
    voltage_v = inp.get("voltage_v")
    freq_mhz = inp.get("freq_mhz")
    leakage_ua = inp.get("leakage_ua")
    gates = inp.get("gates")
    if not _is_num(activity) or activity <= 0 or activity > 1:
        return {"error": "The activity factor must be a number greater than zero and no more than one."}
    if not _is_num(capacitance_pf) or capacitance_pf <= 0 or capacitance_pf > 100000:
        return {"error": "The capacitance must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(voltage_v) or voltage_v <= 0 or voltage_v > 20:
        return {"error": "The voltage must be a number greater than zero and no more than twenty."}
    if not _is_num(freq_mhz) or freq_mhz <= 0 or freq_mhz > 10000:
        return {"error": "The frequency must be a number greater than zero and no more than ten thousand."}
    if not _is_num(leakage_ua) or leakage_ua < 0 or leakage_ua > 100000:
        return {"error": "The leakage current must be a number from zero to one hundred thousand."}
    if not _is_whole(gates) or gates < 100 or gates > 100000000:
        return {"error": "The gates must be a whole number from one hundred to one hundred million."}
    dynamic_power_mw = _r5(activity * capacitance_pf * 1e-12 * voltage_v * voltage_v * freq_mhz * 1e6 * 1000)
    static_power_mw = _r5(leakage_ua * 1e-6 * voltage_v * 1000)
    total_power_mw = _r5(dynamic_power_mw + static_power_mw)
    power_per_gate_uw = _r5(total_power_mw * 1000 / gates)
    return {"activity": activity, "capacitance_pf": capacitance_pf, "voltage_v": voltage_v, "freq_mhz": freq_mhz, "leakage_ua": leakage_ua, "gates": int(gates), "dynamic_power_mw": dynamic_power_mw, "static_power_mw": static_power_mw, "total_power_mw": total_power_mw, "power_per_gate_uw": power_per_gate_uw}
def _inputs_phrase(inp):
    return f"a integrated circuit power with {_fmt(inp.get('activity'))} activity factor, {_fmt(inp.get('capacitance_pf'))} picofarads, {_fmt(inp.get('voltage_v'))} volts, {_fmt(inp.get('freq_mhz'))} megahertz, {_fmt(inp.get('leakage_ua'))} microamperes and {_fmt(inp.get('gates'))} gates" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dynamic power is the activity times the capacitance in farads times the voltage squared times the frequency, in milliwatts, which is {_fmt(res['dynamic_power_mw'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dynamic power is the activity times the capacitance in farads times the voltage squared times the frequency, in milliwatts, which is {_fmt(res['dynamic_power_mw'])}" , f"The static power is the leakage current times the voltage, in milliwatts, which is {_fmt(res['static_power_mw'])}" , f"The total power is the dynamic power plus the static power, which is {_fmt(res['total_power_mw'])}" ]
def alt_line(inp, res):
    return f"Check the total power the other way: the dynamic power plus the static power is {_fmt(_r5(res['dynamic_power_mw'] + res['static_power_mw']))}, which is the total power." 
def alt_agrees(inp, res):
    return abs(res["total_power_mw"] - (res["dynamic_power_mw"] + res["static_power_mw"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dynamic power {_fmt(res['dynamic_power_mw'])}", f"static power {_fmt(res['static_power_mw'])}", f"total power {_fmt(res['total_power_mw'])}", f"power per gate {_fmt(res['power_per_gate_uw'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['activity'] = rng.randrange(int(0.01 * 100), int(1 * 100) + 1) / 100.0
        d['capacitance_pf'] = rng.randrange(int(0.01 * 100), int(100000 * 100) + 1) / 100.0
        d['voltage_v'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        d['freq_mhz'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['leakage_ua'] = rng.randrange(int(0 * 100), int(100000 * 100) + 1) / 100.0
        d['gates'] = rng.randrange(100, 100000000 + 1)
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['dynamic_power_mw'] > 50.0:
            over += 1
    return f'100 seeded integrated circuit power: {over} with dynamic power over {_fmt(50.0)} and {100 - over} at or under it.'

inputs = {'activity': 0.5, 'capacitance_pf': 100, 'voltage_v': 1, 'freq_mhz': 1000, 'leakage_ua': 10, 'gates': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

