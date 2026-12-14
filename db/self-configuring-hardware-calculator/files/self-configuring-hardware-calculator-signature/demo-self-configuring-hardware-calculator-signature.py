"""Demo program for the Self-Configuring Hardware Calculator Database (self-configuring-hardware-calculator-signature).
Run: python3 demo-self-configuring-hardware-calculator-signature.py
The calculator computes from the numbers given.
"""
# self-configuring-hardware-calculator-signature record 1: What A Self-Configuring Hardware Calculator Is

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
    modules = inp.get("modules")
    configs = inp.get("configs")
    tests = inp.get("tests")
    faults = inp.get("faults")
    if not _is_whole(modules) or modules < 2 or modules > 1000:
        return {"error": "The module count must be a whole number from two to one thousand."}
    if not _is_whole(configs) or configs < 2 or configs > 10000:
        return {"error": "The config count must be a whole number from two to ten thousand."}
    if not _is_whole(tests) or tests < 2 or tests > 100000:
        return {"error": "The test count must be a whole number from two to one hundred thousand."}
    if not _is_whole(faults) or faults < 0 or faults > 1000:
        return {"error": "The fault count must be a whole number from zero to one thousand."}
    configs_per_module = _r5(inp.get("configs") / inp.get("modules") if inp.get("modules") > 0 else 0)
    tests_per_config = _r5(inp.get("tests") / inp.get("configs") if inp.get("configs") > 0 else 0)
    fault_rate = _r5(inp.get("faults") / inp.get("tests") * 100 if inp.get("tests") > 0 else 0)
    total_checks = _r5(inp.get("tests") + inp.get("configs"))
    return {"modules": modules, "configs": configs, "tests": tests, "faults": faults, "configs_per_module": configs_per_module, "tests_per_config": tests_per_config, "fault_rate": fault_rate, "total_checks": total_checks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('modules'))}, {_fmt(inp.get('configs'))}, {_fmt(inp.get('tests'))}, and {_fmt(inp.get('faults'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The configs per module is {_fmt(res['configs_per_module'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The configs per module are the configs over the modules, which is {_fmt(res['configs_per_module'])}." , f"The tests per config are the tests over the configs, which is {_fmt(res['tests_per_config'])}." , f"The fault rate is the faults over the tests, times one hundred, which is {_fmt(res['fault_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the configs per module times the modules gives {_fmt(_r5(res['configs_per_module'] * (inp.get('modules'))))} which is the config count." 
def alt_agrees(inp, res):
    return abs(_r5(res['configs_per_module'] * (inp.get('modules'))) - (inp.get('configs'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"configs per module {_fmt(res['configs_per_module'])}", f"tests per config {_fmt(res['tests_per_config'])}", f"fault rate {_fmt(res['fault_rate'])}", f"total checks {_fmt(res['total_checks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'modules': rng.randrange(2, 1001), 'configs': rng.randrange(2, 10001), 'tests': rng.randrange(2, 100001), 'faults': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["configs_per_module"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a configs per module above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'modules': 12, 'configs': 120, 'tests': 600, 'faults': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

