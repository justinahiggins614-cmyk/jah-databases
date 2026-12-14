"""Demo program for the Interest on Judgment Calculator Database (interest-on-judgment-calculator-signature).
Run: python3 demo-interest-on-judgment-calculator-signature.py
The calculator computes from the numbers given.
"""
# interest-on-judgment-calculator-signature record 1: What A Interest on Judgment Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("principal")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The principal must be a number from zero to one million."}
    principal = _v
    _v = inp.get("annual_rate")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The annual rate must be a number from zero to one hundred."}
    annual_rate = _v
    _v = inp.get("years")
    if not _is_whole(_v) or _v < 0 or _v > 100:
        return {"error": "The years must be a whole number from zero to one hundred."}
    years = int(_v)
    _v = inp.get("extra_days")
    if not _is_whole(_v) or _v < 0 or _v > 364:
        return {"error": "The extra days must be a whole number from zero to 364."}
    extra_days = int(_v)
    interest = _r5(principal * annual_rate / 100 * (years + extra_days / 365))
    total_due = _r5(principal + interest)
    daily_interest = _r5(_div0(principal * annual_rate / 100, 365))
    rate_echo = annual_rate
    return {"principal": principal, "annual_rate": annual_rate, "years": years, "extra_days": extra_days, "interest": interest, "total_due": total_due, "daily_interest": daily_interest, "rate_echo": rate_echo}

def _inputs_phrase(inp):
    return f"principal {_fmt(inp.get("principal"))}, annual rate {_fmt(inp.get("annual_rate"))}, years {_fmt(inp.get("years"))}, extra days {_fmt(inp.get("extra_days"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    principal = inp.get("principal")
    annual_rate = inp.get("annual_rate")
    years = inp.get("years")
    extra_days = inp.get("extra_days")
    return f"The interest is the principal times the annual rate over a hundred times the years, which is {_fmt(res['interest'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    principal = inp.get("principal")
    annual_rate = inp.get("annual_rate")
    years = inp.get("years")
    extra_days = inp.get("extra_days")
    return [f"The interest is {_fmt(principal)} times {_fmt(annual_rate)} over a hundred times {_fmt(years)} years and {_fmt(extra_days)} days, which is {_fmt(res['interest'])}.", f"The total due is {_fmt(principal)} plus {_fmt(res['interest'])}, which is {_fmt(res['total_due'])}.", f"The daily interest is {_fmt(principal)} times {_fmt(annual_rate)} over a hundred over three hundred and sixty-five, which is {_fmt(res['daily_interest'])}."]

def alt_line(inp, res):
    principal = inp.get("principal")
    annual_rate = inp.get("annual_rate")
    years = inp.get("years")
    extra_days = inp.get("extra_days")
    interest = res["interest"]
    total_due = res["total_due"]
    daily_interest = res["daily_interest"]
    rate_echo = res["rate_echo"]
    return f"Add the interest to the principal: it gives {_fmt(res['interest'] + principal)}, the total due."

def alt_agrees(inp, res):
    principal = inp.get("principal")
    annual_rate = inp.get("annual_rate")
    years = inp.get("years")
    extra_days = inp.get("extra_days")
    interest = res["interest"]
    total_due = res["total_due"]
    daily_interest = res["daily_interest"]
    rate_echo = res["rate_echo"]
    return abs(interest + principal - total_due) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"interest {_fmt(res['interest'])}", f"total due {_fmt(res['total_due'])}", f"daily interest {_fmt(res['daily_interest'])}", f"annual rate {_fmt(res['rate_echo'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        principal = rng.randrange(0, 100000001) / 100.0
        annual_rate = rng.randrange(0, 10001) / 100.0
        years = rng.randrange(0, 101)
        extra_days = rng.randrange(0, 365)
        _r = calc_compute({"principal": principal, "annual_rate": annual_rate, "years": years, "extra_days": extra_days})
        if "error" in _r:
            continue
        if _r["interest"] > 100:
            over += 1
    return f"100 seeded interest on judgment calculators: {over} with more than one hundred and {100 - over} at or under it."

inputs = {'principal': 10000, 'annual_rate': 6, 'years': 2, 'extra_days': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

