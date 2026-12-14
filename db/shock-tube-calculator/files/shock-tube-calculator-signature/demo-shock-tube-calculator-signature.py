"""Demo program for the Shock Tube Calculator Database (shock-tube-calculator-signature).
Run: python3 demo-shock-tube-calculator-signature.py
The calculator computes from the numbers given.
"""
# shock-tube-calculator-signature record 1: What A Shock Tube Calculator Is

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
    pressure_ratio = inp.get("pressure_ratio")
    temp = inp.get("temp")
    length = inp.get("length")
    if not _is_num(pressure_ratio) or pressure_ratio < 1 or pressure_ratio > 100:
        return {"error": "The pressure ratio must be a number in its working range."}
    if not _is_num(temp) or temp < 100 or temp > 1000:
        return {"error": "The temperature must be a number in its working range."}
    if not _is_num(length) or length < 0.1 or length > 100:
        return {"error": "The length must be a number in its working range."}
    mach = _r5(math.sqrt((2.4 * pressure_ratio + 0.4) / 2.8))
    shock_speed = _r5(mach * math.sqrt(temp))
    transit = _r5(length / shock_speed)
    density_ratio = _r5(2.4 * mach * mach / (0.4 * mach * mach + 2))
    return {"pressure_ratio": pressure_ratio, "temp": temp, "length": length, "mach": mach, "shock_speed": shock_speed, "transit": transit, "density_ratio": density_ratio}
def _inputs_phrase(inp):
    return f"a shock tube of {_fmt(inp.get('pressure_ratio'))} ratio, {_fmt(inp.get('temp'))} kelvin and {_fmt(inp.get('length'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density ratio from these inputs is {_fmt(res['density_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Mach number is the square root of two point four times {_fmt(inp.get('pressure_ratio'))} plus nought point four over two point eight, which is {_fmt(res['mach'])}." , f"The shock speed is {_fmt(res['mach'])} times the square root of {_fmt(inp.get('temp'))}, which is {_fmt(res['shock_speed'])}." , f"The transit time is {_fmt(inp.get('length'))} over {_fmt(res['shock_speed'])}, which is {_fmt(res['transit'])}." ]
def alt_line(inp, res):
    return f"Check the density ratio the other way: {_fmt(_r5(2.4 * res['mach'] * res['mach'] / (0.4 * res['mach'] * res['mach'] + 2)))} from the rounded measures, which is the density ratio." 
def alt_agrees(inp, res):
    return abs(res["density_ratio"] - _r5(2.4 * res['mach'] * res['mach'] / (0.4 * res['mach'] * res['mach'] + 2))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Mach number {_fmt(res['mach'])}", f"shock speed {_fmt(res['shock_speed'])}", f"transit time {_fmt(res['transit'])}", f"density ratio {_fmt(res['density_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 10001) / 100
        v1 = rng.randrange(10000, 100001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"pressure_ratio": v0, "temp": v1, "length": v2})
        if 'mach' in r and r['mach'] > 1:
            over += 1
    return f'100 seeded shock tube calculators: {over} with a Mach number over one and {100 - over} at or under it.'

inputs = {'pressure_ratio': 4, 'temp': 300, 'length': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

