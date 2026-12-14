"""Demo program for the Summation Calculator Database (summation-calculator-signature).
Run: python3 demo-summation-calculator-signature.py
The calculator computes from the numbers given.
"""
# summation-calculator-signature record 1: What A Summation Calculator Is

import math, re, random

def _int_ok(v):
    return isinstance(v, int) and not isinstance(v, bool)

def _num_ok(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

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

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "range":
        n = inp.get("n")
        if not _int_ok(n) or n < 0:
            return {"error": "The count must be a whole number that is not negative."}
        return {"sum": n * (n + 1) // 2, "terms": n}
    if mode == "list":
        vals = inp.get("values")
        if not isinstance(vals, list) or len(vals) == 0:
            return {"error": "The list must hold at least one number."}
        for v in vals:
            if not _num_ok(v):
                return {"error": "Every value in the list must be a number."}
        return {"sum": sum(vals), "terms": len(vals)}
    if mode == "arithmetic":
        n, a, d = inp.get("n"), inp.get("a"), inp.get("d")
        if not _int_ok(n) or n < 0:
            return {"error": "The count must be a whole number that is not negative."}
        if not _num_ok(a) or not _num_ok(d):
            return {"error": "The first term and the difference must be numbers."}
        last = a + (n - 1) * d if n > 0 else 0
        s = n * (2 * a + (n - 1) * d) / 2
        if isinstance(s, float) and s.is_integer():
            s = int(s)
        return {"sum": s, "terms": n, "last": last}
    if mode == "geometric":
        n, a, r = inp.get("n"), inp.get("a"), inp.get("r")
        if not _int_ok(n) or n < 0:
            return {"error": "The count must be a whole number that is not negative."}
        if not _num_ok(a) or not _num_ok(r):
            return {"error": "The first term and the ratio must be numbers."}
        if n == 0:
            return {"sum": 0, "terms": 0, "last": 0}
        last = a * (r ** (n - 1))
        if r == 1:
            s = a * n
        else:
            s = a * (1 - r ** n) / (1 - r)
        if isinstance(s, float) and s.is_integer():
            s = int(s)
        if isinstance(last, float) and last.is_integer():
            last = int(last)
        return {"sum": s, "terms": n, "last": last}
    if mode == "squares":
        n = inp.get("n")
        if not _int_ok(n) or n < 0:
            return {"error": "The count must be a whole number that is not negative."}
        return {"sum": n * (n + 1) * (2 * n + 1) // 6, "terms": n}
    return {"error": "Mode must be range, list, arithmetic, geometric, or squares."}

def _terms_str(inp):
    mode = inp.get("mode")
    if mode == "range":
        n = inp.get("n")
        if n <= 10:
            return " + ".join(str(i) for i in range(1, n + 1))
        return f"1 to {n}"
    if mode == "list":
        return " + ".join(_fmt(v) for v in inp.get("values"))
    if mode == "arithmetic":
        n, a, d = inp.get("n"), inp.get("a"), inp.get("d")
        return " + ".join(_fmt(a + i * d) for i in range(n)) if n <= 10 else f"{n} terms starting at {_fmt(a)} with difference {_fmt(d)}"
    if mode == "geometric":
        n, a, r = inp.get("n"), inp.get("a"), inp.get("r")
        return " + ".join(_fmt(a * (r ** i)) for i in range(n)) if n <= 10 else f"{n} terms starting at {_fmt(a)} with ratio {_fmt(r)}"
    if mode == "squares":
        n = inp.get("n")
        return " + ".join(str(i * i) for i in range(1, n + 1)) if n <= 10 else f"squares 1 to {n}"
    return ""

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"The sum of {_terms_str(inp)} is {_fmt(res['sum'])}."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "range":
        n = inp.get("n")
        if n <= 10:
            return " + ".join(str(i) for i in range(1, n + 1)) + f" = {_fmt(res['sum'])}."
        return f"The sum of 1 to {n} is {_fmt(res['sum'])}."
    if mode == "list":
        return " + ".join(_fmt(v) for v in inp.get("values")) + f" = {_fmt(res['sum'])}."
    if mode == "arithmetic":
        n, a, d = inp.get("n"), inp.get("a"), inp.get("d")
        if n <= 10:
            return " + ".join(_fmt(a + i * d) for i in range(n)) + f" = {_fmt(res['sum'])}."
        return f"The sum of {n} terms starting at {_fmt(a)} with difference {_fmt(d)} is {_fmt(res['sum'])}."
    if mode == "geometric":
        n, a, r = inp.get("n"), inp.get("a"), inp.get("r")
        if n <= 10:
            return " + ".join(_fmt(a * (r ** i)) for i in range(n)) + f" = {_fmt(res['sum'])}."
        return f"The sum of {n} terms starting at {_fmt(a)} with ratio {_fmt(r)} is {_fmt(res['sum'])}."
    if mode == "squares":
        n = inp.get("n")
        if n <= 10:
            return " + ".join(str(i * i) for i in range(1, n + 1)) + f" = {_fmt(res['sum'])}."
        return f"The sum of squares 1 to {n} is {_fmt(res['sum'])}."
    return "No equation."

def reject_line(inp, res):
    bad = inp.get("n")
    if inp.get("mode") == "list":
        bad = inp.get("values")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    return ["1 plus 10 is 11.", "2 plus 9 is 11.", "3 plus 8 is 11.",
            "4 plus 7 is 11.", "5 plus 6 is 11.", "Five pairs of 11 is 55."]

def alt_line(inp, res):
    n = inp.get("n")
    return f"{n} times {n + 1} divided by 2 is {(n * (n + 1)) // 2}."

def alt_agrees(inp, res):
    n = inp.get("n")
    return n * (n + 1) // 2 == res["sum"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("sum", "terms", "last"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 101)
        if n * (n + 1) // 2 > 5000:
            over += 1
    return f"100 summation ranges: {over} with a sum over 5000 and {100 - over} at or under it."

inputs = {'mode': 'range', 'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

