"""Demo program for the Polling Margin of Error Calculator Database (polling-margin-of-error-calculator-signature).
Run: python3 demo-polling-margin-of-error-calculator-signature.py
The calculator computes from the numbers given.
"""
# polling-margin-of-error-calculator-signature record 1: What A Polling Margin of Error Calculator Is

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
    sample_size = inp.get("sample_size")
    proportion_pct = inp.get("proportion_pct")
    z_score = inp.get("z_score")
    if not _is_whole(sample_size) or sample_size < 30 or sample_size > 10000000:
        return {"error": "The sample size must be a whole number from thirty to ten million."}
    if not _is_num(proportion_pct) or proportion_pct < 0 or proportion_pct > 100:
        return {"error": "The share must be a number from zero to one hundred."}
    if not _is_num(z_score) or z_score < 0.5 or z_score > 4:
        return {"error": "The z value must be a number from one half to four."}
    margin_of_error = _r5(z_score * math.sqrt((proportion_pct / 100) * (1 - proportion_pct / 100) / sample_size) * 100)
    lower_bound = _r5(proportion_pct - margin_of_error)
    upper_bound = _r5(proportion_pct + margin_of_error)
    standard_error = _r5(math.sqrt((proportion_pct / 100) * (1 - proportion_pct / 100) / sample_size) * 100)
    return {"sample_size": int(sample_size), "proportion_pct": proportion_pct, "z_score": z_score, "margin_of_error": margin_of_error, "lower_bound": lower_bound, "upper_bound": upper_bound, "standard_error": standard_error}
def _inputs_phrase(inp):
    return f"a poll of {_fmt(inp.get('sample_size'))} people with a share of {_fmt(inp.get('proportion_pct'))} and a z value of {_fmt(inp.get('z_score'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The margin of error is {_fmt(inp.get('z_score'))} times the square root of the share times one minus the share over the sample, times one hundred, which is {_fmt(res['margin_of_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The margin of error is the z value times the square root of the share times one minus the share over the sample, times one hundred, which is {_fmt(res['margin_of_error'])}." , f"The lower bound is the share minus the margin, which is {_fmt(res['lower_bound'])}." , f"The upper bound is the share plus the margin, which is {_fmt(res['upper_bound'])}." ]
def alt_line(inp, res):
    return f"Check the bounds the other way: the lower bound plus the margin is {_fmt(_r5(res['lower_bound'] + res['margin_of_error']))}, which is the share." 
def alt_agrees(inp, res):
    return abs(_r5(res["lower_bound"] + res["margin_of_error"]) - res["proportion_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"margin of error {_fmt(res['margin_of_error'])}", f"lower bound {_fmt(res['lower_bound'])}", f"upper bound {_fmt(res['upper_bound'])}", f"standard error {_fmt(res['standard_error'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "sample_size": rng.randrange(30, 10000001),
        "proportion_pct": rng.randrange(0, 10001) / 100.0,
        "z_score": rng.randrange(50, 401) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["margin_of_error"] > 3:
            over += 1
    return f'100 seeded polling margin of error calculators: {over} with a margin of error over three points and {100 - over} at or under it.'

inputs = {'sample_size': 1000, 'proportion_pct': 50, 'z_score': 1.96}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

