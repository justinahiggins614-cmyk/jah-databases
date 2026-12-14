"""Demo program for the Pharmacodynamics Calculator Database (pharmacodynamics-calculator-signature).
Run: python3 demo-pharmacodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# pharmacodynamics-calculator-signature record 1: What A Pharmacodynamics Calculator Is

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
    dose = inp.get("dose_mg")
    ec = inp.get("ec50_mg")
    hill = inp.get("hill_coefficient")
    emax = inp.get("emax_pct")
    if not _is_num(dose) or dose < 0 or dose > 1000000:
        return {"error": "The dose must be a number from zero to one million."}
    if not _is_num(ec) or ec <= 0 or ec > 1000000:
        return {"error": "The half-maximal dose must be a number greater than zero and no more than one million."}
    if not _is_num(hill) or hill < 0 or hill > 10:
        return {"error": "The hill coefficient must be a number from zero to ten."}
    if not _is_num(emax) or emax < 0 or emax > 100:
        return {"error": "The maximum effect must be a number from zero to one hundred."}
    if dose == 0:
        effect = 0.0
    else:
        effect = _r5(emax * dose ** hill / (ec ** hill + dose ** hill))
    ratio = _r5(dose / ec)
    epm = _r5(effect / dose) if dose != 0 else 0.0
    rem = _r5(emax - effect)
    return {"dose_mg": dose, "ec50_mg": ec,
            "hill_coefficient": hill, "emax_pct": emax,
            "effect_pct": effect, "dose_ratio": ratio,
            "effect_per_mg": epm, "remaining_effect": rem}
def _inputs_phrase(inp):
    return f"a pharmacodynamics of dose {_fmt(inp.get('dose_mg'))} milligrams and half-maximal dose {_fmt(inp.get('ec50_mg'))} milligrams with hill coefficient {_fmt(inp.get('hill_coefficient'))} and maximum effect {_fmt(inp.get('emax_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The effect is {_fmt(inp.get('emax_pct'))} times {_fmt(inp.get('dose_mg'))} to the power of {_fmt(inp.get('hill_coefficient'))} over the sum of the powers, which is {_fmt(res['effect_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The effect is {_fmt(inp.get('emax_pct'))} times {_fmt(inp.get('dose_mg'))} to the power of {_fmt(inp.get('hill_coefficient'))} over the sum of the powers, which is {_fmt(res['effect_pct'])}." , f"The dose ratio is {_fmt(inp.get('dose_mg'))} over {_fmt(inp.get('ec50_mg'))}, which is {_fmt(res['dose_ratio'])}." , f"The effect per milligram is {_fmt(res['effect_pct'])} over {_fmt(inp.get('dose_mg'))}, which is {_fmt(res['effect_per_mg'])}." ]
def alt_line(inp, res):
    return f"Check the effect the other way: the remaining effect plus the effect is {_fmt(_r5(res['remaining_effect'] + res['effect_pct']))}, which is the maximum effect." 
def alt_agrees(inp, res):
    return abs(_r5(res["remaining_effect"] + res["effect_pct"]) - res["emax_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"effect {_fmt(res['effect_pct'])}", f"dose ratio {_fmt(res['dose_ratio'])}", f"effect per milligram {_fmt(res['effect_per_mg'])}", f"remaining effect {_fmt(res['remaining_effect'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dose = rng.randrange(0, 100000001) / 100
        ec = rng.randrange(1, 100000001) / 100
        if dose / ec > 1:
            over += 1
    return f'100 seeded doses: {over} with a dose ratio over one and {100 - over} at or under it.'

inputs = {'dose_mg': 10, 'ec50_mg': 10, 'hill_coefficient': 1, 'emax_pct': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

