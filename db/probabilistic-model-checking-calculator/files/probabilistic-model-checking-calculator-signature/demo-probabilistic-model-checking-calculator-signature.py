"""Demo program for the Probabilistic Model Checking Calculator Database (probabilistic-model-checking-calculator-signature).
Run: python3 demo-probabilistic-model-checking-calculator-signature.py
The calculator computes from the numbers given.
"""
# probabilistic-model-checking-calculator-signature record 1: What A Probabilistic Model Checking Calculator Is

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
    states = inp.get("states")
    transitions = inp.get("transitions")
    prob = inp.get("prob")
    samples = inp.get("samples")
    if not _is_whole(states) or states < 1 or states > 100000:
        return {"error": "The state count must be a whole number from one to one hundred thousand."}
    if not _is_whole(transitions) or transitions < 1 or transitions > 100000:
        return {"error": "The transition count must be a whole number from one to one hundred thousand."}
    if not _is_num(prob) or prob < 0 or prob > 1:
        return {"error": "The chance must be a number from zero to one."}
    if not _is_whole(samples) or samples < 1 or samples > 100000:
        return {"error": "The sample count must be a whole number from one to one hundred thousand."}
    transitions_per_state = _r5(inp.get("transitions") / inp.get("states") if inp.get("states") > 0 else 0)
    expected = _r5(inp.get("samples") * inp.get("prob"))
    variance = _r5(inp.get("samples") * inp.get("prob") * (1 - inp.get("prob")))
    std = _r5(math.sqrt(variance))
    return {"states": states, "transitions": transitions, "prob": prob, "samples": samples, "transitions_per_state": transitions_per_state, "expected": expected, "variance": variance, "std": std}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('states'))}, {_fmt(inp.get('transitions'))}, {_fmt(inp.get('prob'))}, and {_fmt(inp.get('samples'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transitions per state is {_fmt(res['transitions_per_state'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The transitions per state are the transitions over the states, which is {_fmt(res['transitions_per_state'])}." , f"The expected count is the samples times the chance, which is {_fmt(res['expected'])}." , f"The variance is the samples times the chance times one less the chance, which is {_fmt(res['variance'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the transitions per state times the states gives {_fmt(_r5(res['transitions_per_state'] * (inp.get('states'))))} which is the transition count." 
def alt_agrees(inp, res):
    return abs(_r5(res['transitions_per_state'] * (inp.get('states'))) - (inp.get('transitions'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"transitions per state {_fmt(res['transitions_per_state'])}", f"expected count {_fmt(res['expected'])}", f"variance {_fmt(res['variance'])}", f"spread {_fmt(res['std'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'states': rng.randrange(1, 100001), 'transitions': rng.randrange(1, 100001), 'prob': rng.randrange(0, 101) / 100, 'samples': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["transitions_per_state"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a transitions per state above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'states': 100, 'transitions': 200, 'prob': 0.5, 'samples': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

