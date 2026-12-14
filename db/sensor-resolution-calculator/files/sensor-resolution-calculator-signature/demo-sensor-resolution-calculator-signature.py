"""Demo program for the Sensor Resolution Calculator Database (sensor-resolution-calculator-signature).
Run: python3 demo-sensor-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensor-resolution-calculator-signature record 1: What A Sensor Resolution Calculator Is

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
    bits = inp.get("bits")
    noise = inp.get("noise")
    if not _is_num(fs) or fs <= 0 or fs > 1000:
        return {"error": "The full scale must be a number greater than zero and no more than one thousand."}
    if not _is_whole(bits) or bits < 1 or bits > 16:
        return {"error": "The bits must be a whole number from one to sixteen."}
    if not _is_num(noise) or noise <= 0 or noise > 100:
        return {"error": "The noise must be a number greater than zero and no more than one hundred."}
    lsb = _r5(fs / (2 ** bits))
    qerr = _r5(lsb / 2)
    steps = 2 ** bits
    enob = _r5(math.log2(fs / noise))
    return {"full_scale": fs, "bits": int(bits), "noise": noise,
            "lsb": lsb, "quantization_error": qerr,
            "steps": steps, "effective_bits": enob}
def _inputs_phrase(inp):
    return f"a sensor of {_fmt(inp.get('full_scale'))} units full scale with {_fmt(inp.get('bits'))} bits and {_fmt(inp.get('noise'))} units of noise" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The least significant bit is {_fmt(inp.get('full_scale'))} over two to the power of {_fmt(inp.get('bits'))}, which is {_fmt(res['lsb'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The steps are two to the power of {_fmt(inp.get('bits'))}, which is {_fmt(res['steps'])}." , f"The least significant bit is {_fmt(inp.get('full_scale'))} over {_fmt(res['steps'])}, which is {_fmt(res['lsb'])}." , f"The quantization error is {_fmt(res['lsb'])} over two, which is {_fmt(res['quantization_error'])}." ]
def alt_line(inp, res):
    return f"Check the least significant bit the other way: the full scale over the steps is {_fmt(_r5(res['full_scale'] / res['steps']))}, which is the least significant bit." 
def alt_agrees(inp, res):
    return abs(res["lsb"] - res["full_scale"] / res["steps"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"least significant bit {_fmt(res['lsb'])}", f"quantization error {_fmt(res['quantization_error'])}", f"steps {_fmt(res['steps'])}", f"effective bits {_fmt(res['effective_bits'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        fs = rng.randrange(1, 100001) / 100
        b = rng.randrange(1, 17)
        if fs / (2 ** b) < 0.01:
            over += 1
    return f'100 seeded sensors: {over} with a least significant bit under one hundredth and {100 - over} at or over it.'

inputs = {'full_scale': 10, 'bits': 8, 'noise': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

