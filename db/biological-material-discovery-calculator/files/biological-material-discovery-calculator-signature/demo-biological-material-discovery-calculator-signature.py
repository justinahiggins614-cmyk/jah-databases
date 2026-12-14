"""Demo program for the Biological Material Discovery Calculator Database (biological-material-discovery-calculator-signature).
Run: python3 demo-biological-material-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# biological-material-discovery-calculator-signature record 1: What A Biological Material Discovery Calculator Is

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
    materials = inp.get("materials")
    samples = inp.get("samples")
    tests = inp.get("tests")
    strengths = inp.get("strengths")
    if not _is_whole(materials) or materials < 2 or materials > 10000:
        return {"error": "The material count must be a whole number from two to ten thousand."}
    if not _is_whole(samples) or samples < 2 or samples > 10000:
        return {"error": "The sample count must be a whole number from two to ten thousand."}
    if not _is_whole(tests) or tests < 2 or tests > 100000:
        return {"error": "The test count must be a whole number from two to one hundred thousand."}
    if not _is_whole(strengths) or strengths < 2 or strengths > 100000:
        return {"error": "The strength count must be a whole number from two to one hundred thousand."}
    samples_per_material = _r5(inp.get("samples") / inp.get("materials") if inp.get("materials") > 0 else 0)
    tests_per_sample = _r5(inp.get("tests") / inp.get("samples") if inp.get("samples") > 0 else 0)
    strengths_per_test = _r5(inp.get("strengths") / inp.get("tests") if inp.get("tests") > 0 else 0)
    total_checks = _r5(inp.get("tests") + inp.get("samples"))
    return {"materials": materials, "samples": samples, "tests": tests, "strengths": strengths, "samples_per_material": samples_per_material, "tests_per_sample": tests_per_sample, "strengths_per_test": strengths_per_test, "total_checks": total_checks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('materials'))}, {_fmt(inp.get('samples'))}, {_fmt(inp.get('tests'))}, and {_fmt(inp.get('strengths'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The samples per material is {_fmt(res['samples_per_material'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The samples per material are the samples over the materials, which is {_fmt(res['samples_per_material'])}." , f"The tests per sample are the tests over the samples, which is {_fmt(res['tests_per_sample'])}." , f"The strengths per test are the strengths over the tests, which is {_fmt(res['strengths_per_test'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the samples per material times the materials gives {_fmt(_r5(res['samples_per_material'] * (inp.get('materials'))))} which is the sample count." 
def alt_agrees(inp, res):
    return abs(_r5(res['samples_per_material'] * (inp.get('materials'))) - (inp.get('samples'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"samples per material {_fmt(res['samples_per_material'])}", f"tests per sample {_fmt(res['tests_per_sample'])}", f"strengths per test {_fmt(res['strengths_per_test'])}", f"total checks {_fmt(res['total_checks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'materials': rng.randrange(2, 10001), 'samples': rng.randrange(2, 10001), 'tests': rng.randrange(2, 100001), 'strengths': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["samples_per_material"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a samples per material above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'materials': 20, 'samples': 40, 'tests': 200, 'strengths': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

