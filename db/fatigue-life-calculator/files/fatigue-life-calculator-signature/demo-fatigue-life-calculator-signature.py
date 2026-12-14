"""Demo program for the Fatigue Life Calculator Database (fatigue-life-calculator-signature).
Run: python3 demo-fatigue-life-calculator-signature.py
The calculator computes from the numbers given.
"""
# fatigue-life-calculator-signature record 1: What A Fatigue Life Calculator Is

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
    stress_mpa = inp.get("stress_mpa")
    if not _is_whole(stress_mpa) or stress_mpa < 10 or stress_mpa > 1000:
        return {"error": "The stress must be a whole number from ten to one thousand."}
    coefficient = inp.get("coefficient")
    if not _is_whole(coefficient) or coefficient < 1000000000 or coefficient > 1000000000000:
        return {"error": "The coefficient must be a whole number from one billion to one trillion."}
    exponent = inp.get("exponent")
    if not _is_num(exponent) or exponent < 1 or exponent > 10:
        return {"error": "The exponent must be a number from one to ten."}
    life_cycles = _r5(coefficient / (stress_mpa ** exponent))
    damage_per_thousand = _r5(1000 / max(life_cycles, 1))
    life_years = _r5(life_cycles / 365000)
    cycles_per_day = _r5(life_cycles / 365)
    return {"stress_mpa": int(stress_mpa), "coefficient": int(coefficient), "exponent": exponent, "life_cycles": life_cycles, "damage_per_thousand": damage_per_thousand, "life_years": life_years, "cycles_per_day": cycles_per_day}
def _inputs_phrase(inp):
    return f"a fatigue life calculator with stress {_fmt(inp.get('stress_mpa'))} megapascals, coefficient {_fmt(inp.get('coefficient'))} coefficient and exponent {_fmt(inp.get('exponent'))} exponent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The life in cycles is the coefficient over the stress to the power of the exponent, which is {_fmt(res['life_cycles'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The life in cycles is the coefficient over the stress to the power of the exponent, which is {_fmt(res['life_cycles'])}.", f"The damage per thousand cycles is one thousand over the life in cycles, which is {_fmt(res['damage_per_thousand'])}.", f"The life in years is the life in cycles over three hundred sixty five thousand, which is {_fmt(res['life_years'])}."]
def alt_line(inp, res):
    return f"Check the life in cycles the other way: the coefficient over the stress to the power of the exponent, which is {_fmt(_r5(res['coefficient'] / (res['stress_mpa'] ** res['exponent'])))}."
def alt_agrees(inp, res):
    return abs(res['life_cycles'] - (_r5(res['coefficient'] / (res['stress_mpa'] ** res['exponent'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"life in cycles {_fmt(res['life_cycles'])}", f"damage per thousand cycles {_fmt(res['damage_per_thousand'])}", f"life in years {_fmt(res['life_years'])}", f"cycles per day {_fmt(res['cycles_per_day'])}"]
def seeded_hundred():
    rng = random.Random(1353)
    over = 0
    for _ in range(100):
        stress_mpa = rng.randrange(10, 1001)
        coefficient = rng.randrange(1000000000, 1000000000001)
        exponent = rng.randrange(100, 1001) / 100
        s = calc_compute({'stress_mpa': stress_mpa, 'coefficient': coefficient, 'exponent': exponent})
        if s['life_cycles'] > 50000:
            over += 1
    return f'100 seeded fatigue life calculators: {over} with life in cycles over fifty thousand and {100 - over} at or under it.'

inputs = {'stress_mpa': 100, 'coefficient': 100000000000, 'exponent': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

