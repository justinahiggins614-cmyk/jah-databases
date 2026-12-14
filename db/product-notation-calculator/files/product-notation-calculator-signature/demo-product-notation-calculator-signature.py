"""Demo program for the Product Notation Calculator Database (product-notation-calculator-signature).
Run: python3 demo-product-notation-calculator-signature.py
The calculator computes from the numbers given.
"""
# product-notation-calculator-signature record 1: What A Product Notation Calculator Is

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
        a, b = inp.get("a"), inp.get("b")
        if not _int_ok(a) or not _int_ok(b) or a < 0:
            return {"error": "The range must start at a whole number that is not negative."}
        if b < a:
            return {"error": "The range runs backwards: the last number is below the first."}
        if b - a > 20:
            return {"error": "The range is too long to show."}
        p = 1
        for i in range(a, b + 1):
            p *= i
        return {"product": p, "terms": b - a + 1}
    if mode == "list":
        vals = inp.get("values")
        if not isinstance(vals, list) or len(vals) == 0:
            return {"error": "The list must hold at least one number."}
        for v in vals:
            if not _num_ok(v):
                return {"error": "Every value in the list must be a number."}
        p = 1
        for v in vals:
            p *= v
        if isinstance(p, float) and p.is_integer():
            p = int(p)
        return {"product": p, "terms": len(vals)}
    if mode == "factorial":
        a = inp.get("a")
        if not _int_ok(a):
            return {"error": "A factorial needs a whole number."}
        if a < 0:
            return {"error": "A factorial needs a number that is not negative."}
        if a > 20:
            return {"error": "A factorial above twenty is too large to show."}
        return {"product": math.factorial(a), "terms": a}
    return {"error": "Mode must be range, list, or factorial."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "range":
        a, b = inp.get("a"), inp.get("b")
        return f"The product of {' x '.join(str(i) for i in range(a, b + 1))} is {_fmt(res['product'])}."
    if mode == "list":
        return f"The product of {' x '.join(_fmt(v) for v in inp.get('values'))} is {_fmt(res['product'])}."
    if mode == "factorial":
        return f"{_fmt(inp.get('a'))} factorial is {_fmt(res['product'])}."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "range":
        a, b = inp.get("a"), inp.get("b")
        return " x ".join(str(i) for i in range(a, b + 1)) + f" = {_fmt(res['product'])}."
    if mode == "list":
        return " x ".join(_fmt(v) for v in inp.get("values")) + f" = {_fmt(res['product'])}."
    if mode == "factorial":
        return f"{_fmt(inp.get('a'))}! = {_fmt(res['product'])}."
    return "No equation."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "range":
        bad = inp.get("b") if inp.get("b") < inp.get("a") else inp.get("a")
    else:
        bad = inp.get("a")
        if mode == "list":
            bad = inp.get("values")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    lines = []
    p = 1
    for i in range(a, b + 1):
        lines.append(f"{_fmt(p)} times {i} is {_fmt(p * i)}.")
        p *= i
    return lines

def alt_line(inp, res):
    return f"{_fmt(inp.get('b'))} factorial is {_fmt(res['product'])}."

def alt_agrees(inp, res):
    return math.factorial(inp.get("b")) == res["product"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"product {_fmt(res['product'])}", f"terms {_fmt(res['terms'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 13)
        if math.factorial(n) > 100000:
            over += 1
    return f"100 product factorials: {over} over 100000 and {100 - over} at or under it."

inputs = {'mode': 'range', 'a': 1, 'b': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

