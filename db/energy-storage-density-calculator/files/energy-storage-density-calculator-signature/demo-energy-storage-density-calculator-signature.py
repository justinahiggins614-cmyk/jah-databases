"""Demo program for the Energy Storage Density Calculator Database (energy-storage-density-calculator-signature).
Run: python3 demo-energy-storage-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# energy-storage-density-calculator-signature record 1: What An Energy Storage Density Calculator Is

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
    capacity_ah = inp.get("capacity_ah")
    if not _is_whole(capacity_ah) or capacity_ah < 1 or capacity_ah > 1000:
        return {"error": "The capacity must be a whole number from one to one thousand."}
    voltage = inp.get("voltage")
    if not _is_num(voltage) or voltage < 1 or voltage > 100:
        return {"error": "The voltage must be a number from one to one hundred."}
    mass = inp.get("mass")
    if not _is_num(mass) or mass < 0.1 or mass > 100:
        return {"error": "The mass must be a number from one tenth to one hundred."}
    load_w = inp.get("load_w")
    if not _is_whole(load_w) or load_w < 1 or load_w > 1000:
        return {"error": "The load must be a whole number from one to one thousand."}
    energy = _r5(capacity_ah * voltage)
    gravimetric = _r5(energy / mass)
    runtime = _r5(energy / load_w)
    charge_time = _r5(energy / (load_w * 0.9))
    return {"capacity_ah": int(capacity_ah), "voltage": voltage, "mass": mass, "load_w": int(load_w), "energy": energy, "gravimetric": gravimetric, "runtime": runtime, "charge_time": charge_time}
def _inputs_phrase(inp):
    return f"a energy storage density calculator with capacity {_fmt(inp.get('capacity_ah'))} ampere hours, voltage {_fmt(inp.get('voltage'))} volts, mass {_fmt(inp.get('mass'))} kilograms and load {_fmt(inp.get('load_w'))} watts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy is the capacity times the voltage, which is {_fmt(res['energy'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The energy is the capacity times the voltage, which is {_fmt(res['energy'])}.", f"The gravimetric density is the energy over the mass, which is {_fmt(res['gravimetric'])}.", f"The runtime is the energy over the load, which is {_fmt(res['runtime'])}."]
def alt_line(inp, res):
    return f"Check the runtime the other way: the energy over the load, which is {_fmt(_r5(res['energy'] / res['load_w']))}."
def alt_agrees(inp, res):
    return abs(res['runtime'] - (_r5(res['energy'] / res['load_w']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"energy {_fmt(res['energy'])}", f"gravimetric density {_fmt(res['gravimetric'])}", f"runtime {_fmt(res['runtime'])}", f"charge time {_fmt(res['charge_time'])}"]
def seeded_hundred():
    rng = random.Random(1394)
    over = 0
    for _ in range(100):
        capacity_ah = rng.randrange(1, 1001)
        voltage = rng.randrange(100, 10001) / 100
        mass = rng.randrange(10, 10001) / 100
        load_w = rng.randrange(1, 1001)
        s = calc_compute({'capacity_ah': capacity_ah, 'voltage': voltage, 'mass': mass, 'load_w': load_w})
        if s['energy'] > 20:
            over += 1
    return f'100 seeded energy storage density calculators: {over} with energy over twenty and {100 - over} at or under it.'

inputs = {'capacity_ah': 10, 'voltage': 3.7, 'mass': 0.5, 'load_w': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

