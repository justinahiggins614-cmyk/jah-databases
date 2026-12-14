"""Demo program for the Arbitrary Precision Calculator Database (arbitrary-precision-calculator-signature).
Run: python3 demo-arbitrary-precision-calculator-signature.py
The calculator computes from the numbers given.
"""
# arbitrary-precision-calculator-signature record 1: What A Arbitrary Precision Calculator Is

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

from decimal import Decimal, ROUND_HALF_UP

def _dec_scaled(v, p):
    q = Decimal(1).scaleb(-p)
    d = Decimal(str(v)).quantize(q, rounding=ROUND_HALF_UP)
    return int(d.scaleb(p))

def _fmt_scaled(n, p):
    if n == 0:
        return "0"
    neg = n < 0
    n = abs(n)
    s = str(n).rjust(p + 1, "0") if p > 0 else str(n)
    out = s[:-p] + "." + s[-p:] if p > 0 else s
    if "." in out:
        out = out.rstrip("0").rstrip(".")
    return ("-" + out) if neg else out

def calc_compute(inp):
    a = inp.get("first")
    b = inp.get("second")
    p = inp.get("places")
    if not _is_num(a):
        return {"error": "The first number must be a number."}
    if not _is_num(b):
        return {"error": "The second number must be a number."}
    if not _is_whole(p) or p < 0 or p > 10:
        return {"error": "The places must be a whole number from zero to ten."}
    p = int(p)
    if b == 0:
        return {"error": "The second number cannot be zero, since division by zero has no answer."}
    A = _dec_scaled(a, p)
    B = _dec_scaled(b, p)
    if B == 0:
        return {"error": "The second number rounds to zero at the stated places, so the quotient has no answer."}
    return {"first": a, "second": b, "places": p,
            "sum": _fmt_scaled(A + B, p),
            "difference": _fmt_scaled(A - B, p),
            "product": _fmt_scaled(_div_round(A * B, 10 ** p), p),
            "quotient": _fmt_scaled(_div_round(A * 10 ** p, B), p)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('first'))} and {_fmt(inp.get('second'))} "
            f"at {_fmt(inp.get('places'))} places")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The sum is {_fmt(inp.get('first'))} plus {_fmt(inp.get('second'))}, "
            f"which is {_fmt(res['sum'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The sum is {_fmt(inp.get('first'))} plus {_fmt(inp.get('second'))}, which is {_fmt(res['sum'])}.",
            f"The difference is {_fmt(inp.get('first'))} minus {_fmt(inp.get('second'))}, which is {_fmt(res['difference'])}.",
            f"The product is {_fmt(res['product'])} and the quotient is {_fmt(res['quotient'])}."]

def alt_line(inp, res):
    return (f"Check the quotient the other way: the quotient times the second number is "
            f"the first number, to the stated places.")

def alt_agrees(inp, res):
    p = int(inp.get("places"))
    A = _dec_scaled(inp.get("first"), p)
    B = _dec_scaled(inp.get("second"), p)
    q = _div_round(A * 10 ** p, B)
    return abs(_div_round(q * B, 10 ** p) - A) <= 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"sum {_fmt(res['sum'])}",
            f"difference {_fmt(res['difference'])}",
            f"product {_fmt(res['product'])}",
            f"quotient {_fmt(res['quotient'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(-1000, 1001) / 100.0
        b = rng.randrange(-1000, 1001) / 100.0
        if b == 0:
            b = 0.5
        p = rng.randrange(0, 6)
        res = calc_compute({"first": a, "second": b, "places": p})
        if "error" not in res and float(res["quotient"]) > 1:
            over += 1
    return f"100 seeded precisions: {over} with a quotient over one and {100 - over} at or under it."

inputs = {'first': 0.1, 'second': 0.2, 'places': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

