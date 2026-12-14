"""Demo program for the Mathematical Identity Calculator Database (mathematical-identity-calculator-signature).
Run: python3 demo-mathematical-identity-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-identity-calculator-signature record 1: What A Mathematical Identity Calculator Is

import math, re, random

IDENTITIES = ["pythagorean", "difference-of-squares", "square-of-sum",
              "double-angle-sin", "double-angle-cos", "sum-of-cubes"]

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

def _sides(identity, x):
    if identity == "pythagorean":
        return math.sin(x) ** 2 + math.cos(x) ** 2, 1
    if identity == "difference-of-squares":
        return (x + 1) * (x - 1), x * x - 1
    if identity == "square-of-sum":
        return (x + 1) ** 2, x * x + 2 * x + 1
    if identity == "double-angle-sin":
        return math.sin(2 * x), 2 * math.sin(x) * math.cos(x)
    if identity == "double-angle-cos":
        return math.cos(2 * x), math.cos(x) ** 2 - math.sin(x) ** 2
    if identity == "sum-of-cubes":
        return x ** 3 + 1, (x + 1) * (x * x - x + 1)
    return None, None

def _lhs_text(identity, x):
    return {
      "pythagorean": f"sin squared of {_fmt(x)} plus cos squared of {_fmt(x)}",
      "difference-of-squares": f"({_fmt(x)} plus one) times ({_fmt(x)} minus one)",
      "square-of-sum": f"({_fmt(x)} plus one) squared",
      "double-angle-sin": f"sin of twice {_fmt(x)}",
      "double-angle-cos": f"cos of twice {_fmt(x)}",
      "sum-of-cubes": f"{_fmt(x)} cubed plus one",
    }[identity]

def _rhs_text(identity, x):
    return {
      "pythagorean": "one",
      "difference-of-squares": f"{_fmt(x)} squared minus one",
      "square-of-sum": f"{_fmt(x)} squared plus twice {_fmt(x)} plus one",
      "double-angle-sin": f"twice sin of {_fmt(x)} times cos of {_fmt(x)}",
      "double-angle-cos": f"cos squared of {_fmt(x)} minus sin squared of {_fmt(x)}",
      "sum-of-cubes": f"({_fmt(x)} plus one) times ({_fmt(x)} squared minus {_fmt(x)} plus one)",
    }[identity]

def calc_compute(inp):
    identity = inp.get("identity")
    x = inp.get("x")
    if identity not in IDENTITIES:
        return {"error": "Identity must be one of the six named identities."}
    if not isinstance(x, (int, float)) or isinstance(x, bool) or not math.isfinite(x):
        return {"error": "The test value must be a number."}
    lhs, rhs = _sides(identity, x)
    diff = abs(lhs - rhs)
    return {"lhs": _num(lhs), "rhs": _num(rhs), "difference": _num(diff),
            "holds": diff <= 0.000000001, "identity": identity, "x": x}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    verdict = "the identity holds" if res["holds"] else "the identity does not hold"
    return (f"{_lhs_text(inp.get('identity'), inp.get('x'))} gives {_fmt(res['lhs'])}, "
            f"and {_rhs_text(inp.get('identity'), inp.get('x'))} gives {_fmt(res['rhs'])}: "
            f"{verdict}.")

def record_equation(inp, res):
    return (f"{_lhs_text(inp.get('identity'), inp.get('x'))} = "
            f"{_rhs_text(inp.get('identity'), inp.get('x'))}.")

def reject_line(inp, res):
    return f"{_fmt(inp.get('identity'))} is rejected: {res['error']}"

def step_lines(inp, res):
    x = inp.get("x")
    return [f"sin of {_fmt(x)} is {_fmt(math.sin(x))}.",
            f"cos of {_fmt(x)} is {_fmt(math.cos(x))}.",
            f"The squares add to {_fmt(res['lhs'])}, and the right side is {_fmt(res['rhs'])}."]

def alt_line(inp, res):
    x = inp.get("x")
    return (f"cos squared of {_fmt(x)} is {_fmt(math.cos(x) ** 2)} and sin squared of "
            f"{_fmt(x)} is {_fmt(math.sin(x) ** 2)}: added in the other order they still give "
            f"{_fmt(res['lhs'])}.")

def alt_agrees(inp, res):
    x = inp.get("x")
    return abs((math.cos(x) ** 2 + math.sin(x) ** 2) - res["lhs"]) <= 0.000000001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"left side {_fmt(res['lhs'])}", f"right side {_fmt(res['rhs'])}",
            f"holds {res['holds']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(0, 628) / 100.0
        if abs(math.sin(x) ** 2 + math.cos(x) ** 2 - 1) <= 0.000000001:
            over += 1
    return (f"100 test values: {over} where the Pythagorean identity holds and "
            f"{100 - over} where it does not.")

inputs = {'identity': 'pythagorean', 'x': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

