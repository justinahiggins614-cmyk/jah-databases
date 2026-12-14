"""Demo program for the Mission Assurance Calculator Database (mission-assurance-calculator-signature).
Run: python3 demo-mission-assurance-calculator-signature.py
The calculator computes from the numbers given.
"""
# mission-assurance-calculator-signature record 1: What A Mission Assurance Calculator Is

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
    subs = inp.get("subsystems")
    passed = inp.get("tests_passed")
    tot = inp.get("total_tests")
    fr = inp.get("failure_rate")
    for k, val, lo, hi in (("subsystems", subs, 1, 100), ("tests passed", passed, 0, 10000), ("total tests", tot, 1, 10000), ("failure rate", fr, 0.001, 1)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    passr = _r5(passed / tot * 100)
    rel = _r5(math.pow(1 - fr, subs))
    risk = _r5(1 - rel)
    assur = _r5(passr * rel / 100)
    return {"subsystems": subs, "tests_passed": passed, "total_tests": tot, "failure_rate": fr,
            "pass_rate": passr, "reliability": rel, "risk": risk, "assurance_score": assur}
def _inputs_phrase(inp):
    return f"pieces {_fmt(inp.get('subsystems'))}, passed {_fmt(inp.get('tests_passed'))}, total {_fmt(inp.get('total_tests'))}, and failure {_fmt(inp.get('failure_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pass rate is the passed over the total times one hundred, which is {_fmt(res['pass_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pass rate is the passed over the total times one hundred, which is {_fmt(res['pass_rate'])}." , f"The hold is one less the failure rate to the pieces, which is {_fmt(res['reliability'])}." , f"The risk is one less the hold, which is {_fmt(res['risk'])}." ]
def alt_line(inp, res):
    return f"Check the risk the other way: one less the hold is {_fmt(res['risk'])}." 
def alt_agrees(inp, res):
    return abs(_r5(1 - res["reliability"]) - res["risk"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pass rate {_fmt(res['pass_rate'])}", f"hold {_fmt(res['reliability'])}", f"risk {_fmt(res['risk'])}", f"assurance {_fmt(res['assurance_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        passed = rng.randrange(0, 10001)
        tot = rng.randrange(1, 10001)
        if tot > 0 and passed / tot * 100 > 80:
            over += 1
    return f'100 seeded missions: {over} pass more than eighty in a hundred tests and {100 - over} pass eighty or less.'

inputs = {'subsystems': 10, 'tests_passed': 90, 'total_tests': 100, 'failure_rate': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

