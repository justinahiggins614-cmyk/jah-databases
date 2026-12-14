"""Demo program for the Color Pigment Analysis Calculator Database (color-pigment-analysis-calculator-signature).
Run: python3 demo-color-pigment-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# color-pigment-analysis-calculator-signature record 1: What A Color Pigment Analysis Calculator Is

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
    if not _is_whole(samples) or samples < 1 or samples > 10000:
        return {"error": "The samples must be a whole number from one to ten thousand."}
    pigments = inp.get("pigments")
    if not _is_whole(pigments) or pigments < 1 or pigments > 1000:
        return {"error": "The pigments must be a whole number from one to one thousand."}
    tests = inp.get("tests")
    if not _is_whole(tests) or tests < 1 or tests > 100000:
        return {"error": "The tests must be a whole number from one to one hundred thousand."}
    tps = _r5(tests / samples)
    pps = _r5(pigments / samples)
    tpp = _r5(tests / pigments)
    spp = _r5(samples / pigments)
    return {"samples": int(samples), "pigments": int(pigments), "tests": int(tests), "tests_per_sample": tps, "pigments_per_sample": pps, "tests_per_pigment": tpp, "samples_per_pigment": spp}
def _inputs_phrase(inp):
    return f"a batch of {_fmt(inp.get('samples'))} samples with {_fmt(inp.get('pigments'))} pigments and {_fmt(inp.get('tests'))} tests" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tests per sample are {_fmt(inp.get('tests'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['tests_per_sample'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tests per sample are {_fmt(inp.get('tests'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['tests_per_sample'])}." , f"The pigments per sample are {_fmt(inp.get('pigments'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['pigments_per_sample'])}." , f"The tests per pigment are {_fmt(inp.get('tests'))} over {_fmt(inp.get('pigments'))}, which is {_fmt(res['tests_per_pigment'])}." ]
def alt_line(inp, res):
    return f"Check the tests the other way: the tests per pigment times the pigments are {_fmt(_r5(res['tests_per_pigment'] * res['pigments']))}, which is the tests." 
def alt_agrees(inp, res):
    return abs(res["tests_per_pigment"] * res["pigments"] - res["tests"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tests per sample {_fmt(res['tests_per_sample'])}", f"pigments per sample {_fmt(res['pigments_per_sample'])}", f"tests per pigment {_fmt(res['tests_per_pigment'])}", f"samples per pigment {_fmt(res['samples_per_pigment'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001)
        t = rng.randrange(1, 100001)
        if t / s > 4:
            over += 1
    return f'100 seeded batches: {over} with over four tests per sample and {100 - over} at or under four.'

inputs = {'samples': 60, 'pigments': 12, 'tests': 240}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

