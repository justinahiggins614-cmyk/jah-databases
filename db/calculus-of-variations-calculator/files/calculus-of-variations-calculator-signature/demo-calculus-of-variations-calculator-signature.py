"""Demo program for the Calculus of Variations Calculator Database (calculus-of-variations-calculator-signature).
Run: python3 demo-calculus-of-variations-calculator-signature.py
The calculator computes from the numbers given.
"""
# calculus-of-variations-calculator-signature record 1: What A Calculus of Variations Calculator Is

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
    y = inp.get("y")
    dy = inp.get("dy")
    x = inp.get("x")
    if not _is_num(y) or y < -1000 or y > 1000:
        return {"error": "The value must be a number from -1000 to 1000."}
    if not _is_num(dy) or dy < -1000 or dy > 1000:
        return {"error": "The derivative must be a number from -1000 to 1000."}
    if not _is_num(x) or x < -1000 or x > 1000:
        return {"error": "The position must be a number from -1000 to 1000."}
    L_u = y * y + dy * dy
    lagrangian = _r5(L_u)
    action = _r5(L_u * x)
    y_squared = _r5(y * y)
    dy_squared = _r5(dy * dy)
    return {"y": y, "dy": dy, "x": x, "lagrangian": lagrangian, "action": action, "y_squared": y_squared, "dy_squared": dy_squared}
def _inputs_phrase(inp):
    return f"a calculus of variations calculator with value {_fmt(inp.get('y'))}, derivative {_fmt(inp.get('dy'))} and position {_fmt(inp.get('x'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Lagrangian is {_fmt(res['lagrangian'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Lagrangian is {_fmt(res['lagrangian'])}.", f"The action is {_fmt(res['action'])}.", f"The value squared is {_fmt(res['y_squared'])}."]
def alt_line(inp, res):
    return f"Check the action the other way: the action over the position is {_fmt(_r5(res['action'] / res['x']))}, which is the Lagrangian."
def alt_agrees(inp, res):
    return abs(res["action"] / res["x"] - res["lagrangian"]) <= 0.01 * max(1.0, abs(res["lagrangian"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Lagrangian {_fmt(res['lagrangian'])}", f"action {_fmt(res['action'])}", f"value squared {_fmt(res['y_squared'])}", f"derivative squared {_fmt(res['dy_squared'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['y'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['dy'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['x'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['lagrangian'] > 25:
            over += 1
    return f'100 seeded calculus of variations calculators: {over} with Lagrangian over 25 and {100 - over} at or under it.'

inputs = {'y': 3, 'dy': 4, 'x': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

