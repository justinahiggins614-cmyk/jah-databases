"""Demo program for the Test Reliability Calculator Database (test-reliability-calculator-signature).
Run: python3 demo-test-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# test-reliability-calculator-signature record 1: What A Test Reliability Calculator Is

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
    reliability = inp.get("reliability")
    length_factor = inp.get("length_factor")
    test_sd = inp.get("test_sd")
    if not _is_num(reliability) or reliability < 0.01 or reliability > 0.99:
        return {"error": "The reliability must be a number greater than zero and under one."}
    if not _is_num(length_factor) or length_factor < 0.5 or length_factor > 10:
        return {"error": "The length factor must be a number from one half to ten."}
    if not _is_num(test_sd) or test_sd < 0.01 or test_sd > 1000:
        return {"error": "The test spread must be a number greater than zero and no more than one thousand."}
    predicted_reliability = _r5(length_factor * reliability / (1 + (length_factor - 1) * reliability))
    sem = _r5(test_sd * math.sqrt(1 - predicted_reliability))
    change = _r5(predicted_reliability - reliability)
    reliability_pct = _r5(predicted_reliability * 100)
    return {"reliability": reliability, "length_factor": length_factor, "test_sd": test_sd, "predicted_reliability": predicted_reliability, "sem": sem, "change": change, "reliability_pct": reliability_pct}
def _inputs_phrase(inp):
    return f"a test with reliability {_fmt(inp.get('reliability'))} stretched by {_fmt(inp.get('length_factor'))} with a spread of {_fmt(inp.get('test_sd'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The predicted reliability is {_fmt(inp.get('length_factor'))} times {_fmt(inp.get('reliability'))} over one plus the length factor minus one times the reliability, which is {_fmt(res['predicted_reliability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The predicted reliability is the length factor times the reliability over one plus the length factor minus one times the reliability, which is {_fmt(res['predicted_reliability'])}." , f"The standard error is the spread times the square root of one minus the predicted reliability, which is {_fmt(res['sem'])}." , f"The change is the predicted reliability minus the reliability, which is {_fmt(res['change'])}." ]
def alt_line(inp, res):
    return f"Check the change the other way: the predicted reliability minus the reliability is {_fmt(_r5(res['predicted_reliability'] - res['reliability']))}, which is the change." 
def alt_agrees(inp, res):
    return abs(_r5(res["predicted_reliability"] - res["reliability"]) - res["change"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"predicted reliability {_fmt(res['predicted_reliability'])}", f"standard error {_fmt(res['sem'])}", f"change {_fmt(res['change'])}", f"reliability {_fmt(res['reliability_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "reliability": rng.randrange(1, 100) / 100.0,
        "length_factor": rng.randrange(50, 1001) / 100.0,
        "test_sd": rng.randrange(1, 100001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["predicted_reliability"] > 0.8:
            over += 1
    return f'100 seeded test reliability calculators: {over} with a predicted reliability over four fifths and {100 - over} at or under it.'

inputs = {'reliability': 0.4, 'length_factor': 2, 'test_sd': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

