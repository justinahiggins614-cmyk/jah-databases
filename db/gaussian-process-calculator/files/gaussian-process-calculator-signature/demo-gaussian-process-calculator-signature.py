"""Demo program for the Gaussian Process Calculator Database (gaussian-process-calculator-signature).
Run: python3 demo-gaussian-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# gaussian-process-calculator-signature record 1: What A Gaussian Process Calculator Is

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
    length_scale = inp.get("length_scale")
    signal_var = inp.get("signal_var")
    noise_var = inp.get("noise_var")
    distance = inp.get("distance")
    if not _is_num(length_scale) or length_scale < 0.1 or length_scale > 100:
        return {"error": "The length scale must be a number in its working range."}
    if not _is_num(signal_var) or signal_var < 0.1 or signal_var > 100:
        return {"error": "The signal variance must be a number in its working range."}
    if not _is_num(noise_var) or noise_var < 0.01 or noise_var > 10:
        return {"error": "The noise variance must be a number in its working range."}
    if not _is_num(distance) or distance < 0 or distance > 100:
        return {"error": "The distance must be a number in its working range."}
    kernel = _r5(signal_var * math.exp(-pow(distance, 2) / (2 * pow(length_scale, 2))))
    marginal = _r5(kernel + noise_var)
    log_det_proxy = _r5(math.log(marginal))
    snr = _r5(signal_var / noise_var)
    return {"length_scale": length_scale, "signal_var": signal_var, "noise_var": noise_var, "distance": distance, "kernel": kernel, "marginal": marginal, "log_det_proxy": log_det_proxy, "snr": snr}
def _inputs_phrase(inp):
    return f"a Gaussian process of {_fmt(inp.get('length_scale'))} units, {_fmt(inp.get('signal_var'))} units, {_fmt(inp.get('noise_var'))} units and {_fmt(inp.get('distance'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signal to noise ratio from these inputs is {_fmt(res['snr'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The kernel is {_fmt(inp.get('signal_var'))} times the exponential of minus {_fmt(inp.get('distance'))} squared over twice {_fmt(inp.get('length_scale'))} squared, which is {_fmt(res['kernel'])}." , f"The marginal variance is {_fmt(res['kernel'])} plus {_fmt(inp.get('noise_var'))}, which is {_fmt(res['marginal'])}." , f"The log value is the log of {_fmt(res['marginal'])}, which is {_fmt(res['log_det_proxy'])}." ]
def alt_line(inp, res):
    return f"Check the signal to noise ratio the other way: {_fmt(_r5(res['signal_var'] / res['noise_var']))} from the rounded measures, which is the signal to noise ratio." 
def alt_agrees(inp, res):
    return abs(res["snr"] - _r5(res['signal_var'] / res['noise_var'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"kernel {_fmt(res['kernel'])}", f"marginal variance {_fmt(res['marginal'])}", f"log value {_fmt(res['log_det_proxy'])}", f"signal to noise ratio {_fmt(res['snr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(1, 1001) / 100
        v3 = rng.randrange(0, 10001) / 100
        r = calc_compute({"length_scale": v0, "signal_var": v1, "noise_var": v2, "distance": v3})
        if 'kernel' in r and r['kernel'] > 1:
            over += 1
    return f'100 seeded gaussian process calculators: {over} with a kernel over one and {100 - over} at or under it.'

inputs = {'length_scale': 2, 'signal_var': 4, 'noise_var': 0.5, 'distance': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

