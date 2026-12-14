"""Demo program for the Material Fatigue Prediction Calculator Database (material-fatigue-prediction-calculator-signature).
Run: python3 demo-material-fatigue-prediction-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-fatigue-prediction-calculator-signature record 1: What A Material Fatigue Prediction Calculator Is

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
    cycles = inp.get("cycles")
    if not _is_whole(cycles) or cycles < 100 or cycles > 1000000:
        return {"error": "The cycles must be a whole number from one hundred to one million."}
    ultimate_mpa = inp.get("ultimate_mpa")
    if not _is_whole(ultimate_mpa) or ultimate_mpa < 100 or ultimate_mpa > 1000:
        return {"error": "The ultimate strength must be a whole number from one hundred to one thousand."}
    exponent = inp.get("exponent")
    if not _is_num(exponent) or exponent < 1 or exponent > 10:
        return {"error": "The exponent must be a number from one to ten."}
    stress_ratio = _r5(stress_mpa / ultimate_mpa)
    life = _r5((ultimate_mpa / stress_mpa) ** exponent * 1000)
    damage = _r5(cycles / max(life, 1))
    remaining = _r5((1 - damage) * 100)
    return {"stress_mpa": int(stress_mpa), "cycles": int(cycles), "ultimate_mpa": int(ultimate_mpa), "exponent": exponent, "stress_ratio": stress_ratio, "life": life, "damage": damage, "remaining": remaining}
def _inputs_phrase(inp):
    return f"a material fatigue prediction calculator with stress {_fmt(inp.get('stress_mpa'))} megapascals, cycles {_fmt(inp.get('cycles'))} cycles, ultimate strength {_fmt(inp.get('ultimate_mpa'))} megapascals and exponent {_fmt(inp.get('exponent'))} exponent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stress ratio is the stress over the ultimate strength, which is {_fmt(res['stress_ratio'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stress ratio is the stress over the ultimate strength, which is {_fmt(res['stress_ratio'])}.", f"The predicted life is the ultimate strength over the stress, to the power of the exponent, times one thousand, which is {_fmt(res['life'])}.", f"The damage is the cycles over the predicted life, which is {_fmt(res['damage'])}."]
def alt_line(inp, res):
    return f"Check the damage the other way: the cycles over the predicted life, which is {_fmt(_r5(res['cycles'] / max(res['life'], 1)))}."
def alt_agrees(inp, res):
    return abs(res['damage'] - (_r5(res['cycles'] / max(res['life'], 1)))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stress ratio {_fmt(res['stress_ratio'])}", f"predicted life {_fmt(res['life'])}", f"damage {_fmt(res['damage'])}", f"remaining life {_fmt(res['remaining'])}"]
def seeded_hundred():
    rng = random.Random(1387)
    over = 0
    for _ in range(100):
        stress_mpa = rng.randrange(10, 1001)
        cycles = rng.randrange(100, 1000001)
        ultimate_mpa = rng.randrange(100, 1001)
        exponent = rng.randrange(100, 1001) / 100
        s = calc_compute({'stress_mpa': stress_mpa, 'cycles': cycles, 'ultimate_mpa': ultimate_mpa, 'exponent': exponent})
        if s['stress_ratio'] > 10000:
            over += 1
    return f'100 seeded material fatigue prediction calculators: {over} with stress ratio over ten thousand and {100 - over} at or under it.'

inputs = {'stress_mpa': 200, 'cycles': 10000, 'ultimate_mpa': 500, 'exponent': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

