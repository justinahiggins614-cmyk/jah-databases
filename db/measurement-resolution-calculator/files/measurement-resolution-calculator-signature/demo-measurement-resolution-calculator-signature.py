"""Demo program for the Measurement Resolution Calculator Database (measurement-resolution-calculator-signature).
Run: python3 demo-measurement-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# measurement-resolution-calculator-signature record 1: What A Measurement Resolution Calculator Is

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
    fs = inp.get("full_scale")
    divs = inp.get("divisions")
    reads = inp.get("readings")
    noise = inp.get("noise")
    if not _is_num(fs) or fs <= 0 or fs > 1000000:
        return {"error": "The full scale must be a number greater than zero and no more than one million."}
    if not _is_whole(divs) or divs < 1 or divs > 1000000:
        return {"error": "The divisions must be a whole number from one to one million."}
    if not _is_whole(reads) or reads < 1 or reads > 1000000:
        return {"error": "The readings must be a whole number from one to one million."}
    if not _is_num(noise) or noise < 0 or noise > 1000000:
        return {"error": "The noise must be a number from zero to one million."}
    res = _r5(fs / divs)
    rpd = _r5(reads / divs)
    nd = _r5(noise / res) if res != 0 else 0.0
    snr = _r5(fs / noise) if noise != 0 else 0.0
    return {"full_scale": fs, "divisions": int(divs),
            "readings": int(reads), "noise": noise,
            "resolution": res, "readings_per_division": rpd,
            "noise_divisions": nd, "signal_to_noise": snr}
def _inputs_phrase(inp):
    return f"a measurement of full scale {_fmt(inp.get('full_scale'))} over {_fmt(inp.get('divisions'))} divisions with {_fmt(inp.get('readings'))} readings and noise {_fmt(inp.get('noise'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The resolution is {_fmt(inp.get('full_scale'))} over {_fmt(inp.get('divisions'))}, which is {_fmt(res['resolution'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The resolution is {_fmt(inp.get('full_scale'))} over {_fmt(inp.get('divisions'))}, which is {_fmt(res['resolution'])}." , f"The readings per division are {_fmt(inp.get('readings'))} over {_fmt(inp.get('divisions'))}, which is {_fmt(res['readings_per_division'])}." , f"The noise divisions are {_fmt(inp.get('noise'))} over {_fmt(res['resolution'])}, which is {_fmt(res['noise_divisions'])}." ]
def alt_line(inp, res):
    return f"Check the resolution the other way: the resolution times the divisions is {_fmt(_r5(res['resolution'] * res['divisions']))}, which is the full scale." 
def alt_agrees(inp, res):
    return abs(_r5(res["resolution"] * res["divisions"]) - res["full_scale"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"resolution {_fmt(res['resolution'])}", f"readings per division {_fmt(res['readings_per_division'])}", f"noise divisions {_fmt(res['noise_divisions'])}", f"signal to noise {_fmt(res['signal_to_noise'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        fs = rng.randrange(1, 100000001) / 100
        d = rng.randrange(1, 1000001)
        if fs / d > 1:
            over += 1
    return f'100 seeded measurements: {over} with a resolution over one and {100 - over} at or under it.'

inputs = {'full_scale': 100, 'divisions': 1000, 'readings': 5000, 'noise': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

