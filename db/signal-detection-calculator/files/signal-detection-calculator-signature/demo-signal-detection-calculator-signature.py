"""Demo program for the Signal Detection Calculator Database (signal-detection-calculator-signature).
Run: python3 demo-signal-detection-calculator-signature.py
The calculator computes from the numbers given.
"""
# signal-detection-calculator-signature record 1: What A Signal Detection Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    s = inp.get("signal_power")
    n = inp.get("noise_power")
    thr = inp.get("threshold")
    if not _is_num(s) or s <= 0 or s > 10000:
        return {"error": "The signal power must be a number greater than zero and no more than ten thousand."}
    if not _is_num(n) or n <= 0 or n > 10000:
        return {"error": "The noise power must be a number greater than zero and no more than ten thousand."}
    if not _is_num(thr) or thr <= 0 or thr > 1000:
        return {"error": "The threshold must be a number greater than zero and no more than one thousand."}
    snr = _r5(s / n)
    db = _r5(10 * math.log10(snr))
    margin = _r5(snr - thr)
    index = _r5(snr / thr)
    return {"signal_power": s, "noise_power": n, "threshold": thr,
            "snr": snr, "snr_db": db,
            "margin": margin, "detection_index": index}
def _inputs_phrase(inp):
    return f"a signal of {_fmt(inp.get('signal_power'))} against noise of {_fmt(inp.get('noise_power'))} with a threshold of {_fmt(inp.get('threshold'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signal to noise is {_fmt(inp.get('signal_power'))} over {_fmt(inp.get('noise_power'))}, which is {_fmt(res['snr'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signal to noise is {_fmt(inp.get('signal_power'))} over {_fmt(inp.get('noise_power'))}, which is {_fmt(res['snr'])}." , f"The decibels are ten times the log of {_fmt(res['snr'])}, which is {_fmt(res['snr_db'])}." , f"The margin is {_fmt(res['snr'])} minus {_fmt(inp.get('threshold'))}, which is {_fmt(res['margin'])}." ]
def alt_line(inp, res):
    return f"Check the detection index the other way: the signal to noise over the threshold is {_fmt(_r5(res['snr'] / res['threshold']))}, which is the detection index." 
def alt_agrees(inp, res):
    return abs(res["detection_index"] - res["snr"] / res["threshold"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signal to noise {_fmt(res['snr'])}", f"signal to noise in decibels {_fmt(res['snr_db'])}", f"margin {_fmt(res['margin'])}", f"detection index {_fmt(res['detection_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1000001) / 100
        n = rng.randrange(1, 1000001) / 100
        if s / n > 5:
            over += 1
    return f'100 seeded signals: {over} with a signal to noise over five and {100 - over} at or under it.'

inputs = {'signal_power': 100, 'noise_power': 10, 'threshold': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

