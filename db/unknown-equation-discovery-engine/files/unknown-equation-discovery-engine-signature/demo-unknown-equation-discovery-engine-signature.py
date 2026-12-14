"""Demo program for the Unknown Equation Discovery Engine Database (unknown-equation-discovery-engine-signature).
Run: python3 demo-unknown-equation-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# unknown-equation-discovery-engine-signature record 1: What An Unknown Equation Discovery Engine Is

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
    observations = inp.get("observations")
    hypotheses = inp.get("hypotheses")
    variables = inp.get("variables")
    confirmed = inp.get("confirmed")
    if not _is_whole(observations) or observations < 1 or observations > 1000000:
        return {"error": "The observation count must be a whole number from one to one million."}
    if not _is_whole(hypotheses) or hypotheses < 1 or hypotheses > 100000:
        return {"error": "The hypothesis count must be a whole number from one to one hundred thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 1000:
        return {"error": "The variable count must be a whole number from one to one thousand."}
    if not _is_whole(confirmed) or confirmed < 0 or confirmed > 100000:
        return {"error": "The confirmed count must be a whole number from zero to one hundred thousand."}
    hypotheses_per_observation = _r5(inp.get("hypotheses") / inp.get("observations") if inp.get("observations") > 0 else 0)
    variables_per_hypothesis = _r5(inp.get("variables") / inp.get("hypotheses") if inp.get("hypotheses") > 0 else 0)
    confirmation_rate = _r5(inp.get("confirmed") / inp.get("hypotheses") * 100 if inp.get("hypotheses") > 0 else 0)
    total_variables = _r5(inp.get("variables") * inp.get("confirmed"))
    return {"observations": observations, "hypotheses": hypotheses, "variables": variables, "confirmed": confirmed, "hypotheses_per_observation": hypotheses_per_observation, "variables_per_hypothesis": variables_per_hypothesis, "confirmation_rate": confirmation_rate, "total_variables": total_variables}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('observations'))}, {_fmt(inp.get('hypotheses'))}, {_fmt(inp.get('variables'))}, and {_fmt(inp.get('confirmed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hypotheses per observation is {_fmt(res['hypotheses_per_observation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hypotheses per observation are the hypotheses over the observations, which is {_fmt(res['hypotheses_per_observation'])}." , f"The variables per hypothesis are the variables over the hypotheses, which is {_fmt(res['variables_per_hypothesis'])}." , f"The confirmation rate is the confirmed over the hypotheses, times one hundred, which is {_fmt(res['confirmation_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the hypotheses per observation times the observations gives {_fmt(_r5(res['hypotheses_per_observation'] * (inp.get('observations'))))} which is the hypothesis count." 
def alt_agrees(inp, res):
    return abs(_r5(res['hypotheses_per_observation'] * (inp.get('observations'))) - (inp.get('hypotheses'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hypotheses per observation {_fmt(res['hypotheses_per_observation'])}", f"variables per hypothesis {_fmt(res['variables_per_hypothesis'])}", f"confirmation rate {_fmt(res['confirmation_rate'])}", f"total variables {_fmt(res['total_variables'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'observations': rng.randrange(1, 1000001), 'hypotheses': rng.randrange(1, 100001), 'variables': rng.randrange(1, 1001), 'confirmed': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["hypotheses_per_observation"] > 0.05:
            over += 1
    return f'100 seeded sets: {over} have a hypotheses per observation above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'observations': 5000, 'hypotheses': 250, 'variables': 10, 'confirmed': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

