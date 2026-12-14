"""Demo program for the Medical Biomechanics Calculator Database (medical-biomechanics-calculator-signature).
Run: python3 demo-medical-biomechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# medical-biomechanics-calculator-signature record 1: What A Medical Biomechanics Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    f = inp.get("force_n")
    a = inp.get("area_cm2")
    l = inp.get("length_cm")
    d = inp.get("delta_length_cm")
    if not _is_num(f) or f <= 0 or f > 100000:
        return {"error": "The force must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(a) or a <= 0 or a > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    if not _is_num(l) or l <= 0 or l > 1000:
        return {"error": "The length must be a number greater than zero and no more than one thousand."}
    if not _is_num(d) or d < 0 or d > 1000:
        return {"error": "The change in length must be a number from zero to one thousand."}
    stress = _r5(f / a)
    strain = _r5(d / l)
    mod = _r5(stress / strain) if strain > 0 else 0
    elong = _r5(strain * 100)
    return {"force_n": f, "area_cm2": a, "length_cm": l,
            "delta_length_cm": d, "stress": stress, "strain": strain,
            "modulus": mod, "elongation_pct": elong}
def _inputs_phrase(inp):
    return f"a force of {_fmt(inp.get('force_n'))} newtons on {_fmt(inp.get('area_cm2'))} square centimetres of tissue {_fmt(inp.get('length_cm'))} centimetres long, stretched {_fmt(inp.get('delta_length_cm'))} centimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stress is {_fmt(inp.get('force_n'))} over {_fmt(inp.get('area_cm2'))}, which is {_fmt(res['stress'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stress is {_fmt(inp.get('force_n'))} over {_fmt(inp.get('area_cm2'))}, which is {_fmt(res['stress'])}." , f"The strain is {_fmt(inp.get('delta_length_cm'))} over {_fmt(inp.get('length_cm'))}, which is {_fmt(res['strain'])}." , f"The modulus is {_fmt(res['stress'])} over {_fmt(res['strain'])}, which is {_fmt(res['modulus'])}." ]
def alt_line(inp, res):
    return f"Check the modulus the other way: the modulus times the strain is {_fmt(_r5(res['modulus'] * res['strain']))}, near the stress." 
def alt_agrees(inp, res):
    return abs(res["modulus"] * res["strain"] - res["stress"]) <= 0.01 if res["strain"] > 0 else res["modulus"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stress {_fmt(res['stress'])}", f"strain {_fmt(res['strain'])}", f"modulus {_fmt(res['modulus'])}", f"elongation in percent {_fmt(res['elongation_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 10000001) / 100
        a = rng.randrange(1, 1000001) / 100
        if f / a > 100:
            over += 1
    return f'100 seeded pushes: {over} with stress over one hundred and {100 - over} at or under it.'

inputs = {'force_n': 1000, 'area_cm2': 10, 'length_cm': 100, 'delta_length_cm': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

