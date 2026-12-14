"""Demo program for the Risk-Adjusted Return Calculator Database (risk-adjusted-return-calculator-signature).
Run: python3 demo-risk-adjusted-return-calculator-signature.py
The calculator computes from the numbers given.
"""
# risk-adjusted-return-calculator-signature record 1: What A Risk-Adjusted Return Calculator Is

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
    _v = inp.get("return_rate")
    if not _is_num(_v) or _v < -100 or _v > 1000:
        return {"error": "The return rate must be a number from minus one hundred to one thousand."}
    return_rate = _v
    _v = inp.get("risk_free_rate")
    if not _is_num(_v) or _v < -100 or _v > 1000:
        return {"error": "The risk free rate must be a number from minus one hundred to one thousand."}
    risk_free_rate = _v
    _v = inp.get("std_dev")
    if not _is_num(_v) or _v < 0 or _v > 1000:
        return {"error": "The standard deviation must be a number from zero to one thousand."}
    std_dev = _v
    if std_dev == 0 and return_rate != risk_free_rate:
        return {"error": "The standard deviation cannot be zero when the excess return is not zero."}
    excess_return = return_rate - risk_free_rate
    sharpe_ratio = _r5(_div0(excess_return, std_dev))
    return_per_risk = _r5(_div0(return_rate, std_dev))
    risk_free_return = risk_free_rate
    return {"return_rate": return_rate, "risk_free_rate": risk_free_rate, "std_dev": std_dev, "excess_return": excess_return, "sharpe_ratio": sharpe_ratio, "return_per_risk": return_per_risk, "risk_free_return": risk_free_return}

def _inputs_phrase(inp):
    return f"return rate {_fmt(inp.get("return_rate"))}, risk free rate {_fmt(inp.get("risk_free_rate"))}, standard deviation {_fmt(inp.get("std_dev"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return_rate = inp.get("return_rate")
    risk_free_rate = inp.get("risk_free_rate")
    std_dev = inp.get("std_dev")
    return f"The Sharpe ratio is the excess return over the standard deviation, which is {_fmt(res['sharpe_ratio'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return_rate = inp.get("return_rate")
    risk_free_rate = inp.get("risk_free_rate")
    std_dev = inp.get("std_dev")
    return [f"The excess return is {_fmt(return_rate)} minus {_fmt(risk_free_rate)}, which is {_fmt(res['excess_return'])}.", f"The Sharpe ratio is {_fmt(res['excess_return'])} over {_fmt(std_dev)}, which is {_fmt(res['sharpe_ratio'])}.", f"The return per risk is {_fmt(return_rate)} over {_fmt(std_dev)}, which is {_fmt(res['return_per_risk'])}."]

def alt_line(inp, res):
    return_rate = inp.get("return_rate")
    risk_free_rate = inp.get("risk_free_rate")
    std_dev = inp.get("std_dev")
    excess_return = res["excess_return"]
    sharpe_ratio = res["sharpe_ratio"]
    return_per_risk = res["return_per_risk"]
    risk_free_return = res["risk_free_return"]
    return f"Add the risk free rate to the excess return: it gives {_fmt(res['excess_return'] + risk_free_rate)}, the return rate."

def alt_agrees(inp, res):
    return_rate = inp.get("return_rate")
    risk_free_rate = inp.get("risk_free_rate")
    std_dev = inp.get("std_dev")
    excess_return = res["excess_return"]
    sharpe_ratio = res["sharpe_ratio"]
    return_per_risk = res["return_per_risk"]
    risk_free_return = res["risk_free_return"]
    return excess_return + risk_free_rate == return_rate

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"excess return {_fmt(res['excess_return'])}", f"Sharpe ratio {_fmt(res['sharpe_ratio'])}", f"return per risk {_fmt(res['return_per_risk'])}", f"risk free return {_fmt(res['risk_free_return'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        return_rate = rng.randrange(-10000, 100001) / 100.0
        risk_free_rate = rng.randrange(-10000, 100001) / 100.0
        std_dev = rng.randrange(0, 100001) / 100.0
        if std_dev == 0: std_dev = 10
        _r = calc_compute({"return_rate": return_rate, "risk_free_rate": risk_free_rate, "std_dev": std_dev})
        if "error" in _r:
            continue
        if _r["sharpe_ratio"] > 1:
            over += 1
    return f"100 seeded risk-adjusted return calculators: {over} with more than one and {100 - over} at or under it."

inputs = {'return_rate': 12, 'risk_free_rate': 2, 'std_dev': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

