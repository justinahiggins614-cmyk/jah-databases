"""Demo program for the Pattern Recognition Calculator Database (pattern-recognition-calculator-signature).
Run: python3 demo-pattern-recognition-calculator-signature.py
The calculator computes from the numbers given.
"""
# pattern-recognition-calculator-signature record 1: What A Pattern Recognition Calculator Is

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
    d = inp.get("d")
    n = inp.get("n")
    if not _is_whole(a) or a < -1000 or a > 1000:
        return {"error": "The first term must be a whole number from -1000 to 1000."}
    if not _is_whole(d) or d < -1000 or d > 1000:
        return {"error": "The common difference must be a whole number from -1000 to 1000."}
    if not _is_whole(n) or n < 1 or n > 1000:
        return {"error": "The term count must be a whole number from 1 to 1000."}
    nth_term = _r5(a + (n - 1) * d)
    total_u = n * (2 * a + (n - 1) * d) / 2
    sequence_sum = _r5(total_u)
    next_term = _r5(a + n * d)
    sequence_average = _r5(total_u / n)
    return {"a": a, "d": d, "n": n, "nth_term": nth_term, "sequence_sum": sequence_sum, "next_term": next_term, "sequence_average": sequence_average}
def _inputs_phrase(inp):
    return f"a pattern recognition calculator with first term {_fmt(inp.get('a'))}, common difference {_fmt(inp.get('d'))} and term count {_fmt(inp.get('n'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The nth term is {_fmt(res['nth_term'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The nth term is {_fmt(res['nth_term'])}.", f"The sequence sum is {_fmt(res['sequence_sum'])}.", f"The next term is {_fmt(res['next_term'])}."]
def alt_line(inp, res):
    return f"Check the sum the other way: the average times the count is {_fmt(_r5(res['sequence_average'] * res['n']))}, which is the sequence sum."
def alt_agrees(inp, res):
    return abs(res["sequence_average"] * res["n"] - res["sequence_sum"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"nth term {_fmt(res['nth_term'])}", f"sequence sum {_fmt(res['sequence_sum'])}", f"next term {_fmt(res['next_term'])}", f"sequence average {_fmt(res['sequence_average'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(-1000, 1000 + 1)
        inp['d'] = rng.randrange(-1000, 1000 + 1)
        inp['n'] = rng.randrange(1, 1000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['nth_term'] > 58:
            over += 1
    return f'100 seeded pattern recognition calculators: {over} with nth term over 58 and {100 - over} at or under it.'

inputs = {'a': 4, 'd': 6, 'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

