"""Demo program for the Working Capital Calculator Database (working-capital-calculator-signature).
Run: python3 demo-working-capital-calculator-signature.py
The calculator computes from the numbers given.
"""
# working-capital-calculator-signature record 1: What A Working Capital Calculator Is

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
    current_assets = inp.get("current_assets")
    if not _is_num(current_assets) or current_assets < 1 or current_assets > 100000000:
        return {"error": "The current assets must be a number from one to one hundred million."}
    current_liabilities = inp.get("current_liabilities")
    if not _is_num(current_liabilities) or current_liabilities < 1 or current_liabilities > 100000000:
        return {"error": "The current liabilities must be a number from one to one hundred million."}
    inventory = inp.get("inventory")
    if not _is_num(inventory) or inventory < 0 or inventory > 100000000:
        return {"error": "The inventory must be a number from zero to one hundred million."}
    working_capital = _r5(current_assets - current_liabilities)
    current_ratio = _r5(current_assets / current_liabilities)
    quick_assets = _r5(current_assets - inventory)
    quick_ratio = _r5(quick_assets / current_liabilities)
    return {"current_assets": current_assets, "current_liabilities": current_liabilities, "inventory": inventory, "working_capital": working_capital, "current_ratio": current_ratio, "quick_assets": quick_assets, "quick_ratio": quick_ratio}
def _inputs_phrase(inp):
    return f"a business with current assets of {_fmt(inp.get('current_assets'))}, current liabilities of {_fmt(inp.get('current_liabilities'))} and inventory of {_fmt(inp.get('inventory'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The working capital is {_fmt(inp.get('current_assets'))} minus {_fmt(inp.get('current_liabilities'))}, which is {_fmt(res['working_capital'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The working capital is {_fmt(inp.get('current_assets'))} minus {_fmt(inp.get('current_liabilities'))}, which is {_fmt(res['working_capital'])}." , f"The current ratio is {_fmt(inp.get('current_assets'))} over {_fmt(inp.get('current_liabilities'))}, which is {_fmt(res['current_ratio'])}." , f"The quick assets are {_fmt(inp.get('current_assets'))} minus {_fmt(inp.get('inventory'))}, which is {_fmt(res['quick_assets'])}." ]
def alt_line(inp, res):
    return f"Check the current ratio the other way: one plus the working capital over the liabilities is {_fmt(_r5(1 + res['working_capital'] / res['current_liabilities']))}, which is the current ratio." 
def alt_agrees(inp, res):
    return abs(res["current_ratio"] - _r5(1 + res["working_capital"] / res["current_liabilities"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"working capital {_fmt(res['working_capital'])}", f"current ratio {_fmt(res['current_ratio'])}", f"quick assets {_fmt(res['quick_assets'])}", f"quick ratio {_fmt(res['quick_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'current_assets': 80000, 'current_liabilities': 50000, 'inventory': 20000}
        inp2['current_assets'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['working_capital'] > 30000.0:
            over += 1
    return f'100 seeded working capital calculators: {over} above the textbook working capital and {100 - over} at or under it.'

inputs = {'current_assets': 80000, 'current_liabilities': 50000, 'inventory': 20000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

