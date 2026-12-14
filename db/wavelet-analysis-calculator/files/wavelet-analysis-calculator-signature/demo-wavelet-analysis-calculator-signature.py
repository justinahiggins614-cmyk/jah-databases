"""Demo program for the Wavelet Analysis Calculator Database (wavelet-analysis-calculator-signature).
Run: python3 demo-wavelet-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# wavelet-analysis-calculator-signature record 1: What A Wavelet Analysis Calculator Is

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
    amp = inp.get("amp")
    scale = inp.get("scale")
    trans = inp.get("trans")
    if not _is_num(amp) or amp < 0 or amp > 100000:
        return {"error": "The amplitude must be a number from 0 to 100000."}
    if not _is_num(scale) or scale < 0.1 or scale > 100000:
        return {"error": "The scale must be a number from 0.1 to 100000."}
    if not _is_num(trans) or trans < -100000 or trans > 100000:
        return {"error": "The translation must be a number from -100000 to 100000."}
    scaled_amp = _r5(amp / math.sqrt(scale))
    center = _r5(trans * scale)
    width = _r5(scale)
    energy = _r5(amp * amp / scale)
    return {"amp": amp, "scale": scale, "trans": trans, "scaled_amp": scaled_amp, "center": center, "width": width, "energy": energy}
def _inputs_phrase(inp):
    return f"a wavelet analysis calculator with amplitude {_fmt(inp.get('amp'))}, scale {_fmt(inp.get('scale'))} and translation {_fmt(inp.get('trans'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scaled amplitude is {_fmt(res['scaled_amp'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scaled amplitude is {_fmt(res['scaled_amp'])}.", f"The center is {_fmt(res['center'])}.", f"The width is {_fmt(res['width'])}."]
def alt_line(inp, res):
    return f"Check the amplitude the other way: the scaled amplitude squared times the scale is {_fmt(_r5(res['scaled_amp'] * res['scaled_amp'] * res['scale']))}, which is the amplitude squared."
def alt_agrees(inp, res):
    return abs(res["scaled_amp"] ** 2 * res["scale"] - res["amp"] ** 2) <= 0.01 * max(1.0, res["amp"] ** 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scaled amplitude {_fmt(res['scaled_amp'])}", f"center {_fmt(res['center'])}", f"width {_fmt(res['width'])}", f"energy {_fmt(res['energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['amp'] = rng.randrange(0, 10000000 + 1) / 100
        inp['scale'] = rng.randrange(10, 10000000 + 1) / 100
        inp['trans'] = rng.randrange(-10000000, 10000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['scaled_amp'] > 2:
            over += 1
    return f'100 seeded wavelet analysis calculators: {over} with scaled amplitude over 2 and {100 - over} at or under it.'

inputs = {'amp': 4, 'scale': 4, 'trans': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

