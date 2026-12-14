"""Demo program for the Operator Theory Calculator Database (operator-theory-calculator-signature).
Run: python3 demo-operator-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# operator-theory-calculator-signature record 1: What An Operator Theory Calculator Is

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
    b = inp.get("b")
    c = inp.get("c")
    d = inp.get("d")
    if not _is_num(a) or a < -1000 or a > 1000:
        return {"error": "The top left must be a number from -1000 to 1000."}
    if not _is_num(b) or b < -1000 or b > 1000:
        return {"error": "The top right must be a number from -1000 to 1000."}
    if not _is_num(c) or c < -1000 or c > 1000:
        return {"error": "The bottom left must be a number from -1000 to 1000."}
    if not _is_num(d) or d < -1000 or d > 1000:
        return {"error": "The bottom right must be a number from -1000 to 1000."}
    trace = _r5(a + d)
    determinant = _r5(a * d - b * c)
    frob = _r5(math.sqrt(a * a + b * b + c * c + d * d))
    sum_squares = _r5(a * a + b * b + c * c + d * d)
    return {"a": a, "b": b, "c": c, "d": d, "trace": trace, "determinant": determinant, "frob": frob, "sum_squares": sum_squares}
def _inputs_phrase(inp):
    return f"a operator theory calculator with top left {_fmt(inp.get('a'))}, top right {_fmt(inp.get('b'))}, bottom left {_fmt(inp.get('c'))} and bottom right {_fmt(inp.get('d'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The trace is {_fmt(res['trace'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The trace is {_fmt(res['trace'])}.", f"The determinant is {_fmt(res['determinant'])}.", f"The Frobenius norm is {_fmt(res['frob'])}."]
def alt_line(inp, res):
    return f"Check the norm the other way: the Frobenius norm squared is {_fmt(_r5(res['frob'] * res['frob']))}, which is the sum of squares."
def alt_agrees(inp, res):
    return abs(res["frob"] ** 2 - res["sum_squares"]) <= 0.01 * max(1.0, res["sum_squares"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"trace {_fmt(res['trace'])}", f"determinant {_fmt(res['determinant'])}", f"Frobenius norm {_fmt(res['frob'])}", f"sum of squares {_fmt(res['sum_squares'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['c'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['d'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['trace'] > 4:
            over += 1
    return f'100 seeded operator theory calculators: {over} with trace over 4 and {100 - over} at or under it.'

inputs = {'a': 2, 'b': 1, 'c': 1, 'd': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

