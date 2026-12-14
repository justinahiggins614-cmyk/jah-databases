"""Demo program for the Integer Programming Calculator Database (integer-programming-calculator-signature).
Run: python3 demo-integer-programming-calculator-signature.py
The calculator computes from the numbers given.
"""
# integer-programming-calculator-signature record 1: What An Integer Programming Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    w1 = inp.get("w1")
    v1 = inp.get("v1")
    w2 = inp.get("w2")
    v2 = inp.get("v2")
    B = inp.get("capacity")
    if not _is_num(w1):
        return {"error": "The first weight must be a number."}
    if not _is_num(v1):
        return {"error": "The first value must be a number."}
    if not _is_num(w2):
        return {"error": "The second weight must be a number."}
    if not _is_num(v2):
        return {"error": "The second value must be a number."}
    if not _is_num(B):
        return {"error": "The capacity must be a number."}
    if w1 < 0 or v1 < 0 or w2 < 0 or v2 < 0:
        return {"error": "Weights and values cannot be negative, since a knapsack holds real things."}
    if B < 0:
        return {"error": "The capacity cannot be negative, since a knapsack cannot hold less than nothing."}
    best, bx1, bx2, bw = 0.0, 0, 0, 0.0
    for x1 in (0, 1):
        for x2 in (0, 1):
            w = w1 * x1 + w2 * x2
            v = v1 * x1 + v2 * x2
            if w <= B and v > best:
                best, bx1, bx2, bw = v, x1, x2, w
    return {"w1": w1, "v1": v1, "w2": w2, "v2": v2, "capacity": B,
            "best_value": _r5(best), "x1": bx1, "x2": bx2, "total_weight": _r5(bw)}

def _inputs_phrase(inp):
    return (f"Two items of weight {_fmt(inp.get('w1'))} worth {_fmt(inp.get('v1'))} and "
            f"weight {_fmt(inp.get('w2'))} worth {_fmt(inp.get('v2'))}, with a capacity of {_fmt(inp.get('capacity'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Try all four packings: the best takes the first item {_fmt(res['x1'])} and "
            f"the second item {_fmt(res['x2'])}, worth {_fmt(res['best_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first item weighs {_fmt(inp.get('w1'))} and is worth {_fmt(inp.get('v1'))}; the second weighs {_fmt(inp.get('w2'))} and is worth {_fmt(inp.get('v2'))}.",
            f"The best packing takes the first item {_fmt(res['x1'])} and the second item {_fmt(res['x2'])}.",
            f"The best value is {_fmt(res['best_value'])} and the total weight is {_fmt(res['total_weight'])}."]

def alt_line(inp, res):
    return (f"Work the best value from the choices: {_fmt(res['v1'])} times {_fmt(res['x1'])} plus "
            f"{_fmt(res['v2'])} times {_fmt(res['x2'])} is {_fmt(res['best_value'])}, the best value.")

def alt_agrees(inp, res):
    return _r5(res["v1"] * res["x1"] + res["v2"] * res["x2"]) == res["best_value"] and \
           _r5(res["w1"] * res["x1"] + res["w2"] * res["x2"]) == res["total_weight"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"best value {_fmt(res['best_value'])}",
            f"first choice {_fmt(res['x1'])}",
            f"second choice {_fmt(res['x2'])}",
            f"total weight {_fmt(res['total_weight'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w1 = rng.randrange(0, 10)
        v1 = rng.randrange(0, 10)
        w2 = rng.randrange(0, 10)
        v2 = rng.randrange(0, 10)
        B = rng.randrange(0, 15)
        best = 0
        for x1 in (0, 1):
            for x2 in (0, 1):
                if w1 * x1 + w2 * x2 <= B:
                    best = max(best, v1 * x1 + v2 * x2)
        if best > 10:
            over += 1
    return f"100 seeded knapsacks: {over} with a best value above ten and {100 - over} at or under it."

inputs = {'w1': 4.0, 'v1': 6.0, 'w2': 6.0, 'v2': 8.0, 'capacity': 10.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

