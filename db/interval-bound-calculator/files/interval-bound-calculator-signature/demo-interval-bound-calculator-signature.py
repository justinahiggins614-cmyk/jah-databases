"""Demo program for the Interval Bound Calculator Database (interval-bound-calculator-signature).
Run: python3 demo-interval-bound-calculator-signature.py
The calculator computes from the numbers given.
"""
# interval-bound-calculator-signature record 1: What A Interval Bound Calculator Is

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
    a_lo = inp.get("first_low")
    a_hi = inp.get("first_high")
    b_lo = inp.get("second_low")
    b_hi = inp.get("second_high")
    for key, val in (("first_low", a_lo), ("first_high", a_hi),
                     ("second_low", b_lo), ("second_high", b_hi)):
        if not _is_num(val):
            return {"error": "Every interval end must be a number."}
    if a_lo > a_hi:
        return {"error": "The first low end cannot be larger than the first high end."}
    if b_lo > b_hi:
        return {"error": "The second low end cannot be larger than the second high end."}
    prods = [a_lo * b_lo, a_lo * b_hi, a_hi * b_lo, a_hi * b_hi]
    return {"first_low": a_lo, "first_high": a_hi,
            "second_low": b_lo, "second_high": b_hi,
            "sum_low": _r5(a_lo + b_lo), "sum_high": _r5(a_hi + b_hi),
            "diff_low": _r5(a_lo - b_hi), "diff_high": _r5(a_hi - b_lo),
            "prod_low": _r5(min(prods)), "prod_high": _r5(max(prods)),
            "width_a": _r5(a_hi - a_lo), "width_b": _r5(b_hi - b_lo)}

def _inputs_phrase(inp):
    return (f"[{_fmt(inp.get('first_low'))}, {_fmt(inp.get('first_high'))}] and "
            f"[{_fmt(inp.get('second_low'))}, {_fmt(inp.get('second_high'))}]")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The sum interval runs from {_fmt(inp.get('first_low'))} plus "
            f"{_fmt(inp.get('second_low'))} to {_fmt(inp.get('first_high'))} plus "
            f"{_fmt(inp.get('second_high'))}, which is [{_fmt(res['sum_low'])}, {_fmt(res['sum_high'])}].")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The sum interval runs from {_fmt(inp.get('first_low'))} plus {_fmt(inp.get('second_low'))} to {_fmt(inp.get('first_high'))} plus {_fmt(inp.get('second_high'))}, which is [{_fmt(res['sum_low'])}, {_fmt(res['sum_high'])}].",
            f"The difference interval runs from {_fmt(inp.get('first_low'))} minus {_fmt(inp.get('second_high'))} to {_fmt(inp.get('first_high'))} minus {_fmt(inp.get('second_low'))}, which is [{_fmt(res['diff_low'])}, {_fmt(res['diff_high'])}].",
            f"The product interval runs from {_fmt(res['prod_low'])} to {_fmt(res['prod_high'])}, and the widths are {_fmt(res['width_a'])} and {_fmt(res['width_b'])}."]

def alt_line(inp, res):
    return (f"Check the widths the other way: the high end minus the low end of the first interval is "
            f"{_fmt(res['width_a'])}, and of the second interval is {_fmt(res['width_b'])}.")

def alt_agrees(inp, res):
    return (abs(res["width_a"] - _r5(res["first_high"] - res["first_low"])) <= 0.00001
            and abs(res["width_b"] - _r5(res["second_high"] - res["second_low"])) <= 0.00001)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"sum interval [{_fmt(res['sum_low'])}, {_fmt(res['sum_high'])}]",
            f"difference interval [{_fmt(res['diff_low'])}, {_fmt(res['diff_high'])}]",
            f"product interval [{_fmt(res['prod_low'])}, {_fmt(res['prod_high'])}]",
            f"widths {_fmt(res['width_a'])} and {_fmt(res['width_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a_lo = rng.randrange(-10, 11)
        a_hi = a_lo + rng.randrange(0, 11)
        if a_hi - a_lo > 5:
            over += 1
    return f"100 seeded intervals: {over} with a first width over five and {100 - over} at or under it."

inputs = {'first_low': 1, 'first_high': 2, 'second_low': 3, 'second_high': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

