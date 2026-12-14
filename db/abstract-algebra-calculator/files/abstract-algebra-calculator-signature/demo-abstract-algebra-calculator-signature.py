"""Demo program for the Abstract Algebra Calculator Database (abstract-algebra-calculator-signature).
Run: python3 demo-abstract-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# abstract-algebra-calculator-signature record 1: What An Abstract Algebra Calculator Is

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

def _is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)

def _inv(a, n):
    g, x, _ = _egcd(a % n, n)
    if g != 1:
        return None
    return x % n

def _egcd(a, b):
    if b == 0:
        return (a, 1, 0)
    g, x1, y1 = _egcd(b, a % b)
    return (g, y1, x1 - (a // b) * y1)

def _order(a, n):
    a = a % n
    if math.gcd(a, n) != 1:
        return None
    k = 1
    v = a
    while v != 1:
        v = (v * a) % n
        k += 1
        if k > n:
            return None
    return k

def calc_compute(inp):
    mode = inp.get("mode")
    n = inp.get("n")
    a = inp.get("a")
    if not _is_int(n) or n < 2:
        return {"error": "The modulus must be a whole number of at least two."}
    if not _is_int(a):
        return {"error": "The element must be a whole number."}
    a = a % n
    if mode == "add":
        b = inp.get("b")
        if not _is_int(b):
            return {"error": "The second element must be a whole number."}
        return {"result": (a + b) % n, "n": n, "a": a, "b": b % n}
    if mode == "multiply":
        b = inp.get("b")
        if not _is_int(b):
            return {"error": "The second element must be a whole number."}
        return {"result": (a * b) % n, "n": n, "a": a, "b": b % n}
    if mode == "inverse":
        inv = _inv(a, n)
        if inv is None:
            return {"error": "This element has no inverse modulo the given number, because it shares a factor with it."}
        return {"result": inv, "n": n, "a": a}
    if mode == "order":
        o = _order(a, n)
        if o is None:
            return {"error": "This element has no order modulo the given number, because it shares a factor with it."}
        return {"order": o, "n": n, "a": a}
    if mode == "power":
        b = inp.get("b")
        if not _is_int(b) or b < 0:
            return {"error": "The exponent must be a whole number that is not negative."}
        return {"result": pow(a, b, n), "n": n, "a": a, "b": b}
    return {"error": "Mode must be add, multiply, inverse, order, or power."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    n = inp.get("n")
    if mode == "add":
        return f"{res['a']} + {res['b']} mod {n} is {res['result']}."
    if mode == "multiply":
        return f"{res['a']} x {res['b']} mod {n} is {res['result']}."
    if mode == "inverse":
        return f"The inverse of {res['a']} mod {n} is {res['result']}."
    if mode == "order":
        return f"The order of {res['a']} mod {n} is {res['order']}."
    return f"{res['a']} to the power {res['b']} mod {n} is {res['result']}."

def record_equation(inp, res):
    mode = inp.get("mode")
    n = inp.get("n")
    if mode == "add":
        return f"{res['a']} + {res['b']} = {res['result']} mod {n}."
    if mode == "multiply":
        return f"{res['a']} x {res['b']} = {res['result']} mod {n}."
    if mode == "inverse":
        return f"inverse of {res['a']} mod {n} = {res['result']}."
    if mode == "order":
        return f"order of {res['a']} mod {n} = {res['order']}."
    return f"{res['a']} ^ {res['b']} mod {n} = {res['result']}."

def reject_line(inp, res):
    return f"{_fmt(inp.get('a'))} mod {_fmt(inp.get('n'))} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b, n = res["a"], res["b"], res["n"]
    return [f"Add the plain numbers first: {a} plus {b} is {a + b}.",
            f"Divide by the modulus: {a + b} divided by {n} leaves remainder {res['result']}.",
            f"The answer mod {n} is {res['result']}."]

def alt_line(inp, res):
    a, b, n = res["a"], res["b"], res["n"]
    return (f"Reduce first, then add: {a} mod {n} is {a} and {b} mod {n} is {b}, "
            f"so the sum is still {res['result']}.")

def alt_agrees(inp, res):
    a, b, n = res["a"], res["b"], res["n"]
    return (a % n + b % n) % n == res["result"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "order" in res:
        return [f"order {res['order']}"]
    return [f"result {res['result']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 12)
        b = rng.randrange(0, 12)
        if (a + b) % 12 > 6:
            over += 1
    return (f"100 additions mod twelve: {over} with a result over 6 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'add', 'n': 12, 'a': 8, 'b': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

