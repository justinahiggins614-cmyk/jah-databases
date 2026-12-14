"""Demo program for the Universal Scientific Model Calculator Database (universal-scientific-model-calculator-signature).
Run: python3 demo-universal-scientific-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-scientific-model-calculator-signature record 1: What A Universal Scientific Model Calculator Is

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
    variables = inp.get("variables")
    if not _is_whole(variables) or variables < 1 or variables > 1000:
        return {"error": "The variables must be a whole number from one to one thousand."}
    variables = int(variables)
    equations = inp.get("equations")
    if not _is_whole(equations) or equations < 1 or equations > 10000:
        return {"error": "The equations must be a whole number from one to ten thousand."}
    equations = int(equations)
    accuracy_pct = inp.get("accuracy_pct")
    if not _is_num(accuracy_pct) or accuracy_pct < 0 or accuracy_pct > 100:
        return {"error": "The accuracy share must be a number from zero to one hundred."}
    model_terms = _r5(variables * equations)
    correct = _r5(equations * accuracy_pct / 100)
    incorrect = _r5(equations - correct)
    variables_per_equation_pct = _r5(variables / equations * 100)
    return {"variables": variables, "equations": equations, "accuracy_pct": accuracy_pct, "model_terms": model_terms, "correct": correct, "incorrect": incorrect, "variables_per_equation_pct": variables_per_equation_pct}
def _inputs_phrase(inp):
    return f"a universal scientific model calculator of {_fmt(inp.get('variables'))} variables, {_fmt(inp.get('equations'))} equations, and {_fmt(inp.get('accuracy_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The model terms are {_fmt(inp.get('variables'))} times {_fmt(inp.get('equations'))}, which is {_fmt(res['model_terms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The model terms are {_fmt(inp.get('variables'))} times {_fmt(inp.get('equations'))}, which is {_fmt(res['model_terms'])}." , f"The correct equations are {_fmt(inp.get('equations'))} times {_fmt(inp.get('accuracy_pct'))} over one hundred, which is {_fmt(res['correct'])}." , f"The incorrect equations are {_fmt(inp.get('equations'))} minus {_fmt(res['correct'])}, which is {_fmt(res['incorrect'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the correct plus the incorrect is {_fmt(_r5(res['correct'] + res['incorrect']))}, which is the equations." 
def alt_agrees(inp, res):
    return abs(res["correct"] + res["incorrect"] - res["equations"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"model terms {_fmt(res['model_terms'])}", f"correct equations {_fmt(res['correct'])}", f"incorrect equations {_fmt(res['incorrect'])}", f"variables per equation share {_fmt(res['variables_per_equation_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        variables = rng.randrange(1, 1001)
        equations = rng.randrange(1, 10001)
        accuracy_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"variables": variables, "equations": equations, "accuracy_pct": accuracy_pct})
        if "error" not in res and res["model_terms"] > 1000.0:
            over += 1
    return f'100 seeded universal scientific model calculators: {over} with model terms over 1000 and {100 - over} at or under it.'

inputs = {'variables': 10, 'equations': 100, 'accuracy_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

