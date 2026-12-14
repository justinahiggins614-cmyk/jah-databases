"""Demo program for the Market Share Calculator Database (market-share-calculator-signature).
Run: python3 demo-market-share-calculator-signature.py
The calculator computes from the numbers given.
"""
# market-share-calculator-signature record 1: What A Market Share Calculator Is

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
    _v = inp.get("company_sales")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The company sales must be a number from zero to one million."}
    company_sales = _v
    _v = inp.get("total_sales")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total market sales must be a number from zero to one million."}
    total_sales = _v
    if company_sales > total_sales:
        return {"error": "The company sales cannot be more than the total market sales."}
    market_share = _r5(_div0(company_sales, total_sales) * 100)
    remaining_share = 100 - market_share
    competitor_sales = total_sales - company_sales
    share_ratio = _r5(_div0(company_sales, total_sales))
    return {"company_sales": company_sales, "total_sales": total_sales, "market_share": market_share, "remaining_share": remaining_share, "competitor_sales": competitor_sales, "share_ratio": share_ratio}

def _inputs_phrase(inp):
    return f"company sales {_fmt(inp.get("company_sales"))}, total market sales {_fmt(inp.get("total_sales"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    company_sales = inp.get("company_sales")
    total_sales = inp.get("total_sales")
    return f"The market share is the company sales over the total market sales, times a hundred, which is {_fmt(res['market_share'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    company_sales = inp.get("company_sales")
    total_sales = inp.get("total_sales")
    return [f"The market share is {_fmt(company_sales)} over {_fmt(total_sales)} times a hundred, which is {_fmt(res['market_share'])}.", f"The competitor sales are {_fmt(total_sales)} minus {_fmt(company_sales)}, which is {_fmt(res['competitor_sales'])}.", f"The remaining share is a hundred minus {_fmt(res['market_share'])}, which is {_fmt(res['remaining_share'])}."]

def alt_line(inp, res):
    company_sales = inp.get("company_sales")
    total_sales = inp.get("total_sales")
    market_share = res["market_share"]
    remaining_share = res["remaining_share"]
    competitor_sales = res["competitor_sales"]
    share_ratio = res["share_ratio"]
    return f"Add the market share and the remaining share: they give {_fmt(res['market_share'] + res['remaining_share'])}, a hundred in all, when the total sales are not zero."

def alt_agrees(inp, res):
    company_sales = inp.get("company_sales")
    total_sales = inp.get("total_sales")
    market_share = res["market_share"]
    remaining_share = res["remaining_share"]
    competitor_sales = res["competitor_sales"]
    share_ratio = res["share_ratio"]
    return total_sales == 0 or abs(market_share + remaining_share - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"market share {_fmt(res['market_share'])}", f"remaining share {_fmt(res['remaining_share'])}", f"competitor sales {_fmt(res['competitor_sales'])}", f"share ratio {_fmt(res['share_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        company_sales = rng.randrange(0, 100000001) / 100.0
        total_sales = rng.randrange(0, 100000001) / 100.0
        if company_sales > total_sales: company_sales = total_sales
        _r = calc_compute({"company_sales": company_sales, "total_sales": total_sales})
        if "error" in _r:
            continue
        if _r["market_share"] > 50:
            over += 1
    return f"100 seeded market share calculators: {over} with more than fifty and {100 - over} at or under it."

inputs = {'company_sales': 250, 'total_sales': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

