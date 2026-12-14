"""Demo program for the Ill-Posed Problem Calculator Database (ill-posed-problem-calculator-signature).
Run: python3 demo-ill-posed-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# ill-posed-problem-calculator-signature record 1: What An Ill-Posed Problem Calculator Is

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
    condition = inp.get("condition")
    noise_pct = inp.get("noise_pct")
    data = inp.get("data")
    if not _is_num(condition) or condition < 1 or condition > 100000:
        return {"error": "The condition number must be a number from one to one hundred thousand."}
    if not _is_num(noise_pct) or noise_pct < 0.01 or noise_pct > 50:
        return {"error": "The noise must be a number from one hundredth to fifty."}
    if not _is_whole(data) or data < 1 or data > 10000:
        return {"error": "The data points must be a whole number from one to ten thousand."}
    error_amp = _r5(condition * noise_pct / 100)
    regularized = _r5(condition / (1 + noise_pct))
    stability = _r5(100 / error_amp)
    snr = _r5(100 / noise_pct)
    return {"condition": condition, "noise_pct": noise_pct, "data": int(data), "error_amp": error_amp, "regularized": regularized, "stability": stability, "snr": snr}
def _inputs_phrase(inp):
    return f"An ill posed problem calculator with condition number {_fmt(inp.get('condition'))}, noise {_fmt(inp.get('noise_pct'))} percent, data points {_fmt(inp.get('data'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The error amplification is {_fmt(inp.get('condition'))} times {_fmt(inp.get('noise_pct'))} over one hundred, which is {_fmt(res['error_amp'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The error amplification is {_fmt(inp.get('condition'))} times {_fmt(inp.get('noise_pct'))} over one hundred, which is {_fmt(res['error_amp'])}.", f"The regularized condition is {_fmt(inp.get('condition'))} over one plus {_fmt(inp.get('noise_pct'))}, which is {_fmt(res['regularized'])}.", f"The stability is one hundred over {_fmt(res['error_amp'])}, which is {_fmt(res['stability'])}."]
def alt_line(inp, res):
    return f"Check the error amplification the other way: the condition number times the noise over one hundred is {_fmt(_r5(res['condition'] * res['noise_pct'] / 100))}, which is the error amplification."
def alt_agrees(inp, res):
    return abs(res['error_amp'] - (res['condition'] * res['noise_pct'] / 100)) <= 0.00001 * max(1, abs(res['error_amp']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"error amplification {_fmt(res['error_amp'])}", f"regularized condition {_fmt(res['regularized'])}", f"stability {_fmt(res['stability'])}", f"signal to noise {_fmt(res['snr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"condition": rng.randrange(100, 10000001) / 100, "noise_pct": rng.randrange(1, 5001) / 100, "data": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if "error" not in res and res['error_amp'] > 50:
            over += 1
    return f'100 seeded ill posed problem calculators: {over} with error amplification over 50 and {100 - over} at or under it.'

inputs = {'condition': 1000, 'noise_pct': 5, 'data': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

