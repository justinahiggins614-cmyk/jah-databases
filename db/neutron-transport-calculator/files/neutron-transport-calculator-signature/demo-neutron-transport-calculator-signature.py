"""Demo program for the Neutron Transport Calculator Database (neutron-transport-calculator-signature).
Run: python3 demo-neutron-transport-calculator-signature.py
The calculator computes from the numbers given.
"""
# neutron-transport-calculator-signature record 1: What A Neutron Transport Calculator Is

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
    flux = inp.get("flux")
    cross_section_barns = inp.get("cross_section_barns")
    density = inp.get("density")
    if not _is_num(flux) or flux < 0.1 or flux > 100:
        return {"error": "The flux must be a number from one tenth to one hundred."}
    if not _is_num(cross_section_barns) or cross_section_barns < 0.1 or cross_section_barns > 100:
        return {"error": "The cross section must be a number from one tenth to one hundred."}
    if not _is_num(density) or density < 0.01 or density > 10:
        return {"error": "The density must be a number from one hundredth to ten."}
    mean_free_path_cm = _r5(1 / (density * cross_section_barns * 0.01))
    reaction_rate = _r5(flux * density * cross_section_barns)
    attenuation_ten_cm = _r5(math.exp(-10 / mean_free_path_cm))
    half_thickness_cm = _r5(0.693 * mean_free_path_cm)
    return {"flux": flux, "cross_section_barns": cross_section_barns, "density": density, "mean_free_path_cm": mean_free_path_cm, "reaction_rate": reaction_rate, "attenuation_ten_cm": attenuation_ten_cm, "half_thickness_cm": half_thickness_cm}
def _inputs_phrase(inp):
    return f"A neutron transport calculator with flux {_fmt(inp.get('flux'))}, cross section {_fmt(inp.get('cross_section_barns'))} barns, density {_fmt(inp.get('density'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean free path is one over {_fmt(inp.get('density'))} times {_fmt(inp.get('cross_section_barns'))} times nought point nought one, which is {_fmt(res['mean_free_path_cm'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean free path is one over {_fmt(inp.get('density'))} times {_fmt(inp.get('cross_section_barns'))} times nought point nought one, which is {_fmt(res['mean_free_path_cm'])}.", f"The reaction rate is {_fmt(inp.get('flux'))} times {_fmt(inp.get('density'))} times {_fmt(inp.get('cross_section_barns'))}, which is {_fmt(res['reaction_rate'])}.", f"The half thickness is nought point six nine three times {_fmt(res['mean_free_path_cm'])}, which is {_fmt(res['half_thickness_cm'])}."]
def alt_line(inp, res):
    return f"Check the mean free path the other way: one over the density times the cross section times nought point nought one is {_fmt(_r5(1 / (res['density'] * res['cross_section_barns'] * 0.01)))}, which is the mean free path."
def alt_agrees(inp, res):
    return abs(res['mean_free_path_cm'] - (1 / (res['density'] * res['cross_section_barns'] * 0.01))) <= 0.00001 * max(1, abs(res['mean_free_path_cm']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean free path {_fmt(res['mean_free_path_cm'])}", f"reaction rate {_fmt(res['reaction_rate'])}", f"attenuation over ten centimetres {_fmt(res['attenuation_ten_cm'])}", f"half thickness {_fmt(res['half_thickness_cm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"flux": rng.randrange(10, 10001) / 100, "cross_section_barns": rng.randrange(10, 10001) / 100, "density": rng.randrange(1, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['mean_free_path_cm'] > 10:
            over += 1
    return f'100 seeded neutron transport calculators: {over} with mean free path over 10 and {100 - over} at or under it.'

inputs = {'flux': 10, 'cross_section_barns': 5, 'density': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

