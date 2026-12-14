"""Demo program for the Advertising Attribution Calculator Database (advertising-attribution-calculator-signature).
Run: python3 demo-advertising-attribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# advertising-attribution-calculator-signature record 1: What An Advertising Attribution Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    clicks = inp.get("clicks")
    conversions = inp.get("conversions")
    spend = inp.get("spend")
    impressions = inp.get("impressions")
    if not _is_whole(clicks) or clicks < 1 or clicks > 1000000:
        return {"error": "The click count must be a whole number from one to one million."}
    if not _is_whole(conversions) or conversions < 0 or conversions > 1000000:
        return {"error": "The conversion count must be a whole number from zero to one million."}
    if not _is_num(spend) or spend < 0 or spend > 1000000:
        return {"error": "The spend must be a number from zero to one million."}
    if not _is_whole(impressions) or impressions < 1 or impressions > 10000000:
        return {"error": "The impression count must be a whole number from one to ten million."}
    click_rate = _r5(inp.get("clicks") / inp.get("impressions") * 100 if inp.get("impressions") > 0 else 0)
    cost_per_click = _r5(inp.get("spend") / inp.get("clicks") if inp.get("clicks") > 0 else 0)
    cost_per_conversion = _r5(inp.get("spend") / inp.get("conversions") if inp.get("conversions") > 0 else 0)
    conversion_rate = _r5(inp.get("conversions") / inp.get("clicks") * 100 if inp.get("clicks") > 0 else 0)
    return {"clicks": clicks, "conversions": conversions, "spend": spend, "impressions": impressions, "click_rate": click_rate, "cost_per_click": cost_per_click, "cost_per_conversion": cost_per_conversion, "conversion_rate": conversion_rate}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('clicks'))}, {_fmt(inp.get('conversions'))}, {_fmt(inp.get('spend'))}, and {_fmt(inp.get('impressions'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The click rate is {_fmt(res['click_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The click rate is the clicks over the impressions, times one hundred, which is {_fmt(res['click_rate'])}." , f"The cost per click is the spend over the clicks, which is {_fmt(res['cost_per_click'])}." , f"The cost per conversion is the spend over the conversions, which is {_fmt(res['cost_per_conversion'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the click rate times the impressions gives {_fmt(_r5(res['click_rate'] * (inp.get('impressions'))))} which is the clicks, times one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res['click_rate'] * (inp.get('impressions'))) - (inp.get('clicks') * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"click rate {_fmt(res['click_rate'])}", f"cost per click {_fmt(res['cost_per_click'])}", f"cost per conversion {_fmt(res['cost_per_conversion'])}", f"conversion rate {_fmt(res['conversion_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'clicks': rng.randrange(1, 1000001), 'conversions': rng.randrange(0, 1000001), 'spend': rng.randrange(0, 100000001) / 100, 'impressions': rng.randrange(1, 10000001)}
        res = calc_compute(vs)
        if "error" not in res and res["click_rate"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a click rate above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'clicks': 1000, 'conversions': 50, 'spend': 500, 'impressions': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

