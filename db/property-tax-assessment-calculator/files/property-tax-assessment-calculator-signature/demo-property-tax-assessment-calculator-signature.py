"""Demo program for the Property Tax Assessment Calculator Database (property-tax-assessment-calculator-signature).
Run: python3 demo-property-tax-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# property-tax-assessment-calculator-signature record 1: What A Property Tax Assessment Calculator Is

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
    market = inp.get("market_value")
    ratio = inp.get("assessment_ratio_pct")
    mill = inp.get("mill_rate")
    if not _is_num(market) or market < 1000 or market > 100000000:
        return {"error": "The market value must be a number from one thousand to one hundred million."}
    if not _is_num(ratio) or ratio < 1 or ratio > 100:
        return {"error": "The assessment ratio must be a number from one to one hundred."}
    if not _is_num(mill) or mill < 0.1 or mill > 100:
        return {"error": "The mill rate must be a number from one tenth to one hundred."}
    assessed = _r5(market * ratio / 100)
    tax = _r5(assessed * mill / 1000)
    eff = _r5(tax / market * 100)
    monthly = _r5(tax / 12)
    return {"market_value": market, "assessment_ratio_pct": ratio,
            "mill_rate": mill, "assessed_value": assessed, "tax": tax,
            "effective_rate_pct": eff, "monthly_tax": monthly}
def _inputs_phrase(inp):
    return f"a home worth {_fmt(inp.get('market_value'))} assessed at {_fmt(inp.get('assessment_ratio_pct'))} percent with a mill rate of {_fmt(inp.get('mill_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The assessed value is {_fmt(inp.get('market_value'))} times {_fmt(inp.get('assessment_ratio_pct'))} over one hundred, which is {_fmt(res['assessed_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The assessed value is {_fmt(inp.get('market_value'))} times {_fmt(inp.get('assessment_ratio_pct'))} over one hundred, which is {_fmt(res['assessed_value'])}." , f"The tax is {_fmt(res['assessed_value'])} times {_fmt(inp.get('mill_rate'))} over one thousand, which is {_fmt(res['tax'])}." , f"The monthly tax is {_fmt(res['tax'])} over twelve, which is {_fmt(res['monthly_tax'])}." ]
def alt_line(inp, res):
    return f"Check the tax the other way: the tax times one thousand over the mill rate is {_fmt(_r5(res['tax'] * 1000 / res['mill_rate']))}, which is the assessed value." 
def alt_agrees(inp, res):
    return abs(res["tax"] * 1000 / res["mill_rate"] - res["assessed_value"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"assessed value {_fmt(res['assessed_value'])}", f"tax {_fmt(res['tax'])}", f"effective rate {_fmt(res['effective_rate_pct'])}", f"monthly tax {_fmt(res['monthly_tax'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mv = rng.randrange(1000, 100000001)
        if mv > 500000:
            over += 1
    return f'100 seeded homes: {over} worth over five hundred thousand and {100 - over} at or under it.'

inputs = {'market_value': 500000, 'assessment_ratio_pct': 40, 'mill_rate': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

