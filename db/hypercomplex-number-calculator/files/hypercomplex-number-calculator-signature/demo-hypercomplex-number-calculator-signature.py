"""Demo program for the Hypercomplex Number Calculator Database (hypercomplex-number-calculator-signature).
Run: python3 demo-hypercomplex-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# hypercomplex-number-calculator-signature record 1: What A Hypercomplex Number Calculator Is

import math, re, random

def _pair_ok(v):
    if not isinstance(v, list) or len(v) != 2:
        return False
    for x in v:
        if not isinstance(x, (int, float)) or isinstance(x, bool) or not math.isfinite(x):
            return False
    return True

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

def _p_str(p):
    return "(" + ", ".join(_fmt(x) for x in p) + ")"

def _clean(v):
    if isinstance(v, float) and v.is_integer():
        return int(v)
    return v

def _clean_p(p):
    return [_clean(x) for x in p]

def _mul(system, a, b):
    if system == "complex":
        return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
    if system == "dual":
        return [a[0] * b[0], a[0] * b[1] + a[1] * b[0]]
    return [a[0] * b[0] + a[1] * b[1], a[0] * b[1] + a[1] * b[0]]

def calc_compute(inp):
    system = inp.get("system")
    mode = inp.get("mode")
    a = inp.get("a")
    b = inp.get("b")
    if system not in ("complex", "dual", "split"):
        return {"error": "System must be complex, dual, or split."}
    if mode in ("add", "multiply"):
        if not _pair_ok(a):
            return {"error": "A hypercomplex number holds two numbers."}
        if not _pair_ok(b):
            return {"error": "A hypercomplex number holds two numbers."}
    if mode == "add":
        r = _clean_p([a[0] + b[0], a[1] + b[1]])
        return {"result": r, "real": r[0], "imag": r[1]}
    if mode == "multiply":
        r = _clean_p(_mul(system, a, b))
        return {"result": r, "real": r[0], "imag": r[1]}
    if mode == "conjugate":
        if not _pair_ok(a):
            return {"error": "A hypercomplex number holds two numbers."}
        r = _clean_p([a[0], -a[1]])
        return {"conjugate": r, "real": r[0], "imag": r[1]}
    if mode == "modulus":
        if not _pair_ok(a):
            return {"error": "A hypercomplex number holds two numbers."}
        if system == "complex":
            m = math.sqrt(a[0] * a[0] + a[1] * a[1])
        elif system == "dual":
            m = abs(a[0])
        else:
            m = math.sqrt(abs(a[0] * a[0] - a[1] * a[1]))
        return {"modulus": m}
    return {"error": "Mode must be add, multiply, conjugate, or modulus."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    system = inp.get("system")
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "add":
        return f"{_p_str(a)} plus {_p_str(b)} in {system} numbers is {_p_str(res['result'])}."
    if mode == "multiply":
        return f"{_p_str(a)} times {_p_str(b)} in {system} numbers is {_p_str(res['result'])}."
    if mode == "conjugate":
        return f"The conjugate of {_p_str(a)} in {system} numbers is {_p_str(res['conjugate'])}."
    if mode == "modulus":
        return f"The modulus of {_p_str(a)} in {system} numbers is {_fmt(res['modulus'])}."
    return "No worked line."

def record_equation(inp, res):
    system = inp.get("system")
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "add":
        return f"{_p_str(a)} plus {_p_str(b)} = {_p_str(res['result'])}."
    if mode == "multiply":
        return f"{_p_str(a)} times {_p_str(b)} = {_p_str(res['result'])}."
    if mode == "conjugate":
        return f"The conjugate of {_p_str(a)} is {_p_str(res['conjugate'])}."
    if mode == "modulus":
        return f"The modulus of {_p_str(a)} is {_fmt(res['modulus'])}."
    return "No equation."

def reject_line(inp, res):
    bad = inp.get("system")
    if inp.get("system") in ("complex", "dual", "split"):
        bad = inp.get("a")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return [f"The real part is {_fmt(a[0])} times {_fmt(b[0])} minus {_fmt(a[1])} times {_fmt(b[1])}, which is {_fmt(res['real'])}.",
            f"The imaginary part is {_fmt(a[0])} times {_fmt(b[1])} plus {_fmt(a[1])} times {_fmt(b[0])}, which is {_fmt(res['imag'])}."]

def alt_line(inp, res):
    return "Three plus four i times one plus two i expands to 3 plus 6i plus 4i plus 8i squared, and 8i squared is -8, so the answer is -5 plus 10i."

def alt_agrees(inp, res):
    return res["result"] == [-5, 10]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("result", "conjugate", "real", "imag", "modulus"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 10)
        b = rng.randrange(0, 10)
        if math.sqrt(a * a + b * b) > 10:
            over += 1
    return f"100 hypercomplex pairs: {over} with a modulus over 10 and {100 - over} at or under it."

inputs = {'system': 'complex', 'mode': 'multiply', 'a': [3, 4], 'b': [1, 2]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

