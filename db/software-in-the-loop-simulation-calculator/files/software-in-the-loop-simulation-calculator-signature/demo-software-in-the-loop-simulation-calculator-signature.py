"""Demo program for the Software-in-the-Loop Simulation Calculator Database (software-in-the-loop-simulation-calculator-signature).
Run: python3 demo-software-in-the-loop-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# software-in-the-loop-simulation-calculator-signature record 1: What A Software-in-the-Loop Simulation Calculator Is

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
    total_cases = inp.get("total_cases")
    if not _is_whole(total_cases) or total_cases < 1 or total_cases > 10000:
        return {"error": "The total cases must be a whole number from one to ten thousand."}
    passed_cases = inp.get("passed_cases")
    if not _is_whole(passed_cases) or passed_cases < 0 or passed_cases > 10000:
        return {"error": "The passed cases must be a whole number from zero to ten thousand."}
    execution_time_s = inp.get("execution_time_s")
    if not _is_num(execution_time_s) or execution_time_s < 0.1 or execution_time_s > 10000:
        return {"error": "The execution time in seconds must be a number from one tenth to ten thousand."}
    if passed_cases > total_cases:
        return {"error": "The passed cases must not be more than the total cases."}
    pass_rate_pct = _r5(passed_cases / total_cases * 100)
    failed_cases = _r5(total_cases - passed_cases)
    avg_time_per_case = _r5(execution_time_s / total_cases)
    cases_per_second = _r5(total_cases / execution_time_s)
    return {"total_cases": int(total_cases), "passed_cases": int(passed_cases), "execution_time_s": execution_time_s, "pass_rate_pct": pass_rate_pct, "failed_cases": failed_cases, "avg_time_per_case": avg_time_per_case, "cases_per_second": cases_per_second}
def _inputs_phrase(inp):
    return f"a software run of {_fmt(inp.get('total_cases'))} cases with {_fmt(inp.get('passed_cases'))} passed in {_fmt(inp.get('execution_time_s'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pass rate is {_fmt(inp.get('passed_cases'))} over {_fmt(inp.get('total_cases'))} times one hundred, which is {_fmt(res['pass_rate_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pass rate is {_fmt(inp.get('passed_cases'))} over {_fmt(inp.get('total_cases'))} times one hundred, which is {_fmt(res['pass_rate_pct'])}." , f"The failed cases are {_fmt(inp.get('total_cases'))} minus {_fmt(inp.get('passed_cases'))}, which is {_fmt(res['failed_cases'])}." , f"The average time per case is {_fmt(inp.get('execution_time_s'))} over {_fmt(inp.get('total_cases'))}, which is {_fmt(res['avg_time_per_case'])}." ]
def alt_line(inp, res):
    return f"Check the cases per second the other way: one over the average time per case is {_fmt(_r5(1 / res['avg_time_per_case']))}, which is the cases per second." 
def alt_agrees(inp, res):
    return abs(res["cases_per_second"] - _r5(1 / res["avg_time_per_case"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pass rate {_fmt(res['pass_rate_pct'])}", f"failed cases {_fmt(res['failed_cases'])}", f"average time per case {_fmt(res['avg_time_per_case'])}", f"cases per second {_fmt(res['cases_per_second'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'total_cases': 200, 'passed_cases': 190, 'execution_time_s': 40}
        inp2['total_cases'] = rng.randrange(1, 10000 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['pass_rate_pct'] > 95.0:
            over += 1
    return f'100 seeded software-in-the-loop simulation calculators: {over} above the textbook pass rate and {100 - over} at or under it.'

inputs = {'total_cases': 200, 'passed_cases': 190, 'execution_time_s': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

