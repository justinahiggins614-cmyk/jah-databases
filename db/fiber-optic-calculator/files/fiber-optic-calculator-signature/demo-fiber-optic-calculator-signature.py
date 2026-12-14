"""Demo program for the Fiber Optic Calculator Database (fiber-optic-calculator-signature).
Run: python3 demo-fiber-optic-calculator-signature.py
The calculator computes from the numbers given.
"""
# fiber-optic-calculator-signature record 1: What A Fiber Optic Calculator Is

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
    length = inp.get("length_km")
    att = inp.get("attenuation_db_per_km")
    power = inp.get("input_power_dbm")
    n1 = inp.get("core_index")
    n2 = inp.get("cladding_index")
    if not _is_num(length) or length <= 0 or length > 1000:
        return {"error": "The length must be a number greater than zero and no more than one thousand."}
    if not _is_num(att) or att <= 0 or att > 10:
        return {"error": "The attenuation must be a number greater than zero and no more than ten."}
    if not _is_num(power) or power < -100 or power > 100:
        return {"error": "The input power must be a number from minus one hundred to one hundred."}
    if not _is_num(n1) or n1 <= 1 or n1 > 2:
        return {"error": "The core index must be a number greater than one and no more than two."}
    if not _is_num(n2) or n2 <= 1 or n2 > 2:
        return {"error": "The cladding index must be a number greater than one and no more than two."}
    if n2 >= n1:
        return {"error": "The cladding index must be less than the core index."}
    total_att = _r5(att * length)
    output = _r5(power - total_att)
    delay = _r5(length * 5)
    angle = _r5(math.degrees(math.asin(n2 / n1)))
    return {"length_km": length, "attenuation_db_per_km": att, "input_power_dbm": power,
            "core_index": n1, "cladding_index": n2, "total_attenuation_db": total_att,
            "output_power_dbm": output, "delay_us": delay, "critical_angle_deg": angle}
def _inputs_phrase(inp):
    return f"a fiber of {_fmt(inp.get('length_km'))} kilometres with {_fmt(inp.get('attenuation_db_per_km'))} decibels per kilometre, input power {_fmt(inp.get('input_power_dbm'))}, core index {_fmt(inp.get('core_index'))}, and cladding index {_fmt(inp.get('cladding_index'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total attenuation is {_fmt(inp.get('attenuation_db_per_km'))} times {_fmt(inp.get('length_km'))}, which is {_fmt(res['total_attenuation_db'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total attenuation is {_fmt(inp.get('attenuation_db_per_km'))} times {_fmt(inp.get('length_km'))}, which is {_fmt(res['total_attenuation_db'])}." , f"The output power is {_fmt(inp.get('input_power_dbm'))} minus {_fmt(res['total_attenuation_db'])}, which is {_fmt(res['output_power_dbm'])}." , f"The delay is {_fmt(inp.get('length_km'))} times five, which is {_fmt(res['delay_us'])}." ]
def alt_line(inp, res):
    return f"Check the power the other way: the output plus the attenuation is {_fmt(_r5(res['output_power_dbm'] + res['total_attenuation_db']))}, which is the input power." 
def alt_agrees(inp, res):
    return abs((res["output_power_dbm"] + res["total_attenuation_db"]) - res["input_power_dbm"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total attenuation {_fmt(res['total_attenuation_db'])}", f"output power {_fmt(res['output_power_dbm'])}", f"delay {_fmt(res['delay_us'])}", f"critical angle {_fmt(res['critical_angle_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n1 = rng.randrange(101, 201) / 100
        n2 = rng.randrange(101, 201) / 100
        if n2 < n1:
            ang = math.degrees(math.asin(n2 / n1))
            if ang > 80:
                over += 1
    return f'100 seeded fibers: {over} with a critical angle over eighty degrees and {100 - over} at or under it.'

inputs = {'length_km': 10, 'attenuation_db_per_km': 0.2, 'input_power_dbm': 0, 'core_index': 1.46, 'cladding_index': 1.45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

