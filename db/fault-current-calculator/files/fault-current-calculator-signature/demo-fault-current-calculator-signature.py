"""Demo program for the Fault Current Calculator Database (fault-current-calculator-signature).
Run: python3 demo-fault-current-calculator-signature.py
The calculator computes from the numbers given.
"""
# fault-current-calculator-signature record 1: What A Fault Current Calculator Is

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
    voltage_v = inp.get("voltage_v")
    impedance_ohm = inp.get("impedance_ohm")
    xfmr_rating_kva = inp.get("xfmr_rating_kva")
    xfmr_impedance_pct = inp.get("xfmr_impedance_pct")
    if not _is_num(voltage_v) or voltage_v <= 0 or voltage_v > 100000:
        return {"error": "The voltage must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(impedance_ohm) or impedance_ohm <= 0 or impedance_ohm > 10000:
        return {"error": "The impedance must be a number greater than zero and no more than ten thousand."}
    if not _is_num(xfmr_rating_kva) or xfmr_rating_kva <= 0 or xfmr_rating_kva > 100000:
        return {"error": "The transformer rating must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(xfmr_impedance_pct) or xfmr_impedance_pct <= 0 or xfmr_impedance_pct > 20:
        return {"error": "The transformer impedance must be a number greater than zero and no more than twenty."}
    fault_current_a = _r5(voltage_v / impedance_ohm)
    fault_power_kva = _r5(voltage_v * fault_current_a / 1000)
    fault_impedance_ohm = _r5(voltage_v / fault_current_a)
    fault_power_mva = _r5(fault_power_kva / 1000)
    return {"voltage_v": voltage_v, "impedance_ohm": impedance_ohm, "xfmr_rating_kva": xfmr_rating_kva, "xfmr_impedance_pct": xfmr_impedance_pct, "fault_current_a": fault_current_a, "fault_power_kva": fault_power_kva, "fault_impedance_ohm": fault_impedance_ohm, "fault_power_mva": fault_power_mva}
def _inputs_phrase(inp):
    return f"a fault current with {_fmt(inp.get('voltage_v'))} volts, {_fmt(inp.get('impedance_ohm'))} ohms, {_fmt(inp.get('xfmr_rating_kva'))} kilovolt-amperes and {_fmt(inp.get('xfmr_impedance_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fault current is the voltage over the impedance, which is {_fmt(res['fault_current_a'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fault current is the voltage over the impedance, which is {_fmt(res['fault_current_a'])}" , f"The fault power is the voltage times the fault current over a thousand, which is {_fmt(res['fault_power_kva'])}" , f"The fault impedance is the voltage over the fault current, which is {_fmt(res['fault_impedance_ohm'])}" ]
def alt_line(inp, res):
    return f"Check the fault power in megavolt-amperes the other way: the fault power over a thousand is {_fmt(_r5(res['fault_power_kva'] / 1000))}, which is the fault power in megavolt-amperes." 
def alt_agrees(inp, res):
    return abs(res["fault_power_mva"] - res["fault_power_kva"] / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fault current {_fmt(res['fault_current_a'])}", f"fault power {_fmt(res['fault_power_kva'])}", f"fault impedance {_fmt(res['fault_impedance_ohm'])}", f"fault power in megavolt-amperes {_fmt(res['fault_power_mva'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['voltage_v'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['impedance_ohm'] = rng.randrange(int(0.001 * 100), int(10000 * 100) + 1) / 100.0
        d['xfmr_rating_kva'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['xfmr_impedance_pct'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['fault_current_a'] > 460.0:
            over += 1
    return f'100 seeded fault current: {over} with fault current over {_fmt(460.0)} and {100 - over} at or under it.'

inputs = {'voltage_v': 230, 'impedance_ohm': 0.5, 'xfmr_rating_kva': 100, 'xfmr_impedance_pct': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

