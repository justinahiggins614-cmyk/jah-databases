"""Demo program for the Default Probability Calculator Database (default-probability-calculator-signature).
Run: python3 demo-default-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# default-probability-calculator-signature record 1: What A Default Probability Calculator Is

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
    obligors = inp.get("obligors")
    if not _is_whole(obligors) or obligors < 100 or obligors > 1000000:
        return {"error": "The obligors must be a whole number from one hundred to one million."}
    defaults = inp.get("defaults")
    if not _is_whole(defaults) or defaults < 0 or defaults > 10000:
        return {"error": "The defaults must be a whole number from zero to ten thousand."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 30:
        return {"error": "The years must be a whole number from one to thirty."}
    if defaults > obligors:
        return {"error": "The defaults must not exceed the obligors."}
    pd_v = _r5(defaults / obligors)
    pp = _r5(pd_v * 100)
    apd = _r5(pd_v / years)
    cum = _r5(pd_v * years)
    return {"obligors": int(obligors), "defaults": int(defaults), "years": int(years), "pd": pd_v, "pd_pct": pp, "annual_pd": apd, "cumulative": cum}
def _inputs_phrase(inp):
    return f"a book of {_fmt(inp.get('obligors'))} obligors with {_fmt(inp.get('defaults'))} defaults over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The probability of default is {_fmt(inp.get('defaults'))} over {_fmt(inp.get('obligors'))}, which is {_fmt(res['pd'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The probability of default is {_fmt(inp.get('defaults'))} over {_fmt(inp.get('obligors'))}, which is {_fmt(res['pd'])}." , f"The default percent is the probability times one hundred, which is {_fmt(res['pd_pct'])}." , f"The cumulative probability is {_fmt(res['pd'])} times {_fmt(inp.get('years'))}, which is {_fmt(res['cumulative'])}." ]
def alt_line(inp, res):
    return f"Check the probability the other way: the annual probability times the years is {_fmt(_r5(res['annual_pd'] * res['years']))}, which is the probability of default." 
def alt_agrees(inp, res):
    return abs(res["annual_pd"] * res["years"] - res["pd"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"probability of default {_fmt(res['pd'])}", f"default percent {_fmt(res['pd_pct'])}", f"annual probability {_fmt(res['annual_pd'])}", f"cumulative probability {_fmt(res['cumulative'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(100, 1000001)
        d = rng.randrange(0, min(o, 10000) + 1)
        if d / o > 0.03:
            over += 1
    return f'100 seeded books: {over} with a default probability over three percent and {100 - over} at or under three percent.'

inputs = {'obligors': 1000, 'defaults': 30, 'years': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

