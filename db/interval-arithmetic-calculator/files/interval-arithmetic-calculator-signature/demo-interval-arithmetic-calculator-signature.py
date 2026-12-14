"""Demo program for the Interval Arithmetic Calculator Database (interval-arithmetic-calculator-signature).
Run: python3 demo-interval-arithmetic-calculator-signature.py
The calculator computes from the numbers given.
"""
# interval-arithmetic-calculator-signature record 1: What An Interval Arithmetic Calculator Is

import math, re, random

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def _num(v):
    if isinstance(v, float) and v.is_integer():
        return int(v)
    return v

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _iv(lo, hi):
    return "[" + _fmt(lo) + ", " + _fmt(hi) + "]"

def calc_compute(inp):
    mode = inp.get("mode")
    if mode not in ("add", "subtract", "multiply", "divide"):
        return {"error": "Mode must be add, subtract, multiply, or divide."}
    a_lo, a_hi = inp.get("a_lo"), inp.get("a_hi")
    b_lo, b_hi = inp.get("b_lo"), inp.get("b_hi")
    for v in (a_lo, a_hi, b_lo, b_hi):
        if not _is_num(v):
            return {"error": "Every interval end must be a number."}
    if a_lo > a_hi:
        return {"error": "The first interval must have its lower end at or below its upper end."}
    if b_lo > b_hi:
        return {"error": "The second interval must have its lower end at or below its upper end."}
    if mode == "add":
        lo, hi = a_lo + b_lo, a_hi + b_hi
    elif mode == "subtract":
        lo, hi = a_lo - b_hi, a_hi - b_lo
    elif mode == "multiply":
        ps = [a_lo * b_lo, a_lo * b_hi, a_hi * b_lo, a_hi * b_hi]
        lo, hi = min(ps), max(ps)
    else:
        if b_lo <= 0 <= b_hi:
            return {"error": "Division by an interval holding zero is not allowed."}
        qs = [a_lo / b_lo, a_lo / b_hi, a_hi / b_lo, a_hi / b_hi]
        lo, hi = min(qs), max(qs)
    return {"lo": _num(lo), "hi": _num(hi)}

def _opword(mode):
    return {"add": "plus", "subtract": "minus", "multiply": "times", "divide": "divided by"}[mode]

def _opsym(mode):
    return {"add": "+", "subtract": "-", "multiply": "x", "divide": "/"}[mode]

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"{_iv(inp.get('a_lo'), inp.get('a_hi'))} {_opword(inp.get('mode'))} "
            f"{_iv(inp.get('b_lo'), inp.get('b_hi'))} gives {_iv(res['lo'], res['hi'])}.")

def record_equation(inp, res):
    return (f"{_iv(inp.get('a_lo'), inp.get('a_hi'))} {_opsym(inp.get('mode'))} "
            f"{_iv(inp.get('b_lo'), inp.get('b_hi'))} = {_iv(res['lo'], res['hi'])}.")

def reject_line(inp, res):
    return (f"{_iv(inp.get('a_lo'), inp.get('a_hi'))} with "
            f"{_iv(inp.get('b_lo'), inp.get('b_hi'))} is rejected: {res['error']}")

def step_lines(inp, res):
    a_lo, a_hi = inp.get("a_lo"), inp.get("a_hi")
    b_lo, b_hi = inp.get("b_lo"), inp.get("b_hi")
    return [f"The lower ends add: {_fmt(a_lo)} plus {_fmt(b_lo)} is {_fmt(res['lo'])}.",
            f"The upper ends add: {_fmt(a_hi)} plus {_fmt(b_hi)} is {_fmt(res['hi'])}.",
            f"The sum interval is {_iv(res['lo'], res['hi'])}."]

def alt_line(inp, res):
    a_lo, a_hi = inp.get("a_lo"), inp.get("a_hi")
    b_lo, b_hi = inp.get("b_lo"), inp.get("b_hi")
    return (f"{_fmt(b_lo)} plus {_fmt(a_lo)} is {_fmt(res['lo'])} and {_fmt(b_hi)} plus "
            f"{_fmt(a_hi)} is {_fmt(res['hi'])}, so the sum is {_iv(res['lo'], res['hi'])} again.")

def alt_agrees(inp, res):
    return (inp.get("b_lo") + inp.get("a_lo") == res["lo"] and
            inp.get("b_hi") + inp.get("a_hi") == res["hi"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"lower end {_fmt(res['lo'])}", f"upper end {_fmt(res['hi'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lo = rng.randrange(0, 12)
        hi = lo + rng.randrange(0, 6)
        if hi > 10:
            over += 1
    return (f"100 random intervals: {over} with an upper end over 10 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'add', 'a_lo': 1, 'a_hi': 2, 'b_lo': 3, 'b_hi': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

