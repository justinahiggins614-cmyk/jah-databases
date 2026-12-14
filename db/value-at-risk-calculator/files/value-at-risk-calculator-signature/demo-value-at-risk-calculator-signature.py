"""Demo program for the Value at Risk Calculator Database (value-at-risk-calculator-signature).
Run: python3 demo-value-at-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# value-at-risk-calculator-signature record 1: What A Value at Risk Calculator Is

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
    _v = inp.get("portfolio_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The portfolio value must be a number from zero to one million."}
    portfolio_value = _v
    _v = inp.get("z_score")
    if not _is_num(_v) or _v < 0 or _v > 5:
        return {"error": "The z score must be a number from zero to five."}
    z_score = _v
    _v = inp.get("volatility")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The daily volatility must be a number from zero to one hundred."}
    volatility = _v
    _v = inp.get("horizon_days")
    if not _is_whole(_v) or _v < 0 or _v > 365:
        return {"error": "The horizon in days must be a whole number from zero to three hundred and sixty-five."}
    horizon_days = int(_v)
    if horizon_days == 0 and portfolio_value > 0:
        return {"error": "The horizon in days cannot be zero when the portfolio has value."}
    daily_var = _r5(portfolio_value * z_score * volatility / 100)
    var_amount = _r5(daily_var * math.sqrt(horizon_days))
    var_pct = _r5(z_score * volatility / 100 * math.sqrt(horizon_days) * 100)
    remaining_value = _r5(portfolio_value - var_amount)
    return {"portfolio_value": portfolio_value, "z_score": z_score, "volatility": volatility, "horizon_days": horizon_days, "daily_var": daily_var, "var_amount": var_amount, "var_pct": var_pct, "remaining_value": remaining_value}

def _inputs_phrase(inp):
    return f"portfolio value {_fmt(inp.get("portfolio_value"))}, z score {_fmt(inp.get("z_score"))}, daily volatility {_fmt(inp.get("volatility"))}, horizon in days {_fmt(inp.get("horizon_days"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    portfolio_value = inp.get("portfolio_value")
    z_score = inp.get("z_score")
    volatility = inp.get("volatility")
    horizon_days = inp.get("horizon_days")
    return f"The value at risk is the daily value at risk times the square root of the horizon, which is {_fmt(res['var_amount'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    portfolio_value = inp.get("portfolio_value")
    z_score = inp.get("z_score")
    volatility = inp.get("volatility")
    horizon_days = inp.get("horizon_days")
    return [f"The daily value at risk is {_fmt(portfolio_value)} times {_fmt(z_score)} times {_fmt(volatility)} over a hundred, which is {_fmt(res['daily_var'])}.", f"The value at risk is {_fmt(res['daily_var'])} times the square root of {_fmt(horizon_days)}, which is {_fmt(res['var_amount'])}.", f"The remaining value is {_fmt(portfolio_value)} minus {_fmt(res['var_amount'])}, which is {_fmt(res['remaining_value'])}."]

def alt_line(inp, res):
    portfolio_value = inp.get("portfolio_value")
    z_score = inp.get("z_score")
    volatility = inp.get("volatility")
    horizon_days = inp.get("horizon_days")
    daily_var = res["daily_var"]
    var_amount = res["var_amount"]
    var_pct = res["var_pct"]
    remaining_value = res["remaining_value"]
    return f"Add the value at risk to the remaining value: it gives {_fmt(res['var_amount'] + res['remaining_value'])}, the portfolio value."

def alt_agrees(inp, res):
    portfolio_value = inp.get("portfolio_value")
    z_score = inp.get("z_score")
    volatility = inp.get("volatility")
    horizon_days = inp.get("horizon_days")
    daily_var = res["daily_var"]
    var_amount = res["var_amount"]
    var_pct = res["var_pct"]
    remaining_value = res["remaining_value"]
    return abs(var_amount + remaining_value - portfolio_value) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"daily value at risk {_fmt(res['daily_var'])}", f"value at risk {_fmt(res['var_amount'])}", f"value at risk percent {_fmt(res['var_pct'])}", f"remaining value {_fmt(res['remaining_value'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        portfolio_value = rng.randrange(0, 100000001) / 100.0
        z_score = rng.randrange(0, 501) / 100.0
        volatility = rng.randrange(0, 10001) / 100.0
        horizon_days = rng.randrange(0, 366)
        if horizon_days == 0: horizon_days = 1
        _r = calc_compute({"portfolio_value": portfolio_value, "z_score": z_score, "volatility": volatility, "horizon_days": horizon_days})
        if "error" in _r:
            continue
        if _r["var_amount"] > 1000:
            over += 1
    return f"100 seeded value at risk calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'portfolio_value': 100000, 'z_score': 1.65, 'volatility': 2, 'horizon_days': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

