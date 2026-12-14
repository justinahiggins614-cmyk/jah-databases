"""Demo program for the Dislocation Dynamics Calculator Database (dislocation-dynamics-calculator-signature).
Run: python3 demo-dislocation-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# dislocation-dynamics-calculator-signature record 1: What A Dislocation Dynamics Calculator Is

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
    burgers = inp.get("burgers")
    shear_modulus = inp.get("shear_modulus")
    density = inp.get("density")
    if not _is_num(burgers) or burgers < 0.1 or burgers > 10:
        return {"error": "The burgers vector must be a number in its working range."}
    if not _is_num(shear_modulus) or shear_modulus < 1 or shear_modulus > 1000:
        return {"error": "The shear modulus must be a number in its working range."}
    if not _is_num(density) or density < 1 or density > 1000000:
        return {"error": "The density must be a number in its working range."}
    stress = _r5(0.5 * shear_modulus * burgers * math.sqrt(density) / 100)
    line_energy = _r5(0.5 * shear_modulus * pow(burgers, 2))
    velocity = _r5(stress / 100)
    spacing = _r5(1 / math.sqrt(density))
    return {"burgers": burgers, "shear_modulus": shear_modulus, "density": density, "stress": stress, "line_energy": line_energy, "velocity": velocity, "spacing": spacing}
def _inputs_phrase(inp):
    return f"a dislocation dynamics of {_fmt(inp.get('burgers'))} units, {_fmt(inp.get('shear_modulus'))} units and {_fmt(inp.get('density'))} per square unit" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The spacing from these inputs is {_fmt(res['spacing'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stress is one half times {_fmt(inp.get('shear_modulus'))} times {_fmt(inp.get('burgers'))} times the square root of {_fmt(inp.get('density'))} over one hundred, which is {_fmt(res['stress'])}." , f"The line energy is one half times {_fmt(inp.get('shear_modulus'))} times {_fmt(inp.get('burgers'))} squared, which is {_fmt(res['line_energy'])}." , f"The velocity is {_fmt(res['stress'])} over one hundred, which is {_fmt(res['velocity'])}." ]
def alt_line(inp, res):
    return f"Check the spacing the other way: {_fmt(_r5(1 / math.sqrt(res['density'])))} from the rounded measures, which is the spacing." 
def alt_agrees(inp, res):
    return abs(res["spacing"] - _r5(1 / math.sqrt(res['density']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stress {_fmt(res['stress'])}", f"line energy {_fmt(res['line_energy'])}", f"velocity {_fmt(res['velocity'])}", f"spacing {_fmt(res['spacing'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 1001) / 100
        v1 = rng.randrange(100, 100001) / 100
        v2 = rng.randrange(100, 100000001) / 100
        r = calc_compute({"burgers": v0, "shear_modulus": v1, "density": v2})
        if 'stress' in r and r['stress'] > 10:
            over += 1
    return f'100 seeded dislocation dynamics calculators: {over} with a stress over ten and {100 - over} at or under it.'

inputs = {'burgers': 1, 'shear_modulus': 100, 'density': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

