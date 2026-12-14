"""Demo program for the Options Pricing Calculator Database (options-pricing-calculator-signature).
Run: python3 demo-options-pricing-calculator-signature.py
The calculator computes from the numbers given.
"""
# options-pricing-calculator-signature record 1: What An Options Pricing Calculator Is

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
    if not _is_num(spot) or spot < 10 or spot > 10000:
        return {"error": "The spot must be a number from ten to ten thousand."}
    strike = inp.get("strike")
    if not _is_num(strike) or strike < 10 or strike > 10000:
        return {"error": "The strike must be a number from ten to ten thousand."}
    time_yrs = inp.get("time_yrs")
    if not _is_num(time_yrs) or time_yrs < 0.1 or time_yrs > 10:
        return {"error": "The time in years must be a number from one tenth to ten."}
    intr = _r5(spot - strike) if spot > strike else 0
    tv = _r5(spot * time_yrs * 0.1)
    cv = _r5(intr + tv)
    mon = _r5(spot / strike)
    return {"spot": spot, "strike": strike, "time_yrs": time_yrs, "intrinsic": intr, "time_value": tv, "call_value": cv, "moneyness": mon}
def _inputs_phrase(inp):
    return f"an option on a spot of {_fmt(inp.get('spot'))} with a strike of {_fmt(inp.get('strike'))} and {_fmt(inp.get('time_yrs'))} years to run" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The moneyness is {_fmt(inp.get('spot'))} over {_fmt(inp.get('strike'))}, which is {_fmt(res['moneyness'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The intrinsic value is {_fmt(inp.get('spot'))} minus {_fmt(inp.get('strike'))} when the spot is above the strike, which is {_fmt(res['intrinsic'])}." , f"The time value is {_fmt(inp.get('spot'))} times {_fmt(inp.get('time_yrs'))} times one tenth, which is {_fmt(res['time_value'])}." , f"The call value is {_fmt(res['intrinsic'])} plus {_fmt(res['time_value'])}, which is {_fmt(res['call_value'])}." ]
def alt_line(inp, res):
    return f"Check the intrinsic value the other way: the call value minus the time value is {_fmt(_r5(res['call_value'] - res['time_value']))}, which is the intrinsic value." 
def alt_agrees(inp, res):
    return abs((res["call_value"] - res["time_value"]) - res["intrinsic"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"intrinsic value {_fmt(res['intrinsic'])}", f"time value {_fmt(res['time_value'])}", f"call value {_fmt(res['call_value'])}", f"moneyness {_fmt(res['moneyness'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1000, 1000001) / 100.0
        k = rng.randrange(1000, 1000001) / 100.0
        if s > k:
            over += 1
    return f'100 seeded options: {over} with a spot above the strike and {100 - over} at or under it.'

inputs = {'spot': 100, 'strike': 95, 'time_yrs': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

