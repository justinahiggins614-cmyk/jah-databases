"""Demo program for the Engineering Economics Calculator Database (engineering-economics-calculator-signature).
Run: python3 demo-engineering-economics-calculator-signature.py
The calculator computes from the numbers given.
"""
# engineering-economics-calculator-signature record 1: What An Engineering Economics Calculator Is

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
    pres = inp.get("present_value")
    rate = inp.get("rate")
    yrs = inp.get("years")
    if not _is_whole(pres) or pres < 1000 or pres > 1000000:
        return {"error": "The present value must be a whole number from one thousand to one million."}
    if not _is_num(rate) or rate < 0.01 or rate > 0.2:
        return {"error": "The rate must be a number from one hundredth to two tenths."}
    if not _is_whole(yrs) or yrs < 1 or yrs > 30:
        return {"error": "The years must be a whole number from one to thirty."}
    growth = (1 + rate) ** yrs
    fv = _r5(pres * growth)
    interest = _r5(fv - pres)
    ae = _r5(pres * rate * growth / (growth - 1))
    per_year = _r5(pres / yrs)
    return {"present_value": pres, "rate": rate, "years": yrs,
            "future_value": fv, "interest": interest,
            "annual_equivalent": ae, "per_year": per_year}
def _inputs_phrase(inp):
    return f"an investment of {_fmt(inp.get('present_value'))} dollars at rate {_fmt(inp.get('rate'))} for {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The future value is {_fmt(inp.get('present_value'))} times one plus {_fmt(inp.get('rate'))} to the {_fmt(inp.get('years'))}, which is {_fmt(res['future_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The future value is {_fmt(inp.get('present_value'))} times one plus {_fmt(inp.get('rate'))} to the {_fmt(inp.get('years'))}, which is {_fmt(res['future_value'])}." , f"The interest is {_fmt(res['future_value'])} minus {_fmt(inp.get('present_value'))}, which is {_fmt(res['interest'])}." , f"The per year is {_fmt(inp.get('present_value'))} over {_fmt(inp.get('years'))}, which is {_fmt(res['per_year'])}." ]
def alt_line(inp, res):
    return f"Check the present value the other way: the future value minus the interest is {_fmt(_r5(res['future_value'] - res['interest']))}, which is the present value." 
def alt_agrees(inp, res):
    return abs(res["present_value"] - (res["future_value"] - res["interest"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"future value {_fmt(res['future_value'])}", f"interest {_fmt(res['interest'])}", f"annual equivalent {_fmt(res['annual_equivalent'])}", f"per year {_fmt(res['per_year'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"present_value": rng.randrange(1000, 1000001), "rate": rng.randrange(1, 21) / 100, "years": rng.randrange(1, 31)}
        res = calc_compute(inp)
        if res["future_value"] > 1000000:
            over += 1
    return f'100 seeded engineering economics calculators: {over} over one million dollars of future value and {100 - over} at or under one million dollars of future value.'

inputs = {'present_value': 100000, 'rate': 0.05, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

