"""Demo program for the Real Analysis Calculator Database (real-analysis-calculator-signature).
Run: python3 demo-real-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# real-analysis-calculator-signature record 1: What A Real Analysis Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    a = inp.get("a")
    r = inp.get("r")
    n = inp.get("n")
    if not _is_num(a) or a < 0 or a > 1000000:
        return {"error": "The first term must be a number from 0 to 1000000."}
    if not _is_num(r) or r < 0.01 or r > 0.99:
        return {"error": "The ratio must be a number from 0.01 to 0.99."}
    if not _is_whole(n) or n < 1 or n > 1000:
        return {"error": "The term count must be a whole number from 1 to 1000."}
    nth_term = _r5(a * math.pow(r, n - 1))
    partial_sum = _r5(a * (1 - math.pow(r, n)) / (1 - r))
    infinite_sum = _r5(a / (1 - r))
    return {"a": a, "r": r, "n": n, "nth_term": nth_term, "partial_sum": partial_sum, "infinite_sum": infinite_sum}
def _inputs_phrase(inp):
    return f"a real analysis calculator with first term {_fmt(inp.get('a'))}, ratio {_fmt(inp.get('r'))} and term count {_fmt(inp.get('n'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The nth term is {_fmt(res['nth_term'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The nth term is {_fmt(res['nth_term'])}.", f"The partial sum is {_fmt(res['partial_sum'])}.", f"The infinite sum is {_fmt(res['infinite_sum'])}."]
def alt_line(inp, res):
    return f"Check the infinite sum the other way: the infinite sum times one minus the ratio is {_fmt(_r5(res['infinite_sum'] * (1 - res['r'])))}, which is the first term."
def alt_agrees(inp, res):
    return abs(res["infinite_sum"] * (1 - res["r"]) - res["a"]) <= 0.01 * max(1.0, abs(res["a"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"nth term {_fmt(res['nth_term'])}", f"partial sum {_fmt(res['partial_sum'])}", f"infinite sum {_fmt(res['infinite_sum'])}", f"ratio {_fmt(res['r'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(0, 100000000 + 1) / 100
        inp['r'] = rng.randrange(1, 99 + 1) / 100
        inp['n'] = rng.randrange(1, 1000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['nth_term'] > 0.00026:
            over += 1
    return f'100 seeded real analysis calculators: {over} with nth term over 0.00026 and {100 - over} at or under it.'

inputs = {'a': 1, 'r': 0.4, 'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

