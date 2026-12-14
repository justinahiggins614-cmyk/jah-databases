"""Demo program for the Storage Reliability Calculator Database (storage-reliability-calculator-signature).
Run: python3 demo-storage-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# storage-reliability-calculator-signature record 1: What A Storage Reliability Calculator Is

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
    drives = inp.get("drives")
    if not _is_whole(drives) or drives < 1 or drives > 1000:
        return {"error": "The drives must be a whole number from one to one thousand."}
    drives = int(drives)
    annual_failure_pct = inp.get("annual_failure_pct")
    if not _is_num(annual_failure_pct) or annual_failure_pct < 0 or annual_failure_pct > 10:
        return {"error": "The annual failure share must be a number from zero to ten."}
    years = inp.get("years")
    if not _is_num(years) or years < 1 or years > 10:
        return {"error": "The years must be a number from one to ten."}
    failures_per_year = _r5(drives * annual_failure_pct / 100)
    expected_failures = _r5(failures_per_year * years)
    surviving = _r5(drives - expected_failures)
    survival_pct = _r5(100 - annual_failure_pct * years)
    return {"drives": drives, "annual_failure_pct": annual_failure_pct, "years": years, "failures_per_year": failures_per_year, "expected_failures": expected_failures, "surviving": surviving, "survival_pct": survival_pct}
def _inputs_phrase(inp):
    return f"a storage reliability calculator of {_fmt(inp.get('drives'))} drives, {_fmt(inp.get('annual_failure_pct'))} percent, and {_fmt(inp.get('years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The failures per year are {_fmt(inp.get('drives'))} times {_fmt(inp.get('annual_failure_pct'))} over one hundred, which is {_fmt(res['failures_per_year'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The failures per year are {_fmt(inp.get('drives'))} times {_fmt(inp.get('annual_failure_pct'))} over one hundred, which is {_fmt(res['failures_per_year'])}." , f"The expected failures are {_fmt(res['failures_per_year'])} times {_fmt(inp.get('years'))}, which is {_fmt(res['expected_failures'])}." , f"The surviving drives are {_fmt(inp.get('drives'))} minus {_fmt(res['expected_failures'])}, which is {_fmt(res['surviving'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the expected failures plus the surviving drives is {_fmt(_r5(res['expected_failures'] + res['surviving']))}, which is the drives." 
def alt_agrees(inp, res):
    return abs(res["expected_failures"] + res["surviving"] - res["drives"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"failures per year {_fmt(res['failures_per_year'])}", f"expected failures {_fmt(res['expected_failures'])}", f"surviving drives {_fmt(res['surviving'])}", f"survival share {_fmt(res['survival_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        drives = rng.randrange(1, 1001)
        annual_failure_pct = rng.randrange(0, 1001) / 100
        years = rng.randrange(100, 1001) / 100
        res = calc_compute({"drives": drives, "annual_failure_pct": annual_failure_pct, "years": years})
        if "error" not in res and res["failures_per_year"] > 4.0:
            over += 1
    return f'100 seeded storage reliability calculators: {over} with failures per year over 4 and {100 - over} at or under it.'

inputs = {'drives': 100, 'annual_failure_pct': 4, 'years': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

