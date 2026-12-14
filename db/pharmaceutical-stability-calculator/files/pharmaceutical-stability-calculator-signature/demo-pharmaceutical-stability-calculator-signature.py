"""Demo program for the Pharmaceutical Stability Calculator Database (pharmaceutical-stability-calculator-signature).
Run: python3 demo-pharmaceutical-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# pharmaceutical-stability-calculator-signature record 1: What A Pharmaceutical Stability Calculator Is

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
    init = inp.get("initial_pct")
    k = inp.get("rate_per_month")
    t = inp.get("months")
    if not _is_num(init) or init <= 0 or init > 200:
        return {"error": "The initial assay must be a number greater than zero and no more than two hundred."}
    if not _is_num(k) or k <= 0 or k > 1:
        return {"error": "The loss rate must be a number greater than zero and no more than one."}
    if not _is_num(t) or t < 0 or t > 120:
        return {"error": "The months must be a number from zero to one hundred and twenty."}
    remaining = _r5(init * math.exp(-k * t))
    degraded = _r5(init - remaining)
    t90 = _r5(math.log(1 / 0.9) / k)
    half = _r5(math.log(2) / k)
    return {"initial_pct": init, "rate_per_month": k, "months": t,
            "remaining_pct": remaining, "degraded_pct": degraded,
            "t90_months": t90, "half_life_months": half}
def _inputs_phrase(inp):
    return f"an assay of {_fmt(inp.get('initial_pct'))} percent losing {_fmt(inp.get('rate_per_month'))} per month over {_fmt(inp.get('months'))} months" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The remaining assay is {_fmt(inp.get('initial_pct'))} times e to the minus {_fmt(inp.get('rate_per_month'))} times {_fmt(inp.get('months'))}, which is {_fmt(res['remaining_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The remaining assay is {_fmt(inp.get('initial_pct'))} times e to the minus {_fmt(inp.get('rate_per_month'))} times {_fmt(inp.get('months'))}, which is {_fmt(res['remaining_pct'])}." , f"The degraded share is {_fmt(inp.get('initial_pct'))} minus {_fmt(res['remaining_pct'])}, which is {_fmt(res['degraded_pct'])}." , f"The ninety-percent time is the log of one over nine tenths over {_fmt(inp.get('rate_per_month'))}, which is {_fmt(res['t90_months'])}." ]
def alt_line(inp, res):
    return f"Check the shares the other way: the remaining assay plus the degraded share is {_fmt(_r5(res['remaining_pct'] + res['degraded_pct']))}, which is the initial assay." 
def alt_agrees(inp, res):
    return abs((res["remaining_pct"] + res["degraded_pct"]) - res["initial_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"remaining assay {_fmt(res['remaining_pct'])}", f"degraded share {_fmt(res['degraded_pct'])}", f"ninety-percent time {_fmt(res['t90_months'])}", f"half-life {_fmt(res['half_life_months'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(1, 1001) / 1000
        if math.log(2) / k < 70:
            over += 1
    return f'100 seeded batches: {over} with a half-life under seventy months and {100 - over} at or over it.'

inputs = {'initial_pct': 100, 'rate_per_month': 0.01, 'months': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

