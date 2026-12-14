"""Demo program for the Numeral System Calculator Database (numeral-system-calculator-signature).
Run: python3 demo-numeral-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# numeral-system-calculator-signature record 1: What A Numeral System Calculator Is

import math, re, random

DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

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

def _is_base(b):
    return isinstance(b, int) and not isinstance(b, bool) and 2 <= b <= 36

def _valid(s, base):
    return isinstance(s, str) and len(s) > 0 and all(c.upper() in DIGITS[:base] for c in s)

def _from_dec(n, base):
    if n == 0:
        return "0"
    out = ""
    while n > 0:
        out = DIGITS[n % base] + out
        n //= base
    return out

def _read(value, base):
    """Return the decimal value of `value` in `base`, or None if invalid."""
    if base == 10 and isinstance(value, int) and not isinstance(value, bool):
        return value if value >= 0 else None
    if base == 10 and isinstance(value, str) and re.fullmatch(r"[0-9]+", value):
        return int(value, 10)
    if isinstance(value, str) and _valid(value, base):
        return int(value, base)
    return None

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "convert":
        value = inp.get("value")
        fb, tb = inp.get("from_base"), inp.get("to_base")
        if not _is_base(fb) or not _is_base(tb):
            return {"error": "A base must be a whole number from two to thirty-six."}
        n = _read(value, fb)
        if n is None:
            return {"error": "The value holds a digit that its base does not allow."}
        return {"decimal": n, "converted": _from_dec(n, tb),
                "from_base": fb, "to_base": tb}
    if mode in ("add", "subtract", "multiply"):
        base = inp.get("base")
        if not _is_base(base):
            return {"error": "A base must be a whole number from two to thirty-six."}
        x = _read(inp.get("a"), base)
        y = _read(inp.get("b"), base)
        if x is None or y is None:
            return {"error": "An input holds a digit that its base does not allow."}
        if mode == "add":
            n = x + y
        elif mode == "subtract":
            if y > x:
                return {"error": "Subtraction would give a negative answer: answers here are never negative."}
            n = x - y
        else:
            n = x * y
        return {"decimal": n, "value": _from_dec(n, base), "base": base}
    return {"error": "Mode must be convert, add, subtract, or multiply."}

def _base_name(b):
    return f"base {b}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "convert":
        return (f"{_fmt(inp.get('value'))} in {_base_name(inp.get('from_base'))} is "
                f"{res['converted']} in {_base_name(inp.get('to_base'))}, which is "
                f"{res['decimal']} in decimal.")
    opword = {"add": "plus", "subtract": "minus", "multiply": "times"}[mode]
    return (f"{inp.get('a')} {opword} {inp.get('b')} in {_base_name(inp.get('base'))} gives "
            f"{res['value']} in {_base_name(inp.get('base'))}, which is {res['decimal']} in decimal.")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "convert":
        return (f"{_fmt(inp.get('value'))} in {_base_name(inp.get('from_base'))} = "
                f"{res['converted']} in {_base_name(inp.get('to_base'))}.")
    op = {"add": "+", "subtract": "-", "multiply": "x"}[mode]
    return f"{inp.get('a')} {op} {inp.get('b')} = {res['value']} in {_base_name(inp.get('base'))}."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "convert":
        bad = inp.get("value")
        return f"{_fmt(bad)} in {_base_name(inp.get('from_base'))} is rejected: {res['error']}"
    bad = inp.get("a") if _read(inp.get("a"), inp.get("base") if _is_base(inp.get("base")) else 10) is None else inp.get("b")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = res["decimal"]
    tb = inp.get("to_base")
    lines = []
    v = n
    while v >= tb:
        lines.append(f"{v} divided by {tb} is {v // tb}, remainder {v % tb}.")
        v //= tb
    lines.append(f"{v} divided by {tb} is 0, remainder {v}.")
    lines.append(f"Read the remainders from last to first: {res['converted']}.")
    return lines

def alt_line(inp, res):
    s = res["converted"]
    tb = inp.get("to_base")
    terms = " + ".join(f"{DIGITS.index(ch)} times {tb ** (len(s) - 1 - i)}"
                       for i, ch in enumerate(s))
    return (f"Reading {s} in {_base_name(tb)} back gives {terms}, "
            f"which is {res['decimal']} in decimal.")

def alt_agrees(inp, res):
    return int(res["converted"], inp.get("to_base")) == res["decimal"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "converted" in res:
        return [f"converted {res['converted']}", f"decimal {res['decimal']}"]
    return [f"value {res['value']}", f"decimal {res['decimal']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 1000)
        if n > 500:
            over += 1
    return (f"100 decimal numbers: {over} over 500 and {100 - over} at or under it.")

inputs = {'mode': 'convert', 'value': 256, 'from_base': 10, 'to_base': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

