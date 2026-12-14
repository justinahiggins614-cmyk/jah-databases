"""Demo program for the Academic Credit Conversion Calculator Database (academic-credit-conversion-calculator-signature).
Run: python3 demo-academic-credit-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# academic-credit-conversion-calculator-signature record 1: What An Academic Credit Conversion Calculator Is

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
    cr = inp.get("credits")
    src = inp.get("source_per_year")
    tgt = inp.get("target_per_year")
    deg = inp.get("degree_total")
    if not _is_num(cr) or cr < 0 or cr > 1000:
        return {"error": "The credits must be a number from zero to one thousand."}
    if not _is_num(src) or src < 1 or src > 200:
        return {"error": "The source credits per year must be a number from one to two hundred."}
    if not _is_num(tgt) or tgt < 1 or tgt > 200:
        return {"error": "The target credits per year must be a number from one to two hundred."}
    if not _is_num(deg) or deg < 1 or deg > 1000:
        return {"error": "The degree total must be a number from one to one thousand."}
    conv = _r5(cr * tgt / src)
    rem = _r5(deg - conv)
    ratio = _r5(tgt / src)
    return {"credits": cr, "source_per_year": src, "target_per_year": tgt, "degree_total": deg,
            "converted_credits": conv, "credits_remaining": rem, "conversion_ratio": ratio}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('credits'))} credits from a system of {_fmt(inp.get('source_per_year'))} credits per year to a system of {_fmt(inp.get('target_per_year'))} credits per year in a degree of {_fmt(inp.get('degree_total'))} credits" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The converted credits are the credits times the target over the source, which is {_fmt(res['converted_credits'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The converted credits are the credits {_fmt(inp.get('credits'))} times the target {_fmt(inp.get('target_per_year'))} over the source {_fmt(inp.get('source_per_year'))}, which is {_fmt(res['converted_credits'])}." , f"The remaining credits are the degree total {_fmt(inp.get('degree_total'))} minus the converted credits {_fmt(res['converted_credits'])}, which is {_fmt(res['credits_remaining'])}." , f"The conversion ratio is the target {_fmt(inp.get('target_per_year'))} over the source {_fmt(inp.get('source_per_year'))}, which is {_fmt(res['conversion_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the converted credits the other way: the credits times the conversion ratio is {_fmt(_r5(res['credits'] * res['conversion_ratio']))}, which is the converted credits." 
def alt_agrees(inp, res):
    return abs(res["converted_credits"] - _r5(res["credits"] * res["conversion_ratio"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"converted credits {_fmt(res['converted_credits'])}", f"credits remaining {_fmt(res['credits_remaining'])}", f"conversion ratio {_fmt(res['conversion_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cr = rng.randrange(0, 100001) / 100
        src = rng.randrange(100, 20001) / 100
        tgt = rng.randrange(100, 20001) / 100
        deg = rng.randrange(100, 100001) / 100
        if _r5(cr * tgt / src) > 30:
            over += 1
    return f'100 seeded transfers: {over} converting to over thirty credits and {100 - over} at or under it.'

inputs = {'credits': 15, 'source_per_year': 30, 'target_per_year': 60, 'degree_total': 180}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

