"""Demo program for the Drone Battery Calculator Database (drone-battery-calculator-signature).
Run: python3 demo-drone-battery-calculator-signature.py
The calculator computes from the numbers given.
"""
# drone-battery-calculator-signature record 1: What A Drone Battery Calculator Is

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
    cap = inp.get("capacity_mah")
    volt = inp.get("voltage")
    rate = inp.get("discharge_rate")
    cells = inp.get("cells")
    if not _is_whole(cap) or cap < 100 or cap > 50000:
        return {"error": "The capacity must be a whole number from one hundred to fifty thousand."}
    if not _is_num(volt) or volt <= 0 or volt > 100:
        return {"error": "The pack voltage must be a number greater than zero and no more than one hundred."}
    if not _is_num(rate) or rate <= 0 or rate > 100:
        return {"error": "The discharge rate must be a number greater than zero and no more than one hundred."}
    if not _is_whole(cells) or cells < 1 or cells > 12:
        return {"error": "The cells must be a whole number from one to twelve."}
    energy = _r5(cap / 1000 * volt)
    max_cur = _r5(cap / 1000 * rate)
    flight = _r5(60 / rate)
    cell_v = _r5(volt / cells)
    return {"capacity_mah": int(cap), "voltage": volt, "discharge_rate": rate,
            "cells": int(cells), "energy_wh": energy, "max_current": max_cur,
            "flight_time_min": flight, "cell_voltage": cell_v}
def _inputs_phrase(inp):
    return f"a battery of {_fmt(inp.get('capacity_mah'))} milliamp-hours at {_fmt(inp.get('voltage'))} volts with a discharge rate of {_fmt(inp.get('discharge_rate'))} and {_fmt(inp.get('cells'))} cells" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The energy is {_fmt(inp.get('capacity_mah'))} over a thousand times {_fmt(inp.get('voltage'))}, which is {_fmt(res['energy_wh'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The energy is {_fmt(inp.get('capacity_mah'))} over a thousand times {_fmt(inp.get('voltage'))}, which is {_fmt(res['energy_wh'])}." , f"The max current is {_fmt(inp.get('capacity_mah'))} over a thousand times {_fmt(inp.get('discharge_rate'))}, which is {_fmt(res['max_current'])}." , f"The cell voltage is {_fmt(inp.get('voltage'))} over {_fmt(inp.get('cells'))}, which is {_fmt(res['cell_voltage'])}." ]
def alt_line(inp, res):
    return f"Check the energy the other way: the max current times the voltage over the discharge rate is {_fmt(_r5(res['max_current'] * res['voltage'] / res['discharge_rate']))}, the energy." 
def alt_agrees(inp, res):
    return res["energy_wh"] == _r5(res["max_current"] * res["voltage"] / res["discharge_rate"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"energy {_fmt(res['energy_wh'])}", f"max current {_fmt(res['max_current'])}", f"flight time {_fmt(res['flight_time_min'])}", f"cell voltage {_fmt(res['cell_voltage'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cap = rng.randrange(100, 10001)
        volt = rng.randrange(10, 501) / 10
        if cap / 1000 * volt > 100:
            over += 1
    return f'100 seeded batteries: {over} with more than a hundred watt-hours of energy and {100 - over} at or under it.'

inputs = {'capacity_mah': 5000, 'voltage': 22.2, 'discharge_rate': 20, 'cells': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

