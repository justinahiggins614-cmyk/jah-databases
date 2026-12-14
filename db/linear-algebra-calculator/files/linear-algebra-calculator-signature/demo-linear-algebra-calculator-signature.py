"""Demo program for the Linear Algebra Calculator Database (linear-algebra-calculator-signature).
Run: python3 demo-linear-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# linear-algebra-calculator-signature record 1: What A Linear Algebra Calculator Is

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

def _is_mat(m):
    return (isinstance(m, list) and len(m) == 2 and
            all(isinstance(r, list) and len(r) == 2 and all(_is_num(x) for x in r) for r in m))

def _mat_str(m):
    return "[[" + _fmt(m[0][0]) + ", " + _fmt(m[0][1]) + "], [" + _fmt(m[1][0]) + ", " + _fmt(m[1][1]) + "]]"

def _norm_mat(m):
    return [[_num(m[0][0]), _num(m[0][1])], [_num(m[1][0]), _num(m[1][1])]]

def _det(m):
    return m[0][0] * m[1][1] - m[0][1] * m[1][0]

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    if mode in ("add", "subtract", "multiply"):
        b = inp.get("b")
        if not _is_mat(a) or not _is_mat(b):
            return {"error": "Both inputs must be two-by-two matrices of numbers."}
        if mode == "add":
            m = [[a[i][j] + b[i][j] for j in range(2)] for i in range(2)]
        elif mode == "subtract":
            m = [[a[i][j] - b[i][j] for j in range(2)] for i in range(2)]
        else:
            m = [[a[i][0] * b[0][j] + a[i][1] * b[1][j] for j in range(2)] for i in range(2)]
        return {"matrix": _norm_mat(m)}
    if mode == "determinant":
        if not _is_mat(a):
            return {"error": "The input must be a two-by-two matrix of numbers."}
        return {"determinant": _num(_det(a))}
    if mode == "inverse":
        if not _is_mat(a):
            return {"error": "The input must be a two-by-two matrix of numbers."}
        d = _det(a)
        if d == 0:
            return {"error": "A matrix with determinant zero has no inverse."}
        m = [[a[1][1] / d, -a[0][1] / d], [-a[1][0] / d, a[0][0] / d]]
        return {"matrix": _norm_mat(m), "determinant": _num(d)}
    if mode == "solve":
        v = inp.get("v")
        if not _is_mat(a):
            return {"error": "The input must be a two-by-two matrix of numbers."}
        if not (isinstance(v, list) and len(v) == 2 and all(_is_num(x) for x in v)):
            return {"error": "The right side must be a list of two numbers."}
        d = _det(a)
        if d == 0:
            return {"error": "A system with determinant zero has no single solution."}
        x = (v[0] * a[1][1] - a[0][1] * v[1]) / d
        y = (a[0][0] * v[1] - v[0] * a[1][0]) / d
        return {"x": _num(x), "y": _num(y), "determinant": _num(d)}
    return {"error": "Mode must be add, subtract, multiply, determinant, inverse, or solve."}

def _opword(mode):
    return {"add": "plus", "subtract": "minus", "multiply": "times"}[mode]

def _opsym(mode):
    return {"add": "+", "subtract": "-", "multiply": "x"}[mode]

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode in ("add", "subtract", "multiply"):
        return (f"{_mat_str(inp.get('a'))} {_opword(mode)} {_mat_str(inp.get('b'))} gives "
                f"{_mat_str(res['matrix'])}.")
    if mode == "determinant":
        return f"The determinant of {_mat_str(inp.get('a'))} is {_fmt(res['determinant'])}."
    if mode == "inverse":
        return (f"The inverse of {_mat_str(inp.get('a'))} is {_mat_str(res['matrix'])}, "
                f"with determinant {_fmt(res['determinant'])}.")
    return (f"The system with matrix {_mat_str(inp.get('a'))} and right side "
            f"[{_fmt(inp.get('v')[0])}, {_fmt(inp.get('v')[1])}] gives x = {_fmt(res['x'])} "
            f"and y = {_fmt(res['y'])}.")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode in ("add", "subtract", "multiply"):
        return (f"{_mat_str(inp.get('a'))} {_opsym(mode)} {_mat_str(inp.get('b'))} = "
                f"{_mat_str(res['matrix'])}.")
    if mode == "determinant":
        return f"det {_mat_str(inp.get('a'))} = {_fmt(res['determinant'])}."
    if mode == "inverse":
        return f"inverse of {_mat_str(inp.get('a'))} = {_mat_str(res['matrix'])}."
    return (f"solve {_mat_str(inp.get('a'))} times [x, y] = "
            f"[{_fmt(inp.get('v')[0])}, {_fmt(inp.get('v')[1])}]: x = {_fmt(res['x'])}, "
            f"y = {_fmt(res['y'])}.")

def reject_line(inp, res):
    a = inp.get("a")
    txt = _mat_str(a) if _is_mat(a) else _fmt(a)
    return f"{txt} is rejected: {res['error']}"

def step_lines(inp, res):
    m = inp.get("a")
    d = res["determinant"]
    return [f"Multiply the main diagonal: {_fmt(m[0][0])} times {_fmt(m[1][1])} is {_fmt(m[0][0] * m[1][1])}.",
            f"Multiply the other diagonal: {_fmt(m[0][1])} times {_fmt(m[1][0])} is {_fmt(m[0][1] * m[1][0])}.",
            f"Take the second from the first: {_fmt(d)}."]

def alt_line(inp, res):
    m = inp.get("a")
    return (f"Swap the rows and work again: the determinant of {_mat_str([m[1], m[0]])} is "
            f"{_fmt(-res['determinant'])}, the negative of {_fmt(res['determinant'])}.")

def alt_agrees(inp, res):
    m = inp.get("a")
    return _det([m[1], m[0]]) == -res["determinant"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "matrix" in res:
        return [f"matrix {_mat_str(res['matrix'])}"]
    if "x" in res:
        return [f"x = {_fmt(res['x'])}", f"y = {_fmt(res['y'])}"]
    return [f"determinant {_fmt(res['determinant'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 10)
        b = rng.randrange(0, 10)
        c = rng.randrange(0, 10)
        d = rng.randrange(0, 10)
        if a * d - b * c > 10:
            over += 1
    return (f"100 random matrices: {over} with a determinant over 10 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'determinant', 'a': [[1, 2], [3, 4]]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

