"""Demo program for the Algorithmic Efficiency Frontier Calculator Database (algorithmic-efficiency-frontier-calculator-signature).
Run: python3 demo-algorithmic-efficiency-frontier-calculator-signature.py
The calculator computes from the numbers given.
"""
# algorithmic-efficiency-frontier-calculator-signature record 1: What An Algorithmic Efficiency Frontier Calculator Is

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
    algorithms = inp.get("algorithms")
    inputs = inp.get("inputs")
    steps = inp.get("steps")
    cases = inp.get("cases")
    if not _is_whole(algorithms) or algorithms < 2 or algorithms > 1000:
        return {"error": "The algorithm count must be a whole number from two to one thousand."}
    if not _is_whole(inputs) or inputs < 2 or inputs > 100000:
        return {"error": "The input count must be a whole number from two to one hundred thousand."}
    if not _is_whole(steps) or steps < 2 or steps > 1000000:
        return {"error": "The step count must be a whole number from two to one million."}
    if not _is_whole(cases) or cases < 2 or cases > 10000:
        return {"error": "The case count must be a whole number from two to ten thousand."}
    inputs_per_algorithm = _r5(inp.get("inputs") / inp.get("algorithms") if inp.get("algorithms") > 0 else 0)
    steps_per_input = _r5(inp.get("steps") / inp.get("inputs") if inp.get("inputs") > 0 else 0)
    cases_per_algorithm = _r5(inp.get("cases") / inp.get("algorithms") if inp.get("algorithms") > 0 else 0)
    total_work = _r5(inp.get("steps") + inp.get("inputs"))
    return {"algorithms": algorithms, "inputs": inputs, "steps": steps, "cases": cases, "inputs_per_algorithm": inputs_per_algorithm, "steps_per_input": steps_per_input, "cases_per_algorithm": cases_per_algorithm, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('algorithms'))}, {_fmt(inp.get('inputs'))}, {_fmt(inp.get('steps'))}, and {_fmt(inp.get('cases'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The inputs per algorithm is {_fmt(res['inputs_per_algorithm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The inputs per algorithm are the inputs over the algorithms, which is {_fmt(res['inputs_per_algorithm'])}." , f"The steps per input are the steps over the inputs, which is {_fmt(res['steps_per_input'])}." , f"The cases per algorithm are the cases over the algorithms, which is {_fmt(res['cases_per_algorithm'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the inputs per algorithm times the algorithms gives {_fmt(_r5(res['inputs_per_algorithm'] * (inp.get('algorithms'))))} which is the input count." 
def alt_agrees(inp, res):
    return abs(_r5(res['inputs_per_algorithm'] * (inp.get('algorithms'))) - (inp.get('inputs'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"inputs per algorithm {_fmt(res['inputs_per_algorithm'])}", f"steps per input {_fmt(res['steps_per_input'])}", f"cases per algorithm {_fmt(res['cases_per_algorithm'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'algorithms': rng.randrange(2, 1001), 'inputs': rng.randrange(2, 100001), 'steps': rng.randrange(2, 1000001), 'cases': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["inputs_per_algorithm"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a inputs per algorithm above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'algorithms': 10, 'inputs': 1000, 'steps': 5000, 'cases': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

