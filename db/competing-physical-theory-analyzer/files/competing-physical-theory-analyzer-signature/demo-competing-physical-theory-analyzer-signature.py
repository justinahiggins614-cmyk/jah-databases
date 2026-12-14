"""Demo program for the Competing Physical Theory Analyzer Database (competing-physical-theory-analyzer-signature).
Run: python3 demo-competing-physical-theory-analyzer-signature.py
The calculator computes from the numbers given.
"""
# competing-physical-theory-analyzer-signature record 1: What A Competing Physical Theory Analyzer Is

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
    thr = inp.get("theories")
    prd = inp.get("predictions")
    mat = inp.get("matches")
    if not _is_whole(thr) or thr < 2 or thr > 20:
        return {"error": "The theories must be a whole number from two to twenty."}
    if not _is_whole(prd) or prd < 10 or prd > 1000:
        return {"error": "The predictions must be a whole number from ten to one thousand."}
    if not _is_whole(mat) or mat < 0 or mat > 500:
        return {"error": "The matches must be a whole number from zero to five hundred."}
    per_theory = _r5(prd / thr)
    rate = _r5(mat / prd * 100)
    total = thr * prd
    per_match = _r5(mat / thr)
    return {"theories": thr, "predictions": prd, "matches": mat,
            "predictions_per_theory": per_theory, "match_rate_pct": rate,
            "total_tests": total, "matches_per_theory": per_match}
def _inputs_phrase(inp):
    return f"a contest of {_fmt(inp.get('theories'))} theories with {_fmt(inp.get('predictions'))} predictions and {_fmt(inp.get('matches'))} matches" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The predictions per theory are {_fmt(inp.get('predictions'))} over {_fmt(inp.get('theories'))}, which is {_fmt(res['predictions_per_theory'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The predictions per theory are {_fmt(inp.get('predictions'))} over {_fmt(inp.get('theories'))}, which is {_fmt(res['predictions_per_theory'])}." , f"The match rate is {_fmt(inp.get('matches'))} over {_fmt(inp.get('predictions'))} times one hundred, which is {_fmt(res['match_rate_pct'])}." , f"The total tests are {_fmt(inp.get('theories'))} times {_fmt(inp.get('predictions'))}, which is {_fmt(res['total_tests'])}." ]
def alt_line(inp, res):
    return f"Check the predictions the other way: the predictions per theory times the theories are {_fmt(_r5(res['predictions_per_theory'] * res['theories']))}, which is the predictions." 
def alt_agrees(inp, res):
    return abs(res["predictions"] - res["predictions_per_theory"] * res["theories"]) <= 0.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"predictions per theory {_fmt(res['predictions_per_theory'])}", f"match rate {_fmt(res['match_rate_pct'])}", f"total tests {_fmt(res['total_tests'])}", f"matches per theory {_fmt(res['matches_per_theory'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"theories": rng.randrange(2, 21), "predictions": rng.randrange(10, 1001), "matches": rng.randrange(0, 501)}
        res = calc_compute(inp)
        if res["total_tests"] > 1000:
            over += 1
    return f'100 seeded competing physical theory analyzers: {over} over one thousand tests in total and {100 - over} at or under one thousand tests in total.'

inputs = {'theories': 4, 'predictions': 100, 'matches': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

