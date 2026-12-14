"""Demo program for the Exterior Algebra Calculator Database (exterior-algebra-calculator-signature).
Run: python3 demo-exterior-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# exterior-algebra-calculator-signature record 1: What An Exterior Algebra Calculator Is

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
    a1 = inp.get("a1")
    a2 = inp.get("a2")
    b1 = inp.get("b1")
    b2 = inp.get("b2")
    if not _is_num(a1) or a1 < -1000 or a1 > 1000:
        return {"error": "The first vector first part must be a number from -1000 to 1000."}
    if not _is_num(a2) or a2 < -1000 or a2 > 1000:
        return {"error": "The first vector second part must be a number from -1000 to 1000."}
    if not _is_num(b1) or b1 < -1000 or b1 > 1000:
        return {"error": "The second vector first part must be a number from -1000 to 1000."}
    if not _is_num(b2) or b2 < -1000 or b2 > 1000:
        return {"error": "The second vector second part must be a number from -1000 to 1000."}
    wedge = _r5(a1 * b2 - a2 * b1)
    norm_a = _r5(math.sqrt(a1 * a1 + a2 * a2))
    norm_b = _r5(math.sqrt(b1 * b1 + b2 * b2))
    dot = _r5(a1 * b1 + a2 * b2)
    return {"a1": a1, "a2": a2, "b1": b1, "b2": b2, "wedge": wedge, "norm_a": norm_a, "norm_b": norm_b, "dot": dot}
def _inputs_phrase(inp):
    return f"a exterior algebra calculator with first vector first part {_fmt(inp.get('a1'))}, first vector second part {_fmt(inp.get('a2'))}, second vector first part {_fmt(inp.get('b1'))} and second vector second part {_fmt(inp.get('b2'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wedge product is {_fmt(res['wedge'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wedge product is {_fmt(res['wedge'])}.", f"The first norm is {_fmt(res['norm_a'])}.", f"The second norm is {_fmt(res['norm_b'])}."]
def alt_line(inp, res):
    return f"Check the wedge the other way: the first part of the first vector times the second part of the second vector minus the second part of the first vector times the first part of the second vector is {_fmt(_r5(res['a1'] * res['b2'] - res['a2'] * res['b1']))}, which is the wedge product."
def alt_agrees(inp, res):
    return abs(res["wedge"] - (res["a1"] * res["b2"] - res["a2"] * res["b1"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wedge product {_fmt(res['wedge'])}", f"first norm {_fmt(res['norm_a'])}", f"second norm {_fmt(res['norm_b'])}", f"dot product {_fmt(res['dot'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a1'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['a2'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b1'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b2'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['wedge'] > -2:
            over += 1
    return f'100 seeded exterior algebra calculators: {over} with wedge product over -2 and {100 - over} at or under it.'

inputs = {'a1': 1, 'a2': 2, 'b1': 3, 'b2': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

