"""Demo program for the Three Phase Power Calculator Database (three-phase-power-calculator-signature).
Run: python3 demo-three-phase-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# three-phase-power-calculator-signature record 1: What A Three Phase Power Calculator Is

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
    line_voltage_v = inp.get("line_voltage_v")
    line_current_a = inp.get("line_current_a")
    power_factor = inp.get("power_factor")
    if not _is_num(line_voltage_v) or line_voltage_v <= 0 or line_voltage_v > 100000:
        return {"error": "The line voltage must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(line_current_a) or line_current_a <= 0 or line_current_a > 10000:
        return {"error": "The line current must be a number greater than zero and no more than ten thousand."}
    if not _is_num(power_factor) or power_factor < 0.1 or power_factor > 1:
        return {"error": "The power factor must be a number from point one to one."}
    apparent_power_kva = _r5(math.sqrt(3) * line_voltage_v * line_current_a / 1000)
    real_power_kw = _r5(apparent_power_kva * power_factor)
    reactive_power_kvar = _r5(math.sqrt(max(0, apparent_power_kva * apparent_power_kva - real_power_kw * real_power_kw)))
    line_current_check_a = _r5(apparent_power_kva * 1000 / (math.sqrt(3) * line_voltage_v))
    return {"line_voltage_v": line_voltage_v, "line_current_a": line_current_a, "power_factor": power_factor, "apparent_power_kva": apparent_power_kva, "real_power_kw": real_power_kw, "reactive_power_kvar": reactive_power_kvar, "line_current_check_a": line_current_check_a}
def _inputs_phrase(inp):
    return f"a three phase power with {_fmt(inp.get('line_voltage_v'))} volts, {_fmt(inp.get('line_current_a'))} amperes and {_fmt(inp.get('power_factor'))} power factor" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The apparent power is root three times the line voltage times the line current over a thousand, which is {_fmt(res['apparent_power_kva'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The apparent power is root three times the line voltage times the line current over a thousand, which is {_fmt(res['apparent_power_kva'])}" , f"The real power is the apparent power times the power factor, which is {_fmt(res['real_power_kw'])}" , f"The reactive power is the square root of apparent power squared minus real power squared, which is {_fmt(res['reactive_power_kvar'])}" ]
def alt_line(inp, res):
    return f"Check the real power the other way: the apparent power times the power factor is {_fmt(_r5(res['apparent_power_kva'] * res['power_factor']))}, which is the real power." 
def alt_agrees(inp, res):
    return abs(res["real_power_kw"] - res["apparent_power_kva"] * res["power_factor"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"apparent power {_fmt(res['apparent_power_kva'])}", f"real power {_fmt(res['real_power_kw'])}", f"reactive power {_fmt(res['reactive_power_kvar'])}", f"line current check {_fmt(res['line_current_check_a'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['line_voltage_v'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['line_current_a'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['power_factor'] = rng.randrange(int(0.1 * 100), int(1 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['apparent_power_kva'] > 6.9282:
            over += 1
    return f'100 seeded three phase power: {over} with apparent power over {_fmt(6.9282)} and {100 - over} at or under it.'

inputs = {'line_voltage_v': 400, 'line_current_a': 10, 'power_factor': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

