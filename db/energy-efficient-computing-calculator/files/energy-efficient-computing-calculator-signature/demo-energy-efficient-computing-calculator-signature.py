"""Demo program for the Energy-Efficient Computing Calculator Database (energy-efficient-computing-calculator-signature).
Run: python3 demo-energy-efficient-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-efficient-computing-calculator-signature record 1: What An Energy-Efficient Computing Calculator Is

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
    ops = inp.get("operations")
    energy = inp.get("energy_joules")
    time_s = inp.get("time_seconds")
    base = inp.get("baseline_joules")
    if not _is_whole(ops) or ops < 1 or ops > 1000000000:
        return {"error": "The operations must be a whole number from one to one billion."}
    if not _is_num(energy) or energy <= 0 or energy > 100000:
        return {"error": "The joules must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(time_s) or time_s <= 0 or time_s > 100000:
        return {"error": "The seconds must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(base) or base <= 0 or base > 100000:
        return {"error": "The baseline joules must be a number greater than zero and no more than one hundred thousand."}
    per_op = _r5(energy / ops * 1000000000)
    eff = _r5(ops / energy)
    power = _r5(energy / time_s)
    savings = _r5((base - energy) / base * 100)
    return {"operations": int(ops), "energy_joules": energy,
            "time_seconds": time_s, "baseline_joules": base,
            "energy_per_operation_nj": per_op, "efficiency_ops_per_joule": eff,
            "power_w": power, "savings_pct": savings}
def _inputs_phrase(inp):
    return f"a energy-efficient computing calculator of {_fmt(inp.get('operations'))} operations, {_fmt(inp.get('energy_joules'))} joules, {_fmt(inp.get('time_seconds'))} seconds, and {_fmt(inp.get('baseline_joules'))} baseline joules"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy each operation is the joules over the operations times one billion, which is {_fmt(res['energy_per_operation_nj'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The energy each operation is the joules over the operations times one billion, which is {_fmt(res['energy_per_operation_nj'])}.", f"The efficiency is the operations over the joules, which is {_fmt(res['efficiency_ops_per_joule'])}.", f"The power is the joules over the seconds, which is {_fmt(res['power_w'])}."]
def alt_line(inp, res):
    return f"Check the power the other way: the operations times the energy each operation over one billion over the seconds is {_fmt(_r5(res['operations'] * res['energy_per_operation_nj'] / 1000000000 / res['time_seconds']))}, which is the power in watts."
def alt_agrees(inp, res):
    return abs(res["power_w"] - res["operations"] * res["energy_per_operation_nj"] / 1000000000 / res["time_seconds"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"energy each operation in nanojoules {_fmt(res['energy_per_operation_nj'])}", f"efficiency {_fmt(res['efficiency_ops_per_joule'])}", f"power {_fmt(res['power_w'])}", f"savings {_fmt(res['savings_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(1, 1000000001)
        e = rng.randrange(1, 10000001) / 100
        if e / o * 1000000000 < 10:
            over += 1
    return f'100 seeded machines: {over} with less than ten nanojoules each operation and {100 - over} at or over it.'

inputs = {'operations': 1000000, 'energy_joules': 10, 'time_seconds': 2, 'baseline_joules': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

