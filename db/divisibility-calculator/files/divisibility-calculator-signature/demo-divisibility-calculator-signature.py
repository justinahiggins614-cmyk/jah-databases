"""Demo program for the Divisibility Calculator Database (divisibility-calculator-signature).
Run: python3 demo-divisibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# divisibility-calculator-signature record 1: What A Divisibility Calculator Is

import math, re, random

def _int_ok(v):
    return isinstance(v, int) and not isinstance(v, bool)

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

def _divisors(n):
    ds = []
    d = 1
    while d * d <= n:
        if n % d == 0:
            ds.append(d)
            if d * d != n:
                ds.append(n // d)
        d += 1
    return sorted(ds)

def _rules(n):
    out = []
    for d in (2, 3, 5, 7, 9, 11):
        if n % d == 0:
            out.append(d)
    return out

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    b = inp.get("b")
    if mode == "check":
        if not _int_ok(a) or a < 0:
            return {"error": "The number must be a whole number that is not negative."}
        if not _int_ok(b) or b <= 0:
            return {"error": "Division by zero is not allowed."}
        return {"divisible": a % b == 0, "quotient": a // b, "remainder": a % b}
    if mode == "divisors":
        if not _int_ok(a) or a < 1:
            return {"error": "Divisors need a whole number above zero."}
        ds = _divisors(a)
        return {"divisors": ds, "count": len(ds), "answer": len(ds)}
    if mode == "rules":
        if not _int_ok(a) or a < 0:
            return {"error": "The number must be a whole number that is not negative."}
        rs = _rules(a)
        return {"divisible_by": rs, "count": len(rs), "answer": len(rs)}
    if mode == "quotient":
        if not _int_ok(a) or a < 0:
            return {"error": "The number must be a whole number that is not negative."}
        if not _int_ok(b) or b <= 0:
            return {"error": "Division by zero is not allowed."}
        return {"quotient": a // b, "remainder": a % b, "answer": a // b}
    return {"error": "Mode must be check, divisors, rules, or quotient."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "check":
        if res["divisible"]:
            return f"{_fmt(a)} divided by {_fmt(b)} is {_fmt(res['quotient'])} with no remainder: it is divisible."
        return f"{_fmt(a)} divided by {_fmt(b)} is {_fmt(res['quotient'])} with remainder {_fmt(res['remainder'])}: it is not divisible."
    if mode == "divisors":
        return f"{_fmt(a)} has {_fmt(res['count'])} divisors: {_fmt(res['divisors'])}."
    if mode == "rules":
        if res["divisible_by"]:
            return f"{_fmt(a)} is divisible by " + ", ".join(_fmt(d) for d in res["divisible_by"]) + "."
        return f"{_fmt(a)} is divisible by none of 2, 3, 5, 7, 9, and 11."
    if mode == "quotient":
        return f"{_fmt(a)} divided by {_fmt(b)} is {_fmt(res['quotient'])} with remainder {_fmt(res['remainder'])}."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "check":
        if res["divisible"]:
            return f"{_fmt(a)} divided by {_fmt(b)} is {_fmt(res['quotient'])} with no remainder."
        return f"{_fmt(a)} divided by {_fmt(b)} is {_fmt(res['quotient'])} with remainder {_fmt(res['remainder'])}."
    if mode == "divisors":
        return f"{_fmt(a)} has {_fmt(res['count'])} divisors."
    if mode == "rules":
        if res["divisible_by"]:
            return f"{_fmt(a)} is divisible by " + ", ".join(_fmt(d) for d in res["divisible_by"]) + "."
        return f"{_fmt(a)} is divisible by none of 2, 3, 5, 7, 9, and 11."
    if mode == "quotient":
        return f"{_fmt(a)} = {_fmt(b)} times {_fmt(res['quotient'])} plus {_fmt(res['remainder'])}."
    return "No equation."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode in ("check", "quotient"):
        bad = inp.get("a") if (not _int_ok(inp.get("a")) or inp.get("a") < 0) else inp.get("b")
    else:
        bad = inp.get("a")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return [f"{_fmt(b)} times 10 is {_fmt(b * 10)}.",
            f"{_fmt(a)} minus {_fmt(b * 10)} is {_fmt(a - b * 10)}.",
            f"{_fmt(b)} times 2 is {_fmt(b * 2)}.",
            f"10 plus 2 is 12, with nothing left over."]

def alt_line(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return f"{_fmt(b)} times {_fmt(res['quotient'])} is {_fmt(a)}, so {_fmt(a)} divided by {_fmt(b)} is {_fmt(res['quotient'])} with no remainder."

def alt_agrees(inp, res):
    return res["quotient"] * inp.get("b") + res["remainder"] == inp.get("a")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("divisible", "quotient", "remainder", "divisors", "divisible_by", "count", "answer"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 1000)
        if n % 7 == 0:
            over += 1
    return f"100 divisibility numbers: {over} divisible by 7 and {100 - over} not divisible by 7."

inputs = {'mode': 'check', 'a': 84, 'b': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

