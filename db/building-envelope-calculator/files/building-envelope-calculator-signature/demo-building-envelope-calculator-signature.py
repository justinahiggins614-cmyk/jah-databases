"""Demo program for the Building Envelope Calculator Database (building-envelope-calculator-signature).
Run: python3 demo-building-envelope-calculator-signature.py
The calculator computes from the numbers given.
"""
# building-envelope-calculator-signature record 1: What A Building Envelope Calculator Is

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
    area = inp.get("area_sqft")
    u = inp.get("u_value")
    dt = inp.get("delta_t_f")
    h = inp.get("height_ft")
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(u) or u <= 0 or u > 2:
        return {"error": "The U value must be a number greater than zero and no more than two."}
    if not _is_num(dt) or dt <= 0 or dt > 100:
        return {"error": "The temperature difference must be a number greater than zero and no more than one hundred."}
    if not _is_num(h) or h <= 0 or h > 100:
        return {"error": "The height must be a number greater than zero and no more than one hundred."}
    cond = _r5(u * area * dt)
    vol = _r5(area * h)
    infil = _r5(0.009 * vol * dt)
    total = _r5(cond + infil)
    per = _r5(total / area)
    rval = _r5(1 / u)
    return {"area_sqft": area, "u_value": u, "delta_t_f": dt, "height_ft": h,
            "conduction_loss": cond, "volume_cuft": vol, "infiltration_loss": infil,
            "total_loss": total, "loss_per_sqft": per, "r_value": rval}
def _inputs_phrase(inp):
    return f"an area of {_fmt(inp.get('area_sqft'))} square feet with a U value of {_fmt(inp.get('u_value'))}, a temperature difference of {_fmt(inp.get('delta_t_f'))} degrees, and a height of {_fmt(inp.get('height_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conduction loss is {_fmt(inp.get('u_value'))} times {_fmt(inp.get('area_sqft'))} times {_fmt(inp.get('delta_t_f'))}, which is {_fmt(res['conduction_loss'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conduction loss is {_fmt(inp.get('u_value'))} times {_fmt(inp.get('area_sqft'))} times {_fmt(inp.get('delta_t_f'))}, which is {_fmt(res['conduction_loss'])}." , f"The volume is {_fmt(inp.get('area_sqft'))} times {_fmt(inp.get('height_ft'))}, which is {_fmt(res['volume_cuft'])}." , f"The total loss is the conduction loss plus the infiltration loss, which is {_fmt(res['total_loss'])}." ]
def alt_line(inp, res):
    return f"Check the total loss the other way: the conduction loss plus the infiltration loss is {_fmt(_r5(res['conduction_loss'] + res['infiltration_loss']))}, which is the total loss." 
def alt_agrees(inp, res):
    return abs(res["total_loss"] - (res["conduction_loss"] + res["infiltration_loss"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conduction loss {_fmt(res['conduction_loss'])}", f"infiltration loss {_fmt(res['infiltration_loss'])}", f"total loss {_fmt(res['total_loss'])}", f"R value {_fmt(res['r_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 201) / 100
        area = rng.randrange(100, 100001) / 10
        dt = rng.randrange(100, 10001) / 100
        if u * area * dt > 5000:
            over += 1
    return f'100 seeded envelopes: {over} with a conduction loss over five thousand and {100 - over} at or under it.'

inputs = {'area_sqft': 2000, 'u_value': 0.05, 'delta_t_f': 40, 'height_ft': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

