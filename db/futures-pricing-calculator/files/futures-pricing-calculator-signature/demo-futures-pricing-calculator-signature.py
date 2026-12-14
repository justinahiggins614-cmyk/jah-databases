"""Demo program for the Futures Pricing Calculator Database (futures-pricing-calculator-signature).
Run: python3 demo-futures-pricing-calculator-signature.py
The calculator computes from the numbers given.
"""
# futures-pricing-calculator-signature record 1: What A Futures Pricing Calculator Is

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
    spot = inp.get("spot")
    if not _is_num(spot) or spot < 10 or spot > 100000:
        return {"error": "The spot must be a number from ten to one hundred thousand."}
    rate_pct = inp.get("rate_pct")
    if not _is_num(rate_pct) or rate_pct < 0.1 or rate_pct > 20:
        return {"error": "The rate percent must be a number from one tenth to twenty."}
    time_yrs = inp.get("time_yrs")
    if not _is_num(time_yrs) or time_yrs < 0.1 or time_yrs > 5:
        return {"error": "The time in years must be a number from one tenth to five."}
    car = _r5(spot * rate_pct / 100 * time_yrs)
    fp = _r5(spot + car)
    bas = _r5(fp - spot)
    ann = _r5(car / time_yrs)
    return {"spot": spot, "rate_pct": rate_pct, "time_yrs": time_yrs, "carry": car, "futures_price": fp, "basis": bas, "annualized": ann}
def _inputs_phrase(inp):
    return f"a spot of {_fmt(inp.get('spot'))} at {_fmt(inp.get('rate_pct'))} percent over {_fmt(inp.get('time_yrs'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The futures price is {_fmt(inp.get('spot'))} plus {_fmt(res['carry'])}, which is {_fmt(res['futures_price'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The carry is {_fmt(inp.get('spot'))} times {_fmt(inp.get('rate_pct'))} over one hundred times {_fmt(inp.get('time_yrs'))}, which is {_fmt(res['carry'])}." , f"The futures price is {_fmt(inp.get('spot'))} plus {_fmt(res['carry'])}, which is {_fmt(res['futures_price'])}." , f"The basis is {_fmt(res['futures_price'])} minus {_fmt(inp.get('spot'))}, which is {_fmt(res['basis'])}." ]
def alt_line(inp, res):
    return f"Check the carry the other way: the basis is {_fmt(res['basis'])}, which is the carry." 
def alt_agrees(inp, res):
    return abs(res["basis"] - res["carry"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"carry {_fmt(res['carry'])}", f"futures price {_fmt(res['futures_price'])}", f"basis {_fmt(res['basis'])}", f"annualized {_fmt(res['annualized'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1000, 10000001) / 100.0
        r = rng.randrange(10, 2001) / 100.0
        t = rng.randrange(10, 501) / 100.0
        if s * r / 100 * t > 1000:
            over += 1
    return f'100 seeded contracts: {over} with carry over one thousand and {100 - over} at or under one thousand.'

inputs = {'spot': 1000, 'rate_pct': 5, 'time_yrs': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

