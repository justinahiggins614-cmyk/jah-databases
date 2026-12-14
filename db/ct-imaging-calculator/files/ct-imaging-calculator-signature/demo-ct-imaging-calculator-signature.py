"""Demo program for the CT Imaging Calculator Database (ct-imaging-calculator-signature).
Run: python3 demo-ct-imaging-calculator-signature.py
The calculator computes from the numbers given.
"""
# ct-imaging-calculator-signature record 1: What A CT Imaging Calculator Is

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
    kv = inp.get("tube_voltage_kv")
    ma = inp.get("tube_current_ma")
    t = inp.get("rotation_time_s")
    if not _is_num(kv) or kv <= 0 or kv > 150:
        return {"error": "The tube voltage must be a number greater than zero and no more than one hundred and fifty."}
    if not _is_num(ma) or ma <= 0 or ma > 1000:
        return {"error": "The tube current must be a number greater than zero and no more than one thousand."}
    if not _is_num(t) or t <= 0 or t > 10:
        return {"error": "The rotation time must be a number greater than zero and no more than ten."}
    mas = _r5(ma * t)
    pw = _r5(kv * ma / 1000)
    dose = _r5(mas * kv / 1000)
    en = _r5(pw * t)
    return {"tube_voltage_kv": kv, "tube_current_ma": ma, "rotation_time_s": t,
            "mas": mas, "power_kw": pw, "dose_index": dose, "energy_kj": en}
def _inputs_phrase(inp):
    return f"a tube at {_fmt(inp.get('tube_voltage_kv'))} kilovolts and {_fmt(inp.get('tube_current_ma'))} milliamperes turning for {_fmt(inp.get('rotation_time_s'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The milliampere-seconds are {_fmt(inp.get('tube_current_ma'))} times {_fmt(inp.get('rotation_time_s'))}, which is {_fmt(res['mas'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The milliampere-seconds are {_fmt(inp.get('tube_current_ma'))} times {_fmt(inp.get('rotation_time_s'))}, which is {_fmt(res['mas'])}." , f"The power is {_fmt(inp.get('tube_voltage_kv'))} times {_fmt(inp.get('tube_current_ma'))} over one thousand, which is {_fmt(res['power_kw'])}." , f"The dose index is {_fmt(res['mas'])} times {_fmt(inp.get('tube_voltage_kv'))} over one thousand, which is {_fmt(res['dose_index'])}." ]
def alt_line(inp, res):
    return f"Check the energy the other way: the power times the rotation time is {_fmt(_r5(res['power_kw'] * res['rotation_time_s']))}, which is the energy." 
def alt_agrees(inp, res):
    return abs(res["power_kw"] * res["rotation_time_s"] - res["energy_kj"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"milliampere-seconds {_fmt(res['mas'])}", f"power {_fmt(res['power_kw'])}", f"dose index {_fmt(res['dose_index'])}", f"energy {_fmt(res['energy_kj'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ma = rng.randrange(1, 100001) / 100
        t = rng.randrange(1, 1001) / 100
        if ma * t > 100:
            over += 1
    return f'100 seeded scans: {over} with milliampere-seconds over one hundred and {100 - over} at or under it.'

inputs = {'tube_voltage_kv': 60, 'tube_current_ma': 200, 'rotation_time_s': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

