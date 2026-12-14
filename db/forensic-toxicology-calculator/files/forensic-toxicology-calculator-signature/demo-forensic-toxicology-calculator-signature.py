"""Demo program for the Forensic Toxicology Calculator Database (forensic-toxicology-calculator-signature).
Run: python3 demo-forensic-toxicology-calculator-signature.py
The calculator computes from the numbers given.
"""
# forensic-toxicology-calculator-signature record 1: What A Forensic Toxicology Calculator Is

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
    conc = inp.get("conc_mg_l")
    vd = inp.get("vd_l_kg")
    weight = inp.get("weight_kg")
    ke = inp.get("ke_per_h")
    hrs = inp.get("hours")
    if not _is_num(conc) or conc <= 0 or conc > 100:
        return {"error": "The concentration must be a number greater than zero and no more than one hundred."}
    if not _is_num(vd) or vd <= 0 or vd > 10:
        return {"error": "The volume per kilogram must be a number greater than zero and no more than ten."}
    if not _is_num(weight) or weight <= 0 or weight > 200:
        return {"error": "The weight must be a number greater than zero and no more than two hundred."}
    if not _is_num(ke) or ke <= 0 or ke > 2:
        return {"error": "The elimination rate must be a number greater than zero and no more than two."}
    if not _is_num(hrs) or hrs < 0 or hrs > 240:
        return {"error": "The hours must be a number from zero to two hundred and forty."}
    total_vd = _r5(vd * weight)
    burden = _r5(conc * total_vd)
    c0 = _r5(conc * math.exp(ke * hrs))
    half = _r5(math.log(2) / ke)
    return {"conc_mg_l": conc, "vd_l_kg": vd, "weight_kg": weight,
            "ke_per_h": ke, "hours": hrs, "total_vd_l": total_vd,
            "body_burden_mg": burden, "c0_mg_l": c0, "half_life_h": half}
def _inputs_phrase(inp):
    return f"a concentration of {_fmt(inp.get('conc_mg_l'))} milligrams per litre in a body of {_fmt(inp.get('weight_kg'))} kilograms, {_fmt(inp.get('hours'))} hours after the peak" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The body burden is {_fmt(inp.get('conc_mg_l'))} times {_fmt(res['total_vd_l'])}, which is {_fmt(res['body_burden_mg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total volume is {_fmt(inp.get('vd_l_kg'))} times {_fmt(inp.get('weight_kg'))}, which is {_fmt(res['total_vd_l'])}." , f"The body burden is {_fmt(inp.get('conc_mg_l'))} times {_fmt(res['total_vd_l'])}, which is {_fmt(res['body_burden_mg'])}." , f"The starting concentration is {_fmt(inp.get('conc_mg_l'))} times e to the {_fmt(inp.get('ke_per_h'))} times {_fmt(inp.get('hours'))}, which is {_fmt(res['c0_mg_l'])}." ]
def alt_line(inp, res):
    return f"Check the burden the other way: the concentration times the total volume is {_fmt(_r5(res['conc_mg_l'] * res['total_vd_l']))}, which is the body burden." 
def alt_agrees(inp, res):
    return abs(res["conc_mg_l"] * res["total_vd_l"] - res["body_burden_mg"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total volume {_fmt(res['total_vd_l'])}", f"body burden {_fmt(res['body_burden_mg'])}", f"starting concentration {_fmt(res['c0_mg_l'])}", f"half-life {_fmt(res['half_life_h'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ke = rng.randrange(1, 2001) / 1000
        if math.log(2) / ke < 7:
            over += 1
    return f'100 seeded samples: {over} with a half-life under seven hours and {100 - over} at or over it.'

inputs = {'conc_mg_l': 2, 'vd_l_kg': 0.7, 'weight_kg': 70, 'ke_per_h': 0.1, 'hours': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

