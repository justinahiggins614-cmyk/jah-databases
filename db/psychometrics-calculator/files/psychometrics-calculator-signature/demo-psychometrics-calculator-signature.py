"""Demo program for the Psychometrics Calculator Database (psychometrics-calculator-signature).
Run: python3 demo-psychometrics-calculator-signature.py
The calculator computes from the numbers given.
"""
# psychometrics-calculator-signature record 1: What A Psychometrics Calculator Is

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
    test_items = inp.get("test_items")
    avg_interitem_corr = inp.get("avg_interitem_corr")
    test_sd = inp.get("test_sd")
    if not _is_whole(test_items) or test_items < 2 or test_items > 1000:
        return {"error": "The test items must be a whole number from two to one thousand."}
    if not _is_num(avg_interitem_corr) or avg_interitem_corr < 0.01 or avg_interitem_corr > 0.99:
        return {"error": "The average link must be a number greater than zero and under one."}
    if not _is_num(test_sd) or test_sd < 0.01 or test_sd > 1000:
        return {"error": "The test spread must be a number greater than zero and no more than one thousand."}
    alpha = _r5(test_items * avg_interitem_corr / (1 + (test_items - 1) * avg_interitem_corr))
    sem = _r5(test_sd * math.sqrt(1 - alpha))
    reliability_pct = _r5(alpha * 100)
    alpha_if_doubled = _r5(2 * test_items * avg_interitem_corr / (1 + (2 * test_items - 1) * avg_interitem_corr))
    return {"test_items": int(test_items), "avg_interitem_corr": avg_interitem_corr, "test_sd": test_sd, "alpha": alpha, "sem": sem, "reliability_pct": reliability_pct, "alpha_if_doubled": alpha_if_doubled}
def _inputs_phrase(inp):
    return f"a test of {_fmt(inp.get('test_items'))} items with an average link of {_fmt(inp.get('avg_interitem_corr'))} and a spread of {_fmt(inp.get('test_sd'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"Alpha is {_fmt(inp.get('test_items'))} times {_fmt(inp.get('avg_interitem_corr'))} over one plus the items minus one times the average link, which is {_fmt(res['alpha'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The alpha is the items times the average link over one plus the items minus one times the average link, which is {_fmt(res['alpha'])}." , f"The standard error is the spread times the square root of one minus alpha, which is {_fmt(res['sem'])}." , f"The reliability is alpha times one hundred, which is {_fmt(res['reliability_pct'])}." ]
def alt_line(inp, res):
    return f"Check the reliability the other way: alpha times one hundred is {_fmt(_r5(res['alpha'] * 100))}, which is the reliability." 
def alt_agrees(inp, res):
    return abs(_r5(res["alpha"] * 100) - res["reliability_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"alpha {_fmt(res['alpha'])}", f"standard error {_fmt(res['sem'])}", f"reliability {_fmt(res['reliability_pct'])}", f"doubled alpha {_fmt(res['alpha_if_doubled'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "test_items": rng.randrange(2, 1001),
        "avg_interitem_corr": rng.randrange(1, 100) / 100.0,
        "test_sd": rng.randrange(1, 100001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["alpha"] > 0.8:
            over += 1
    return f'100 seeded psychometrics calculators: {over} with alpha over four fifths and {100 - over} at or under it.'

inputs = {'test_items': 20, 'avg_interitem_corr': 0.3, 'test_sd': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

