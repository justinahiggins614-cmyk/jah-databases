"""Demo program for the Charge Transport Calculator Database (charge-transport-calculator-signature).
Run: python3 demo-charge-transport-calculator-signature.py
The calculator computes from the numbers given.
"""
# charge-transport-calculator-signature record 1: What A Charge Transport Calculator Is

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
    current_ma = inp.get("current_ma")
    if not _is_whole(current_ma) or current_ma < 1 or current_ma > 10000:
        return {"error": "The current must be a whole number from one to ten thousand."}
    time_s = inp.get("time_s")
    if not _is_whole(time_s) or time_s < 1 or time_s > 10000:
        return {"error": "The time must be a whole number from one to ten thousand."}
    carriers = inp.get("carriers")
    if not _is_whole(carriers) or carriers < 1 or carriers > 1000000:
        return {"error": "The carriers must be a whole number from one to one million."}
    voltage_v = inp.get("voltage_v")
    if not _is_whole(voltage_v) or voltage_v < 1 or voltage_v > 1000:
        return {"error": "The voltage must be a whole number from one to one thousand."}
    charge = _r5(current_ma * time_s / 1000)
    charge_per_carrier = _r5(charge / carriers)
    power = _r5(current_ma / 1000 * voltage_v)
    energy = _r5(power * time_s)
    return {"current_ma": int(current_ma), "time_s": int(time_s), "carriers": int(carriers), "voltage_v": int(voltage_v), "charge": charge, "charge_per_carrier": charge_per_carrier, "power": power, "energy": energy}
def _inputs_phrase(inp):
    return f"a charge transport calculator with current {_fmt(inp.get('current_ma'))} milliamperes, time {_fmt(inp.get('time_s'))} seconds, carriers {_fmt(inp.get('carriers'))} carriers and voltage {_fmt(inp.get('voltage_v'))} volts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The charge is the current times the time over one thousand, which is {_fmt(res['charge'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The charge is the current times the time over one thousand, which is {_fmt(res['charge'])}.", f"The charge per carrier is the charge over the carriers, which is {_fmt(res['charge_per_carrier'])}.", f"The power is the current over one thousand times the voltage, which is {_fmt(res['power'])}."]
def alt_line(inp, res):
    return f"Check the energy the other way: the power times the time, which is {_fmt(_r5(res['power'] * res['time_s']))}."
def alt_agrees(inp, res):
    return abs(res['energy'] - (_r5(res['power'] * res['time_s']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"charge {_fmt(res['charge'])}", f"charge per carrier {_fmt(res['charge_per_carrier'])}", f"power {_fmt(res['power'])}", f"energy {_fmt(res['energy'])}"]
def seeded_hundred():
    rng = random.Random(1383)
    over = 0
    for _ in range(100):
        current_ma = rng.randrange(1, 10001)
        time_s = rng.randrange(1, 10001)
        carriers = rng.randrange(1, 1000001)
        voltage_v = rng.randrange(1, 1001)
        s = calc_compute({'current_ma': current_ma, 'time_s': time_s, 'carriers': carriers, 'voltage_v': voltage_v})
        if s['charge'] > 3:
            over += 1
    return f'100 seeded charge transport calculators: {over} with charge over three and {100 - over} at or under it.'

inputs = {'current_ma': 100, 'time_s': 60, 'carriers': 10000, 'voltage_v': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

