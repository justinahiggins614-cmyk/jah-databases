"""Demo program for the Advanced Algebra Calculator Database (advanced-algebra-calculator-signature).
Run: python3 demo-advanced-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# advanced-algebra-calculator-signature record 1: What An Advanced Algebra Calculator Is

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
    # Snap a float that is a float-artifact away from a whole number
    # (log ratios differ by one ulp between C libraries) to that number.
    if isinstance(v, float):
        r = round(v)
        if abs(v - r) <= 1e-9 * max(1.0, abs(v)):
            return int(r)
    return v

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _base_ok(base):
    if not _is_num(base):
        return "The base must be a number."
    if base <= 0 or base == 1:
        return "The base must be above zero and not one."
    return None

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "log":
        base, value = inp.get("base"), inp.get("value")
        err = _base_ok(base)
        if err:
            return {"error": err}
        if not _is_num(value):
            return {"error": "The value must be a number."}
        if value <= 0:
            return {"error": "The value of a logarithm must be above zero."}
        return {"result": _num(math.log(value) / math.log(base)),
                "base": base, "value": value}
    if mode == "exponential":
        base, value = inp.get("base"), inp.get("value")
        err = _base_ok(base)
        if err:
            return {"error": err}
        if not _is_num(value):
            return {"error": "The value must be a number."}
        if value <= 0:
            return {"error": "The value must be above zero."}
        return {"x": _num(math.log(value) / math.log(base)),
                "base": base, "value": value}
    if mode == "power":
        base, exponent = inp.get("base"), inp.get("exponent")
        if not _is_num(base) or not _is_num(exponent):
            return {"error": "The base and the exponent must both be numbers."}
        if base == 0 and exponent <= 0:
            return {"error": "Zero to a power that is not above zero is not defined."}
        if base < 0 and exponent != int(exponent):
            return {"error": "A negative base needs a whole-number exponent."}
        return {"result": _num(base ** exponent), "base": base, "exponent": exponent}
    return {"error": "Mode must be log, exponential, or power."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "log":
        return (f"log base {_fmt(inp.get('base'))} of {_fmt(inp.get('value'))} is "
                f"{_fmt(res['result'])}.")
    if mode == "exponential":
        return (f"{_fmt(inp.get('base'))} to the power x = {_fmt(inp.get('value'))} gives "
                f"x = {_fmt(res['x'])}.")
    return (f"{_fmt(inp.get('base'))} to the power {_fmt(inp.get('exponent'))} is "
            f"{_fmt(res['result'])}.")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "log":
        return f"log_{_fmt(inp.get('base'))} {_fmt(inp.get('value'))} = {_fmt(res['result'])}."
    if mode == "exponential":
        return f"{_fmt(inp.get('base'))}^x = {_fmt(inp.get('value'))}, so x = {_fmt(res['x'])}."
    return (f"{_fmt(inp.get('base'))}^{_fmt(inp.get('exponent'))} = "
            f"{_fmt(res['result'])}.")

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "power":
        return (f"{_fmt(inp.get('base'))} to the power {_fmt(inp.get('exponent'))} "
                f"is rejected: {res['error']}")
    return (f"log base {_fmt(inp.get('base'))} of {_fmt(inp.get('value'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    base, value = inp.get("base"), inp.get("value")
    return [f"The base is {_fmt(base)} and the value is {_fmt(value)}.",
            f"Ask what power of {_fmt(base)} gives {_fmt(value)}.",
            f"The answer is {_fmt(res['result'])}: {_fmt(base)} to the power {_fmt(res['result'])} is {_fmt(value)}."]

def alt_line(inp, res):
    base, value = inp.get("base"), inp.get("value")
    return (f"Check with natural logs: log of {_fmt(value)} is {_fmt(math.log(value))} and "
            f"log of {_fmt(base)} is {_fmt(math.log(base))}, and their quotient is "
            f"{_fmt(res['result'])}.")

def alt_agrees(inp, res):
    base, value = inp.get("base"), inp.get("value")
    return abs(math.log(value) / math.log(base) - res["result"]) <= 0.000000001 * max(1, abs(res["result"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "x" in res:
        return [f"x = {_fmt(res['x'])}"]
    return [f"result {_fmt(res['result'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(0, 10)
        if 2 ** k > 100:
            over += 1
    return (f"100 powers of two: {over} over 100 and {100 - over} at or under it.")

inputs = {'mode': 'log', 'base': 4, 'value': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

