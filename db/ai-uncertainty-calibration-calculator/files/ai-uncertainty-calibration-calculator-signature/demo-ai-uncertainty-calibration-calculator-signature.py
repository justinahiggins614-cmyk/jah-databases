"""Demo program for the AI Uncertainty Calibration Calculator Database (ai-uncertainty-calibration-calculator-signature).
Run: python3 demo-ai-uncertainty-calibration-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-uncertainty-calibration-calculator-signature record 1: What An AI Uncertainty Calibration Calculator Is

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
    preds = inp.get("predictions")
    bins = inp.get("bins")
    misc = inp.get("miscalibration")
    if not _is_whole(preds) or preds < 100 or preds > 1000000:
        return {"error": "The predictions must be a whole number from one hundred to one million."}
    if not _is_whole(bins) or bins < 2 or bins > 50:
        return {"error": "The bins must be a whole number from two to fifty."}
    if not _is_num(misc) or misc < 0 or misc > 0.5:
        return {"error": "The miscalibration must be a number from zero to one half."}
    per_bin = _r5(preds / bins)
    ece = _r5(misc * 100)
    score = _r5(100 - misc * 100)
    per_1000 = _r5(bins / preds * 1000)
    return {"predictions": preds, "bins": bins, "miscalibration": misc,
            "per_bin": per_bin, "ece": ece,
            "calibration_score": score, "bins_per_1000": per_1000}
def _inputs_phrase(inp):
    return f"a forecast with {_fmt(inp.get('predictions'))} predictions in {_fmt(inp.get('bins'))} bins and miscalibration {_fmt(inp.get('miscalibration'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The predictions per bin are {_fmt(inp.get('predictions'))} over {_fmt(inp.get('bins'))}, which is {_fmt(res['per_bin'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The predictions per bin are {_fmt(inp.get('predictions'))} over {_fmt(inp.get('bins'))}, which is {_fmt(res['per_bin'])}." , f"The expected calibration error is {_fmt(inp.get('miscalibration'))} times one hundred, which is {_fmt(res['ece'])}." , f"The calibration score is one hundred minus {_fmt(inp.get('miscalibration'))} times one hundred, which is {_fmt(res['calibration_score'])}." ]
def alt_line(inp, res):
    return f"Check the calibration score the other way: one hundred minus the expected calibration error is {_fmt(_r5(100 - res['ece']))}, which is the calibration score." 
def alt_agrees(inp, res):
    return abs(res["calibration_score"] - (100 - res["ece"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"predictions per bin {_fmt(res['per_bin'])}", f"expected calibration error {_fmt(res['ece'])}", f"calibration score {_fmt(res['calibration_score'])}", f"bins per thousand {_fmt(res['bins_per_1000'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"predictions": rng.randrange(100, 1000001), "bins": rng.randrange(2, 51), "miscalibration": rng.randrange(0, 51) / 100}
        res = calc_compute(inp)
        if res["calibration_score"] > 90:
            over += 1
    return f'100 seeded AI uncertainty calibration calculators: {over} over ninety in calibration score and {100 - over} at or under ninety in calibration score.'

inputs = {'predictions': 10000, 'bins': 10, 'miscalibration': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

