"""Demo program for the Inequality Measurement Calculator Database (inequality-measurement-calculator-signature).
Run: python3 demo-inequality-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# inequality-measurement-calculator-signature record 1: What A Inequality Measurement Calculator Is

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
    top10_share_pct = inp.get("top10_share_pct")
    bottom40_share_pct = inp.get("bottom40_share_pct")
    total_income = inp.get("total_income")
    if not _is_num(top10_share_pct) or top10_share_pct < 0 or top10_share_pct > 100:
        return {"error": "The top share must be a number from zero to one hundred."}
    if not _is_num(bottom40_share_pct) or bottom40_share_pct < 0 or bottom40_share_pct > 100:
        return {"error": "The bottom share must be a number from zero to one hundred."}
    if not _is_whole(total_income) or total_income < 1 or total_income > 1000000000:
        return {"error": "The total income must be a whole number from one to one billion."}
    if bottom40_share_pct == 0:
        return {"error": "The bottom share must be greater than zero."}
    if top10_share_pct + bottom40_share_pct > 100:
        return {"error": "The shares must not exceed one hundred."}
    palma_ratio = _r5(top10_share_pct / bottom40_share_pct)
    top_income = _r5(total_income * top10_share_pct / 100)
    bottom_income = _r5(total_income * bottom40_share_pct / 100)
    share_gap = _r5(top10_share_pct - bottom40_share_pct)
    return {"top10_share_pct": top10_share_pct, "bottom40_share_pct": bottom40_share_pct, "total_income": int(total_income), "palma_ratio": palma_ratio, "top_income": top_income, "bottom_income": bottom_income, "share_gap": share_gap}
def _inputs_phrase(inp):
    return f"a country where the top holds {_fmt(inp.get('top10_share_pct'))} and the bottom holds {_fmt(inp.get('bottom40_share_pct'))} of {_fmt(inp.get('total_income'))} total income" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The palma is {_fmt(inp.get('top10_share_pct'))} over {_fmt(inp.get('bottom40_share_pct'))}, which is {_fmt(res['palma_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The palma is the top share over the bottom share, which is {_fmt(res['palma_ratio'])}." , f"The top income is the total times the top share over one hundred, which is {_fmt(res['top_income'])}." , f"The bottom income is the total times the bottom share over one hundred, which is {_fmt(res['bottom_income'])}." ]
def alt_line(inp, res):
    return f"Check the gap the other way: the top share minus the bottom share is {_fmt(_r5(res['top10_share_pct'] - res['bottom40_share_pct']))}, which is the share gap." 
def alt_agrees(inp, res):
    return abs(_r5(res["top10_share_pct"] - res["bottom40_share_pct"]) - res["share_gap"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"palma {_fmt(res['palma_ratio'])}", f"top income {_fmt(res['top_income'])}", f"bottom income {_fmt(res['bottom_income'])}", f"share gap {_fmt(res['share_gap'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "top10_share_pct": rng.randrange(0, 10001) / 100.0,
        "bottom40_share_pct": rng.randrange(0, 10001) / 100.0,
        "total_income": rng.randrange(1, 1000000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["palma_ratio"] > 2:
            over += 1
    return f'100 seeded inequality measurement calculators: {over} with a palma over two and {100 - over} at or under it.'

inputs = {'top10_share_pct': 30, 'bottom40_share_pct': 20, 'total_income': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

