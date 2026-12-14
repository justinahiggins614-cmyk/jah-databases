"""Demo program for the Quaternion Calculator Database (quaternion-calculator-signature).
Run: python3 demo-quaternion-calculator-signature.py
The calculator computes from the numbers given.
"""
# quaternion-calculator-signature record 1: What A Quaternion Calculator Is

import math, re, random

def _quat_ok(v):
    if not isinstance(v, list) or len(v) != 4:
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

def _q_str(q):
    return "(" + ", ".join(_fmt(x) for x in q) + ")"

def _mul(a, b):
    a1, b1, c1, d1 = a
    a2, b2, c2, d2 = b
    return [a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2,
            a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2,
            a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2,
            a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2]

def _norm2(q):
    return sum(x * x for x in q)

def _clean(v):
    if isinstance(v, float) and v.is_integer():
        return int(v)
    return v

def _clean_q(q):
    return [_clean(x) for x in q]

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    b = inp.get("b")
    if mode in ("add", "subtract", "multiply", "divide"):
        if not _quat_ok(a):
            return {"error": "A quaternion holds four numbers."}
        if not _quat_ok(b):
            return {"error": "A quaternion holds four numbers."}
    if mode == "add":
        r = _clean_q([a[i] + b[i] for i in range(4)])
        return {"result": r, "w": r[0], "x": r[1], "y": r[2], "z": r[3]}
    if mode == "subtract":
        r = _clean_q([a[i] - b[i] for i in range(4)])
        return {"result": r, "w": r[0], "x": r[1], "y": r[2], "z": r[3]}
    if mode == "multiply":
        r = _clean_q(_mul(a, b))
        return {"result": r, "w": r[0], "x": r[1], "y": r[2], "z": r[3]}
    if mode == "divide":
        if _norm2(b) == 0:
            return {"error": "Division by the zero quaternion is not allowed."}
        inv = [b[0] / _norm2(b), -b[1] / _norm2(b), -b[2] / _norm2(b), -b[3] / _norm2(b)]
        r = _clean_q(_mul(a, inv))
        return {"result": r, "w": r[0], "x": r[1], "y": r[2], "z": r[3]}
    if mode == "conjugate":
        if not _quat_ok(a):
            return {"error": "A quaternion holds four numbers."}
        r = _clean_q([a[0], -a[1], -a[2], -a[3]])
        return {"conjugate": r, "w": r[0], "x": r[1], "y": r[2], "z": r[3]}
    if mode == "norm":
        if not _quat_ok(a):
            return {"error": "A quaternion holds four numbers."}
        return {"norm": math.sqrt(_norm2(a))}
    if mode == "inverse":
        if not _quat_ok(a):
            return {"error": "A quaternion holds four numbers."}
        n2 = _norm2(a)
        if n2 == 0:
            return {"error": "The zero quaternion has no inverse."}
        r = _clean_q([a[0] / n2, -a[1] / n2, -a[2] / n2, -a[3] / n2])
        return {"inverse": r, "w": r[0], "x": r[1], "y": r[2], "z": r[3]}
    return {"error": "Mode must be add, subtract, multiply, divide, conjugate, norm, or inverse."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "add":
        return f"{_q_str(a)} plus {_q_str(b)} is {_q_str(res['result'])}."
    if mode == "subtract":
        return f"{_q_str(a)} minus {_q_str(b)} is {_q_str(res['result'])}."
    if mode == "multiply":
        return f"{_q_str(a)} times {_q_str(b)} is {_q_str(res['result'])}."
    if mode == "divide":
        return f"{_q_str(a)} divided by {_q_str(b)} is {_q_str(res['result'])}."
    if mode == "conjugate":
        return f"The conjugate of {_q_str(a)} is {_q_str(res['conjugate'])}."
    if mode == "norm":
        return f"The norm of {_q_str(a)} is {_fmt(res['norm'])}."
    if mode == "inverse":
        return f"The inverse of {_q_str(a)} is {_q_str(res['inverse'])}."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "add":
        return f"{_q_str(a)} plus {_q_str(b)} = {_q_str(res['result'])}."
    if mode == "subtract":
        return f"{_q_str(a)} minus {_q_str(b)} = {_q_str(res['result'])}."
    if mode == "multiply":
        return f"{_q_str(a)} times {_q_str(b)} = {_q_str(res['result'])}."
    if mode == "divide":
        return f"{_q_str(a)} divided by {_q_str(b)} = {_q_str(res['result'])}."
    if mode == "conjugate":
        return f"The conjugate of {_q_str(a)} is {_q_str(res['conjugate'])}."
    if mode == "norm":
        return f"The norm of {_q_str(a)} is {_fmt(res['norm'])}."
    if mode == "inverse":
        return f"The inverse of {_q_str(a)} is {_q_str(res['inverse'])}."
    return "No equation."

def reject_line(inp, res):
    bad = inp.get("a")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    a1, b1, c1, d1 = a
    a2, b2, c2, d2 = b
    return [f"The real part is {_fmt(a1)} times {_fmt(a2)} minus {_fmt(b1)} times {_fmt(b2)} minus {_fmt(c1)} times {_fmt(c2)} minus {_fmt(d1)} times {_fmt(d2)}, which is {_fmt(res['w'])}.",
            f"The i part is {_fmt(a1)} times {_fmt(b2)} plus {_fmt(b1)} times {_fmt(a2)} plus {_fmt(c1)} times {_fmt(d2)} minus {_fmt(d1)} times {_fmt(c2)}, which is {_fmt(res['x'])}.",
            f"The j part is {_fmt(a1)} times {_fmt(c2)} minus {_fmt(b1)} times {_fmt(d2)} plus {_fmt(c1)} times {_fmt(a2)} plus {_fmt(d1)} times {_fmt(b2)}, which is {_fmt(res['y'])}.",
            f"The k part is {_fmt(a1)} times {_fmt(d2)} plus {_fmt(b1)} times {_fmt(c2)} minus {_fmt(c1)} times {_fmt(b2)} plus {_fmt(d1)} times {_fmt(a2)}, which is {_fmt(res['z'])}."]

def alt_line(inp, res):
    a = inp.get("a")
    n2 = _norm2(a)
    return f"The quaternion times its conjugate is ({_fmt(n2)}, 0, 0, 0), the squared norm."

def alt_agrees(inp, res):
    a = inp.get("a")
    conj = [a[0], -a[1], -a[2], -a[3]]
    prod = _mul(a, conj)
    return prod[0] == _norm2(a) and prod[1] == 0 and prod[2] == 0 and prod[3] == 0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("result", "conjugate", "inverse", "w", "x", "y", "z", "norm"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = [rng.randrange(0, 10) for _ in range(4)]
        if math.sqrt(sum(x * x for x in q)) > 10:
            over += 1
    return f"100 quaternions: {over} with a norm over 10 and {100 - over} at or under it."

inputs = {'mode': 'multiply', 'a': [1, 2, 3, 4], 'b': [5, 6, 7, 8]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

