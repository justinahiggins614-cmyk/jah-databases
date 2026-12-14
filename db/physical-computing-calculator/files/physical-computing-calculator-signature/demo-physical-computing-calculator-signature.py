"""Demo program for the Physical Computing Calculator Database (physical-computing-calculator-signature).
Run: python3 demo-physical-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# physical-computing-calculator-signature record 1: What A Physical Computing Calculator Is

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
    devices = inp.get("devices")
    ops = inp.get("operations_per_device")
    energy = inp.get("energy_per_operation_microjoules")
    time_s = inp.get("time_seconds")
    if not _is_whole(devices) or devices < 1 or devices > 1000:
        return {"error": "The devices must be a whole number from one to one thousand."}
    if not _is_whole(ops) or ops < 1 or ops > 1000000:
        return {"error": "The operations each must be a whole number from one to one million."}
    if not _is_num(energy) or energy <= 0 or energy > 1000:
        return {"error": "The microjoules each must be a number greater than zero and no more than one thousand."}
    if not _is_num(time_s) or time_s <= 0 or time_s > 100000:
        return {"error": "The seconds must be a number greater than zero and no more than one hundred thousand."}
    total = _r5(devices * ops)
    total_j = _r5(total * energy / 1000000)
    thru = _r5(total / time_s)
    power = _r5(total_j / time_s)
    return {"devices": int(devices), "operations_per_device": int(ops),
            "energy_per_operation_microjoules": energy, "time_seconds": time_s,
            "total_operations": total, "total_energy_j": total_j,
            "throughput_ops": thru, "power_w": power}
def _inputs_phrase(inp):
    return f"a physical computing calculator of {_fmt(inp.get('devices'))} devices, {_fmt(inp.get('operations_per_device'))} operations each, {_fmt(inp.get('energy_per_operation_microjoules'))} microjoules each, and {_fmt(inp.get('time_seconds'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total operations is the devices times the operations each, which is {_fmt(res['total_operations'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total operations is the devices times the operations each, which is {_fmt(res['total_operations'])}.", f"The total energy in joules is the total operations times the microjoules each over one million, which is {_fmt(res['total_energy_j'])}.", f"The throughput is the total operations over the seconds, which is {_fmt(res['throughput_ops'])}."]
def alt_line(inp, res):
    return f"Check the total energy the other way: the power times the seconds is {_fmt(_r5(res['power_w'] * res['time_seconds']))}, which is the total energy in joules."
def alt_agrees(inp, res):
    return abs(res["total_energy_j"] - res["power_w"] * res["time_seconds"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total operations {_fmt(res['total_operations'])}", f"total energy in joules {_fmt(res['total_energy_j'])}", f"throughput {_fmt(res['throughput_ops'])}", f"power {_fmt(res['power_w'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 1001)
        o = rng.randrange(1, 1000001)
        e = rng.randrange(1, 100001) / 100
        if d * o * e / 1000000 > 1:
            over += 1
    return f'100 seeded physical computers: {over} with a total energy over one joule and {100 - over} at or under it.'

inputs = {'devices': 10, 'operations_per_device': 1000, 'energy_per_operation_microjoules': 5, 'time_seconds': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

