"""Demo program for the Atomic Force Microscopy Calculator Database (atomic-force-microscopy-calculator-signature).
Run: python3 demo-atomic-force-microscopy-calculator-signature.py
The calculator computes from the numbers given.
"""
# atomic-force-microscopy-calculator-signature record 1: What An Atomic Force Microscopy Calculator Is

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
    k = inp.get("stiffness")
    d = inp.get("deflection")
    r = inp.get("radius")
    if not _is_num(k) or k < 0 or k > 100:
        return {"error": "The spring constant must be a number from zero to one hundred."}
    if not _is_num(d) or d < 0 or d > 1000:
        return {"error": "The deflection must be a number from zero to one thousand."}
    if not _is_num(r) or r < 0 or r > 100:
        return {"error": "The tip radius must be a number from zero to one hundred."}
    force = _r5(k * d)
    pressure = _r5(force / (math.pi * r * r)) if r > 0 else 0
    lateral = _r5(2 * math.sqrt(r * d))
    return {"stiffness": k, "deflection": d, "radius": r,
            "force": force, "pressure": pressure, "lateral": lateral}
def _inputs_phrase(inp):
    return f"a spring constant of {_fmt(inp.get('stiffness'))}, a deflection of {_fmt(inp.get('deflection'))}, and a tip radius of {_fmt(inp.get('radius'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The force is the spring constant times the deflection, which is {_fmt(res['force'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The force is the spring constant times the deflection, which is {_fmt(res['force'])}." , f"The pressure is the force over the tip area, which is {_fmt(res['pressure'])}." , f"The lateral resolution is twice the root of the tip radius times the deflection, which is {_fmt(res['lateral'])}." ]
def alt_line(inp, res):
    return f"Check the force the other way: the spring constant times the deflection is {_fmt(_r5(inp.get('stiffness') * inp.get('deflection')))}, which is the force." 
def alt_agrees(inp, res):
    return abs(res["force"] - _r5(inp["stiffness"] * inp["deflection"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"force {_fmt(res['force'])}", f"pressure {_fmt(res['pressure'])}", f"lateral resolution {_fmt(res['lateral'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'stiffness': 0.4, 'deflection': 10, 'radius': 10}
    ref = calc_compute(tb)['force']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'stiffness': round(rng.uniform(0, 100), 2), 'deflection': round(rng.uniform(0, 1000), 2), 'radius': round(rng.uniform(0, 100), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['force'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a force above the textbook set and {100 - over} give one at or below it.'

inputs = {'stiffness': 0.4, 'deflection': 10, 'radius': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

