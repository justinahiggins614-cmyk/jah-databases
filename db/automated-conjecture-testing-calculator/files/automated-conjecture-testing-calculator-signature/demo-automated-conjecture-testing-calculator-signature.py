"""Demo program for the Automated Conjecture Testing Calculator Database (automated-conjecture-testing-calculator-signature).
Run: python3 demo-automated-conjecture-testing-calculator-signature.py
The calculator computes from the numbers given.
"""
# automated-conjecture-testing-calculator-signature record 1: What An Automated Conjecture Testing Calculator Is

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
    conjectures = inp.get("conjectures")
    cases = inp.get("cases")
    passed = inp.get("passed")
    if not _is_whole(conjectures) or conjectures < 1 or conjectures > 10000:
        return {"error": "The conjectures must be a whole number from one to ten thousand."}
    if not _is_whole(cases) or cases < 1 or cases > 100000:
        return {"error": "The cases must be a whole number from one to one hundred thousand."}
    if not _is_whole(passed) or passed < 0 or passed > 100000:
        return {"error": "The passed must be a whole number from zero to one hundred thousand."}
    pass_rate = _r5(passed / cases * 100)
    cases_per_conj = _r5(cases / conjectures)
    failed = _r5(cases - passed)
    score = _r5(conjectures * passed / cases)
    return {"conjectures": int(conjectures), "cases": int(cases), "passed": int(passed), "pass_rate": pass_rate, "cases_per_conj": cases_per_conj, "failed": failed, "score": score}
def _inputs_phrase(inp):
    return f"An automated conjecture testing calculator with conjectures {_fmt(inp.get('conjectures'))}, cases {_fmt(inp.get('cases'))}, passed {_fmt(inp.get('passed'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pass rate is {_fmt(inp.get('passed'))} over {_fmt(inp.get('cases'))} times one hundred, which is {_fmt(res['pass_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pass rate is {_fmt(inp.get('passed'))} over {_fmt(inp.get('cases'))} times one hundred, which is {_fmt(res['pass_rate'])}.", f"The cases per conjecture are {_fmt(inp.get('cases'))} over {_fmt(inp.get('conjectures'))}, which is {_fmt(res['cases_per_conj'])}.", f"The failed are {_fmt(inp.get('cases'))} minus {_fmt(inp.get('passed'))}, which is {_fmt(res['failed'])}."]
def alt_line(inp, res):
    return f"Check the pass rate the other way: the passed over the cases times one hundred is {_fmt(_r5(res['passed'] / res['cases'] * 100))}, which is the pass rate."
def alt_agrees(inp, res):
    return abs(res['pass_rate'] - (res['passed'] / res['cases'] * 100)) <= 0.00001 * max(1, abs(res['pass_rate']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pass rate {_fmt(res['pass_rate'])}", f"cases per conjecture {_fmt(res['cases_per_conj'])}", f"failed {_fmt(res['failed'])}", f"score {_fmt(res['score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"conjectures": rng.randrange(1, 10001), "cases": rng.randrange(1, 100001), "passed": rng.randrange(0, 100001)}
        res = calc_compute(inp)
        if "error" not in res and res['pass_rate'] > 80:
            over += 1
    return f'100 seeded automated conjecture testing calculators: {over} with pass rate over 80 and {100 - over} at or under it.'

inputs = {'conjectures': 300, 'cases': 3000, 'passed': 2700}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

