"""Demo program for the Welding Thermal Analysis Calculator Database (welding-thermal-analysis-calculator-signature).
Run: python3 demo-welding-thermal-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# welding-thermal-analysis-calculator-signature record 1: What A Welding Thermal Analysis Calculator Is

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
    v = inp.get("voltage")
    i = inp.get("current")
    s = inp.get("travel_speed")
    eff = inp.get("efficiency")
    if not _is_num(v) or v < 10 or v > 100:
        return {"error": "The voltage must be a number from ten to one hundred."}
    if not _is_num(i) or i < 10 or i > 1000:
        return {"error": "The current must be a number from ten to one thousand."}
    if not _is_num(s) or s < 1 or s > 10000:
        return {"error": "The travel speed must be a number from one to ten thousand."}
    if not _is_num(eff) or eff < 0.1 or eff > 1:
        return {"error": "The efficiency must be a number from one tenth to one."}
    hi = _r5(v * i * 60 / (s * 1000))
    eh = _r5(hi * eff)
    pw = _r5(v * i * eff)
    return {"voltage": v, "current": i, "travel_speed": s, "efficiency": eff,
            "heat_input": hi, "effective_heat_input": eh, "power_w": pw}
def _inputs_phrase(inp):
    return f"a weld at {_fmt(inp.get('voltage'))} volts and {_fmt(inp.get('current'))} current, travelling {_fmt(inp.get('travel_speed'))} millimetres per minute at {_fmt(inp.get('efficiency'))} efficiency" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat input is the voltage times the current times sixty over the travel speed times one thousand, which is {_fmt(res['heat_input'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The heat input is the voltage {_fmt(inp.get('voltage'))} times the current {_fmt(inp.get('current'))} times sixty over the travel speed {_fmt(inp.get('travel_speed'))} times one thousand, which is {_fmt(res['heat_input'])}." , f"The effective heat input is the heat input {_fmt(res['heat_input'])} times the efficiency {_fmt(inp.get('efficiency'))}, which is {_fmt(res['effective_heat_input'])}." , f"The power is the voltage {_fmt(inp.get('voltage'))} times the current {_fmt(inp.get('current'))} times the efficiency {_fmt(inp.get('efficiency'))}, which is {_fmt(res['power_w'])}." ]
def alt_line(inp, res):
    return f"Check the efficiency the other way: the power over the voltage times the current is {_fmt(_r5(res['power_w'] / (res['voltage'] * res['current'])))}, which is the efficiency." 
def alt_agrees(inp, res):
    return abs(res["efficiency"] - _r5(res["power_w"] / (res["voltage"] * res["current"]))) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat input {_fmt(res['heat_input'])}", f"effective heat input {_fmt(res['effective_heat_input'])}", f"power {_fmt(res['power_w'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(1000, 10001) / 100
        i = rng.randrange(1000, 100001) / 100
        s = rng.randrange(100, 1000001) / 100
        eff = rng.randrange(10, 101) / 100
        hi = _r5(v * i * 60 / (s * 1000))
        if hi > 1:
            over += 1
    return f'100 seeded samples: {over} over one heat input and {100 - over} at or under one.'

inputs = {'voltage': 20, 'current': 150, 'travel_speed': 300, 'efficiency': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

