"""Demo program for the Equation System Discovery Calculator Database (equation-system-discovery-calculator-signature).
Run: python3 demo-equation-system-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# equation-system-discovery-calculator-signature record 1: What An Equation System Discovery Calculator Is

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
    equations = inp.get("equations")
    unknowns = inp.get("unknowns")
    solutions = inp.get("solutions")
    if not _is_whole(equations) or equations < 1 or equations > 1000:
        return {"error": "The equations must be a whole number from one to one thousand."}
    if not _is_whole(unknowns) or unknowns < 1 or unknowns > 100:
        return {"error": "The unknowns must be a whole number from one to one hundred."}
    if not _is_whole(solutions) or solutions < 0 or solutions > 1000:
        return {"error": "The solutions must be a whole number from zero to one thousand."}
    eq_per_unknown = _r5(equations / unknowns)
    solution_rate = _r5(solutions / equations * 100)
    degrees = _r5(equations - unknowns)
    discovered = _r5(solutions * unknowns)
    return {"equations": int(equations), "unknowns": int(unknowns), "solutions": int(solutions), "eq_per_unknown": eq_per_unknown, "solution_rate": solution_rate, "degrees": degrees, "discovered": discovered}
def _inputs_phrase(inp):
    return f"An equation system discovery calculator with equations {_fmt(inp.get('equations'))}, unknowns {_fmt(inp.get('unknowns'))}, solutions {_fmt(inp.get('solutions'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The equations per unknown are {_fmt(inp.get('equations'))} over {_fmt(inp.get('unknowns'))}, which is {_fmt(res['eq_per_unknown'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The equations per unknown are {_fmt(inp.get('equations'))} over {_fmt(inp.get('unknowns'))}, which is {_fmt(res['eq_per_unknown'])}.", f"The solution rate is {_fmt(inp.get('solutions'))} over {_fmt(inp.get('equations'))} times one hundred, which is {_fmt(res['solution_rate'])}.", f"The degrees of freedom are {_fmt(inp.get('equations'))} minus {_fmt(inp.get('unknowns'))}, which is {_fmt(res['degrees'])}."]
def alt_line(inp, res):
    return f"Check the equations per unknown the other way: the equations over the unknowns is {_fmt(_r5(res['equations'] / res['unknowns']))}, which is the equations per unknown."
def alt_agrees(inp, res):
    return abs(res['eq_per_unknown'] - (res['equations'] / res['unknowns'])) <= 0.00001 * max(1, abs(res['eq_per_unknown']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"equations per unknown {_fmt(res['eq_per_unknown'])}", f"solution rate {_fmt(res['solution_rate'])}", f"degrees of freedom {_fmt(res['degrees'])}", f"discovered {_fmt(res['discovered'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"equations": rng.randrange(1, 1001), "unknowns": rng.randrange(1, 101), "solutions": rng.randrange(0, 1001)}
        res = calc_compute(inp)
        if "error" not in res and res['eq_per_unknown'] > 5:
            over += 1
    return f'100 seeded equation system discovery calculators: {over} with equations per unknown over 5 and {100 - over} at or under it.'

inputs = {'equations': 50, 'unknowns': 10, 'solutions': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

