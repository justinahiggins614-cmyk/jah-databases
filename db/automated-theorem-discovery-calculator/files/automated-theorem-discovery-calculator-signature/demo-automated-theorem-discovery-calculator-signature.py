"""Demo program for the Automated Theorem Discovery Calculator Database (automated-theorem-discovery-calculator-signature).
Run: python3 demo-automated-theorem-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# automated-theorem-discovery-calculator-signature record 1: What An Automated Theorem Discovery Calculator Is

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
    tests = inp.get("tests")
    proved = inp.get("proved")
    if not _is_whole(conjectures) or conjectures < 1 or conjectures > 10000:
        return {"error": "The conjectures must be a whole number from one to ten thousand."}
    if not _is_whole(tests) or tests < 1 or tests > 100000:
        return {"error": "The tests must be a whole number from one to one hundred thousand."}
    if not _is_whole(proved) or proved < 0 or proved > 10000:
        return {"error": "The proved must be a whole number from zero to ten thousand."}
    test_rate = _r5(tests / conjectures)
    proof_rate = _r5(proved / conjectures * 100)
    failed = _r5(conjectures - proved)
    discoveries = _r5(proved * tests / conjectures)
    return {"conjectures": int(conjectures), "tests": int(tests), "proved": int(proved), "test_rate": test_rate, "proof_rate": proof_rate, "failed": failed, "discoveries": discoveries}
def _inputs_phrase(inp):
    return f"An automated theorem discovery calculator with conjectures {_fmt(inp.get('conjectures'))}, tests {_fmt(inp.get('tests'))}, proved {_fmt(inp.get('proved'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The test rate is {_fmt(inp.get('tests'))} over {_fmt(inp.get('conjectures'))}, which is {_fmt(res['test_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The test rate is {_fmt(inp.get('tests'))} over {_fmt(inp.get('conjectures'))}, which is {_fmt(res['test_rate'])}.", f"The proof rate is {_fmt(inp.get('proved'))} over {_fmt(inp.get('conjectures'))} times one hundred, which is {_fmt(res['proof_rate'])}.", f"The failed are {_fmt(inp.get('conjectures'))} minus {_fmt(inp.get('proved'))}, which is {_fmt(res['failed'])}."]
def alt_line(inp, res):
    return f"Check the test rate the other way: the tests over the conjectures is {_fmt(_r5(res['tests'] / res['conjectures']))}, which is the test rate."
def alt_agrees(inp, res):
    return abs(res['test_rate'] - (res['tests'] / res['conjectures'])) <= 0.00001 * max(1, abs(res['test_rate']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"test rate {_fmt(res['test_rate'])}", f"proof rate {_fmt(res['proof_rate'])}", f"failed {_fmt(res['failed'])}", f"discoveries {_fmt(res['discoveries'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"conjectures": rng.randrange(1, 10001), "tests": rng.randrange(1, 100001), "proved": rng.randrange(0, 10001)}
        res = calc_compute(inp)
        if "error" not in res and res['test_rate'] > 10:
            over += 1
    return f'100 seeded automated theorem discovery calculators: {over} with test rate over 10 and {100 - over} at or under it.'

inputs = {'conjectures': 500, 'tests': 5000, 'proved': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

