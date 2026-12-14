"""Demo program for the Surface Chemistry Calculator Database (surface-chemistry-calculator-signature).
Run: python3 demo-surface-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# surface-chemistry-calculator-signature record 1: What A Surface Chemistry Calculator Is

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
    gsv = inp.get("solid_vapor_tension")
    gsl = inp.get("solid_liquid_tension")
    glv = inp.get("liquid_vapor_tension")
    if not _is_num(gsv) or gsv < 0.01 or gsv > 1:
        return {"error": "The solid vapor tension must be a number from one hundredth to one."}
    if not _is_num(gsl) or gsl < 0.01 or gsl > 1:
        return {"error": "The solid liquid tension must be a number from one hundredth to one."}
    if not _is_num(glv) or glv < 0.01 or glv > 1:
        return {"error": "The liquid vapor tension must be a number from one hundredth to one."}
    if abs(gsv - gsl) > glv:
        return {"error": "The solid vapor tension minus the solid liquid tension must lie within the liquid vapor tension."}
    cos = _r5((gsv - gsl) / glv)
    angle = _r5(math.degrees(math.acos(cos)))
    work = _r5(glv * (1 + cos))
    wet = 1 if cos > 0 else 0
    return {"solid_vapor_tension": gsv, "solid_liquid_tension": gsl,
            "liquid_vapor_tension": glv, "cos_theta": cos,
            "contact_angle_deg": angle, "adhesion_work": work, "wetting": wet}
def _inputs_phrase(inp):
    return f"a solid vapor tension of {_fmt(inp.get('solid_vapor_tension'))} newtons per meter, a solid liquid tension of {_fmt(inp.get('solid_liquid_tension'))} newtons per meter, and a liquid vapor tension of {_fmt(inp.get('liquid_vapor_tension'))} newtons per meter" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The contact angle is {_fmt(res['contact_angle_deg'])} degrees." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cosine of the contact angle is the solid vapor tension minus the solid liquid tension over the liquid vapor tension, which is {_fmt(res['cos_theta'])}." , f"The contact angle is {_fmt(res['contact_angle_deg'])} degrees." , f"The adhesion work is {_fmt(res['adhesion_work'])}, and the wetting flag is {_fmt(res['wetting'])}." ]
def alt_line(inp, res):
    return f"Check the adhesion work the other way: the liquid vapor tension times one plus the cosine is {_fmt(_r5(inp.get('liquid_vapor_tension') * (1 + res['cos_theta'])))}, which is the adhesion work." 
def alt_agrees(inp, res):
    return abs(res["adhesion_work"] - inp.get("liquid_vapor_tension") * (1 + res["cos_theta"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cosine {_fmt(res['cos_theta'])}", f"contact angle {_fmt(res['contact_angle_deg'])}", f"adhesion work {_fmt(res['adhesion_work'])}", f"wetting {_fmt(res['wetting'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        gsv = rng.randrange(1, 101) / 100
        gsl = rng.randrange(1, 101) / 100
        glv = rng.randrange(1, 101) / 100
        if abs(gsv - gsl) > glv:
            continue
        if (gsv - gsl) / glv > 0:
            over += 1
    return f'100 seeded surfaces: {over} wet and {100 - over} bead up.'

inputs = {'solid_vapor_tension': 0.5, 'solid_liquid_tension': 0.2, 'liquid_vapor_tension': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

