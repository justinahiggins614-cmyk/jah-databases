"""Demo program for the Hardware-in-the-Loop Simulation Calculator Database (hardware-in-the-loop-simulation-calculator-signature).
Run: python3 demo-hardware-in-the-loop-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# hardware-in-the-loop-simulation-calculator-signature record 1: What A Hardware-in-the-Loop Simulation Calculator Is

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
    total_tests = inp.get("total_tests")
    if not _is_whole(total_tests) or total_tests < 1 or total_tests > 10000:
        return {"error": "The total tests must be a whole number from one to ten thousand."}
    passed_tests = inp.get("passed_tests")
    if not _is_whole(passed_tests) or passed_tests < 0 or passed_tests > 10000:
        return {"error": "The passed tests must be a whole number from zero to ten thousand."}
    defects_found = inp.get("defects_found")
    if not _is_whole(defects_found) or defects_found < 0 or defects_found > 1000:
        return {"error": "The defects found must be a whole number from zero to one thousand."}
    if passed_tests > total_tests:
        return {"error": "The passed tests must not be more than the total tests."}
    pass_rate_pct = _r5(passed_tests / total_tests * 100)
    failed_tests = _r5(total_tests - passed_tests)
    defect_rate_pct = _r5(defects_found / total_tests * 100)
    defects_per_thousand = _r5(defects_found / total_tests * 1000)
    return {"total_tests": int(total_tests), "passed_tests": int(passed_tests), "defects_found": int(defects_found), "pass_rate_pct": pass_rate_pct, "failed_tests": failed_tests, "defect_rate_pct": defect_rate_pct, "defects_per_thousand": defects_per_thousand}
def _inputs_phrase(inp):
    return f"a hardware run of {_fmt(inp.get('total_tests'))} tests with {_fmt(inp.get('passed_tests'))} passed and {_fmt(inp.get('defects_found'))} defects found" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pass rate is {_fmt(inp.get('passed_tests'))} over {_fmt(inp.get('total_tests'))} times one hundred, which is {_fmt(res['pass_rate_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pass rate is {_fmt(inp.get('passed_tests'))} over {_fmt(inp.get('total_tests'))} times one hundred, which is {_fmt(res['pass_rate_pct'])}." , f"The failed tests are {_fmt(inp.get('total_tests'))} minus {_fmt(inp.get('passed_tests'))}, which is {_fmt(res['failed_tests'])}." , f"The defect rate is {_fmt(inp.get('defects_found'))} over {_fmt(inp.get('total_tests'))} times one hundred, which is {_fmt(res['defect_rate_pct'])}." ]
def alt_line(inp, res):
    return f"Check the pass rate the other way: one hundred minus the failed share is {_fmt(_r5(100 - res['failed_tests'] / res['total_tests'] * 100))}, which is the pass rate." 
def alt_agrees(inp, res):
    return abs(res["pass_rate_pct"] - _r5(100 - res["failed_tests"] / res["total_tests"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pass rate {_fmt(res['pass_rate_pct'])}", f"failed tests {_fmt(res['failed_tests'])}", f"defect rate {_fmt(res['defect_rate_pct'])}", f"defects per thousand {_fmt(res['defects_per_thousand'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'total_tests': 100, 'passed_tests': 96, 'defects_found': 4}
        inp2['total_tests'] = rng.randrange(1, 10000 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['pass_rate_pct'] > 96.0:
            over += 1
    return f'100 seeded hardware-in-the-loop simulation calculators: {over} above the textbook pass rate and {100 - over} at or under it.'

inputs = {'total_tests': 100, 'passed_tests': 96, 'defects_found': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

