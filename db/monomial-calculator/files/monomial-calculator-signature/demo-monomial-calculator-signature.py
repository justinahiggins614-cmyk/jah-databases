"""Demo program for the Monomial Calculator Database (monomial-calculator-signature).
Run: python3 demo-monomial-calculator-signature.py
The calculator computes from the numbers given.
"""
# monomial-calculator-signature record 1: What A Monomial Calculator Is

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

def _is_exp(v):
    return isinstance(v, int) and not isinstance(v, bool) and v >= 0

def _is_mono(m):
    return (isinstance(m, dict) and _is_num(m.get("coeff")) and
            _is_exp(m.get("x")) and _is_exp(m.get("y")) and _is_exp(m.get("z")))

def _mono_str(m):
    c = m["coeff"]
    parts = ""
    for var in ("x", "y", "z"):
        e = m[var]
        if e == 1:
            parts += var
        elif e > 1:
            parts += f"{var}^{e}"
    if not parts:
        return _fmt(c)
    if c == 1:
        return parts
    if c == -1:
        return "-" + parts
    return _fmt(c) + parts

def _norm_mono(m):
    return {"coeff": _num(m["coeff"]), "x": m["x"], "y": m["y"], "z": m["z"]}

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    if mode in ("multiply", "divide", "power", "evaluate"):
        if not _is_mono(a):
            return {"error": "A monomial needs a number coefficient and whole-number exponents for x, y, and z that are not negative."}
    if mode == "multiply":
        b = inp.get("b")
        if not _is_mono(b):
            return {"error": "A monomial needs a number coefficient and whole-number exponents for x, y, and z that are not negative."}
        m = {"coeff": a["coeff"] * b["coeff"], "x": a["x"] + b["x"],
             "y": a["y"] + b["y"], "z": a["z"] + b["z"]}
        return {"monomial": _mono_str(_norm_mono(m)), **_norm_mono(m)}
    if mode == "divide":
        b = inp.get("b")
        if not _is_mono(b):
            return {"error": "A monomial needs a number coefficient and whole-number exponents for x, y, and z that are not negative."}
        if b["coeff"] == 0:
            return {"error": "Division by a monomial with coefficient zero is not allowed."}
        ex = {"x": a["x"] - b["x"], "y": a["y"] - b["y"], "z": a["z"] - b["z"]}
        if any(v < 0 for v in ex.values()):
            return {"error": "Division would give a negative exponent, which is not a monomial."}
        m = {"coeff": a["coeff"] / b["coeff"], **ex}
        return {"monomial": _mono_str(_norm_mono(m)), **_norm_mono(m)}
    if mode == "power":
        n = inp.get("n")
        if not _is_exp(n):
            return {"error": "The power must be a whole number that is not negative."}
        m = {"coeff": a["coeff"] ** n, "x": a["x"] * n, "y": a["y"] * n, "z": a["z"] * n}
        return {"monomial": _mono_str(_norm_mono(m)), **_norm_mono(m)}
    if mode == "evaluate":
        vals = inp.get("values")
        if not (isinstance(vals, dict) and all(_is_num(vals.get(v)) for v in ("x", "y", "z"))):
            return {"error": "The values for x, y, and z must all be numbers."}
        v = a["coeff"] * (vals["x"] ** a["x"]) * (vals["y"] ** a["y"]) * (vals["z"] ** a["z"])
        return {"value": _num(v), "monomial": _mono_str(_norm_mono(a))}
    return {"error": "Mode must be multiply, divide, power, or evaluate."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    a = inp.get("a")
    if mode == "multiply":
        return f"{_mono_str(a)} times {_mono_str(inp.get('b'))} is {res['monomial']}."
    if mode == "divide":
        return f"{_mono_str(a)} divided by {_mono_str(inp.get('b'))} is {res['monomial']}."
    if mode == "power":
        return f"{_mono_str(a)} to the power {inp.get('n')} is {res['monomial']}."
    vals = inp.get("values")
    return (f"{_mono_str(a)} at x = {_fmt(vals['x'])}, y = {_fmt(vals['y'])}, "
            f"z = {_fmt(vals['z'])} gives {_fmt(res['value'])}.")

def record_equation(inp, res):
    mode = inp.get("mode")
    a = inp.get("a")
    if mode == "multiply":
        return f"{_mono_str(a)} x {_mono_str(inp.get('b'))} = {res['monomial']}."
    if mode == "divide":
        return f"{_mono_str(a)} / {_mono_str(inp.get('b'))} = {res['monomial']}."
    if mode == "power":
        return f"({_mono_str(a)})^{inp.get('n')} = {res['monomial']}."
    vals = inp.get("values")
    return (f"{_mono_str(a)} at x = {_fmt(vals['x'])}, y = {_fmt(vals['y'])}, "
            f"z = {_fmt(vals['z'])} = {_fmt(res['value'])}.")

def reject_line(inp, res):
    a = inp.get("a")
    txt = _mono_str(a) if _is_mono(a) else _fmt(a)
    return f"{txt} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return [f"Multiply the coefficients: {_fmt(a['coeff'])} times {_fmt(b['coeff'])} is {_fmt(res['coeff'])}.",
            f"Add the x exponents: {a['x']} plus {b['x']} is {res['x']}.",
            f"The product is {res['monomial']}."]

def alt_line(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return (f"Multiply in the other order: {_fmt(b['coeff'])} times {_fmt(a['coeff'])} is "
            f"{_fmt(res['coeff'])}, and the exponents still add to {res['x']}, "
            f"so the product is {res['monomial']} again.")

def alt_agrees(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return (b["coeff"] * a["coeff"] == res["coeff"] and
            b["x"] + a["x"] == res["x"] and b["y"] + a["y"] == res["y"] and
            b["z"] + a["z"] == res["z"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "monomial" in res and "value" not in res:
        return [f"monomial {res['monomial']}"]
    return [f"value {_fmt(res['value'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 10)
        e = rng.randrange(1, 6)
        if c * e > 20:
            over += 1
    return (f"100 monomials: {over} with coefficient times exponent over 20 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'multiply', 'a': {'coeff': 2, 'x': 2, 'y': 0, 'z': 0}, 'b': {'coeff': 3, 'x': 4, 'y': 0, 'z': 0}}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

