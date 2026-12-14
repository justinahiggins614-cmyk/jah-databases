"""Demo program for the Enterprise Valuation Calculator Database (enterprise-valuation-calculator-signature).
Run: python3 demo-enterprise-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# enterprise-valuation-calculator-signature record 1: What A Enterprise Valuation Calculator Is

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
    _v = inp.get("market_cap")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The market capitalisation must be a number from zero to one million."}
    market_cap = _v
    _v = inp.get("total_debt")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total debt must be a number from zero to one million."}
    total_debt = _v
    _v = inp.get("cash")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The cash must be a number from zero to one million."}
    cash = _v
    enterprise_value = market_cap + total_debt - cash
    net_debt = total_debt - cash
    debt_share = _r5(_div0(total_debt, enterprise_value) * 100)
    equity_share = _r5(_div0(market_cap, enterprise_value) * 100)
    return {"market_cap": market_cap, "total_debt": total_debt, "cash": cash, "enterprise_value": enterprise_value, "net_debt": net_debt, "debt_share": debt_share, "equity_share": equity_share}

def _inputs_phrase(inp):
    return f"market capitalisation {_fmt(inp.get("market_cap"))}, total debt {_fmt(inp.get("total_debt"))}, cash {_fmt(inp.get("cash"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    market_cap = inp.get("market_cap")
    total_debt = inp.get("total_debt")
    cash = inp.get("cash")
    return f"The enterprise value is the market capitalisation plus the total debt minus the cash, which is {_fmt(res['enterprise_value'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    market_cap = inp.get("market_cap")
    total_debt = inp.get("total_debt")
    cash = inp.get("cash")
    return [f"The enterprise value is {_fmt(market_cap)} plus {_fmt(total_debt)} minus {_fmt(cash)}, which is {_fmt(res['enterprise_value'])}.", f"The net debt is {_fmt(total_debt)} minus {_fmt(cash)}, which is {_fmt(res['net_debt'])}.", f"The debt share is {_fmt(total_debt)} over {_fmt(res['enterprise_value'])} times a hundred, which is {_fmt(res['debt_share'])}."]

def alt_line(inp, res):
    market_cap = inp.get("market_cap")
    total_debt = inp.get("total_debt")
    cash = inp.get("cash")
    enterprise_value = res["enterprise_value"]
    net_debt = res["net_debt"]
    debt_share = res["debt_share"]
    equity_share = res["equity_share"]
    return f"Add the net debt to the market capitalisation: it gives {_fmt(res['net_debt'] + market_cap)}, the enterprise value."

def alt_agrees(inp, res):
    market_cap = inp.get("market_cap")
    total_debt = inp.get("total_debt")
    cash = inp.get("cash")
    enterprise_value = res["enterprise_value"]
    net_debt = res["net_debt"]
    debt_share = res["debt_share"]
    equity_share = res["equity_share"]
    return net_debt + market_cap == enterprise_value

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"enterprise value {_fmt(res['enterprise_value'])}", f"net debt {_fmt(res['net_debt'])}", f"debt share {_fmt(res['debt_share'])}", f"equity share {_fmt(res['equity_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        market_cap = rng.randrange(0, 100000001) / 100.0
        total_debt = rng.randrange(0, 100000001) / 100.0
        cash = rng.randrange(0, 100000001) / 100.0
        _r = calc_compute({"market_cap": market_cap, "total_debt": total_debt, "cash": cash})
        if "error" in _r:
            continue
        if _r["enterprise_value"] > 1000:
            over += 1
    return f"100 seeded enterprise valuation calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'market_cap': 5000, 'total_debt': 1000, 'cash': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

