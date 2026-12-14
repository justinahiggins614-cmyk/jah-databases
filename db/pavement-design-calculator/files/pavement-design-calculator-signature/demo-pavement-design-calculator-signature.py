"""Demo program for the Pavement Design Calculator Database (pavement-design-calculator-signature).
Run: python3 demo-pavement-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# pavement-design-calculator-signature record 1: What A Pavement Design Calculator Is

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
    d1 = inp.get("layer1_in")
    d2 = inp.get("layer2_in")
    d3 = inp.get("layer3_in")
    esal = inp.get("esal_millions")
    if not _is_num(d1) or d1 < 1 or d1 > 12:
        return {"error": "The asphalt thickness must be a number from one to twelve."}
    if not _is_num(d2) or d2 < 1 or d2 > 20:
        return {"error": "The base thickness must be a number from one to twenty."}
    if not _is_num(d3) or d3 < 1 or d3 > 20:
        return {"error": "The subbase thickness must be a number from one to twenty."}
    if not _is_num(esal) or esal < 0.1 or esal > 100:
        return {"error": "The axle loads must be a number from one tenth to one hundred."}
    c1 = _r5(0.44 * d1)
    c2 = _r5(0.14 * d2)
    c3 = _r5(0.11 * d3)
    sn = _r5(c1 + c2 + c3)
    req = _r5(2 + 0.5 * math.log10(esal))
    sur = _r5(sn - req)
    ade = 1 if sn >= req else 0
    tot = _r5(d1 + d2 + d3)
    return {"layer1_in": d1, "layer2_in": d2, "layer3_in": d3, "esal_millions": esal,
            "layer1_contrib": c1, "layer2_contrib": c2, "layer3_contrib": c3,
            "structural_number": sn, "required_number": req, "surplus": sur,
            "adequate": ade, "total_thickness_in": tot}
def _inputs_phrase(inp):
    return f"an asphalt thickness of {_fmt(inp.get('layer1_in'))} inches, a base thickness of {_fmt(inp.get('layer2_in'))} inches, a subbase thickness of {_fmt(inp.get('layer3_in'))} inches, and {_fmt(inp.get('esal_millions'))} million axle loads" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The structural number is {_fmt(res['structural_number'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The asphalt layer gives {_fmt(res['layer1_contrib'])}, the base gives {_fmt(res['layer2_contrib'])}, and the subbase gives {_fmt(res['layer3_contrib'])}." , f"The structural number is the three layers added together, which is {_fmt(res['structural_number'])}." , f"The required number is {_fmt(res['required_number'])}, so the surplus is {_fmt(res['surplus'])} and the pavement is adequate {_fmt(res['adequate'])}." ]
def alt_line(inp, res):
    return f"Check the structural number the other way: the asphalt layer plus the base layer plus the subbase layer is {_fmt(_r5(res['layer1_contrib'] + res['layer2_contrib'] + res['layer3_contrib']))}, which is the structural number." 
def alt_agrees(inp, res):
    return abs(res["structural_number"] - (res["layer1_contrib"] + res["layer2_contrib"] + res["layer3_contrib"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"structural number {_fmt(res['structural_number'])}", f"required number {_fmt(res['required_number'])}", f"surplus {_fmt(res['surplus'])}", f"adequate {_fmt(res['adequate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d1 = rng.randrange(1, 13)
        d2 = rng.randrange(1, 21)
        d3 = rng.randrange(1, 21)
        esal = rng.randrange(1, 1001) / 10
        sn = 0.44 * d1 + 0.14 * d2 + 0.11 * d3
        req = 2 + 0.5 * math.log10(esal)
        if sn >= req:
            over += 1
    return f'100 seeded pavements: {over} are adequate for their traffic and {100 - over} are not.'

inputs = {'layer1_in': 4, 'layer2_in': 8, 'layer3_in': 6, 'esal_millions': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

