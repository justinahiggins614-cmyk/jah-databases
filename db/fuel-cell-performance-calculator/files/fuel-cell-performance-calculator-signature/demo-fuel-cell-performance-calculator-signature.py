"""Demo program for the Fuel Cell Performance Calculator Database (fuel-cell-performance-calculator-signature).
Run: python3 demo-fuel-cell-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuel-cell-performance-calculator-signature record 1: What A Fuel Cell Performance Calculator Is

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
    j = inp.get("current_density")
    v = inp.get("cell_voltage")
    a = inp.get("active_area")
    if not _is_num(j) or j < 0 or j > 2:
        return {"error": "The current density must be a number from zero to two."}
    if not _is_num(v) or v < 0 or v > 1.2:
        return {"error": "The cell voltage must be a number from zero to one point two."}
    if not _is_num(a) or a <= 0 or a > 1000:
        return {"error": "The active area must be a number greater than zero and no more than one thousand."}
    pd = _r5(j * v)
    pw = _r5(j * v * a)
    eff = _r5(v / 1.23 * 100)
    cur = _r5(j * a)
    return {"current_density": j, "cell_voltage": v, "active_area": a,
            "power_density": pd, "total_power": pw,
            "efficiency_pct": eff, "current": cur}
def _inputs_phrase(inp):
    return f"a cell of {_fmt(inp.get('current_density'))} amps per square centimetre at {_fmt(inp.get('cell_voltage'))} volts over {_fmt(inp.get('active_area'))} square centimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total power is {_fmt(inp.get('current_density'))} times {_fmt(inp.get('cell_voltage'))} times {_fmt(inp.get('active_area'))}, which is {_fmt(res['total_power'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The power density is {_fmt(inp.get('current_density'))} times {_fmt(inp.get('cell_voltage'))}, which is {_fmt(res['power_density'])}." , f"The total power is {_fmt(res['power_density'])} times {_fmt(inp.get('active_area'))}, which is {_fmt(res['total_power'])}." , f"The efficiency is {_fmt(inp.get('cell_voltage'))} over the theoretical voltage times one hundred, which is {_fmt(res['efficiency_pct'])}." ]
def alt_line(inp, res):
    return f"Check the total power the other way: the power density times the area is {_fmt(_r5(res['power_density'] * res['active_area']))}, which is the total power." 
def alt_agrees(inp, res):
    return abs(res["total_power"] - res["power_density"] * res["active_area"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power density {_fmt(res['power_density'])}", f"total power {_fmt(res['total_power'])}", f"efficiency {_fmt(res['efficiency_pct'])}", f"current {_fmt(res['current'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        j = rng.randrange(0, 201) / 100
        v = rng.randrange(0, 121) / 100
        if j * v > 1:
            over += 1
    return f'100 seeded cells: {over} with a power density over one and {100 - over} at or under it.'

inputs = {'current_density': 0.5, 'cell_voltage': 0.6, 'active_area': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

