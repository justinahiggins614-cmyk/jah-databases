"""Demo program for the Linear Programming Calculator Database (linear-programming-calculator-signature).
Run: python3 demo-linear-programming-calculator-signature.py
The calculator computes from the numbers given.
"""
# linear-programming-calculator-signature record 1: What A Linear Programming Calculator Is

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
    p = inp.get("p")
    q = inp.get("q")
    B = inp.get("budget")
    if not _is_num(p):
        return {"error": "The first coefficient must be a number."}
    if not _is_num(q):
        return {"error": "The second coefficient must be a number."}
    if not _is_num(B):
        return {"error": "The budget must be a number."}
    if p < 0:
        return {"error": "The first coefficient cannot be negative, since the gain is never negative."}
    if q < 0:
        return {"error": "The second coefficient cannot be negative, since the gain is never negative."}
    if B <= 0:
        return {"error": "The budget must be larger than zero."}
    if p >= q:
        xs, ys = B, 0.0
    else:
        xs, ys = 0.0, B
    return {"p": p, "q": q, "budget": B,
            "x_star": xs, "y_star": ys,
            "objective": _r5(p * xs + q * ys),
            "slack": _r5(B - xs - ys)}

def _inputs_phrase(inp):
    return (f"Coefficients of {_fmt(inp.get('p'))} and {_fmt(inp.get('q'))} with "
            f"a budget of {_fmt(inp.get('budget'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The larger coefficient wins the whole budget, so the best x is "
            f"{_fmt(res['x_star'])} and the best y is {_fmt(res['y_star'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The best x is {_fmt(res['x_star'])} and the best y is {_fmt(res['y_star'])}.",
            f"The objective is {_fmt(inp.get('p'))} times the best x plus {_fmt(inp.get('q'))} times the best y, which is {_fmt(res['objective'])}.",
            f"The slack is the budget minus the best x minus the best y, which is {_fmt(res['slack'])}."]

def alt_line(inp, res):
    return (f"Work the objective from the best point: {_fmt(inp.get('p'))} times "
            f"{_fmt(res['x_star'])} plus {_fmt(inp.get('q'))} times {_fmt(res['y_star'])} "
            f"is {_fmt(res['objective'])}, the objective.")

def alt_agrees(inp, res):
    return _r5(res["p"] * res["x_star"] + res["q"] * res["y_star"]) == res["objective"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"best x {_fmt(res['x_star'])}",
            f"best y {_fmt(res['y_star'])}",
            f"objective {_fmt(res['objective'])}",
            f"slack {_fmt(res['slack'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 6)
        q = rng.randrange(1, 6)
        B = rng.randrange(1, 10)
        if max(p, q) * B > 10:
            over += 1
    return f"100 seeded programs: {over} with an objective above ten and {100 - over} at or under it."

inputs = {'p': 3.0, 'q': 2.0, 'budget': 4.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

