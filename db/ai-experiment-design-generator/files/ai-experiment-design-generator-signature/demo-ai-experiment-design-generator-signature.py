"""Demo program for the AI Experiment Design Generator Database (ai-experiment-design-generator-signature).
Run: python3 demo-ai-experiment-design-generator-signature.py
The calculator computes from the numbers given.
"""
# ai-experiment-design-generator-signature record 1: What An AI Experiment Design Generator Is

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
    variables = inp.get("variables")
    trials = inp.get("trials")
    designs = inp.get("designs")
    if not _is_whole(experiments) or experiments < 2 or experiments > 1000:
        return {"error": "The experiment count must be a whole number from two to one thousand."}
    if not _is_whole(variables) or variables < 2 or variables > 100:
        return {"error": "The variable count must be a whole number from two to one hundred."}
    if not _is_whole(trials) or trials < 2 or trials > 100000:
        return {"error": "The trial count must be a whole number from two to one hundred thousand."}
    if not _is_whole(designs) or designs < 2 or designs > 1000:
        return {"error": "The design count must be a whole number from two to one thousand."}
    trials_per_experiment = _r5(inp.get("trials") / inp.get("experiments") if inp.get("experiments") > 0 else 0)
    variables_per_design = _r5(inp.get("variables") / inp.get("designs") if inp.get("designs") > 0 else 0)
    designs_per_experiment = _r5(inp.get("designs") / inp.get("experiments") if inp.get("experiments") > 0 else 0)
    total_runs = _r5(inp.get("trials") + inp.get("designs"))
    return {"experiments": experiments, "variables": variables, "trials": trials, "designs": designs, "trials_per_experiment": trials_per_experiment, "variables_per_design": variables_per_design, "designs_per_experiment": designs_per_experiment, "total_runs": total_runs}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('experiments'))}, {_fmt(inp.get('variables'))}, {_fmt(inp.get('trials'))}, and {_fmt(inp.get('designs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The trials per experiment is {_fmt(res['trials_per_experiment'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The trials per experiment are the trials over the experiments, which is {_fmt(res['trials_per_experiment'])}." , f"The variables per design are the variables over the designs, which is {_fmt(res['variables_per_design'])}." , f"The designs per experiment are the designs over the experiments, which is {_fmt(res['designs_per_experiment'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the trials per experiment times the experiments gives {_fmt(_r5(res['trials_per_experiment'] * (inp.get('experiments'))))} which is the trial count." 
def alt_agrees(inp, res):
    return abs(_r5(res['trials_per_experiment'] * (inp.get('experiments'))) - (inp.get('trials'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"trials per experiment {_fmt(res['trials_per_experiment'])}", f"variables per design {_fmt(res['variables_per_design'])}", f"designs per experiment {_fmt(res['designs_per_experiment'])}", f"total runs {_fmt(res['total_runs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'experiments': rng.randrange(2, 1001), 'variables': rng.randrange(2, 101), 'trials': rng.randrange(2, 100001), 'designs': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["trials_per_experiment"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a trials per experiment above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'experiments': 10, 'variables': 20, 'trials': 200, 'designs': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

