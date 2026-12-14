"""Demo program for the Goodwill Valuation Calculator Database (goodwill-valuation-calculator-signature).
Run: python3 demo-goodwill-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# goodwill-valuation-calculator-signature record 1: What A Goodwill Valuation Calculator Is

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
    purchase_price = inp.get("purchase_price")
    if not _is_num(purchase_price) or purchase_price < 1 or purchase_price > 100000000:
        return {"error": "The purchase price must be a number from one to one hundred million."}
    fair_value_assets = inp.get("fair_value_assets")
    if not _is_num(fair_value_assets) or fair_value_assets < 0 or fair_value_assets > 100000000:
        return {"error": "The fair value of assets must be a number from zero to one hundred million."}
    fair_value_liabilities = inp.get("fair_value_liabilities")
    if not _is_num(fair_value_liabilities) or fair_value_liabilities < 0 or fair_value_liabilities > 100000000:
        return {"error": "The fair value of liabilities must be a number from zero to one hundred million."}
    net_assets = _r5(fair_value_assets - fair_value_liabilities)
    goodwill = _r5(purchase_price - net_assets)
    goodwill_pct = _r5(goodwill / purchase_price * 100)
    assets_multiple = _r5(purchase_price / net_assets) if net_assets != 0 else 0.0
    return {"purchase_price": purchase_price, "fair_value_assets": fair_value_assets, "fair_value_liabilities": fair_value_liabilities, "net_assets": net_assets, "goodwill": goodwill, "goodwill_pct": goodwill_pct, "assets_multiple": assets_multiple}
def _inputs_phrase(inp):
    return f"a purchase with a price of {_fmt(inp.get('purchase_price'))}, assets at a fair value of {_fmt(inp.get('fair_value_assets'))} and liabilities at a fair value of {_fmt(inp.get('fair_value_liabilities'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The goodwill is {_fmt(inp.get('purchase_price'))} minus the net assets, which is {_fmt(res['goodwill'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The net assets are {_fmt(inp.get('fair_value_assets'))} minus {_fmt(inp.get('fair_value_liabilities'))}, which is {_fmt(res['net_assets'])}." , f"The goodwill is {_fmt(inp.get('purchase_price'))} minus {_fmt(res['net_assets'])}, which is {_fmt(res['goodwill'])}." , f"The goodwill percent is {_fmt(res['goodwill'])} over {_fmt(inp.get('purchase_price'))} times one hundred, which is {_fmt(res['goodwill_pct'])}." ]
def alt_line(inp, res):
    return f"Check the net assets the other way: the purchase price minus the goodwill is {_fmt(_r5(res['purchase_price'] - res['goodwill']))}, which is the net assets." 
def alt_agrees(inp, res):
    return abs(res["net_assets"] - _r5(res["purchase_price"] - res["goodwill"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"net assets {_fmt(res['net_assets'])}", f"goodwill {_fmt(res['goodwill'])}", f"goodwill percent {_fmt(res['goodwill_pct'])}", f"assets multiple {_fmt(res['assets_multiple'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'purchase_price': 500000, 'fair_value_assets': 400000, 'fair_value_liabilities': 50000}
        inp2['purchase_price'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['net_assets'] > 350000.0:
            over += 1
    return f'100 seeded goodwill valuation calculators: {over} above the textbook net assets and {100 - over} at or under it.'

inputs = {'purchase_price': 500000, 'fair_value_assets': 400000, 'fair_value_liabilities': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

