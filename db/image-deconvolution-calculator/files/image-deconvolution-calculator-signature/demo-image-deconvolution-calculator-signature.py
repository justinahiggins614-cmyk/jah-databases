"""Demo program for the Image Deconvolution Calculator Database (image-deconvolution-calculator-signature).
Run: python3 demo-image-deconvolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-deconvolution-calculator-signature record 1: What An Image Deconvolution Calculator Is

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
    b = inp.get("blurred")
    k = inp.get("kernel")
    n = inp.get("noise")
    if not _is_num(b) or b < 0 or b > 1000000:
        return {"error": "The blurred value must be a number from zero to one million."}
    if not _is_num(k) or k <= 0 or k > 100:
        return {"error": "The kernel must be a number greater than zero and no more than one hundred."}
    if not _is_num(n) or n < 0 or n > 1000000:
        return {"error": "The noise must be a number from zero to one million."}
    deconv = _r5(b / k)
    residual = _r5(b - k * deconv)
    gain = _r5(1 / k)
    noise_out = _r5(n / k)
    return {"blurred": b, "kernel": k, "noise": n,
            "deconvolved": deconv, "residual": residual, "gain": gain, "noise_out": noise_out}
def _inputs_phrase(inp):
    return f"a blurred value of {_fmt(inp.get('blurred'))} with a kernel of {_fmt(inp.get('kernel'))} and noise of {_fmt(inp.get('noise'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The deconvolved value is the blurred value over the kernel, which is {_fmt(res['deconvolved'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The deconvolved value is the blurred value over the kernel, which is {_fmt(res['deconvolved'])}." , f"The residual is the blurred value less the kernel times the deconvolved value, which is {_fmt(res['residual'])}." , f"The gain is one over the kernel, which is {_fmt(res['gain'])}." ]
def alt_line(inp, res):
    return f"Check the noise out the other way: the noise over the kernel is {_fmt(_r5(res['noise'] / res['kernel']))}, which is the noise out." 
def alt_agrees(inp, res):
    return abs(res["noise_out"] - _r5(res["noise"] / res["kernel"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"deconvolved value {_fmt(res['deconvolved'])}", f"residual {_fmt(res['residual'])}", f"gain {_fmt(res['gain'])}", f"noise out {_fmt(res['noise_out'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.randrange(1, 10001) / 100
        if 1 / k > 1:
            over += 1
    return f'100 seeded kernels: {over} amplify more than one and {100 - over} amplify one or less.'

inputs = {'blurred': 8, 'kernel': 0.5, 'noise': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

