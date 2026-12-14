"""Demo program for the Fire Dynamics Calculator Database (fire-dynamics-calculator-signature).
Run: python3 demo-fire-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# fire-dynamics-calculator-signature record 1: What A Fire Dynamics Calculator Is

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
    fuel_load = inp.get("fuel_load")
    if not _is_num(fuel_load) or fuel_load < 1 or fuel_load > 10000:
        return {"error": "The fuel load must be a number from one to ten thousand."}
    area_m2 = inp.get("area_m2")
    if not _is_num(area_m2) or area_m2 < 1 or area_m2 > 100000:
        return {"error": "The area must be a number from one to one hundred thousand."}
    ventilation = inp.get("ventilation")
    if not _is_num(ventilation) or ventilation < 1 or ventilation > 100:
        return {"error": "The ventilation must be a number from one to one hundred."}
    total_fuel = _r5(fuel_load * area_m2)
    heat_release = _r5(total_fuel * ventilation / 100)
    burning_rate = _r5(total_fuel / 3600)
    spread_rate = _r5(area_m2 / 100 * ventilation / 100)
    return {"fuel_load": fuel_load, "area_m2": area_m2, "ventilation": ventilation, "total_fuel": total_fuel, "heat_release": heat_release, "burning_rate": burning_rate, "spread_rate": spread_rate}
def _inputs_phrase(inp):
    return f"a fire dynamics calculator of {_fmt(inp.get('fuel_load'))} fuel, {_fmt(inp.get('area_m2'))} square meters, and {_fmt(inp.get('ventilation'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total fuel is {_fmt(inp.get('fuel_load'))} times {_fmt(inp.get('area_m2'))}, which is {_fmt(res['total_fuel'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total fuel is {_fmt(inp.get('fuel_load'))} times {_fmt(inp.get('area_m2'))}, which is {_fmt(res['total_fuel'])}." , f"The heat release is {_fmt(res['total_fuel'])} times {_fmt(inp.get('ventilation'))} over one hundred, which is {_fmt(res['heat_release'])}." , f"The burning rate is {_fmt(res['total_fuel'])} over thirty-six hundred, which is {_fmt(res['burning_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the total fuel over the area is {_fmt(_r5(res['total_fuel'] / res['area_m2']))}, which is the fuel load." 
def alt_agrees(inp, res):
    return abs(res["total_fuel"] / res["area_m2"] - res["fuel_load"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total fuel {_fmt(res['total_fuel'])}", f"heat release {_fmt(res['heat_release'])}", f"burning rate {_fmt(res['burning_rate'])}", f"spread rate {_fmt(res['spread_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        fuel_load = rng.randrange(100, 1000001) / 100
        area_m2 = rng.randrange(100, 10000001) / 100
        ventilation = rng.randrange(100, 10001) / 100
        res = calc_compute({"fuel_load": fuel_load, "area_m2": area_m2, "ventilation": ventilation})
        if "error" not in res and res["total_fuel"] > 10000.0:
            over += 1
    return f'100 seeded fire dynamics calculators: {over} with total fuel over 10000 and {100 - over} at or under it.'

inputs = {'fuel_load': 100, 'area_m2': 100, 'ventilation': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

