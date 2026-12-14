"""Demo program for the Power Factor Calculator Database (power-factor-calculator-signature).
Run: python3 demo-power-factor-calculator-signature.py
The calculator computes from the numbers given.
"""
# power-factor-calculator-signature record 1: What A Power Factor Calculator Is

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
    current_a = inp.get("current_a")
    real_power_w = inp.get("real_power_w")
    if not _is_num(voltage_v) or voltage_v <= 0 or voltage_v > 100000:
        return {"error": "The voltage must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(current_a) or current_a <= 0 or current_a > 10000:
        return {"error": "The current must be a number greater than zero and no more than ten thousand."}
    if not _is_num(real_power_w) or real_power_w <= 0 or real_power_w > 100000000:
        return {"error": "The real power must be a number greater than zero and no more than one hundred million."}
    if not (real_power_w <= voltage_v * current_a):
        return {"error": "The real power must not exceed the voltage times the current."}
    apparent_power_va = _r5(voltage_v * current_a)
    power_factor = _r5(real_power_w / apparent_power_va)
    reactive_power_var = _r5(math.sqrt(max(0, apparent_power_va * apparent_power_va - real_power_w * real_power_w)))
    angle_deg = _r5(math.degrees(math.acos(max(-1, min(1, power_factor)))))
    return {"voltage_v": voltage_v, "current_a": current_a, "real_power_w": real_power_w, "apparent_power_va": apparent_power_va, "power_factor": power_factor, "reactive_power_var": reactive_power_var, "angle_deg": angle_deg}
def _inputs_phrase(inp):
    return f"a power factor with {_fmt(inp.get('voltage_v'))} volts, {_fmt(inp.get('current_a'))} amperes and {_fmt(inp.get('real_power_w'))} watts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The apparent power is the voltage times the current, which is {_fmt(res['apparent_power_va'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The apparent power is the voltage times the current, which is {_fmt(res['apparent_power_va'])}" , f"The power factor is the real power over the apparent power, which is {_fmt(res['power_factor'])}" , f"The reactive power is the square root of apparent power squared minus real power squared, which is {_fmt(res['reactive_power_var'])}" ]
def alt_line(inp, res):
    return f"Check the power factor the other way: the real power over the apparent power is {_fmt(_r5(res['real_power_w'] / res['apparent_power_va']))}, which is the power factor." 
def alt_agrees(inp, res):
    return abs(res["power_factor"] - res["real_power_w"] / res["apparent_power_va"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"apparent power {_fmt(res['apparent_power_va'])}", f"power factor {_fmt(res['power_factor'])}", f"reactive power {_fmt(res['reactive_power_var'])}", f"angle {_fmt(res['angle_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['voltage_v'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['current_a'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['real_power_w'] = rng.randrange(int(0.1 * 100), int(100000000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['apparent_power_va'] > 2300.0:
            over += 1
    return f'100 seeded power factor: {over} with apparent power over {_fmt(2300.0)} and {100 - over} at or under it.'

inputs = {'voltage_v': 230, 'current_a': 10, 'real_power_w': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

