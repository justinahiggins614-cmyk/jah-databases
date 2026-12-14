"""Demo program for the Credit Risk Modeling Calculator Database (credit-risk-modeling-calculator-signature).
Run: python3 demo-credit-risk-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# credit-risk-modeling-calculator-signature record 1: What A Credit Risk Modeling Calculator Is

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
    loans = inp.get("loans")
    if not _is_whole(loans) or loans < 100 or loans > 1000000:
        return {"error": "The loans must be a whole number from one hundred to one million."}
    defaults = inp.get("defaults")
    if not _is_whole(defaults) or defaults < 0 or defaults > 10000:
        return {"error": "The defaults must be a whole number from zero to ten thousand."}
    exposure = inp.get("exposure")
    if not _is_num(exposure) or exposure < 1000 or exposure > 100000000:
        return {"error": "The exposure must be a number from one thousand to one hundred million."}
    if defaults > loans:
        return {"error": "The defaults must not exceed the loans."}
    dr = _r5(defaults / loans)
    dp = _r5(dr * 100)
    el = _r5(exposure * dr)
    perf = _r5(loans - defaults)
    return {"loans": int(loans), "defaults": int(defaults), "exposure": exposure, "default_rate": dr, "default_pct": dp, "expected_loss": el, "performing": perf}
def _inputs_phrase(inp):
    return f"a book of {_fmt(inp.get('loans'))} loans with {_fmt(inp.get('defaults'))} defaults and an exposure of {_fmt(inp.get('exposure'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The default rate is {_fmt(inp.get('defaults'))} over {_fmt(inp.get('loans'))}, which is {_fmt(res['default_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The default rate is {_fmt(inp.get('defaults'))} over {_fmt(inp.get('loans'))}, which is {_fmt(res['default_rate'])}." , f"The default percent is the default rate times one hundred, which is {_fmt(res['default_pct'])}." , f"The performing loans are {_fmt(inp.get('loans'))} minus {_fmt(inp.get('defaults'))}, which is {_fmt(res['performing'])}." ]
def alt_line(inp, res):
    return f"Check the loans the other way: the performing loans plus the defaults are {_fmt(_r5(res['performing'] + res['defaults']))}, which is the loans." 
def alt_agrees(inp, res):
    return abs((res["performing"] + res["defaults"]) - res["loans"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"default rate {_fmt(res['default_rate'])}", f"default percent {_fmt(res['default_pct'])}", f"expected loss {_fmt(res['expected_loss'])}", f"performing loans {_fmt(res['performing'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(100, 1000001)
        d = rng.randrange(0, min(l, 10000) + 1)
        if d / l > 0.02:
            over += 1
    return f'100 seeded books: {over} with a default rate over two percent and {100 - over} at or under two percent.'

inputs = {'loans': 1000, 'defaults': 24, 'exposure': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

