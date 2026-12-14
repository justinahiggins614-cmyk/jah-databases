"""Demo program for the Human Factors Engineering Analysis Calculator Database (human-factors-engineering-analysis-calculator-signature).
Run: python3 demo-human-factors-engineering-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# human-factors-engineering-analysis-calculator-signature record 1: What A Human Factors Engineering Analysis Calculator Is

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
    tasks = inp.get("tasks")
    err = inp.get("error_rate")
    ops = inp.get("operators")
    if not _is_whole(tasks) or tasks < 10 or tasks > 1000:
        return {"error": "The tasks must be a whole number from ten to one thousand."}
    if not _is_num(err) or err < 0.001 or err > 0.5:
        return {"error": "The error rate must be a number from one thousandth to one half."}
    if not _is_whole(ops) or ops < 1 or ops > 100:
        return {"error": "The operators must be a whole number from one to one hundred."}
    errors = _r5(tasks * err)
    per_op = _r5(errors / ops)
    rel = _r5((1 - err) * 100)
    pct = _r5(err * 100)
    return {"tasks": tasks, "error_rate": err, "operators": ops,
            "expected_errors": errors, "errors_per_operator": per_op,
            "reliability": rel, "error_pct": pct}
def _inputs_phrase(inp):
    return f"a shift of {_fmt(inp.get('tasks'))} tasks with error rate {_fmt(inp.get('error_rate'))} and {_fmt(inp.get('operators'))} operators" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected errors are {_fmt(inp.get('tasks'))} times {_fmt(inp.get('error_rate'))}, which is {_fmt(res['expected_errors'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected errors are {_fmt(inp.get('tasks'))} times {_fmt(inp.get('error_rate'))}, which is {_fmt(res['expected_errors'])}." , f"The errors per operator are {_fmt(res['expected_errors'])} over {_fmt(inp.get('operators'))}, which is {_fmt(res['errors_per_operator'])}." , f"The reliability is one minus {_fmt(inp.get('error_rate'))} times one hundred, which is {_fmt(res['reliability'])}." ]
def alt_line(inp, res):
    return f"Check the expected errors the other way: the errors per operator times the operators is {_fmt(_r5(res['errors_per_operator'] * res['operators']))}, which is close to the expected errors." 
def alt_agrees(inp, res):
    return abs(res["expected_errors"] - res["errors_per_operator"] * res["operators"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected errors {_fmt(res['expected_errors'])}", f"errors per operator {_fmt(res['errors_per_operator'])}", f"reliability {_fmt(res['reliability'])}", f"error percent {_fmt(res['error_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tasks = rng.randrange(10, 1001)
        error_rate = rng.randrange(1, 501) / 1000
        operators = rng.randrange(1, 101)
        inp = {"tasks": tasks, "error_rate": error_rate, "operators": operators}
        res = calc_compute(inp)
        if res["reliability"] > 95:
            over += 1
    return f'100 seeded human factors engineering analysis calculators: {over} over ninety-five percent reliability and {100 - over} at or under ninety-five percent reliability.'

inputs = {'tasks': 200, 'error_rate': 0.02, 'operators': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

