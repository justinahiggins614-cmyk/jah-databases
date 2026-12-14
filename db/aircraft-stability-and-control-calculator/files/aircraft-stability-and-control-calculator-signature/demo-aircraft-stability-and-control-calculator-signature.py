"""Demo program for the Aircraft Stability and Control Calculator Database (aircraft-stability-and-control-calculator-signature).
Run: python3 demo-aircraft-stability-and-control-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-stability-and-control-calculator-signature record 1: What An Aircraft Stability and Control Calculator Is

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
    cl = inp.get("cl")
    ar = inp.get("area")
    sp = inp.get("speed")
    dn = inp.get("density")
    if not _is_num(cl) or cl < 0 or cl > 2:
        return {"error": "The lift coefficient must be a number from zero to two."}
    if not _is_num(ar) or ar < 0 or ar > 1000:
        return {"error": "The wing area must be a number from zero to one thousand."}
    if not _is_num(sp) or sp < 0 or sp > 300:
        return {"error": "The airspeed must be a number from zero to three hundred."}
    if not _is_num(dn) or dn < 0 or dn > 5:
        return {"error": "The air density must be a number from zero to five."}
    q = _r5(0.5 * dn * sp * sp)
    lift = _r5(q * ar * cl)
    per_area = _r5(lift / ar) if ar > 0 else 0
    return {"cl": cl, "area": ar, "speed": sp, "density": dn,
            "lift": lift, "pressure": q, "per_area": per_area}
def _inputs_phrase(inp):
    return f"a lift coefficient of {_fmt(inp.get('cl'))}, a wing area of {_fmt(inp.get('area'))}, an airspeed of {_fmt(inp.get('speed'))}, and an air density of {_fmt(inp.get('density'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dynamic pressure is half the air density times the airspeed squared, which is {_fmt(res['pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dynamic pressure is half the air density times the airspeed squared, which is {_fmt(res['pressure'])}." , f"The lift is the dynamic pressure times the wing area times the lift coefficient, which is {_fmt(res['lift'])}." , f"The lift per area is the lift over the wing area, which is {_fmt(res['per_area'])}." ]
def alt_line(inp, res):
    return f"Check the lift the other way: the dynamic pressure times the wing area times the lift coefficient is {_fmt(_r5(res['pressure'] * inp.get('area') * inp.get('cl')))}, which is the lift." 
def alt_agrees(inp, res):
    return abs(res["lift"] - _r5(res["pressure"] * inp["area"] * inp["cl"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lift {_fmt(res['lift'])}", f"dynamic pressure {_fmt(res['pressure'])}", f"lift per area {_fmt(res['per_area'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'cl': 0.5, 'area': 100, 'speed': 80, 'density': 1.225}
    ref = calc_compute(tb)['lift']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'cl': round(rng.uniform(0, 2), 2), 'area': round(rng.uniform(0, 1000), 2), 'speed': round(rng.uniform(0, 300), 2), 'density': round(rng.uniform(0, 5), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['lift'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a lift above the textbook set and {100 - over} give one at or below it.'

inputs = {'cl': 0.5, 'area': 100, 'speed': 80, 'density': 1.225}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

