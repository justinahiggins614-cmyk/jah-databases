"""Demo program for the Laboratory Data Acquisition Calculator Database (laboratory-data-acquisition-calculator-signature).
Run: python3 demo-laboratory-data-acquisition-calculator-signature.py
The calculator computes from the numbers given.
"""
# laboratory-data-acquisition-calculator-signature record 1: What A Laboratory Data Acquisition Calculator Is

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
    c = inp.get("channels")
    r = inp.get("sample_rate_hz")
    d = inp.get("duration_s")
    b = inp.get("bits_per_sample")
    if not _is_whole(c) or c < 1 or c > 1000:
        return {"error": "The channels must be a whole number from one to one thousand."}
    if not _is_num(r) or r < 0 or r > 1000000:
        return {"error": "The sample rate must be a number from zero to one million."}
    if not _is_num(d) or d < 0 or d > 1000000:
        return {"error": "The duration must be a number from zero to one million."}
    if not _is_whole(b) or b < 1 or b > 64:
        return {"error": "The bits per sample must be a whole number from one to sixty-four."}
    spc = _r5(r * d)
    total = _r5(c * r * d)
    bits = _r5(total * b)
    mb = _r5(bits / 8000000)
    return {"channels": int(c), "sample_rate_hz": r,
            "duration_s": d, "bits_per_sample": int(b),
            "samples_per_channel": spc, "total_samples": total,
            "data_bits": bits, "data_mb": mb}
def _inputs_phrase(inp):
    return f"a laboratory data acquisition of {_fmt(inp.get('channels'))} channels at {_fmt(inp.get('sample_rate_hz'))} hertz over {_fmt(inp.get('duration_s'))} seconds with {_fmt(inp.get('bits_per_sample'))} bits per sample" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The samples per channel are {_fmt(inp.get('sample_rate_hz'))} times {_fmt(inp.get('duration_s'))}, which is {_fmt(res['samples_per_channel'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The samples per channel are {_fmt(inp.get('sample_rate_hz'))} times {_fmt(inp.get('duration_s'))}, which is {_fmt(res['samples_per_channel'])}." , f"The total samples are {_fmt(inp.get('channels'))} times {_fmt(inp.get('sample_rate_hz'))} times {_fmt(inp.get('duration_s'))}, which is {_fmt(res['total_samples'])}." , f"The data bits are {_fmt(res['total_samples'])} times {_fmt(inp.get('bits_per_sample'))}, which is {_fmt(res['data_bits'])}." ]
def alt_line(inp, res):
    return f"Check the data the other way: the data megabytes times eight million is {_fmt(_r5(res['data_mb'] * 8000000))}, which is the data bits." 
def alt_agrees(inp, res):
    return abs(_r5(res["data_mb"] * 8000000) - res["data_bits"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"samples per channel {_fmt(res['samples_per_channel'])}", f"total samples {_fmt(res['total_samples'])}", f"data bits {_fmt(res['data_bits'])}", f"data megabytes {_fmt(res['data_mb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 100000001) / 100
        d = rng.randrange(0, 100000001) / 100
        if r * d > 1000000:
            over += 1
    return f'100 seeded acquisitions: {over} with more than one million samples per channel and {100 - over} at or under it.'

inputs = {'channels': 8, 'sample_rate_hz': 1000, 'duration_s': 60, 'bits_per_sample': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

