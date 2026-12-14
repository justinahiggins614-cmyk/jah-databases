"""Demo program for the Polynomial Calculator Database (polynomial-calculator-signature).
Run: python3 demo-polynomial-calculator-signature.py
The calculator computes from the numbers given.
"""
# polynomial-calculator-signature record 1: What A Polynomial Calculator Is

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

def _is_poly(p):
    return isinstance(p, list) and len(p) >= 1 and all(_is_num(x) for x in p)

def _trim(p):
    p = [_num(x) for x in p]
    while len(p) > 1 and p[-1] == 0:
        p.pop()
    return p

def _coeff_str(p):
    return "[" + ", ".join(_fmt(x) for x in p) + "]"

def _add(p, q):
    n = max(len(p), len(q))
    return _trim([(p[i] if i < len(p) else 0) + (q[i] if i < len(q) else 0) for i in range(n)])

def _sub(p, q):
    n = max(len(p), len(q))
    return _trim([(p[i] if i < len(p) else 0) - (q[i] if i < len(q) else 0) for i in range(n)])

def _mul(p, q):
    out = [0] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            out[i + j] += a * b
    return _trim(out)

def _divmod(p, q):
    if all(x == 0 for x in q):
        return None, None
    rem = [float(x) for x in p]
    dq = len(q) - 1
    while len(rem) > 1 and rem[-1] == 0:
        rem.pop()
    quo = [0.0] * max(1, len(rem) - dq)
    while len(rem) - 1 >= dq and not (len(rem) == 1 and rem[0] == 0):
        k = len(rem) - 1 - dq
        coef = rem[-1] / q[dq]
        quo[k] = coef
        for j in range(len(q)):
            rem[k + j] -= coef * q[j]
        while len(rem) > 1 and rem[-1] == 0:
            rem.pop()
        if len(rem) == 1 and rem[0] == 0:
            break
    return _trim(quo), _trim(rem)

def _eval(p, x):
    v = 0
    for c in reversed(p):
        v = v * x + c
    return v

def _deriv(p):
    if len(p) <= 1:
        return [0]
    return _trim([p[i] * i for i in range(1, len(p))])

def calc_compute(inp):
    mode = inp.get("mode")
    p = inp.get("p")
    if mode in ("add", "subtract", "multiply", "divide"):
        q = inp.get("q")
        if not _is_poly(p) or not _is_poly(q):
            return {"error": "Both polynomials must be lists of numbers, lowest power first."}
        if mode == "add":
            return {"coeffs": _add(p, q)}
        if mode == "subtract":
            return {"coeffs": _sub(p, q)}
        if mode == "multiply":
            return {"coeffs": _mul(p, q)}
        quo, rem = _divmod(p, q)
        if quo is None:
            return {"error": "Division by the zero polynomial is not allowed."}
        return {"quotient": quo, "remainder": rem}
    if mode == "evaluate":
        x = inp.get("x")
        if not _is_poly(p):
            return {"error": "The polynomial must be a list of numbers, lowest power first."}
        if not _is_num(x):
            return {"error": "The value of x must be a number."}
        return {"value": _num(_eval(p, x)), "x": x}
    if mode == "derivative":
        if not _is_poly(p):
            return {"error": "The polynomial must be a list of numbers, lowest power first."}
        return {"coeffs": _deriv(p)}
    return {"error": "Mode must be add, subtract, multiply, divide, evaluate, or derivative."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode in ("add", "subtract", "multiply"):
        opword = {"add": "plus", "subtract": "minus", "multiply": "times"}[mode]
        return (f"{_coeff_str(inp.get('p'))} {opword} {_coeff_str(inp.get('q'))} gives "
                f"{_coeff_str(res['coeffs'])}.")
    if mode == "divide":
        return (f"{_coeff_str(inp.get('p'))} divided by {_coeff_str(inp.get('q'))} gives "
                f"quotient {_coeff_str(res['quotient'])} with remainder {_coeff_str(res['remainder'])}.")
    if mode == "evaluate":
        return (f"{_coeff_str(inp.get('p'))} at x = {_fmt(inp.get('x'))} gives "
                f"{_fmt(res['value'])}.")
    return f"The derivative of {_coeff_str(inp.get('p'))} is {_coeff_str(res['coeffs'])}."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode in ("add", "subtract", "multiply"):
        op = {"add": "+", "subtract": "-", "multiply": "x"}[mode]
        return (f"{_coeff_str(inp.get('p'))} {op} {_coeff_str(inp.get('q'))} = "
                f"{_coeff_str(res['coeffs'])}.")
    if mode == "divide":
        return (f"{_coeff_str(inp.get('p'))} / {_coeff_str(inp.get('q'))} = "
                f"{_coeff_str(res['quotient'])} remainder {_coeff_str(res['remainder'])}.")
    if mode == "evaluate":
        return (f"{_coeff_str(inp.get('p'))} at x = {_fmt(inp.get('x'))} = "
                f"{_fmt(res['value'])}.")
    return f"derivative of {_coeff_str(inp.get('p'))} = {_coeff_str(res['coeffs'])}."

def reject_line(inp, res):
    return f"{_coeff_str(inp.get('p'))} is rejected: {res['error']}"

def step_lines(inp, res):
    p, q = inp.get("p"), inp.get("q")
    return [f"Line up the powers: {_coeff_str(p)} and {_coeff_str(q)}.",
            f"Add the matching powers one by one.",
            f"The sum is {_coeff_str(res['coeffs'])}."]

def alt_line(inp, res):
    p, q = inp.get("p"), inp.get("q")
    return (f"Add in the other order: {_coeff_str(q)} plus {_coeff_str(p)} is "
            f"{_coeff_str(res['coeffs'])} again.")

def alt_agrees(inp, res):
    return _add(inp.get("q"), inp.get("p")) == res["coeffs"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "coeffs" in res:
        return [f"coefficients {_coeff_str(res['coeffs'])}"]
    if "quotient" in res:
        return [f"quotient {_coeff_str(res['quotient'])}",
                f"remainder {_coeff_str(res['remainder'])}"]
    return [f"value {_fmt(res['value'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 10)
        b = rng.randrange(0, 10)
        if a + b > 10:
            over += 1
    return (f"100 polynomial additions: {over} with a constant term over 10 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'add', 'p': [1, 2, 1], 'q': [1, 1]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

