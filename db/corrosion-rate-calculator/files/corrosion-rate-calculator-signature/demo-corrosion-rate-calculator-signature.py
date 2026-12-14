"""Demo program for the Corrosion Rate Calculator Database (corrosion-rate-calculator-signature).
Run: python3 demo-corrosion-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# corrosion-rate-calculator-signature record 1: What A Corrosion Rate Calculator Is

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
    w = inp.get("weight_loss_mg")
    den = inp.get("density")
    area = inp.get("area_cm2")
    t = inp.get("time_hours")
    if not _is_num(w) or w < 0 or w > 100000:
        return {"error": "The weight lost must be a number from zero to one hundred thousand."}
    if not _is_num(den) or den < 0.1 or den > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    if not _is_num(area) or area < 0.1 or area > 10000:
        return {"error": "The area must be a number from one tenth to ten thousand."}
    if not _is_num(t) or t < 1 or t > 100000:
        return {"error": "The time must be a number from one to one hundred thousand."}
    cr = _r5(87.6 * w / (den * area * t))
    lr = _r5(w / t)
    return {"weight_loss_mg": w, "density": den, "area_cm2": area, "time_hours": t,
            "corrosion_rate": cr, "weight_loss_rate": lr}
def _inputs_phrase(inp):
    return f"a sample that lost {_fmt(inp.get('weight_loss_mg'))} milligrams, density {_fmt(inp.get('density'))}, area {_fmt(inp.get('area_cm2'))}, over {_fmt(inp.get('time_hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The corrosion rate is eighty-seven point six times the weight lost over the density times the area times the time, which is {_fmt(res['corrosion_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The corrosion rate is eighty-seven point six times the weight lost {_fmt(inp.get('weight_loss_mg'))} over the density {_fmt(inp.get('density'))} times the area {_fmt(inp.get('area_cm2'))} times the time {_fmt(inp.get('time_hours'))}, which is {_fmt(res['corrosion_rate'])}." , f"The weight loss rate is the weight lost {_fmt(inp.get('weight_loss_mg'))} over the time {_fmt(inp.get('time_hours'))}, which is {_fmt(res['weight_loss_rate'])}." ]
def alt_line(inp, res):
    return f"Check the weight loss the other way: the weight loss rate times the time is {_fmt(_r5(res['weight_loss_rate'] * res['time_hours']))}, which is the weight lost." 
def alt_agrees(inp, res):
    return abs(res["weight_loss_mg"] - _r5(res["weight_loss_rate"] * res["time_hours"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"corrosion rate {_fmt(res['corrosion_rate'])}", f"weight loss rate {_fmt(res['weight_loss_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(0, 10000001) / 100
        den = rng.randrange(10, 10001) / 100
        area = rng.randrange(10, 1000001) / 100
        t = rng.randrange(100, 10000001) / 100
        cr = _r5(87.6 * w / (den * area * t))
        if cr > 0.1:
            over += 1
    return f'100 seeded samples: {over} over one tenth corrosion rate and {100 - over} at or under one tenth.'

inputs = {'weight_loss_mg': 72, 'density': 7.8, 'area_cm2': 10, 'time_hours': 720}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

