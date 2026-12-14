"""Demo program for the Branching Process Calculator Database (branching-process-calculator-signature).
Run: python3 demo-branching-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# branching-process-calculator-signature record 1: What A Branching Process Calculator Is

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
    mean_offspring = inp.get("mean_offspring")
    generations = inp.get("generations")
    initial = inp.get("initial")
    if not _is_num(mean_offspring) or mean_offspring < 0.1 or mean_offspring > 3:
        return {"error": "The mean offspring must be a number in its working range."}
    if not _is_whole(generations) or generations < 1 or generations > 12:
        return {"error": "The generations must be a whole number in its working range."}
    if not _is_whole(initial) or initial < 1 or initial > 1000:
        return {"error": "The initial population must be a whole number in its working range."}
    expected_pop = _r5(initial * pow(mean_offspring, generations))
    log_growth = _r5(math.log(mean_offspring))
    total_change = _r5(initial * (pow(mean_offspring, generations) - 1))
    survival = _r5(math.exp(-generations / mean_offspring))
    return {"mean_offspring": mean_offspring, "generations": int(generations), "initial": int(initial), "expected_pop": expected_pop, "log_growth": log_growth, "total_change": total_change, "survival": survival}
def _inputs_phrase(inp):
    return f"a branching process of {_fmt(inp.get('mean_offspring'))} offspring, {_fmt(inp.get('generations'))} generations and {_fmt(inp.get('initial'))} individuals" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The survival from these inputs is {_fmt(res['survival'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected population is {_fmt(inp.get('initial'))} times {_fmt(inp.get('mean_offspring'))} to the {_fmt(inp.get('generations'))}, which is {_fmt(res['expected_pop'])}." , f"The log growth is the log of {_fmt(inp.get('mean_offspring'))}, which is {_fmt(res['log_growth'])}." , f"The total change is {_fmt(inp.get('initial'))} times {_fmt(inp.get('mean_offspring'))} to the {_fmt(inp.get('generations'))} minus one, which is {_fmt(res['total_change'])}." ]
def alt_line(inp, res):
    return f"Check the survival the other way: {_fmt(_r5(math.exp(-res['generations'] / res['mean_offspring'])))} from the rounded measures, which is the survival." 
def alt_agrees(inp, res):
    return abs(res["survival"] - _r5(math.exp(-res['generations'] / res['mean_offspring']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected population {_fmt(res['expected_pop'])}", f"log growth {_fmt(res['log_growth'])}", f"total change {_fmt(res['total_change'])}", f"survival {_fmt(res['survival'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 301) / 100
        v1 = rng.randrange(1, 13)
        v2 = rng.randrange(1, 1001)
        r = calc_compute({"mean_offspring": v0, "generations": v1, "initial": v2})
        if 'expected_pop' in r and r['expected_pop'] > 10:
            over += 1
    return f'100 seeded branching process calculators: {over} with an expected population over ten and {100 - over} at or under it.'

inputs = {'mean_offspring': 1.5, 'generations': 4, 'initial': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

