"""Demo program for the Technology Readiness Assessment Calculator Database (technology-readiness-assessment-calculator-signature).
Run: python3 demo-technology-readiness-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# technology-readiness-assessment-calculator-signature record 1: What A Technology Readiness Assessment Calculator Is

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
    trl = inp.get("trl")
    tests = inp.get("tests")
    passed = inp.get("passed")
    if not _is_whole(trl) or trl < 1 or trl > 9:
        return {"error": "The readiness level must be a whole number from one to nine."}
    if not _is_whole(tests) or tests < 0 or tests > 500:
        return {"error": "The tests must be a whole number from zero to five hundred."}
    if not _is_whole(passed) or passed < 0 or passed > tests:
        return {"error": "The passed must be a whole number from zero to the tests."}
    readiness = _r5(trl / 9 * 100)
    pass_rate = _r5(passed / tests * 100) if tests > 0 else 0.0
    tpl = _r5(tests / trl)
    combined = _r5(readiness * pass_rate / 100)
    return {"trl": trl, "tests": tests, "passed": passed,
            "readiness_pct": readiness, "pass_rate": pass_rate,
            "tests_per_level": tpl, "combined_score": combined}
def _inputs_phrase(inp):
    return f"a technology at readiness level {_fmt(inp.get('trl'))} with {_fmt(inp.get('passed'))} passed tests out of {_fmt(inp.get('tests'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The readiness is {_fmt(inp.get('trl'))} over nine times one hundred, which is {_fmt(res['readiness_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The readiness is {_fmt(inp.get('trl'))} over nine times one hundred, which is {_fmt(res['readiness_pct'])}." , f"The pass rate is {_fmt(inp.get('passed'))} over {_fmt(inp.get('tests'))} times one hundred, which is {_fmt(res['pass_rate'])}." , f"The tests per level are {_fmt(inp.get('tests'))} over {_fmt(inp.get('trl'))}, which is {_fmt(res['tests_per_level'])}." ]
def alt_line(inp, res):
    return f"Check the combined score the other way: the readiness times the pass rate over one hundred is {_fmt(_r5(res['readiness_pct'] * res['pass_rate'] / 100))}, which is the combined score." 
def alt_agrees(inp, res):
    return abs(res["combined_score"] - res["readiness_pct"] * res["pass_rate"] / 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"readiness percent {_fmt(res['readiness_pct'])}", f"pass rate {_fmt(res['pass_rate'])}", f"tests per level {_fmt(res['tests_per_level'])}", f"combined score {_fmt(res['combined_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        trl = rng.randrange(1, 10)
        tests = rng.randrange(0, 501)
        passed = rng.randrange(0, tests + 1)
        inp = {"trl": trl, "tests": tests, "passed": passed}
        res = calc_compute(inp)
        if res["combined_score"] > 50:
            over += 1
    return f'100 seeded technology readiness assessment calculators: {over} over fifty in combined score and {100 - over} at or under fifty in combined score.'

inputs = {'trl': 4, 'tests': 120, 'passed': 96}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

