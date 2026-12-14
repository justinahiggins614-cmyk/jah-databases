"""Demo program for the Land Use Change Calculator Database (land-use-change-calculator-signature).
Run: python3 demo-land-use-change-calculator-signature.py
The calculator computes from the numbers given.
"""
# land-use-change-calculator-signature record 1: What A Land Use Change Calculator Is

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
    b = inp.get("before")
    a = inp.get("after")
    y = inp.get("years")
    T = inp.get("total")
    if not _is_num(b) or b <= 0 or b > 1000000:
        return {"error": "The before must be a number greater than zero and no more than one million."}
    if not _is_num(a) or a <= 0 or a > 1000000:
        return {"error": "The after must be a number greater than zero and no more than one million."}
    if not _is_whole(y) or y < 1 or y > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    if not _is_num(T) or T <= 0 or T > 10000000:
        return {"error": "The total must be a number greater than zero and no more than ten million."}
    if b > T or a > T:
        return {"error": "The before and the after must lie within the total."}
    ch = _r5(a - b)
    pct = _r5(ch / b * 100)
    rate = _r5(((a / b) ** (1 / y) - 1) * 100)
    share = _r5(a / T * 100)
    return {"before": b, "after": a, "years": int(y), "total": T,
            "change": ch, "change_pct": pct, "annual_rate": rate, "share_pct": share}
def _inputs_phrase(inp):
    return f"land of {_fmt(inp.get('before'))} changing to {_fmt(inp.get('after'))} over {_fmt(inp.get('years'))} years out of {_fmt(inp.get('total'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The change is the after less the before, which is {_fmt(res['change'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The change is the after less the before, which is {_fmt(res['change'])}." , f"The change in percent is the change over the before times one hundred, which is {_fmt(res['change_pct'])}." , f"The annual rate is the after over the before to one over the years less one times one hundred, which is {_fmt(res['annual_rate'])}." ]
def alt_line(inp, res):
    return f"Check the change in percent the other way: the change over the before times one hundred is {_fmt(_r5(res['change'] / res['before'] * 100))}, which is the change in percent." 
def alt_agrees(inp, res):
    return abs(res["change_pct"] - _r5(res["change"] / res["before"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"change {_fmt(res['change'])}", f"change in percent {_fmt(res['change_pct'])}", f"annual rate {_fmt(res['annual_rate'])}", f"share in percent {_fmt(res['share_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001) / 100
        if a - 100 < 0:
            over += 1
    return f'100 seeded parcels: {over} shrink and {100 - over} grow or stay level.'

inputs = {'before': 100, 'after': 80, 'years': 10, 'total': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

