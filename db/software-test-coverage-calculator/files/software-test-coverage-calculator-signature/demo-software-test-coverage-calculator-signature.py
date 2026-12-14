"""Demo program for the Software Test Coverage Calculator Database (software-test-coverage-calculator-signature).
Run: python3 demo-software-test-coverage-calculator-signature.py
The calculator computes from the numbers given.
"""
# software-test-coverage-calculator-signature record 1: What A Software Test Coverage Calculator Is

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
    total_lines = inp.get("total_lines")
    covered_lines = inp.get("covered_lines")
    tests = inp.get("tests")
    if not _is_whole(total_lines) or total_lines < 1 or total_lines > 10000000:
        return {"error": "The total lines must be a whole number from one to ten million."}
    if not _is_whole(covered_lines) or covered_lines < 0 or covered_lines > 10000000:
        return {"error": "The covered lines must be a whole number from zero to ten million."}
    if not _is_whole(tests) or tests < 1 or tests > 1000000:
        return {"error": "The tests must be a whole number from one to one million."}
    if covered_lines > total_lines:
        return {"error": "The covered lines must not exceed the total lines."}
    coverage_pct = _r5(covered_lines / total_lines * 100)
    uncovered_lines = total_lines - covered_lines
    lines_per_test = _r5(total_lines / tests)
    coverage_per_test = _r5(coverage_pct / tests)
    return {"total_lines": int(total_lines), "covered_lines": int(covered_lines), "tests": int(tests), "coverage_pct": coverage_pct, "uncovered_lines": uncovered_lines, "lines_per_test": lines_per_test, "coverage_per_test": coverage_per_test}
def _inputs_phrase(inp):
    return f"a program of {_fmt(inp.get('total_lines'))} lines with {_fmt(inp.get('covered_lines'))} covered lines and {_fmt(inp.get('tests'))} tests" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The coverage is {_fmt(inp.get('covered_lines'))} over {_fmt(inp.get('total_lines'))} times one hundred, which is {_fmt(res['coverage_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The coverage is the covered lines over the total lines, times one hundred, which is {_fmt(res['coverage_pct'])}." , f"The uncovered lines is the total lines minus the covered lines, which is {_fmt(res['uncovered_lines'])}." , f"The lines per test is the total lines over the tests, which is {_fmt(res['lines_per_test'])}." ]
def alt_line(inp, res):
    return f"Check the lines the other way: the uncovered lines plus the covered lines is {_fmt(_r5(res['uncovered_lines'] + res['covered_lines']))}, which is the total lines." 
def alt_agrees(inp, res):
    return abs(_r5(res["uncovered_lines"] + res["covered_lines"]) - res["total_lines"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"coverage {_fmt(res['coverage_pct'])}", f"uncovered lines {_fmt(res['uncovered_lines'])}", f"lines per test {_fmt(res['lines_per_test'])}", f"coverage per test {_fmt(res['coverage_per_test'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "total_lines": rng.randrange(1, 10000001),
        "covered_lines": rng.randrange(0, 10000001),
        "tests": rng.randrange(1, 1000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["coverage_pct"] > 80:
            over += 1
    return f'100 seeded software test coverage calculators: {over} with coverage over eighty percent and {100 - over} at or under it.'

inputs = {'total_lines': 10000, 'covered_lines': 8500, 'tests': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

