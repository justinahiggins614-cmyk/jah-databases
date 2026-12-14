"""Demo program for the Universal Technology Testing Engine Database (universal-technology-testing-engine-signature).
Run: python3 demo-universal-technology-testing-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-technology-testing-engine-signature record 1: What A Universal Technology Testing Engine Is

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
    tst = inp.get("tests")
    cas = inp.get("cases")
    fai = inp.get("failures")
    if not _is_whole(tst) or tst < 10 or tst > 1000:
        return {"error": "The tests must be a whole number from ten to one thousand."}
    if not _is_whole(cas) or cas < 100 or cas > 10000:
        return {"error": "The cases must be a whole number from one hundred to ten thousand."}
    if not _is_whole(fai) or fai < 0 or fai > 100:
        return {"error": "The failures must be a whole number from zero to one hundred."}
    per_test = _r5(cas / tst)
    passes = cas - fai
    pass_rate = _r5(passes / cas * 100)
    total = tst * cas
    fail_rate = _r5(fai / cas * 100)
    return {"tests": tst, "cases": cas, "failures": fai,
            "cases_per_test": per_test, "pass_rate_pct": pass_rate,
            "total_checks": total, "failure_rate_pct": fail_rate}
def _inputs_phrase(inp):
    return f"a test run of {_fmt(inp.get('tests'))} tests with {_fmt(inp.get('cases'))} cases and {_fmt(inp.get('failures'))} failures" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cases per test are {_fmt(inp.get('cases'))} over {_fmt(inp.get('tests'))}, which is {_fmt(res['cases_per_test'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cases per test are {_fmt(inp.get('cases'))} over {_fmt(inp.get('tests'))}, which is {_fmt(res['cases_per_test'])}." , f"The passes are {_fmt(inp.get('cases'))} minus {_fmt(inp.get('failures'))}, which is {_fmt(inp.get('cases') - inp.get('failures'))}." , f"The total checks are {_fmt(inp.get('tests'))} times {_fmt(inp.get('cases'))}, which is {_fmt(res['total_checks'])}." ]
def alt_line(inp, res):
    return f"Check the cases the other way: the cases per test times the tests are {_fmt(_r5(res['cases_per_test'] * res['tests']))}, which is the cases." 
def alt_agrees(inp, res):
    return abs(res["cases"] - res["cases_per_test"] * res["tests"]) <= 5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cases per test {_fmt(res['cases_per_test'])}", f"pass rate {_fmt(res['pass_rate_pct'])}", f"total checks {_fmt(res['total_checks'])}", f"failure rate {_fmt(res['failure_rate_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"tests": rng.randrange(10, 1001), "cases": rng.randrange(100, 10001), "failures": rng.randrange(0, 101)}
        res = calc_compute(inp)
        if res["total_checks"] > 10000:
            over += 1
    return f'100 seeded universal technology testing engines: {over} over ten thousand checks in total and {100 - over} at or under ten thousand checks in total.'

inputs = {'tests': 100, 'cases': 1000, 'failures': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

