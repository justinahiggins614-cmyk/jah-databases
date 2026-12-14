"""Demo program for the Forensic Statistics Calculator Database (forensic-statistics-calculator-signature).
Run: python3 demo-forensic-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# forensic-statistics-calculator-signature record 1: What A Forensic Statistics Calculator Is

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
    samples = inp.get("samples")
    if not _is_whole(samples) or samples < 1 or samples > 100000:
        return {"error": "The samples must be a whole number from one to one hundred thousand."}
    samples = int(samples)
    match_pct = inp.get("match_pct")
    if not _is_num(match_pct) or match_pct < 0 or match_pct > 100:
        return {"error": "The match share must be a number from zero to one hundred."}
    tests = inp.get("tests")
    if not _is_whole(tests) or tests < 1 or tests > 1000:
        return {"error": "The tests must be a whole number from one to one thousand."}
    tests = int(tests)
    matched = _r5(samples * match_pct / 100)
    unmatched = _r5(samples - matched)
    tests_total = _r5(samples * tests)
    matches_per_test = _r5(matched / tests)
    return {"samples": samples, "match_pct": match_pct, "tests": tests, "matched": matched, "unmatched": unmatched, "tests_total": tests_total, "matches_per_test": matches_per_test}
def _inputs_phrase(inp):
    return f"a forensic statistics calculator of {_fmt(inp.get('samples'))} samples, {_fmt(inp.get('match_pct'))} percent, and {_fmt(inp.get('tests'))} tests"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The matched samples are {_fmt(inp.get('samples'))} times {_fmt(inp.get('match_pct'))} over one hundred, which is {_fmt(res['matched'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The matched samples are {_fmt(inp.get('samples'))} times {_fmt(inp.get('match_pct'))} over one hundred, which is {_fmt(res['matched'])}." , f"The unmatched samples are {_fmt(inp.get('samples'))} minus {_fmt(res['matched'])}, which is {_fmt(res['unmatched'])}." , f"The total tests are {_fmt(inp.get('samples'))} times {_fmt(inp.get('tests'))}, which is {_fmt(res['tests_total'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the matched plus the unmatched is {_fmt(_r5(res['matched'] + res['unmatched']))}, which is the samples." 
def alt_agrees(inp, res):
    return abs(res["matched"] + res["unmatched"] - res["samples"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"matched samples {_fmt(res['matched'])}", f"unmatched samples {_fmt(res['unmatched'])}", f"total tests {_fmt(res['tests_total'])}", f"matches per test {_fmt(res['matches_per_test'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        samples = rng.randrange(1, 100001)
        match_pct = rng.randrange(0, 10001) / 100
        tests = rng.randrange(1, 1001)
        res = calc_compute({"samples": samples, "match_pct": match_pct, "tests": tests})
        if "error" not in res and res["matched"] > 400.0:
            over += 1
    return f'100 seeded forensic statistics calculators: {over} with matched samples over 400 and {100 - over} at or under it.'

inputs = {'samples': 1000, 'match_pct': 40, 'tests': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

