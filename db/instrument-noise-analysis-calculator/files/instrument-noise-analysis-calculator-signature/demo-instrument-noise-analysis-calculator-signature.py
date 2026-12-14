"""Demo program for the Instrument Noise Analysis Calculator Database (instrument-noise-analysis-calculator-signature).
Run: python3 demo-instrument-noise-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# instrument-noise-analysis-calculator-signature record 1: What An Instrument Noise Analysis Calculator Is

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
    sg = inp.get("signal")
    ns = inp.get("noise")
    bw = inp.get("bandwidth")
    if not _is_num(sg) or sg < 0 or sg > 10:
        return {"error": "The signal voltage must be a number from zero to ten."}
    if not _is_num(ns) or ns < 0 or ns > 10:
        return {"error": "The noise voltage must be a number from zero to ten."}
    if not _is_num(bw) or bw < 0 or bw > 1000000:
        return {"error": "The bandwidth must be a number from zero to one million."}
    if sg == 0 or ns == 0:
        return {"signal": sg, "noise": ns, "bandwidth": bw,
                "snr_db": 0, "snr_lin": 0, "density": 0}
    snr_db = _r5(20 * math.log10(sg / ns))
    snr_lin = _r5(sg / ns)
    density = _r5(ns / math.sqrt(bw)) if bw > 0 else 0
    return {"signal": sg, "noise": ns, "bandwidth": bw,
            "snr_db": snr_db, "snr_lin": snr_lin, "density": density}
def _inputs_phrase(inp):
    return f"a signal voltage of {_fmt(inp.get('signal'))}, a noise voltage of {_fmt(inp.get('noise'))}, and a bandwidth of {_fmt(inp.get('bandwidth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signal to noise in decibels is twenty times the log of the signal over the noise, which is {_fmt(res['snr_db'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signal to noise in decibels is twenty times the log of the signal over the noise, which is {_fmt(res['snr_db'])}." , f"The signal to noise ratio is the signal over the noise, which is {_fmt(res['snr_lin'])}." , f"The noise density is the noise over the root of the bandwidth, which is {_fmt(res['density'])}." ]
def alt_line(inp, res):
    return f"Check the signal to noise ratio the other way: the signal over the noise is {_fmt(_r5(inp.get('signal') / inp.get('noise')))}, which is the signal to noise ratio." 
def alt_agrees(inp, res):
    return abs(res["snr_lin"] - _r5(inp["signal"] / inp["noise"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signal to noise in decibels {_fmt(res['snr_db'])}", f"signal to noise ratio {_fmt(res['snr_lin'])}", f"noise density {_fmt(res['density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'signal': 2, 'noise': 0.01, 'bandwidth': 1000}
    ref = calc_compute(tb)['snr_db']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'signal': round(rng.uniform(0, 10), 2), 'noise': round(rng.uniform(0, 10), 2), 'bandwidth': round(rng.uniform(0, 1000000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['snr_db'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a signal to noise in decibels above the textbook set and {100 - over} give one at or below it.'

inputs = {'signal': 2, 'noise': 0.01, 'bandwidth': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

