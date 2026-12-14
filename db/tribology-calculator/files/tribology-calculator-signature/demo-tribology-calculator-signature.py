"""Demo program for the Tribology Calculator Database (tribology-calculator-signature).
Run: python3 demo-tribology-calculator-signature.py
The calculator computes from the numbers given.
"""
# tribology-calculator-signature record 1: What A Tribology Calculator Is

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
    ff = inp.get("friction_force")
    nl = inp.get("normal_load")
    kk = inp.get("wear_coefficient")
    sd = inp.get("sliding_distance")
    hd = inp.get("hardness")
    if not _is_num(ff) or ff < 0 or ff > 100000:
        return {"error": "The friction force must be a number from zero to one hundred thousand."}
    if not _is_num(nl) or nl < 0.1 or nl > 100000:
        return {"error": "The normal load must be a number from one tenth to one hundred thousand."}
    if not _is_num(kk) or kk < 0 or kk > 0.1:
        return {"error": "The wear coefficient must be a number from zero to one tenth."}
    if not _is_num(sd) or sd < 1 or sd > 100000:
        return {"error": "The sliding distance must be a number from one to one hundred thousand."}
    if not _is_num(hd) or hd < 1 or hd > 10000:
        return {"error": "The hardness must be a number from one to ten thousand."}
    mu = _r5(ff / nl)
    vol = _r5(kk * nl * sd / hd)
    rate = _r5(vol / sd)
    return {"friction_force": ff, "normal_load": nl, "wear_coefficient": kk,
            "sliding_distance": sd, "hardness": hd, "friction_coefficient": mu,
            "wear_volume": vol, "wear_rate": rate}
def _inputs_phrase(inp):
    return f"a slide with {_fmt(inp.get('friction_force'))} friction force under {_fmt(inp.get('normal_load'))} normal load, coefficient {_fmt(inp.get('wear_coefficient'))}, distance {_fmt(inp.get('sliding_distance'))}, and hardness {_fmt(inp.get('hardness'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The friction coefficient is the friction force over the normal load, which is {_fmt(res['friction_coefficient'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The friction coefficient is the friction force {_fmt(inp.get('friction_force'))} over the normal load {_fmt(inp.get('normal_load'))}, which is {_fmt(res['friction_coefficient'])}." , f"The wear volume is the wear coefficient {_fmt(inp.get('wear_coefficient'))} times the normal load {_fmt(inp.get('normal_load'))} times the sliding distance {_fmt(inp.get('sliding_distance'))} over the hardness {_fmt(inp.get('hardness'))}, which is {_fmt(res['wear_volume'])}." , f"The wear rate is the wear volume {_fmt(res['wear_volume'])} over the sliding distance {_fmt(inp.get('sliding_distance'))}, which is {_fmt(res['wear_rate'])}." ]
def alt_line(inp, res):
    return f"Check the friction the other way: the coefficient times the normal load is {_fmt(_r5(res['friction_coefficient'] * res['normal_load']))}, which is the friction force." 
def alt_agrees(inp, res):
    return abs(res["friction_force"] - _r5(res["friction_coefficient"] * res["normal_load"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"friction coefficient {_fmt(res['friction_coefficient'])}", f"wear volume {_fmt(res['wear_volume'])}", f"wear rate {_fmt(res['wear_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ff = rng.randrange(0, 10000001) / 100
        nl = rng.randrange(10, 10000001) / 100
        kk = rng.randrange(0, 11) / 100
        sd = rng.randrange(100, 10000001) / 100
        hd = rng.randrange(100, 1000001) / 100
        mu = _r5(ff / nl)
        if mu > 0.3:
            over += 1
    return f'100 seeded samples: {over} over three tenths friction and {100 - over} at or under three tenths.'

inputs = {'friction_force': 50, 'normal_load': 200, 'wear_coefficient': 0.0001, 'sliding_distance': 1000, 'hardness': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

