"""Demo program for the Recursive Mathematics Calculator Database (recursive-mathematics-calculator-signature).
Run: python3 demo-recursive-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# recursive-mathematics-calculator-signature record 1: What A Recursive Mathematics Calculator Is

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

def _fib(k):
    a, b = 0, 1
    for _ in range(k):
        a, b = b, a + b
    return a

def calc_compute(inp):
    a0 = inp.get("first")
    a1 = inp.get("second")
    n = inp.get("steps")
    if not _is_num(a0):
        return {"error": "The first term must be a number."}
    if not _is_num(a1):
        return {"error": "The second term must be a number."}
    if not _is_whole(n) or n < 0 or n > 30:
        return {"error": "The step count must be a whole number from zero to thirty."}
    n = int(n)
    seq = [a0, a1]
    for _ in range(2, n + 1):
        seq.append(seq[-1] + seq[-2])
    term = seq[n]
    prev = seq[n - 1] if n >= 1 else 0
    before = seq[n - 2] if n >= 2 else 0
    calls = 2 * _fib(n + 1) - 1
    return {"first": a0, "second": a1, "steps": n, "term": _r5(term),
            "previous": _r5(prev), "before_previous": _r5(before),
            "calls": calls, "depth": n, "additions": calls - 1}

def _inputs_phrase(inp):
    return (f"first term {_fmt(inp.get('first'))}, second term {_fmt(inp.get('second'))}, "
            f"and {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Each term after the first two is the sum of the two before it, so the "
            f"term after {_fmt(inp.get('steps'))} steps is {_fmt(res['term'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("steps")
    return [f"The term before is {_fmt(res['previous'])} and the one before that is {_fmt(res['before_previous'])}.",
            f"The calls are twice the Fibonacci count {_fmt(_fib(int(n) + 1))} minus one, which is {_fmt(res['calls'])}.",
            f"The depth is {_fmt(n)} and the additions are the calls minus one, which is {_fmt(res['additions'])}."]

def alt_line(inp, res):
    return (f"Add the two terms before: {_fmt(res['previous'])} plus {_fmt(res['before_previous'])} "
            f"is {_fmt(_r5(res['previous'] + res['before_previous']))}, the same term.")

def alt_agrees(inp, res):
    n = inp.get("steps")
    if n < 2:
        return True
    return abs(res["term"] - (res["previous"] + res["before_previous"])) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"term {_fmt(res['term'])}",
            f"calls {_fmt(res['calls'])}",
            f"depth {_fmt(res['depth'])}",
            f"additions {_fmt(res['additions'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a0 = rng.randrange(0, 6)
        a1 = rng.randrange(0, 6)
        n = rng.randrange(0, 16)
        seq = [a0, a1]
        for _ in range(2, n + 1):
            seq.append(seq[-1] + seq[-2])
        if seq[n] > 100:
            over += 1
    return f"100 seeded recursive runs: {over} with a term over 100 and {100 - over} at or under it."

inputs = {'first': 0, 'second': 1, 'steps': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

