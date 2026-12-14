"""Demo program for the Basic Calculator Database (basic-calculator-signature).
Run: python3 demo-basic-calculator-signature.py
The calculator computes from the numbers given.
"""
# basic-calculator-signature record 25: What A Basic Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    if not _is_num(a) or a < 0 or a > 1000:
        return {"error": "The first number must be a number from zero to one thousand."}
    if not _is_num(b) or b < 0.1 or b > 1000:
        return {"error": "The second number must be a number from one tenth to one thousand."}
    total = _r5(a + b)
    diff = _r5(a - b)
    prod = _r5(a * b)
    quot = _r5(a / b)
    return {"a": a, "b": b,
            "sum": total, "difference": diff,
            "product": prod, "quotient": quot}
def _inputs_phrase(inp):
    return f"the numbers {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sum is {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))}, which is {_fmt(res['sum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sum is {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))}, which is {_fmt(res['sum'])}." , f"The difference is {_fmt(inp.get('a'))} minus {_fmt(inp.get('b'))}, which is {_fmt(res['difference'])}." , f"The product is {_fmt(inp.get('a'))} times {_fmt(inp.get('b'))}, which is {_fmt(res['product'])}." ]
def alt_line(inp, res):
    return f"Check the first number the other way: the quotient times the second number is {_fmt(_r5(res['quotient'] * res['b']))}, which is the first number." 
def alt_agrees(inp, res):
    return abs(res["a"] - res["quotient"] * res["b"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sum {_fmt(res['sum'])}", f"difference {_fmt(res['difference'])}", f"product {_fmt(res['product'])}", f"quotient {_fmt(res['quotient'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"a": rng.randrange(0, 100001) / 100, "b": rng.randrange(10, 100001) / 100}
        res = calc_compute(inp)
        if res["product"] > 100:
            over += 1
    return f'100 seeded basic calculators: {over} over one hundred in product and {100 - over} at or under one hundred in product.'

inputs = {'a': 12, 'b': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

