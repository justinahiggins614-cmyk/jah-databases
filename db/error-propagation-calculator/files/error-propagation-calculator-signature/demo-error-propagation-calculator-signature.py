"""Demo program for the Error Propagation Calculator Database (error-propagation-calculator-signature).
Run: python3 demo-error-propagation-calculator-signature.py
The calculator computes from the numbers given.
"""
# error-propagation-calculator-signature record 1: What An Error Propagation Calculator Is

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
    x = inp.get("x_value")
    ex = inp.get("x_error")
    y = inp.get("y_value")
    ey = inp.get("y_error")
    if not _is_num(x) or x < -1000000 or x > 1000000:
        return {"error": "The first value must be a number from negative one million to one million."}
    if not _is_num(ex) or ex < 0 or ex > 1000000:
        return {"error": "The first error must be a number from zero to one million."}
    if not _is_num(y) or y < -1000000 or y > 1000000:
        return {"error": "The second value must be a number from negative one million to one million."}
    if not _is_num(ey) or ey < 0 or ey > 1000000:
        return {"error": "The second error must be a number from zero to one million."}
    s = _r5(x + y)
    serr = _r5(math.sqrt(ex * ex + ey * ey))
    prod = _r5(x * y)
    if x == 0 or y == 0:
        perr = 0.0
    else:
        perr = _r5(abs(prod) * math.sqrt((ex / x) ** 2 + (ey / y) ** 2))
    return {"x_value": x, "x_error": ex,
            "y_value": y, "y_error": ey,
            "sum": s, "sum_error": serr,
            "product": prod, "product_error": perr}
def _inputs_phrase(inp):
    return f"an error propagation of {_fmt(inp.get('x_value'))} plus or minus {_fmt(inp.get('x_error'))} with {_fmt(inp.get('y_value'))} plus or minus {_fmt(inp.get('y_error'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sum is {_fmt(inp.get('x_value'))} plus {_fmt(inp.get('y_value'))}, which is {_fmt(res['sum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sum is {_fmt(inp.get('x_value'))} plus {_fmt(inp.get('y_value'))}, which is {_fmt(res['sum'])}." , f"The sum error is the square root of {_fmt(inp.get('x_error'))} squared plus {_fmt(inp.get('y_error'))} squared, which is {_fmt(res['sum_error'])}." , f"The product is {_fmt(inp.get('x_value'))} times {_fmt(inp.get('y_value'))}, which is {_fmt(res['product'])}." ]
def alt_line(inp, res):
    return f"Check the sum the other way: the sum minus the first value is {_fmt(_r5(res['sum'] - res['x_value']))}, which is the second value." 
def alt_agrees(inp, res):
    return abs(_r5(res["sum"] - res["x_value"]) - res["y_value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sum {_fmt(res['sum'])}", f"sum error {_fmt(res['sum_error'])}", f"product {_fmt(res['product'])}", f"product error {_fmt(res['product_error'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ex = rng.randrange(0, 100000001) / 100
        ey = rng.randrange(0, 100000001) / 100
        if math.sqrt(ex * ex + ey * ey) > 1000:
            over += 1
    return f'100 seeded propagations: {over} with a sum error over one thousand and {100 - over} at or under it.'

inputs = {'x_value': 10, 'x_error': 0.5, 'y_value': 20, 'y_error': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

