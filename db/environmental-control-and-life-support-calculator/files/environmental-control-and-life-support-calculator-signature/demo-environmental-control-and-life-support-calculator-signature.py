"""Demo program for the Environmental Control and Life Support Calculator Database (environmental-control-and-life-support-calculator-signature).
Run: python3 demo-environmental-control-and-life-support-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-control-and-life-support-calculator-signature record 1: What An Environmental Control and Life Support Calculator Is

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
    crew = inp.get("crew")
    vol = inp.get("volume")
    temp = inp.get("temperature")
    hum = inp.get("humidity")
    for k, val, lo, hi in (("crew", crew, 1, 100), ("volume", vol, 10, 10000), ("temperature", temp, 10, 40), ("humidity", hum, 10, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    heat = _r5(crew * 100 + vol * 0.5)
    air = _r5(vol * 1.2)
    moist = _r5(vol * hum / 100 * 0.02)
    co2 = _r5(crew * 24)
    return {"crew": crew, "volume": vol, "temperature": temp, "humidity": hum,
            "heat_load": heat, "air_mass": air, "moisture": moist, "co2_rate": co2}
def _inputs_phrase(inp):
    return f"crew {_fmt(inp.get('crew'))}, volume {_fmt(inp.get('volume'))}, temperature {_fmt(inp.get('temperature'))}, and damp {_fmt(inp.get('humidity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat is the crew times one hundred plus the volume times nought point five, which is {_fmt(res['heat_load'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The heat is the crew times one hundred plus the volume times nought point five, which is {_fmt(res['heat_load'])}." , f"The air mass is the volume times one point two, which is {_fmt(res['air_mass'])}." , f"The damp is the volume times the damp share times nought point nought two, which is {_fmt(res['moisture'])}." ]
def alt_line(inp, res):
    return f"Check the air mass the other way: the volume times one point two is {_fmt(res['air_mass'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["volume"] * 1.2) - res["air_mass"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat {_fmt(res['heat_load'])}", f"air mass {_fmt(res['air_mass'])}", f"damp {_fmt(res['moisture'])}", f"gas {_fmt(res['co2_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        crew = rng.randrange(1, 101)
        vol = rng.randrange(1000, 1000001) / 100
        if crew * 100 + vol * 0.5 > 1000:
            over += 1
    return f'100 seeded cabins: {over} make more than a thousand of heat and {100 - over} make a thousand or less.'

inputs = {'crew': 6, 'volume': 500, 'temperature': 20, 'humidity': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

