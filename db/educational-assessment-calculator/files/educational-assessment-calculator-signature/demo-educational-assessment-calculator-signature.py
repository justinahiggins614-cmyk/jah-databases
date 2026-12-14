"""Demo program for the Educational Assessment Calculator Database (educational-assessment-calculator-signature).
Run: python3 demo-educational-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# educational-assessment-calculator-signature record 1: What A Educational Assessment Calculator Is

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
    def _erf(x):
        s = 1 if x >= 0 else -1
        ax = abs(x)
        t = 1 / (1 + 0.3275911 * ax)
        y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * math.exp(-ax * ax)
        return s * y
    def _phi(z):
        return 0.5 * (1 + _erf(z / math.sqrt(2)))
    students = inp.get("students")
    pass_mark = inp.get("pass_mark")
    mean_score = inp.get("mean_score")
    test_sd = inp.get("test_sd")
    if not _is_whole(students) or students < 1 or students > 10000000:
        return {"error": "The students must be a whole number from one to ten million."}
    if not _is_num(pass_mark) or pass_mark < 0 or pass_mark > 100:
        return {"error": "The pass mark must be a number from zero to one hundred."}
    if not _is_num(mean_score) or mean_score < 0 or mean_score > 100:
        return {"error": "The mean score must be a number from zero to one hundred."}
    if not _is_num(test_sd) or test_sd < 0.1 or test_sd > 50:
        return {"error": "The spread must be a number from one tenth to fifty."}
    z_score = _r5((pass_mark - mean_score) / test_sd)
    pass_pct = _r5(100 * (1 - _phi(z_score)))
    expected_passers = _r5(students * pass_pct / 100)
    fail_pct = _r5(100 - pass_pct)
    return {"students": int(students), "pass_mark": pass_mark, "mean_score": mean_score, "test_sd": test_sd, "z_score": z_score, "pass_pct": pass_pct, "expected_passers": expected_passers, "fail_pct": fail_pct}
def _inputs_phrase(inp):
    return f"an assessment of {_fmt(inp.get('students'))} students with a pass mark of {_fmt(inp.get('pass_mark'))}, a mean of {_fmt(inp.get('mean_score'))}, and a spread of {_fmt(inp.get('test_sd'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"Z is {_fmt(inp.get('pass_mark'))} minus {_fmt(inp.get('mean_score'))} over {_fmt(inp.get('test_sd'))}, which is {_fmt(res['z_score'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The z is the pass mark minus the mean over the spread, which is {_fmt(res['z_score'])}." , f"The pass share is one hundred times one minus the normal curve up to z, which is {_fmt(res['pass_pct'])}." , f"The expected passers is the students times the pass share over one hundred, which is {_fmt(res['expected_passers'])}." ]
def alt_line(inp, res):
    return f"Check the shares the other way: the pass share plus the fail share is {_fmt(_r5(res['pass_pct'] + res['fail_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["pass_pct"] + res["fail_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"z {_fmt(res['z_score'])}", f"pass share {_fmt(res['pass_pct'])}", f"expected passers {_fmt(res['expected_passers'])}", f"fail share {_fmt(res['fail_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "students": rng.randrange(1, 10000001),
        "pass_mark": rng.randrange(0, 10001) / 100.0,
        "mean_score": rng.randrange(0, 10001) / 100.0,
        "test_sd": rng.randrange(10, 5001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["pass_pct"] > 50:
            over += 1
    return f'100 seeded educational assessment calculators: {over} with a pass share over fifty percent and {100 - over} at or under it.'

inputs = {'students': 1000, 'pass_mark': 40, 'mean_score': 35, 'test_sd': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

