"""Demo program for the Solar Wind Calculator Database (solar-wind-calculator-signature).
Run: python3 demo-solar-wind-calculator-signature.py
The calculator computes from the numbers given.
"""
# solar-wind-calculator-signature record 1: What A Solar Wind Calculator Is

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
    v = inp.get("speed")
    n = inp.get("density")
    t = inp.get("temperature")
    b = inp.get("b_field")
    for k, val, lo, hi in (("speed", v, 200, 1000), ("density", n, 0.1, 100), ("temperature", t, 10000, 1000000), ("magnetic field", b, 0.1, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    pres = _r5(1.67e-6 * n * v * v)
    alf = _r5(21.8 * b / math.sqrt(n))
    cs = _r5(0.09 * math.sqrt(t))
    mach = _r5(v / cs)
    beta = _r5((n * t / 1000000) / (b * b))
    return {"speed": v, "density": n, "temperature": t, "b_field": b,
            "dynamic_pressure": pres, "alfven_speed": alf, "sound_speed": cs, "mach_number": mach, "beta": beta}
def _inputs_phrase(inp):
    return f"speed {_fmt(inp.get('speed'))}, density {_fmt(inp.get('density'))}, temperature {_fmt(inp.get('temperature'))}, and field {_fmt(inp.get('b_field'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The push is one point six seven millionths times the density times the speed squared, which is {_fmt(res['dynamic_pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The push is one point six seven millionths times the density times the speed squared, which is {_fmt(res['dynamic_pressure'])}." , f"The wave speed is twenty-one point eight times the field over the root of the density, which is {_fmt(res['alfven_speed'])}." , f"The sound speed is nought point nought nine times the root of the temperature, which is {_fmt(res['sound_speed'])}." ]
def alt_line(inp, res):
    return f"Check the wave speed the other way: twenty-one point eight times the field over the root of the density is {_fmt(res['alfven_speed'])}." 
def alt_agrees(inp, res):
    return abs(_r5(21.8 * res["b_field"] / math.sqrt(res["density"])) - res["alfven_speed"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"push {_fmt(res['dynamic_pressure'])}", f"wave speed {_fmt(res['alfven_speed'])}", f"sound speed {_fmt(res['sound_speed'])}", f"swiftness {_fmt(res['mach_number'])}", f"beta {_fmt(res['beta'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(20000, 100001) / 100
        t = rng.randrange(10000, 1000001)
        cs = 0.09 * math.sqrt(t)
        if v / cs > 10:
            over += 1
    return f'100 seeded winds: {over} run swifter than ten times the sound and {100 - over} run ten or slower.'

inputs = {'speed': 400, 'density': 5, 'temperature': 100000, 'b_field': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

