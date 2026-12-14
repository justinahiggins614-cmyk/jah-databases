"""Demo program for the Yield Curve Calculator Database (yield-curve-calculator-signature).
Run: python3 demo-yield-curve-calculator-signature.py
The calculator computes from the numbers given.
"""
# yield-curve-calculator-signature record 1: What A Yield Curve Calculator Is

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
    short_rate = inp.get("short_rate")
    if not _is_num(short_rate) or short_rate < 0.1 or short_rate > 20:
        return {"error": "The short rate must be a number from one tenth to twenty."}
    long_rate = inp.get("long_rate")
    if not _is_num(long_rate) or long_rate < 0.1 or long_rate > 20:
        return {"error": "The long rate must be a number from one tenth to twenty."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 30:
        return {"error": "The years must be a whole number from one to thirty."}
    slo = _r5(long_rate - short_rate)
    spy = _r5(slo / years)
    mid = _r5((short_rate + long_rate) / 2)
    cv = _r5(short_rate + slo / 2)
    return {"short_rate": short_rate, "long_rate": long_rate, "years": int(years), "slope": slo, "slope_per_year": spy, "mid_rate": mid, "curve_value": cv}
def _inputs_phrase(inp):
    return f"a curve from {_fmt(inp.get('short_rate'))} to {_fmt(inp.get('long_rate'))} over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The slope is {_fmt(inp.get('long_rate'))} minus {_fmt(inp.get('short_rate'))}, which is {_fmt(res['slope'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The slope is {_fmt(inp.get('long_rate'))} minus {_fmt(inp.get('short_rate'))}, which is {_fmt(res['slope'])}." , f"The slope per year is {_fmt(res['slope'])} over {_fmt(inp.get('years'))}, which is {_fmt(res['slope_per_year'])}." , f"The mid rate is {_fmt(inp.get('short_rate'))} plus {_fmt(inp.get('long_rate'))} over two, which is {_fmt(res['mid_rate'])}." ]
def alt_line(inp, res):
    return f"Check the curve value the other way: it is {_fmt(res['curve_value'])}, which is the mid rate." 
def alt_agrees(inp, res):
    return abs(res["curve_value"] - res["mid_rate"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"slope {_fmt(res['slope'])}", f"slope per year {_fmt(res['slope_per_year'])}", f"mid rate {_fmt(res['mid_rate'])}", f"curve value {_fmt(res['curve_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 2001) / 100.0
        l = rng.randrange(10, 2001) / 100.0
        if l - s > 3:
            over += 1
    return f'100 seeded curves: {over} with a slope over three and {100 - over} at or under three.'

inputs = {'short_rate': 2, 'long_rate': 5, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

