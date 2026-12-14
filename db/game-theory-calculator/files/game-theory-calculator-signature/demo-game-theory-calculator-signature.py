"""Demo program for the Game Theory Calculator Database (game-theory-calculator-signature).
Run: python3 demo-game-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# game-theory-calculator-signature record 1: What A Game Theory Calculator Is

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

def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    d = inp.get("d")
    for v in (a, b, c, d):
        if not _is_num(v):
            return {"error": "Every payoff must be a number."}
    denom = a - b - c + d
    if denom == 0:
        return {"error": "The payoff matrix has no mixed strategy inside the range."}
    p_raw = (d - c) / denom
    q_raw = (d - b) / denom
    if p_raw < 0 or p_raw > 1 or q_raw < 0 or q_raw > 1:
        return {"error": "The mixed strategy falls outside the range from zero to one."}
    p = _r5(p_raw)
    q = _r5(q_raw)
    ev = _r5(p * q * a + p * (1 - q) * b + (1 - p) * q * c + (1 - p) * (1 - q) * d)
    return {"a": a, "b": b, "c": c, "d": d,
            "row_mix": p, "column_mix": q, "expected_payoff": ev}

def _inputs_phrase(inp):
    return (f"payoffs {_fmt(inp.get('a'))}, {_fmt(inp.get('b'))}, "
            f"{_fmt(inp.get('c'))}, and {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The row mix is {_fmt(res['row_mix'])} and the column mix is "
            f"{_fmt(res['column_mix'])}, so the expected payoff is {_fmt(res['expected_payoff'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b, c, d = inp.get("a"), inp.get("b"), inp.get("c"), inp.get("d")
    p, q = res["row_mix"], res["column_mix"]
    denom = a - b - c + d
    top = _r5(p * q * a + p * (1 - q) * b)
    bottom = _r5((1 - p) * q * c + (1 - p) * (1 - q) * d)
    return [f"The row mix is {_fmt(d - c)} over {_fmt(denom)}, which is {_fmt(p)}, and the column mix is {_fmt(d - b)} over {_fmt(denom)}, which is {_fmt(q)}.",
            f"The top row gives {_fmt(p * q * a)} plus {_fmt(p * (1 - q) * b)}, which is {_fmt(top)}.",
            f"The bottom row gives {_fmt((1 - p) * q * c)} plus {_fmt((1 - p) * (1 - q) * d)}, which is {_fmt(bottom)}.",
            f"The expected payoff is {_fmt(top)} plus {_fmt(bottom)}, which is {_fmt(res['expected_payoff'])}."]

def alt_line(inp, res):
    a, b, c, d = inp.get("a"), inp.get("b"), inp.get("c"), inp.get("d")
    p, q = res["row_mix"], res["column_mix"]
    top = _r5(p * q * a + p * (1 - q) * b)
    bottom = _r5((1 - p) * q * c + (1 - p) * (1 - q) * d)
    return (f"Add the two rows: the top row gives {_fmt(top)} and the bottom row "
            f"gives {_fmt(bottom)}, and the sum is {_fmt(res['expected_payoff'])}.")

def alt_agrees(inp, res):
    a, b, c, d = inp.get("a"), inp.get("b"), inp.get("c"), inp.get("d")
    p, q = res["row_mix"], res["column_mix"]
    top = _r5(p * q * a + p * (1 - q) * b)
    bottom = _r5((1 - p) * q * c + (1 - p) * (1 - q) * d)
    return abs(top + bottom - res["expected_payoff"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"row mix {_fmt(res['row_mix'])}",
            f"column mix {_fmt(res['column_mix'])}",
            f"expected payoff {_fmt(res['expected_payoff'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = 1 + rng.randrange(0, 9)
        d = 1 + rng.randrange(0, 9)
        p = d / (a + d)
        q = d / (a + d)
        ev = p * q * a + (1 - p) * (1 - q) * d
        if ev > 2:
            over += 1
    return f"100 seeded games: {over} with an expected payoff over 2 and {100 - over} at or under it."

inputs = {'a': 3, 'b': 0, 'c': 0, 'd': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

