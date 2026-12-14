"""Demo program for the Nuclear Material Thermal Calculator Database (nuclear-material-thermal-calculator-signature).
Run: python3 demo-nuclear-material-thermal-calculator-signature.py
The calculator computes from the numbers given.
"""
# nuclear-material-thermal-calculator-signature record 1: What A Nuclear Material Thermal Calculator Is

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
    conductivity = inp.get("conductivity")
    thickness_mm = inp.get("thickness_mm")
    area_m2 = inp.get("area_m2")
    if not _is_num(conductivity) or conductivity < 1 or conductivity > 500:
        return {"error": "The conductivity must be a number from one to five hundred."}
    if not _is_num(thickness_mm) or thickness_mm < 0.1 or thickness_mm > 100:
        return {"error": "The thickness must be a number from one tenth to one hundred."}
    if not _is_num(area_m2) or area_m2 < 0.1 or area_m2 > 100:
        return {"error": "The area must be a number from one tenth to one hundred."}
    resistance_k_w = _r5(thickness_mm / 1000 / (conductivity * area_m2))
    heat_flow_kw = _r5(100 * area_m2 * conductivity / (thickness_mm / 1000) / 1000)
    heat_flux = _r5(heat_flow_kw / area_m2)
    temp_gradient = _r5(100 / (thickness_mm / 1000))
    return {"conductivity": conductivity, "thickness_mm": thickness_mm, "area_m2": area_m2, "resistance_k_w": resistance_k_w, "heat_flow_kw": heat_flow_kw, "heat_flux": heat_flux, "temp_gradient": temp_gradient}
def _inputs_phrase(inp):
    return f"A nuclear material thermal calculator with conductivity {_fmt(inp.get('conductivity'))}, thickness {_fmt(inp.get('thickness_mm'))} millimetres, area {_fmt(inp.get('area_m2'))} square metres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat flow is one hundred times {_fmt(inp.get('area_m2'))} times {_fmt(inp.get('conductivity'))} over {_fmt(inp.get('thickness_mm'))} over one thousand, over one thousand, which is {_fmt(res['heat_flow_kw'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thermal resistance is {_fmt(inp.get('thickness_mm'))} over one thousand over {_fmt(inp.get('conductivity'))} times {_fmt(inp.get('area_m2'))}, which is {_fmt(res['resistance_k_w'])}.", f"The heat flow is one hundred times {_fmt(inp.get('area_m2'))} times {_fmt(inp.get('conductivity'))} over {_fmt(inp.get('thickness_mm'))} over one thousand, over one thousand, which is {_fmt(res['heat_flow_kw'])}.", f"The temperature gradient is one hundred over {_fmt(inp.get('thickness_mm'))} over one thousand, which is {_fmt(res['temp_gradient'])}."]
def alt_line(inp, res):
    return f"Check the heat flow the other way: one hundred times the area times the conductivity over the thickness over one thousand, over one thousand is {_fmt(_r5(100 * res['area_m2'] * res['conductivity'] / (res['thickness_mm'] / 1000) / 1000))}, which is the heat flow."
def alt_agrees(inp, res):
    return abs(res['heat_flow_kw'] - (100 * res['area_m2'] * res['conductivity'] / (res['thickness_mm'] / 1000) / 1000)) <= 0.00001 * max(1, abs(res['heat_flow_kw']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thermal resistance {_fmt(res['resistance_k_w'])}", f"heat flow {_fmt(res['heat_flow_kw'])}", f"heat flux {_fmt(res['heat_flux'])}", f"temperature gradient {_fmt(res['temp_gradient'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"conductivity": rng.randrange(100, 50001) / 100, "thickness_mm": rng.randrange(10, 10001) / 100, "area_m2": rng.randrange(10, 10001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['heat_flow_kw'] > 4000:
            over += 1
    return f'100 seeded nuclear material thermal calculators: {over} with heat flow over 4000 and {100 - over} at or under it.'

inputs = {'conductivity': 100, 'thickness_mm': 10, 'area_m2': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

