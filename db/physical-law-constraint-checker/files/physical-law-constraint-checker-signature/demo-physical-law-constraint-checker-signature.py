"""Demo program for the Physical Law Constraint Checker Database (physical-law-constraint-checker-signature).
Run: python3 demo-physical-law-constraint-checker-signature.py
The calculator computes from the numbers given.
"""
# physical-law-constraint-checker-signature record 1: What A Physical Law Constraint Checker Is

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
    law = inp.get("laws")
    tst = inp.get("tests")
    pas = inp.get("passes")
    if not _is_whole(law) or law < 5 or law > 100:
        return {"error": "The laws must be a whole number from five to one hundred."}
    if not _is_whole(tst) or tst < 100 or tst > 10000:
        return {"error": "The tests must be a whole number from one hundred to ten thousand."}
    if not _is_whole(pas) or pas < 0 or pas > 100:
        return {"error": "The passes must be a whole number from zero to one hundred."}
    per_law = _r5(tst / law)
    rate = _r5(pas / tst * 100)
    total = law * tst
    fails = tst - pas
    return {"laws": law, "tests": tst, "passes": pas,
            "tests_per_law": per_law, "pass_rate_pct": rate,
            "total_checks": total, "fails": fails}
def _inputs_phrase(inp):
    return f"a check of {_fmt(inp.get('laws'))} laws with {_fmt(inp.get('tests'))} tests and {_fmt(inp.get('passes'))} passes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tests per law are {_fmt(inp.get('tests'))} over {_fmt(inp.get('laws'))}, which is {_fmt(res['tests_per_law'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tests per law are {_fmt(inp.get('tests'))} over {_fmt(inp.get('laws'))}, which is {_fmt(res['tests_per_law'])}." , f"The pass rate is {_fmt(inp.get('passes'))} over {_fmt(inp.get('tests'))} times one hundred, which is {_fmt(res['pass_rate_pct'])}." , f"The fails are {_fmt(inp.get('tests'))} minus {_fmt(inp.get('passes'))}, which is {_fmt(res['fails'])}." ]
def alt_line(inp, res):
    return f"Check the tests the other way: the tests per law times the laws are {_fmt(_r5(res['tests_per_law'] * res['laws']))}, which is the tests." 
def alt_agrees(inp, res):
    return abs(res["tests"] - res["tests_per_law"] * res["laws"]) <= 0.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tests per law {_fmt(res['tests_per_law'])}", f"pass rate {_fmt(res['pass_rate_pct'])}", f"total checks {_fmt(res['total_checks'])}", f"fails {_fmt(res['fails'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"laws": rng.randrange(5, 101), "tests": rng.randrange(100, 10001), "passes": rng.randrange(0, 101)}
        res = calc_compute(inp)
        if res["total_checks"] > 10000:
            over += 1
    return f'100 seeded physical law constraint checkers: {over} over ten thousand checks in total and {100 - over} at or under ten thousand checks in total.'

inputs = {'laws': 10, 'tests': 1000, 'passes': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

