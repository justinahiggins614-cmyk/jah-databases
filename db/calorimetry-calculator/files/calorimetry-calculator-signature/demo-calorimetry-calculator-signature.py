"""Demo program for the Calorimetry Calculator Database (calorimetry-calculator-signature).
Run: python3 demo-calorimetry-calculator-signature.py
The calculator computes from the numbers given.
"""
# calorimetry-calculator-signature record 1: What A Calorimetry Calculator Is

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
    c = inp.get("heat_capacity")
    dt = inp.get("temp_change")
    m = inp.get("moles")
    n = inp.get("samples")
    if not _is_num(c) or c < 0 or c > 1000000:
        return {"error": "The heat capacity must be a number from zero to one million."}
    if not _is_num(dt) or dt < -1000 or dt > 1000:
        return {"error": "The temperature change must be a number from negative one thousand to one thousand."}
    if not _is_num(m) or m < 0 or m > 1000000:
        return {"error": "The moles must be a number from zero to one million."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The samples must be a whole number from one to one hundred thousand."}
    heat = _r5(c * dt)
    hpm = _r5(heat / m) if m != 0 else 0.0
    hps = _r5(heat / n)
    total = _r5(heat * n)
    return {"heat_capacity": c, "temp_change": dt,
            "moles": m, "samples": int(n),
            "heat": heat, "heat_per_mole": hpm,
            "heat_per_sample": hps, "total_heat": total}
def _inputs_phrase(inp):
    return f"a calorimetry of heat capacity {_fmt(inp.get('heat_capacity'))} and temperature change {_fmt(inp.get('temp_change'))} over {_fmt(inp.get('moles'))} moles and {_fmt(inp.get('samples'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat is {_fmt(inp.get('heat_capacity'))} times {_fmt(inp.get('temp_change'))}, which is {_fmt(res['heat'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The heat is {_fmt(inp.get('heat_capacity'))} times {_fmt(inp.get('temp_change'))}, which is {_fmt(res['heat'])}." , f"The heat per mole is {_fmt(res['heat'])} over {_fmt(inp.get('moles'))}, which is {_fmt(res['heat_per_mole'])}." , f"The heat per sample is {_fmt(res['heat'])} over {_fmt(inp.get('samples'))}, which is {_fmt(res['heat_per_sample'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the total heat over the samples is {_fmt(_r5(res['total_heat'] / res['samples']))}, which is the heat." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_heat"] / res["samples"]) - res["heat"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat {_fmt(res['heat'])}", f"heat per mole {_fmt(res['heat_per_mole'])}", f"heat per sample {_fmt(res['heat_per_sample'])}", f"total heat {_fmt(res['total_heat'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 100000001) / 100
        dt = rng.randrange(-100000, 100001) / 100
        if c * dt > 100000:
            over += 1
    return f'100 seeded readings: {over} with a heat over one hundred thousand and {100 - over} at or under it.'

inputs = {'heat_capacity': 100, 'temp_change': 5, 'moles': 2, 'samples': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

