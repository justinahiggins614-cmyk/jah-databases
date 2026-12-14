"""Demo program for the Mineralogy Calculator Database (mineralogy-calculator-signature).
Run: python3 demo-mineralogy-calculator-signature.py
The calculator computes from the numbers given.
"""
# mineralogy-calculator-signature record 1: What A Mineralogy Calculator Is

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
    m = inp.get("mass_g")
    v = inp.get("volume_cm3")
    h = inp.get("hardness")
    if not _is_num(m) or m < 0:
        return {"error": "The mass must be a number that is not negative."}
    if not _is_num(v) or v <= 0:
        return {"error": "The volume must be a number greater than zero."}
    if not _is_num(h) or h < 1 or h > 10:
        return {"error": "The hardness must be a number from one to ten."}
    density = _r5(m / v)
    return {"mass_g": m, "volume_cm3": v, "hardness": h,
            "density": density, "specific_gravity": density,
            "mohs_ratio": _r5(h / 10)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('mass_g'))} grams in {_fmt(inp.get('volume_cm3'))} cubic centimetres "
            f"at hardness {_fmt(inp.get('hardness'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The density is {_fmt(inp.get('mass_g'))} over {_fmt(inp.get('volume_cm3'))}, "
            f"which is {_fmt(res['density'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('mass_g'))} over {_fmt(inp.get('volume_cm3'))}, which is {_fmt(res['density'])}.",
            f"The specific gravity is the density over the density of water, which is {_fmt(res['specific_gravity'])}.",
            f"The Mohs ratio is {_fmt(inp.get('hardness'))} over ten, which is {_fmt(res['mohs_ratio'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the density times the volume is "
            f"{_fmt(res['density'])} times {_fmt(inp.get('volume_cm3'))}, which is "
            f"{_fmt(_r5(res['density'] * inp.get('volume_cm3')))} grams, the mass.")

def alt_agrees(inp, res):
    return _r5(res["density"] * inp.get("volume_cm3")) == _r5(inp.get("mass_g"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"density {_fmt(res['density'])}",
            f"specific gravity {_fmt(res['specific_gravity'])}",
            f"hardness {_fmt(res['hardness'])}",
            f"Mohs ratio {_fmt(res['mohs_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 1000)
        v = rng.randrange(1, 100)
        if m / v > 3:
            over += 1
    return f"100 seeded minerals: {over} with a density above three and {100 - over} at or under it."

inputs = {'mass_g': 270, 'volume_cm3': 100, 'hardness': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

