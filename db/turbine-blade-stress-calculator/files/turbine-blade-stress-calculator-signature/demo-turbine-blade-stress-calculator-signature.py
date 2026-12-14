"""Demo program for the Turbine Blade Stress Calculator Database (turbine-blade-stress-calculator-signature).
Run: python3 demo-turbine-blade-stress-calculator-signature.py
The calculator computes from the numbers given.
"""
# turbine-blade-stress-calculator-signature record 1: What A Turbine Blade Stress Calculator Is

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
    ms = inp.get("mass")
    rd = inp.get("radius")
    rp = inp.get("rpm")
    ar = inp.get("area")
    if not _is_num(ms) or ms < 0 or ms > 10:
        return {"error": "The blade mass must be a number from zero to ten."}
    if not _is_num(rd) or rd < 0 or rd > 2:
        return {"error": "The blade radius must be a number from zero to two."}
    if not _is_num(rp) or rp < 0 or rp > 20000:
        return {"error": "The revolutions per minute must be a number from zero to twenty thousand."}
    if not _is_num(ar) or ar < 0 or ar > 100:
        return {"error": "The blade area must be a number from zero to one hundred."}
    omega = 2 * math.pi * rp / 60
    force = _r5(ms * rd * omega * omega)
    stress = _r5(force / (ar * 0.0001) / 1000000) if ar > 0 else 0
    tip = _r5(omega * rd)
    return {"mass": ms, "radius": rd, "rpm": rp, "area": ar,
            "force": force, "stress": stress, "tip": tip}
def _inputs_phrase(inp):
    return f"a blade mass of {_fmt(inp.get('mass'))}, a blade radius of {_fmt(inp.get('radius'))}, revolutions per minute of {_fmt(inp.get('rpm'))}, and a blade area of {_fmt(inp.get('area'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The centrifugal force is the mass times the radius times the spin rate squared, which is {_fmt(res['force'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The centrifugal force is the mass times the radius times the spin rate squared, which is {_fmt(res['force'])}." , f"The blade stress is the force over the blade area in megapascals, which is {_fmt(res['stress'])}." , f"The tip speed is the spin rate times the radius, which is {_fmt(res['tip'])}." ]
def alt_line(inp, res):
    return f"Check the tip speed the other way: the spin rate times the radius is {_fmt(_r5(2 * math.pi * inp.get('rpm') / 60 * inp.get('radius')))}, which is the tip speed." 
def alt_agrees(inp, res):
    return abs(res["tip"] - _r5(2 * math.pi * inp["rpm"] / 60 * inp["radius"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"centrifugal force {_fmt(res['force'])}", f"blade stress {_fmt(res['stress'])}", f"tip speed {_fmt(res['tip'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'mass': 0.5, 'radius': 0.5, 'rpm': 10000, 'area': 10}
    ref = calc_compute(tb)['force']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'mass': round(rng.uniform(0, 10), 2), 'radius': round(rng.uniform(0, 2), 2), 'rpm': round(rng.uniform(0, 20000), 2), 'area': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['force'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a centrifugal force above the textbook set and {100 - over} give one at or below it.'

inputs = {'mass': 0.5, 'radius': 0.5, 'rpm': 10000, 'area': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

