"""Demo program for the Portfolio Risk Calculator Database (portfolio-risk-calculator-signature).
Run: python3 demo-portfolio-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# portfolio-risk-calculator-signature record 1: What A Portfolio Risk Calculator Is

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
    _v = inp.get("weight_a")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The weight of first asset must be a number from zero to one hundred."}
    weight_a = _v
    _v = inp.get("weight_b")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The weight of second asset must be a number from zero to one hundred."}
    weight_b = _v
    _v = inp.get("std_a")
    if not _is_num(_v) or _v < 0 or _v > 1000:
        return {"error": "The standard deviation of first asset must be a number from zero to one thousand."}
    std_a = _v
    _v = inp.get("std_b")
    if not _is_num(_v) or _v < 0 or _v > 1000:
        return {"error": "The standard deviation of second asset must be a number from zero to one thousand."}
    std_b = _v
    _v = inp.get("correlation")
    if not _is_num(_v) or _v < -1 or _v > 1:
        return {"error": "The correlation must be a number from minus one to one."}
    correlation = _v
    if weight_a + weight_b > 100:
        return {"error": "The weights cannot add to more than a hundred."}
    var_raw = math.pow(weight_a / 100, 2) * math.pow(std_a, 2) + math.pow(weight_b / 100, 2) * math.pow(std_b, 2) + 2 * (weight_a / 100) * (weight_b / 100) * correlation * std_a * std_b
    portfolio_variance = _r5(var_raw)
    portfolio_std = _r5(math.sqrt(max(var_raw, 0)))
    weighted_std = _r5((weight_a / 100) * std_a + (weight_b / 100) * std_b)
    diversification_benefit = _r5(weighted_std - portfolio_std)
    return {"weight_a": weight_a, "weight_b": weight_b, "std_a": std_a, "std_b": std_b, "correlation": correlation, "portfolio_variance": portfolio_variance, "portfolio_std": portfolio_std, "weighted_std": weighted_std, "diversification_benefit": diversification_benefit}

def _inputs_phrase(inp):
    return f"weight of first asset {_fmt(inp.get("weight_a"))}, weight of second asset {_fmt(inp.get("weight_b"))}, standard deviation of first asset {_fmt(inp.get("std_a"))}, standard deviation of second asset {_fmt(inp.get("std_b"))}, correlation {_fmt(inp.get("correlation"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    weight_a = inp.get("weight_a")
    weight_b = inp.get("weight_b")
    std_a = inp.get("std_a")
    std_b = inp.get("std_b")
    correlation = inp.get("correlation")
    return f"The portfolio standard deviation is the square root of the portfolio variance, which is {_fmt(res['portfolio_std'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    weight_a = inp.get("weight_a")
    weight_b = inp.get("weight_b")
    std_a = inp.get("std_a")
    std_b = inp.get("std_b")
    correlation = inp.get("correlation")
    return [f"The portfolio variance is the weighted squares plus twice the weighted product times the correlation, which is {_fmt(res['portfolio_variance'])}.", f"The portfolio standard deviation is the square root of {_fmt(res['portfolio_variance'])}, which is {_fmt(res['portfolio_std'])}.", f"The diversification benefit is {_fmt(res['weighted_std'])} minus {_fmt(res['portfolio_std'])}, which is {_fmt(res['diversification_benefit'])}."]

def alt_line(inp, res):
    weight_a = inp.get("weight_a")
    weight_b = inp.get("weight_b")
    std_a = inp.get("std_a")
    std_b = inp.get("std_b")
    correlation = inp.get("correlation")
    portfolio_variance = res["portfolio_variance"]
    portfolio_std = res["portfolio_std"]
    weighted_std = res["weighted_std"]
    diversification_benefit = res["diversification_benefit"]
    return f"Add the diversification benefit to the portfolio standard deviation: it gives {_fmt(res['diversification_benefit'] + res['portfolio_std'])}, the weighted standard deviation."

def alt_agrees(inp, res):
    weight_a = inp.get("weight_a")
    weight_b = inp.get("weight_b")
    std_a = inp.get("std_a")
    std_b = inp.get("std_b")
    correlation = inp.get("correlation")
    portfolio_variance = res["portfolio_variance"]
    portfolio_std = res["portfolio_std"]
    weighted_std = res["weighted_std"]
    diversification_benefit = res["diversification_benefit"]
    return abs(diversification_benefit + portfolio_std - weighted_std) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"portfolio variance {_fmt(res['portfolio_variance'])}", f"portfolio standard deviation {_fmt(res['portfolio_std'])}", f"weighted standard deviation {_fmt(res['weighted_std'])}", f"diversification benefit {_fmt(res['diversification_benefit'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        weight_a = rng.randrange(0, 10001) / 100.0
        weight_b = rng.randrange(0, 10001) / 100.0
        std_a = rng.randrange(0, 100001) / 100.0
        std_b = rng.randrange(0, 100001) / 100.0
        correlation = rng.randrange(-100, 101) / 100.0
        if weight_a + weight_b > 100: weight_b = 100 - weight_a
        _r = calc_compute({"weight_a": weight_a, "weight_b": weight_b, "std_a": std_a, "std_b": std_b, "correlation": correlation})
        if "error" in _r:
            continue
        if _r["portfolio_std"] > 10:
            over += 1
    return f"100 seeded portfolio risk calculators: {over} with more than ten and {100 - over} at or under it."

inputs = {'weight_a': 30, 'weight_b': 20, 'std_a': 10, 'std_b': 15, 'correlation': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

