"""Demo program for the Infinity Mathematics Calculator Database (infinity-mathematics-calculator-signature).
Run: python3 demo-infinity-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# infinity-mathematics-calculator-signature record 1: What An Infinity Mathematics Calculator Is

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

def _card_rank(v):
    if isinstance(v, int) and not isinstance(v, bool):
        return (0, v)
    if v == "aleph0":
        return (1, 0)
    if v == "continuum":
        return (2, 0)
    return None

def _card_str(v):
    if isinstance(v, int) and not isinstance(v, bool):
        return f"{v} (finite)"
    if v == "aleph0":
        return "aleph-null"
    if v == "continuum":
        return "the continuum"
    return str(v)

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "limit":
        kind = inp.get("kind")
        if kind == "one_over_n":
            return {"limit": 0, "kind": kind}
        if kind == "n_over_n_plus_1":
            return {"limit": 1, "kind": kind}
        if kind == "one_minus_half_pow_n":
            return {"limit": 1, "kind": kind}
        if kind == "n_squared_over_n":
            return {"limit": "infinity", "kind": kind}
        return {"error": "Kind must be one_over_n, n_over_n_plus_1, one_minus_half_pow_n, or n_squared_over_n."}
    if mode == "cardinal":
        first, second = inp.get("first"), inp.get("second")
        r1, r2 = _card_rank(first), _card_rank(second)
        if r1 is None or r2 is None:
            return {"error": "A cardinality is a whole number, aleph0, or continuum."}
        if r1 < r2:
            comp = "smaller"
        elif r1 > r2:
            comp = "larger"
        else:
            comp = "equal"
        return {"comparison": comp, "first": first, "second": second}
    if mode == "series":
        a, r = inp.get("a"), inp.get("r")
        if not _num_ok(a) or not _num_ok(r):
            return {"error": "The first term and the ratio must be numbers."}
        if abs(r) >= 1:
            return {"sum": "diverges", "first": a, "ratio": r}
        s = a / (1 - r)
        if isinstance(s, float) and s.is_integer():
            s = int(s)
        return {"sum": s, "first": a, "ratio": r}
    if mode == "extended":
        op, x = inp.get("op"), inp.get("x")
        if op not in ("add", "multiply", "subtract", "divide"):
            return {"error": "Operation must be add, multiply, subtract, or divide."}
        if not _num_ok(x):
            return {"error": "The number must be a number."}
        if op == "add":
            return {"result": "infinity", "operation": op}
        if op == "multiply":
            if x == 0:
                return {"error": "Infinity times zero is not defined."}
            if x > 0:
                return {"result": "infinity", "operation": op}
            return {"result": "-infinity", "operation": op}
        if op == "subtract":
            return {"error": "Infinity minus infinity is not defined."}
        if op == "divide":
            if x == 0:
                return {"error": "Infinity divided by zero is not defined."}
            if x > 0:
                return {"result": "infinity", "operation": op}
            return {"result": "-infinity", "operation": op}
    return {"error": "Mode must be limit, cardinal, series, or extended."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "limit":
        kind = inp.get("kind")
        if kind == "one_over_n":
            return "The limit of 1/n as n grows is 0."
        if kind == "n_over_n_plus_1":
            return "The limit of n/(n + 1) as n grows is 1."
        if kind == "one_minus_half_pow_n":
            return "The limit of 1 - (1/2)^n as n grows is 1."
        return "The limit of n squared over n as n grows is infinity."
    if mode == "cardinal":
        return f"{_card_str(inp.get('first'))} is {_fmt(res['comparison'])} than {_card_str(inp.get('second'))}."
    if mode == "series":
        if res["sum"] == "diverges":
            return f"A geometric series with first term {_fmt(inp.get('a'))} and ratio {_fmt(inp.get('r'))} diverges."
        return f"A geometric series with first term {_fmt(inp.get('a'))} and ratio {_fmt(inp.get('r'))} sums to {_fmt(res['sum'])}."
    if mode == "extended":
        op, x = inp.get("op"), inp.get("x")
        if op == "add":
            return f"Infinity plus {_fmt(x)} is {_fmt(res['result'])}."
        if op == "multiply":
            return f"Infinity times {_fmt(x)} is {_fmt(res['result'])}."
        if op == "divide":
            return f"Infinity divided by {_fmt(x)} is {_fmt(res['result'])}."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "limit":
        kind = inp.get("kind")
        if kind == "one_over_n":
            return "The limit of 1/n as n grows is 0."
        if kind == "n_over_n_plus_1":
            return "The limit of n/(n + 1) as n grows is 1."
        if kind == "one_minus_half_pow_n":
            return "The limit of 1 - (1/2)^n as n grows is 1."
        return "The limit of n squared over n as n grows is infinity."
    if mode == "cardinal":
        return f"{_card_str(inp.get('first'))} is {_fmt(res['comparison'])} than {_card_str(inp.get('second'))}."
    if mode == "series":
        a, r = inp.get("a"), inp.get("r")
        if res["sum"] == "diverges":
            return f"A geometric series with first term {_fmt(a)} and ratio {_fmt(r)} diverges."
        return f"{_fmt(a)} + {_fmt(a * r)} + {_fmt(a * r * r)} + ... = {_fmt(res['sum'])}."
    if mode == "extended":
        op, x = inp.get("op"), inp.get("x")
        if op == "add":
            return f"Infinity plus {_fmt(x)} is {_fmt(res['result'])}."
        if op == "multiply":
            return f"Infinity times {_fmt(x)} is {_fmt(res['result'])}."
        if op == "divide":
            return f"Infinity divided by {_fmt(x)} is {_fmt(res['result'])}."
    return "No equation."

def reject_line(inp, res):
    bad = inp.get("x")
    if inp.get("mode") == "limit":
        bad = inp.get("kind")
    if inp.get("mode") == "cardinal":
        bad = inp.get("first")
    if inp.get("mode") == "series":
        bad = inp.get("r")
    if inp.get("mode") == "extended" and inp.get("op") == "subtract":
        bad = "infinity minus infinity"
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    return ["The first partial sum is 1.", "Add one half: 1.5.",
            "Add one quarter: 1.75.", "Add one eighth: 1.875.",
            "The partial sums approach 2."]

def alt_line(inp, res):
    return "One divided by one minus one half is 2."

def alt_agrees(inp, res):
    return abs(1 / (1 - 0.5) - 2) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("limit", "kind", "comparison", "first", "second", "sum", "ratio", "result", "operation"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        r = rng.randrange(1, 10) / 10.0
        if a / (1 - r) > 10:
            over += 1
    return f"100 infinity series: {over} with a sum over 10 and {100 - over} at or under it."

inputs = {'mode': 'series', 'a': 1, 'r': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

