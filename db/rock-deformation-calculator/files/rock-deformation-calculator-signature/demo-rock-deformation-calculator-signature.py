"""Demo program for the Rock Deformation Calculator Database (rock-deformation-calculator-signature).
Run: python3 demo-rock-deformation-calculator-signature.py
The calculator computes from the numbers given.
"""
# rock-deformation-calculator-signature record 1: What A Rock Deformation Calculator Is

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
    stress_mpa = inp.get("stress_mpa")
    youngs_gpa = inp.get("youngs_gpa")
    length_m = inp.get("length_m")
    if not _is_num(stress_mpa) or stress_mpa <= 0 or stress_mpa > 500:
        return {"error": "The stress must be a number greater than zero and no more than five hundred."}
    if not _is_num(youngs_gpa) or youngs_gpa <= 0 or youngs_gpa > 200:
        return {"error": "The Young's modulus must be a number greater than zero and no more than two hundred."}
    if not _is_num(length_m) or length_m <= 0 or length_m > 1000:
        return {"error": "The length must be a number greater than zero and no more than one thousand."}
    strain = _r5(stress_mpa / (youngs_gpa * 1000))
    extension_m = _r5(strain * length_m)
    extension_mm = _r5(extension_m * 1000)
    deformed_length_m = _r5(length_m + extension_m)
    return {"stress_mpa": stress_mpa, "youngs_gpa": youngs_gpa, "length_m": length_m, "strain": strain, "extension_m": extension_m, "extension_mm": extension_mm, "deformed_length_m": deformed_length_m}
def _inputs_phrase(inp):
    return f"a rock deformation with {_fmt(inp.get('stress_mpa'))} megapascals, {_fmt(inp.get('youngs_gpa'))} gigapascals and {_fmt(inp.get('length_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The strain is the stress over the Young's modulus times a thousand, which is {_fmt(res['strain'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The strain is the stress over the Young's modulus times a thousand, which is {_fmt(res['strain'])}" , f"The extension is the strain times the length, which is {_fmt(res['extension_m'])}" , f"The extension in millimetres is the extension times a thousand, which is {_fmt(res['extension_mm'])}" ]
def alt_line(inp, res):
    return f"Check the extension the other way: the deformed length minus the length is {_fmt(_r5(res['deformed_length_m'] - res['length_m']))}, which is the extension." 
def alt_agrees(inp, res):
    return abs(res["extension_m"] - (res["deformed_length_m"] - res["length_m"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"strain {_fmt(res['strain'])}", f"extension {_fmt(res['extension_m'])}", f"extension in millimetres {_fmt(res['extension_mm'])}", f"deformed length {_fmt(res['deformed_length_m'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['stress_mpa'] = rng.randrange(int(1 * 100), int(500 * 100) + 1) / 100.0
        d['youngs_gpa'] = rng.randrange(int(1 * 100), int(200 * 100) + 1) / 100.0
        d['length_m'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['strain'] > 0.002:
            over += 1
    return f'100 seeded rock deformation: {over} with strain over {_fmt(0.002)} and {100 - over} at or under it.'

inputs = {'stress_mpa': 100, 'youngs_gpa': 50, 'length_m': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

