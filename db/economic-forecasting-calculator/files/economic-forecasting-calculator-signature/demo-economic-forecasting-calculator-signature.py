"""Demo program for the Economic Forecasting Calculator Database (economic-forecasting-calculator-signature).
Run: python3 demo-economic-forecasting-calculator-signature.py
The calculator computes from the numbers given.
"""
# economic-forecasting-calculator-signature record 1: What A Economic Forecasting Calculator Is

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
    _v = inp.get("current_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The current value must be a number from zero to one million."}
    current_value = _v
    _v = inp.get("growth_rate")
    if not _is_num(_v) or _v < -99 or _v > 1000:
        return {"error": "The growth rate must be a number from minus 99 to one thousand."}
    growth_rate = _v
    _v = inp.get("periods")
    if not _is_whole(_v) or _v < 0 or _v > 50:
        return {"error": "The periods must be a whole number from zero to fifty."}
    periods = int(_v)
    forecast = _r5(current_value * math.pow(1 + growth_rate / 100, periods))
    total_growth = _r5(forecast - current_value)
    growth_per_period = _r5(_div0(total_growth, periods))
    forecast_multiple = _r5(_div0(forecast, current_value))
    return {"current_value": current_value, "growth_rate": growth_rate, "periods": periods, "forecast": forecast, "total_growth": total_growth, "growth_per_period": growth_per_period, "forecast_multiple": forecast_multiple}

def _inputs_phrase(inp):
    return f"current value {_fmt(inp.get("current_value"))}, growth rate {_fmt(inp.get("growth_rate"))}, periods {_fmt(inp.get("periods"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    current_value = inp.get("current_value")
    growth_rate = inp.get("growth_rate")
    periods = inp.get("periods")
    return f"The forecast is the current value grown by the growth rate over the periods, which is {_fmt(res['forecast'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    current_value = inp.get("current_value")
    growth_rate = inp.get("growth_rate")
    periods = inp.get("periods")
    return [f"The forecast is {_fmt(current_value)} times one plus {_fmt(growth_rate)} over a hundred, raised to {_fmt(periods)}, which is {_fmt(res['forecast'])}.", f"The total growth is {_fmt(res['forecast'])} minus {_fmt(current_value)}, which is {_fmt(res['total_growth'])}.", f"The growth per period is {_fmt(res['total_growth'])} over {_fmt(periods)}, which is {_fmt(res['growth_per_period'])}."]

def alt_line(inp, res):
    current_value = inp.get("current_value")
    growth_rate = inp.get("growth_rate")
    periods = inp.get("periods")
    forecast = res["forecast"]
    total_growth = res["total_growth"]
    growth_per_period = res["growth_per_period"]
    forecast_multiple = res["forecast_multiple"]
    return f"Add the total growth to the current value: it gives {_fmt(res['total_growth'] + current_value)}, the forecast."

def alt_agrees(inp, res):
    current_value = inp.get("current_value")
    growth_rate = inp.get("growth_rate")
    periods = inp.get("periods")
    forecast = res["forecast"]
    total_growth = res["total_growth"]
    growth_per_period = res["growth_per_period"]
    forecast_multiple = res["forecast_multiple"]
    return abs(total_growth + current_value - forecast) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"forecast {_fmt(res['forecast'])}", f"total growth {_fmt(res['total_growth'])}", f"growth per period {_fmt(res['growth_per_period'])}", f"forecast multiple {_fmt(res['forecast_multiple'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        current_value = rng.randrange(0, 100000001) / 100.0
        growth_rate = rng.randrange(-9900, 100001) / 100.0
        periods = rng.randrange(0, 51)
        _r = calc_compute({"current_value": current_value, "growth_rate": growth_rate, "periods": periods})
        if "error" in _r:
            continue
        if _r["forecast"] > 1000:
            over += 1
    return f"100 seeded economic forecasting calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'current_value': 1000, 'growth_rate': 5, 'periods': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

