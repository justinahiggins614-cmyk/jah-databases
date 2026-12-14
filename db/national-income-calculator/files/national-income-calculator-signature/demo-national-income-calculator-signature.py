"""Demo program for the National Income Calculator Database (national-income-calculator-signature).
Run: python3 demo-national-income-calculator-signature.py
The calculator computes from the numbers given.
"""
# national-income-calculator-signature record 1: What A National Income Calculator Is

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
    _v = inp.get("wages")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The wages must be a number from zero to one million."}
    wages = _v
    _v = inp.get("rents")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The rents must be a number from zero to one million."}
    rents = _v
    _v = inp.get("interest")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The interest must be a number from zero to one million."}
    interest = _v
    _v = inp.get("profits")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The profits must be a number from zero to one million."}
    profits = _v
    national_income = wages + rents + interest + profits
    wages_share = _r5(_div0(wages, national_income) * 100)
    rents_share = _r5(_div0(rents, national_income) * 100)
    interest_share = _r5(_div0(interest, national_income) * 100)
    profits_share = _r5(_div0(profits, national_income) * 100)
    return {"wages": wages, "rents": rents, "interest": interest, "profits": profits, "national_income": national_income, "wages_share": wages_share, "rents_share": rents_share, "interest_share": interest_share, "profits_share": profits_share}

def _inputs_phrase(inp):
    return f"wages {_fmt(inp.get("wages"))}, rents {_fmt(inp.get("rents"))}, interest {_fmt(inp.get("interest"))}, profits {_fmt(inp.get("profits"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    wages = inp.get("wages")
    rents = inp.get("rents")
    interest = inp.get("interest")
    profits = inp.get("profits")
    return f"The national income is the wages plus the rents plus the interest plus the profits, which is {_fmt(res['national_income'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    wages = inp.get("wages")
    rents = inp.get("rents")
    interest = inp.get("interest")
    profits = inp.get("profits")
    return [f"The national income is {_fmt(wages)} plus {_fmt(rents)} plus {_fmt(interest)} plus {_fmt(profits)}, which is {_fmt(res['national_income'])}.", f"The wages share is {_fmt(wages)} over {_fmt(res['national_income'])} times a hundred, which is {_fmt(res['wages_share'])}.", f"The profits share is {_fmt(profits)} over {_fmt(res['national_income'])} times a hundred, which is {_fmt(res['profits_share'])}."]

def alt_line(inp, res):
    wages = inp.get("wages")
    rents = inp.get("rents")
    interest = inp.get("interest")
    profits = inp.get("profits")
    national_income = res["national_income"]
    wages_share = res["wages_share"]
    rents_share = res["rents_share"]
    interest_share = res["interest_share"]
    profits_share = res["profits_share"]
    return f"Add the four shares: they give {_fmt(res['wages_share'] + res['rents_share'] + res['interest_share'] + res['profits_share'])}, a hundred in all, when the income is not zero."

def alt_agrees(inp, res):
    wages = inp.get("wages")
    rents = inp.get("rents")
    interest = inp.get("interest")
    profits = inp.get("profits")
    national_income = res["national_income"]
    wages_share = res["wages_share"]
    rents_share = res["rents_share"]
    interest_share = res["interest_share"]
    profits_share = res["profits_share"]
    return national_income == 0 or abs(wages_share + rents_share + interest_share + profits_share - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"national income {_fmt(res['national_income'])}", f"wages share {_fmt(res['wages_share'])}", f"rents share {_fmt(res['rents_share'])}", f"interest share {_fmt(res['interest_share'])}", f"profits share {_fmt(res['profits_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        wages = rng.randrange(0, 100000001) / 100.0
        rents = rng.randrange(0, 100000001) / 100.0
        interest = rng.randrange(0, 100000001) / 100.0
        profits = rng.randrange(0, 100000001) / 100.0
        _r = calc_compute({"wages": wages, "rents": rents, "interest": interest, "profits": profits})
        if "error" in _r:
            continue
        if _r["national_income"] > 1000:
            over += 1
    return f"100 seeded national income calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'wages': 500, 'rents': 100, 'interest': 80, 'profits': 320}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

