"""Demo program for the Magnetic Resonance Reconstruction Calculator Database (magnetic-resonance-reconstruction-calculator-signature).
Run: python3 demo-magnetic-resonance-reconstruction-calculator-signature.py
The calculator computes from the numbers given.
"""
# magnetic-resonance-reconstruction-calculator-signature record 1: What A Magnetic Resonance Reconstruction Calculator Is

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
    s1 = inp.get("signal_one")
    noise = inp.get("noise")
    N = inp.get("averages")
    s2 = inp.get("signal_two")
    if not _is_num(s1) or s1 < 0 or s1 > 1000000:
        return {"error": "The first signal must be a number from zero to one million."}
    if not _is_num(noise) or noise <= 0 or noise > 1000000:
        return {"error": "The noise must be a number greater than zero and no more than one million."}
    if not _is_whole(N) or N < 1 or N > 1000000:
        return {"error": "The averages must be a whole number from one to one million."}
    if not _is_num(s2) or s2 < 0 or s2 > 1000000:
        return {"error": "The second signal must be a number from zero to one million."}
    snr = _r5(s1 / noise)
    avg = _r5(snr * math.sqrt(N))
    contrast = _r5((s1 - s2) / noise)
    cnr = _r5(abs(s1 - s2) / noise)
    return {"signal_one": s1, "noise": noise, "averages": int(N), "signal_two": s2,
            "snr": snr, "snr_averaged": avg, "contrast": contrast, "cnr": cnr}
def _inputs_phrase(inp):
    return f"a first signal of {_fmt(inp.get('signal_one'))} against noise of {_fmt(inp.get('noise'))} over {_fmt(inp.get('averages'))} averages, with a second signal of {_fmt(inp.get('signal_two'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signal to noise ratio is the first signal over the noise, which is {_fmt(res['snr'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signal to noise ratio is the first signal over the noise, which is {_fmt(res['snr'])}." , f"The averaged signal to noise ratio is the ratio times the root of the averages, which is {_fmt(res['snr_averaged'])}." , f"The contrast is the first signal less the second signal over the noise, which is {_fmt(res['contrast'])}." ]
def alt_line(inp, res):
    return f"Check the contrast to noise ratio the other way: the first signal less the second signal over the noise, in absolute value, is {_fmt(_r5(abs(res['signal_one'] - res['signal_two']) / res['noise']))}, which is the contrast to noise ratio." 
def alt_agrees(inp, res):
    return abs(res["cnr"] - _r5(abs(res["signal_one"] - res["signal_two"]) / res["noise"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signal to noise ratio {_fmt(res['snr'])}", f"averaged signal to noise ratio {_fmt(res['snr_averaged'])}", f"contrast {_fmt(res['contrast'])}", f"contrast to noise ratio {_fmt(res['cnr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s1 = rng.randrange(0, 1000001) / 100
        if s1 / 10 > 10:
            over += 1
    return f'100 seeded signals: {over} are clearer than ten and {100 - over} are ten or less clear.'

inputs = {'signal_one': 100, 'signal_two': 60, 'noise': 10, 'averages': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

