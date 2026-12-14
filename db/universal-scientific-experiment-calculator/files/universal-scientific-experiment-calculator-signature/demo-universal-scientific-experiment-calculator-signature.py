"""Demo program for the Universal Scientific Experiment Calculator Database (universal-scientific-experiment-calculator-signature).
Run: python3 demo-universal-scientific-experiment-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-scientific-experiment-calculator-signature record 1: What A Universal Scientific Experiment Calculator Is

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
    if not _is_whole(experiments) or experiments < 1 or experiments > 10000:
        return {"error": "The experiments must be a whole number from one to ten thousand."}
    experiments = int(experiments)
    trials = inp.get("trials")
    if not _is_whole(trials) or trials < 1 or trials > 100000:
        return {"error": "The trials must be a whole number from one to one hundred thousand."}
    trials = int(trials)
    success_pct = inp.get("success_pct")
    if not _is_num(success_pct) or success_pct < 0 or success_pct > 100:
        return {"error": "The success share must be a number from zero to one hundred."}
    total_trials = _r5(experiments * trials)
    successes = _r5(total_trials * success_pct / 100)
    failures = _r5(total_trials - successes)
    success_per_experiment = _r5(successes / experiments)
    return {"experiments": experiments, "trials": trials, "success_pct": success_pct, "total_trials": total_trials, "successes": successes, "failures": failures, "success_per_experiment": success_per_experiment}
def _inputs_phrase(inp):
    return f"a universal scientific experiment calculator of {_fmt(inp.get('experiments'))} experiments, {_fmt(inp.get('trials'))} trials, and {_fmt(inp.get('success_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total trials are {_fmt(inp.get('experiments'))} times {_fmt(inp.get('trials'))}, which is {_fmt(res['total_trials'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total trials are {_fmt(inp.get('experiments'))} times {_fmt(inp.get('trials'))}, which is {_fmt(res['total_trials'])}." , f"The successes are {_fmt(res['total_trials'])} times {_fmt(inp.get('success_pct'))} over one hundred, which is {_fmt(res['successes'])}." , f"The failures are {_fmt(res['total_trials'])} minus {_fmt(res['successes'])}, which is {_fmt(res['failures'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the successes plus the failures is {_fmt(_r5(res['successes'] + res['failures']))}, which is the total trials." 
def alt_agrees(inp, res):
    return abs(res["successes"] + res["failures"] - res["total_trials"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total trials {_fmt(res['total_trials'])}", f"successes {_fmt(res['successes'])}", f"failures {_fmt(res['failures'])}", f"successes per experiment {_fmt(res['success_per_experiment'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        experiments = rng.randrange(1, 10001)
        trials = rng.randrange(1, 100001)
        success_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"experiments": experiments, "trials": trials, "success_pct": success_pct})
        if "error" not in res and res["total_trials"] > 1000.0:
            over += 1
    return f'100 seeded universal scientific experiment calculators: {over} with total trials over 1000 and {100 - over} at or under it.'

inputs = {'experiments': 10, 'trials': 100, 'success_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

