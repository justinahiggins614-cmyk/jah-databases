"""Demo program for the Sonar Signal Processing Calculator Database (sonar-signal-processing-calculator-signature).
Run: python3 demo-sonar-signal-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# sonar-signal-processing-calculator-signature record 1: What A Sonar Signal Processing Calculator Is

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
    f = inp.get("frequency_hz")
    bw = inp.get("bandwidth_hz")
    snr = inp.get("snr_db")
    samp = inp.get("samples")
    if not _is_num(f) or f < 1 or f > 100000:
        return {"error": "The frequency must be a number from one to one hundred thousand."}
    if not _is_num(bw) or bw < 1 or bw > 100000:
        return {"error": "The bandwidth must be a number from one to one hundred thousand."}
    if not _is_num(snr) or snr < -50 or snr > 50:
        return {"error": "The signal level must be a number from minus fifty to fifty."}
    if not _is_whole(samp) or samp < 1 or samp > 1000000:
        return {"error": "The samples must be a whole number from one to one million."}
    res = _r5(1500 / (2 * bw))
    dur = _r5(samp / f)
    tb = _r5(bw * dur)
    gain = _r5(10 * math.log10(samp))
    thr = _r5(snr + gain)
    return {"frequency_hz": f, "bandwidth_hz": bw, "snr_db": snr, "samples": int(samp),
            "resolution_m": res, "duration_s": dur, "time_bandwidth": tb,
            "processing_gain_db": gain, "detection_threshold_db": thr}
def _inputs_phrase(inp):
    return f"a sonar pulse of {_fmt(inp.get('frequency_hz'))} hertz with a bandwidth of {_fmt(inp.get('bandwidth_hz'))}, a signal of {_fmt(inp.get('snr_db'))}, and {_fmt(inp.get('samples'))} samples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The resolution is fifteen hundred over twice the bandwidth, which is {_fmt(res['resolution_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The resolution is fifteen hundred over twice {_fmt(inp.get('bandwidth_hz'))}, which is {_fmt(res['resolution_m'])}." , f"The duration is {_fmt(inp.get('samples'))} over {_fmt(inp.get('frequency_hz'))}, which is {_fmt(res['duration_s'])}." , f"The time bandwidth is {_fmt(inp.get('bandwidth_hz'))} times {_fmt(res['duration_s'])}, which is {_fmt(res['time_bandwidth'])}." ]
def alt_line(inp, res):
    return f"Check the threshold the other way: the signal plus the gain is {_fmt(_r5(inp.get('snr_db') + res['processing_gain_db']))}, which is the detection threshold." 
def alt_agrees(inp, res):
    return abs(res["detection_threshold_db"] - (inp["snr_db"] + res["processing_gain_db"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"resolution {_fmt(res['resolution_m'])}", f"duration {_fmt(res['duration_s'])}", f"time bandwidth {_fmt(res['time_bandwidth'])}", f"processing gain {_fmt(res['processing_gain_db'])}", f"detection threshold {_fmt(res['detection_threshold_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1000001)
        if 10 * math.log10(s) > 50:
            over += 1
    return f'100 seeded pulses: {over} with a gain over fifty and {100 - over} at or under it.'

inputs = {'frequency_hz': 50000, 'bandwidth_hz': 5000, 'snr_db': 10, 'samples': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

