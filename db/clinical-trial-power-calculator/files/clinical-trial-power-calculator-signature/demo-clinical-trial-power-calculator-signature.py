"""Demo program for the Clinical Trial Power Calculator Database (clinical-trial-power-calculator-signature).
Run: python3 demo-clinical-trial-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# clinical-trial-power-calculator-signature record 1: What A Clinical Trial Power Calculator Is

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
    sd = inp.get("std_dev")
    eff = inp.get("effect_size")
    if not _is_num(sd) or sd <= 0 or sd > 1000:
        return {"error": "The standard deviation must be a number greater than zero and no more than one thousand."}
    if not _is_num(eff) or eff <= 0 or eff > 1000:
        return {"error": "The effect size must be a number greater than zero and no more than one thousand."}
    ratio = _r5(sd / eff)
    n = math.ceil(16 * (sd / eff) ** 2)
    total = 2 * n
    eos = _r5(eff / sd)
    return {"std_dev": sd, "effect_size": eff, "sample_per_group": n,
            "total_sample": total, "spread_over_effect": ratio,
            "effect_over_spread": eos}
def _inputs_phrase(inp):
    return f"a standard deviation of {_fmt(inp.get('std_dev'))} and an effect size of {_fmt(inp.get('effect_size'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sample per group is sixteen times the square of {_fmt(inp.get('std_dev'))} over {_fmt(inp.get('effect_size'))}, which is {_fmt(res['sample_per_group'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The spread over the effect is {_fmt(inp.get('std_dev'))} over {_fmt(inp.get('effect_size'))}, which is {_fmt(res['spread_over_effect'])}." , f"The sample per group is sixteen times the square of {_fmt(res['spread_over_effect'])}, which is {_fmt(res['sample_per_group'])}." , f"The total sample is two times {_fmt(res['sample_per_group'])}, which is {_fmt(res['total_sample'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: two times the sample per group is {_fmt(res['total_sample'])}, which is the total sample." 
def alt_agrees(inp, res):
    return res["total_sample"] == 2 * res["sample_per_group"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sample per group {_fmt(res['sample_per_group'])}", f"total sample {_fmt(res['total_sample'])}", f"spread over effect {_fmt(res['spread_over_effect'])}", f"effect over spread {_fmt(res['effect_over_spread'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sd = rng.randrange(1, 100001) / 100
        ef = rng.randrange(1, 100001) / 100
        if sd / ef > 2:
            over += 1
    return f'100 seeded trials: {over} with a spread over twice the effect and {100 - over} at or under it.'

inputs = {'std_dev': 10, 'effect_size': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

