"""Demo program for the Biomimetic Technology Generator Database (biomimetic-technology-generator-signature).
Run: python3 demo-biomimetic-technology-generator-signature.py
The calculator computes from the numbers given.
"""
# biomimetic-technology-generator-signature record 1: What A Biomimetic Technology Generator Is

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
    designs = inp.get("designs")
    prototypes = inp.get("prototypes")
    tests = inp.get("tests")
    successes = inp.get("successes")
    if not _is_whole(designs) or designs < 2 or designs > 1000:
        return {"error": "The design count must be a whole number from two to one thousand."}
    if not _is_whole(prototypes) or prototypes < 2 or prototypes > 10000:
        return {"error": "The prototype count must be a whole number from two to ten thousand."}
    if not _is_whole(tests) or tests < 2 or tests > 10000:
        return {"error": "The test count must be a whole number from two to ten thousand."}
    if not _is_whole(successes) or successes < 2 or successes > 10000:
        return {"error": "The success count must be a whole number from two to ten thousand."}
    prototypes_per_design = _r5(inp.get("prototypes") / inp.get("designs") if inp.get("designs") > 0 else 0)
    tests_per_prototype = _r5(inp.get("tests") / inp.get("prototypes") if inp.get("prototypes") > 0 else 0)
    success_rate = _r5(inp.get("successes") / inp.get("tests") * 100 if inp.get("tests") > 0 else 0)
    total_trials = _r5(inp.get("tests") + inp.get("prototypes"))
    return {"designs": designs, "prototypes": prototypes, "tests": tests, "successes": successes, "prototypes_per_design": prototypes_per_design, "tests_per_prototype": tests_per_prototype, "success_rate": success_rate, "total_trials": total_trials}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('designs'))}, {_fmt(inp.get('prototypes'))}, {_fmt(inp.get('tests'))}, and {_fmt(inp.get('successes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The prototypes per design is {_fmt(res['prototypes_per_design'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The prototypes per design are the prototypes over the designs, which is {_fmt(res['prototypes_per_design'])}." , f"The tests per prototype are the tests over the prototypes, which is {_fmt(res['tests_per_prototype'])}." , f"The success rate is the successes over the tests, times one hundred, which is {_fmt(res['success_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the prototypes per design times the designs gives {_fmt(_r5(res['prototypes_per_design'] * (inp.get('designs'))))} which is the prototype count." 
def alt_agrees(inp, res):
    return abs(_r5(res['prototypes_per_design'] * (inp.get('designs'))) - (inp.get('prototypes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"prototypes per design {_fmt(res['prototypes_per_design'])}", f"tests per prototype {_fmt(res['tests_per_prototype'])}", f"success rate {_fmt(res['success_rate'])}", f"total trials {_fmt(res['total_trials'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'designs': rng.randrange(2, 1001), 'prototypes': rng.randrange(2, 10001), 'tests': rng.randrange(2, 10001), 'successes': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["prototypes_per_design"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a prototypes per design above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'designs': 20, 'prototypes': 100, 'tests': 500, 'successes': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

