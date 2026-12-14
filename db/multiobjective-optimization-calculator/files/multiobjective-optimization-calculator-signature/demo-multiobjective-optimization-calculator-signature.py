"""Demo program for the Multiobjective Optimization Calculator Database (multiobjective-optimization-calculator-signature).
Run: python3 demo-multiobjective-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiobjective-optimization-calculator-signature record 1: What A Multiobjective Optimization Calculator Is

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
    n = inp.get("n")
    w = inp.get("w")
    if not _is_whole(n) or n < 1:
        return {"error": "The count must be a whole number of at least one."}
    if not _is_num(w):
        return {"error": "The weight must be a number."}
    if w < 0 or w > 1:
        return {"error": "The weight must lie between zero and one."}
    n = int(n)
    x = n if w < 0.5 else 1
    f1, f2 = x, n - x + 1
    return {"n": n, "w": w, "best_x": x, "f1": f1, "f2": f2,
            "weighted": _r5(w * f1 + (1 - w) * f2)}

def _inputs_phrase(inp):
    return (f"A count of {_fmt(inp.get('n'))} with a weight of {_fmt(inp.get('w'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first objective is {_fmt(res['f1'])} and the second is {_fmt(res['f2'])}, "
            f"so the best x is {_fmt(res['best_x'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first objective is {_fmt(res['f1'])} and the second objective is {_fmt(res['f2'])}.",
            f"The weighted sum is the weight times the first plus one minus the weight times the second, which is {_fmt(res['weighted'])}.",
            f"The best x is {_fmt(res['best_x'])}, the end the weight favors."]

def alt_line(inp, res):
    return (f"Work the weighted sum from the best point: {_fmt(inp.get('w'))} times "
            f"{_fmt(res['f1'])} plus one minus {_fmt(inp.get('w'))} times {_fmt(res['f2'])} "
            f"is {_fmt(res['weighted'])}, the weighted sum.")

def alt_agrees(inp, res):
    return _r5(res["w"] * res["f1"] + (1 - res["w"]) * res["f2"]) == res["weighted"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"best x {_fmt(res['best_x'])}",
            f"weighted {_fmt(res['weighted'])}",
            f"first objective {_fmt(res['f1'])}",
            f"second objective {_fmt(res['f2'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 10)
        w = rng.randrange(0, 5) / 4
        x = n if w < 0.5 else 1
        if w * x + (1 - w) * (n - x + 1) > 2:
            over += 1
    return f"100 seeded tradeoffs: {over} with a weighted sum above two and {100 - over} at or under it."

inputs = {'n': 6, 'w': 0.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

