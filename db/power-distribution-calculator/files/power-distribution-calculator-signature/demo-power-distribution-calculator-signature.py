"""Demo program for the Power Distribution Calculator Database (power-distribution-calculator-signature).
Run: python3 demo-power-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# power-distribution-calculator-signature record 1: What A Power Distribution Calculator Is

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
    length_m = inp.get("length_m")
    res_per_km = inp.get("res_per_km")
    if not _is_num(voltage_v) or voltage_v <= 0 or voltage_v > 100000:
        return {"error": "The voltage must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(current_a) or current_a <= 0 or current_a > 10000:
        return {"error": "The current must be a number greater than zero and no more than ten thousand."}
    if not _is_num(length_m) or length_m <= 0 or length_m > 100000:
        return {"error": "The length must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(res_per_km) or res_per_km <= 0 or res_per_km > 100:
        return {"error": "The resistance per kilometre must be a number greater than zero and no more than one hundred."}
    power_w = _r5(voltage_v * current_a)
    total_resistance_ohm = _r5(res_per_km * length_m / 1000)
    voltage_drop_v = _r5(current_a * total_resistance_ohm)
    loss_w = _r5(current_a * current_a * total_resistance_ohm)
    return {"voltage_v": voltage_v, "current_a": current_a, "length_m": length_m, "res_per_km": res_per_km, "power_w": power_w, "total_resistance_ohm": total_resistance_ohm, "voltage_drop_v": voltage_drop_v, "loss_w": loss_w}
def _inputs_phrase(inp):
    return f"a power distribution with {_fmt(inp.get('voltage_v'))} volts, {_fmt(inp.get('current_a'))} amperes, {_fmt(inp.get('length_m'))} metres and {_fmt(inp.get('res_per_km'))} ohms per kilometre" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The power is the voltage times the current, which is {_fmt(res['power_w'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The power is the voltage times the current, which is {_fmt(res['power_w'])}" , f"The total resistance is the resistance per kilometre times the length over a thousand, which is {_fmt(res['total_resistance_ohm'])}" , f"The voltage drop is the current times the total resistance, which is {_fmt(res['voltage_drop_v'])}" ]
def alt_line(inp, res):
    return f"Check the loss the other way: the voltage drop times the current is {_fmt(_r5(res['voltage_drop_v'] * res['current_a']))}, which is the loss." 
def alt_agrees(inp, res):
    return abs(res["loss_w"] - res["voltage_drop_v"] * res["current_a"]) <= 0.00001 * (1 + res["current_a"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power {_fmt(res['power_w'])}", f"total resistance {_fmt(res['total_resistance_ohm'])}", f"voltage drop {_fmt(res['voltage_drop_v'])}", f"loss {_fmt(res['loss_w'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['voltage_v'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['current_a'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['length_m'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['res_per_km'] = rng.randrange(int(0.001 * 100), int(100 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['power_w'] > 2300.0:
            over += 1
    return f'100 seeded power distribution: {over} with power over {_fmt(2300.0)} and {100 - over} at or under it.'

inputs = {'voltage_v': 230, 'current_a': 10, 'length_m': 100, 'res_per_km': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

