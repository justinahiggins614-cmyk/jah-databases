"""Demo program for the Alternative Physical Law Simulator Database (alternative-physical-law-simulator-signature).
Run: python3 demo-alternative-physical-law-simulator-signature.py
The calculator computes from the numbers given.
"""
# alternative-physical-law-simulator-signature record 1: What An Alternative Physical Law Simulator Is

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
    laws = inp.get("laws")
    worlds = inp.get("worlds")
    tests = inp.get("tests")
    passed = inp.get("passed")
    if not _is_whole(laws) or laws < 2 or laws > 100:
        return {"error": "The law count must be a whole number from two to one hundred."}
    if not _is_whole(worlds) or worlds < 2 or worlds > 1000:
        return {"error": "The world count must be a whole number from two to one thousand."}
    if not _is_whole(tests) or tests < 0 or tests > 100000:
        return {"error": "The test count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(passed) or passed < 0 or passed > 100000:
        return {"error": "The passed count must be a whole number from zero to one hundred thousand."}
    worlds_per_law = _r5(inp.get("worlds") / inp.get("laws") if inp.get("laws") > 0 else 0)
    tests_per_world = _r5(inp.get("tests") / inp.get("worlds") if inp.get("worlds") > 0 else 0)
    pass_rate = _r5(inp.get("passed") / inp.get("tests") * 100 if inp.get("tests") > 0 else 0)
    total_trials = _r5(inp.get("worlds") + inp.get("tests"))
    return {"laws": laws, "worlds": worlds, "tests": tests, "passed": passed, "worlds_per_law": worlds_per_law, "tests_per_world": tests_per_world, "pass_rate": pass_rate, "total_trials": total_trials}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('laws'))}, {_fmt(inp.get('worlds'))}, {_fmt(inp.get('tests'))}, and {_fmt(inp.get('passed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The worlds per law is {_fmt(res['worlds_per_law'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The worlds per law are the worlds over the laws, which is {_fmt(res['worlds_per_law'])}." , f"The tests per world are the tests over the worlds, which is {_fmt(res['tests_per_world'])}." , f"The pass rate is the passed over the tests, times one hundred, which is {_fmt(res['pass_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the worlds per law times the laws gives {_fmt(_r5(res['worlds_per_law'] * (inp.get('laws'))))} which is the world count." 
def alt_agrees(inp, res):
    return abs(_r5(res['worlds_per_law'] * (inp.get('laws'))) - (inp.get('worlds'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"worlds per law {_fmt(res['worlds_per_law'])}", f"tests per world {_fmt(res['tests_per_world'])}", f"pass rate {_fmt(res['pass_rate'])}", f"total trials {_fmt(res['total_trials'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'laws': rng.randrange(2, 101), 'worlds': rng.randrange(2, 1001), 'tests': rng.randrange(0, 100001), 'passed': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["worlds_per_law"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a worlds per law above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'laws': 10, 'worlds': 100, 'tests': 10000, 'passed': 7500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

