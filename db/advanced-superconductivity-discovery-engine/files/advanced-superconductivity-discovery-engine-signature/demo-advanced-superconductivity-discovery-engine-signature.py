"""Demo program for the Advanced Superconductivity Discovery Engine Database (advanced-superconductivity-discovery-engine-signature).
Run: python3 demo-advanced-superconductivity-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# advanced-superconductivity-discovery-engine-signature record 1: What An Advanced Superconductivity Discovery Engine Is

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
    tests = inp.get("tests")
    superconductors = inp.get("superconductors")
    temperatures = inp.get("temperatures")
    if not _is_whole(samples) or samples < 2 or samples > 1000:
        return {"error": "The sample count must be a whole number from two to one thousand."}
    if not _is_whole(tests) or tests < 2 or tests > 10000:
        return {"error": "The test count must be a whole number from two to ten thousand."}
    if not _is_whole(superconductors) or superconductors < 0 or superconductors > 100:
        return {"error": "The superconductor count must be a whole number from zero to one hundred."}
    if not _is_whole(temperatures) or temperatures < 2 or temperatures > 1000:
        return {"error": "The temperature count must be a whole number from two to one thousand."}
    tests_per_sample = _r5(inp.get("tests") / inp.get("samples") if inp.get("samples") > 0 else 0)
    superconductor_share = _r5(inp.get("superconductors") / inp.get("samples") * 100 if inp.get("samples") > 0 else 0)
    temperatures_per_test = _r5(inp.get("temperatures") / inp.get("tests") if inp.get("tests") > 0 else 0)
    total_work = _r5(inp.get("samples") + inp.get("tests"))
    return {"samples": samples, "tests": tests, "superconductors": superconductors, "temperatures": temperatures, "tests_per_sample": tests_per_sample, "superconductor_share": superconductor_share, "temperatures_per_test": temperatures_per_test, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('samples'))}, {_fmt(inp.get('tests'))}, {_fmt(inp.get('superconductors'))}, and {_fmt(inp.get('temperatures'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tests per sample is {_fmt(res['tests_per_sample'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tests per sample are the tests over the samples, which is {_fmt(res['tests_per_sample'])}." , f"The superconductor share is the superconductors over the samples, times one hundred, which is {_fmt(res['superconductor_share'])}." , f"The temperatures per test are the temperatures over the tests, which is {_fmt(res['temperatures_per_test'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tests per sample times the samples gives {_fmt(_r5(res['tests_per_sample'] * (inp.get('samples'))))} which is the test count." 
def alt_agrees(inp, res):
    return abs(_r5(res['tests_per_sample'] * (inp.get('samples'))) - (inp.get('tests'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tests per sample {_fmt(res['tests_per_sample'])}", f"superconductor share {_fmt(res['superconductor_share'])}", f"temperatures per test {_fmt(res['temperatures_per_test'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'samples': rng.randrange(2, 1001), 'tests': rng.randrange(2, 10001), 'superconductors': rng.randrange(0, 101), 'temperatures': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["tests_per_sample"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a tests per sample above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'samples': 100, 'tests': 1000, 'superconductors': 20, 'temperatures': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

