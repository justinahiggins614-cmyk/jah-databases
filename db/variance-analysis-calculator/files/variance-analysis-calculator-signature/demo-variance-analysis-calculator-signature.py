"""Demo program for the Variance Analysis Calculator Database (variance-analysis-calculator-signature).
Run: python3 demo-variance-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# variance-analysis-calculator-signature record 1: What A Variance Analysis Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    standard_price = inp.get("standard_price")
    if not _is_num(standard_price) or standard_price < 0.01 or standard_price > 10000:
        return {"error": "The standard price must be a number from one hundredth to ten thousand."}
    actual_price = inp.get("actual_price")
    if not _is_num(actual_price) or actual_price < 0.01 or actual_price > 10000:
        return {"error": "The actual price must be a number from one hundredth to ten thousand."}
    standard_quantity = inp.get("standard_quantity")
    if not _is_whole(standard_quantity) or standard_quantity < 1 or standard_quantity > 1000000:
        return {"error": "The standard quantity must be a whole number from one to one million."}
    actual_quantity = inp.get("actual_quantity")
    if not _is_whole(actual_quantity) or actual_quantity < 1 or actual_quantity > 1000000:
        return {"error": "The actual quantity must be a whole number from one to one million."}
    price_variance = _r5((actual_price - standard_price) * actual_quantity)
    quantity_variance = _r5((actual_quantity - standard_quantity) * standard_price)
    total_variance = _r5(price_variance + quantity_variance)
    variance_pct = _r5(total_variance / (standard_price * standard_quantity) * 100)
    return {"standard_price": standard_price, "actual_price": actual_price, "standard_quantity": int(standard_quantity), "actual_quantity": int(actual_quantity), "price_variance": price_variance, "quantity_variance": quantity_variance, "total_variance": total_variance, "variance_pct": variance_pct}
def _inputs_phrase(inp):
    return f"a variance case with a standard price of {_fmt(inp.get('standard_price'))} and an actual price of {_fmt(inp.get('actual_price'))}, a standard quantity of {_fmt(inp.get('standard_quantity'))} and an actual quantity of {_fmt(inp.get('actual_quantity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total variance is {_fmt(res['price_variance'])} plus {_fmt(res['quantity_variance'])}, which is {_fmt(res['total_variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The price variance is {_fmt(inp.get('actual_price'))} minus {_fmt(inp.get('standard_price'))}, times {_fmt(inp.get('actual_quantity'))}, which is {_fmt(res['price_variance'])}." , f"The quantity variance is {_fmt(inp.get('actual_quantity'))} minus {_fmt(inp.get('standard_quantity'))}, times {_fmt(inp.get('standard_price'))}, which is {_fmt(res['quantity_variance'])}." , f"The total variance is {_fmt(res['price_variance'])} plus {_fmt(res['quantity_variance'])}, which is {_fmt(res['total_variance'])}." ]
def alt_line(inp, res):
    return f"Check the price variance the other way: the actual spend minus the standard price at the actual quantity is {_fmt(_r5(res['actual_price'] * res['actual_quantity'] - res['standard_price'] * res['actual_quantity']))}, which is the price variance." 
def alt_agrees(inp, res):
    return abs(res["price_variance"] - _r5(res["actual_price"] * res["actual_quantity"] - res["standard_price"] * res["actual_quantity"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"price variance {_fmt(res['price_variance'])}", f"quantity variance {_fmt(res['quantity_variance'])}", f"total variance {_fmt(res['total_variance'])}", f"variance percent {_fmt(res['variance_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'standard_price': 5, 'actual_price': 6, 'standard_quantity': 1000, 'actual_quantity': 900}
        inp2['standard_price'] = rng.randrange(1, 1000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['price_variance'] > 900.0:
            over += 1
    return f'100 seeded variance analysis calculators: {over} above the textbook price variance and {100 - over} at or under it.'

inputs = {'standard_price': 5, 'actual_price': 6, 'standard_quantity': 1000, 'actual_quantity': 900}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

