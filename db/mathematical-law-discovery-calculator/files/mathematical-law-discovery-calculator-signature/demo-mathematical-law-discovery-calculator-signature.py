"""Demo program for the Mathematical Law Discovery Calculator Database (mathematical-law-discovery-calculator-signature).
Run: python3 demo-mathematical-law-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-law-discovery-calculator-signature record 1: What A Mathematical Law Discovery Calculator Is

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
    experiments = inp.get("experiments")
    laws = inp.get("laws")
    variables = inp.get("variables")
    constants = inp.get("constants")
    if not _is_whole(experiments) or experiments < 1 or experiments > 100000:
        return {"error": "The experiment count must be a whole number from one to one hundred thousand."}
    if not _is_whole(laws) or laws < 0 or laws > 10000:
        return {"error": "The law count must be a whole number from zero to ten thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 1000:
        return {"error": "The variable count must be a whole number from one to one thousand."}
    if not _is_whole(constants) or constants < 0 or constants > 10000:
        return {"error": "The constant count must be a whole number from zero to ten thousand."}
    laws_per_experiment = _r5(inp.get("laws") / inp.get("experiments") if inp.get("experiments") > 0 else 0)
    variables_per_law = _r5(inp.get("variables") / inp.get("laws") if inp.get("laws") > 0 else 0)
    constants_per_law = _r5(inp.get("constants") / inp.get("laws") if inp.get("laws") > 0 else 0)
    total_variables = _r5(inp.get("variables") * inp.get("laws"))
    return {"experiments": experiments, "laws": laws, "variables": variables, "constants": constants, "laws_per_experiment": laws_per_experiment, "variables_per_law": variables_per_law, "constants_per_law": constants_per_law, "total_variables": total_variables}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('experiments'))}, {_fmt(inp.get('laws'))}, {_fmt(inp.get('variables'))}, and {_fmt(inp.get('constants'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The laws per experiment is {_fmt(res['laws_per_experiment'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The laws per experiment are the laws over the experiments, which is {_fmt(res['laws_per_experiment'])}." , f"The variables per law are the variables over the laws, which is {_fmt(res['variables_per_law'])}." , f"The constants per law are the constants over the laws, which is {_fmt(res['constants_per_law'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the laws per experiment times the experiments gives {_fmt(_r5(res['laws_per_experiment'] * (inp.get('experiments'))))} which is the law count." 
def alt_agrees(inp, res):
    return abs(_r5(res['laws_per_experiment'] * (inp.get('experiments'))) - (inp.get('laws'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"laws per experiment {_fmt(res['laws_per_experiment'])}", f"variables per law {_fmt(res['variables_per_law'])}", f"constants per law {_fmt(res['constants_per_law'])}", f"total variables {_fmt(res['total_variables'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'experiments': rng.randrange(1, 100001), 'laws': rng.randrange(0, 10001), 'variables': rng.randrange(1, 1001), 'constants': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["laws_per_experiment"] > 0.01:
            over += 1
    return f'100 seeded sets: {over} have a laws per experiment above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'experiments': 1000, 'laws': 10, 'variables': 30, 'constants': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

