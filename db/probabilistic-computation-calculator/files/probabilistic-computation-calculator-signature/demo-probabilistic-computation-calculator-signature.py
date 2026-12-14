"""Demo program for the Probabilistic Computation Calculator Database (probabilistic-computation-calculator-signature).
Run: python3 demo-probabilistic-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# probabilistic-computation-calculator-signature record 1: What A Probabilistic Computation Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def calc_compute(inp):
    p1 = inp.get("p1"); p2 = inp.get("p2"); p3 = inp.get("p3")
    x1 = inp.get("x1"); x2 = inp.get("x2"); x3 = inp.get("x3")
    for p in (p1, p2, p3):
        if not _is_num(p) or p < 0 or p > 1:
            return {"error": "Each chance must be a number from zero to one."}
    if abs(p1 + p2 + p3 - 1) > 0.000001:
        return {"error": "The three chances must add to one."}
    for x in (x1, x2, x3):
        if not _is_num(x) or x < -1000000 or x > 1000000:
            return {"error": "Each value must be a number from minus one million to one million."}
    ev = p1 * x1 + p2 * x2 + p3 * x3
    var = p1 * (x1 - ev) ** 2 + p2 * (x2 - ev) ** 2 + p3 * (x3 - ev) ** 2
    std = math.sqrt(var)
    if not (math.isfinite(ev) and math.isfinite(var) and math.isfinite(std)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"p1": p1, "p2": p2, "p3": p3, "x1": x1, "x2": x2, "x3": x3,
            "expected_value": _r5(ev), "variance": _r5(var), "std_dev": _r5(std)}

def _inputs_phrase(inp):
    return (f"chances {_fmt(inp.get('p1'))}, {_fmt(inp.get('p2'))} and {_fmt(inp.get('p3'))} "
            f"with values {_fmt(inp.get('x1'))}, {_fmt(inp.get('x2'))} and {_fmt(inp.get('x3'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected value is {_fmt(inp.get('p1'))} times {_fmt(inp.get('x1'))} plus "
            f"{_fmt(inp.get('p2'))} times {_fmt(inp.get('x2'))} plus "
            f"{_fmt(inp.get('p3'))} times {_fmt(inp.get('x3'))}, which is {_fmt(res['expected_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p1, p2, p3 = inp.get("p1"), inp.get("p2"), inp.get("p3")
    x1, x2, x3 = inp.get("x1"), inp.get("x2"), inp.get("x3")
    ev = res["expected_value"]
    return [f"The chances are {_fmt(p1)}, {_fmt(p2)} and {_fmt(p3)}, and they add to one.",
            f"The first part is {_fmt(p1)} times {_fmt(x1)}, which is {_fmt(_r5(p1 * x1))}.",
            f"The second part is {_fmt(p2)} times {_fmt(x2)}, which is {_fmt(_r5(p2 * x2))}.",
            f"The third part is {_fmt(p3)} times {_fmt(x3)}, which is {_fmt(_r5(p3 * x3))}.",
            f"The expected value is the three parts added together, which is {_fmt(ev)}."]

def alt_line(inp, res):
    p1, p2, p3 = inp.get("p1"), inp.get("p2"), inp.get("p3")
    x1, x2, x3 = inp.get("x1"), inp.get("x2"), inp.get("x3")
    ex2 = p1 * x1 * x1 + p2 * x2 * x2 + p3 * x3 * x3
    var_alt = ex2 - res["expected_value"] ** 2
    return (f"Work it from the mean of the squares: {_fmt(_r5(ex2))} less the expected value squared "
            f"is {_fmt(_r5(var_alt))}, the same variance.")

def alt_agrees(inp, res):
    p1, p2, p3 = inp.get("p1"), inp.get("p2"), inp.get("p3")
    x1, x2, x3 = inp.get("x1"), inp.get("x2"), inp.get("x3")
    ex2 = p1 * x1 * x1 + p2 * x2 * x2 + p3 * x3 * x3
    return abs(_r5(ex2 - res["expected_value"] ** 2) - res["variance"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected value {_fmt(res['expected_value'])}",
            f"variance {_fmt(res['variance'])}",
            f"standard deviation {_fmt(res['std_dev'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.random()
        b = rng.random() * (1 - a)
        c = 1 - a - b
        x1 = rng.randrange(0, 101)
        x2 = rng.randrange(0, 101)
        x3 = rng.randrange(0, 101)
        if a * x1 + b * x2 + c * x3 > 50:
            over += 1
    return f"100 seeded outcome sets: {over} with an expected value over 50 and {100 - over} at or under it."

inputs = {'p1': 0.5, 'p2': 0.3, 'p3': 0.2, 'x1': 10, 'x2': 20, 'x3': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

