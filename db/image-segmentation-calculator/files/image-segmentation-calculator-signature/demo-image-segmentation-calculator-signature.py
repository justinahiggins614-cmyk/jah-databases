"""Demo program for the Image Segmentation Calculator Database (image-segmentation-calculator-signature).
Run: python3 demo-image-segmentation-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-segmentation-calculator-signature record 1: What An Image Segmentation Calculator Is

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
    dn = inp.get("dark_count")
    bn = inp.get("bright_count")
    dm = inp.get("dark_mean")
    bm = inp.get("bright_mean")
    if not _is_whole(dn) or dn < 0 or dn > 1000000:
        return {"error": "The dark count must be a whole number from zero to one million."}
    if not _is_whole(bn) or bn < 0 or bn > 1000000:
        return {"error": "The bright count must be a whole number from zero to one million."}
    if not _is_num(dm) or dm < 0 or dm > 1000000:
        return {"error": "The dark mean must be a number from zero to one million."}
    if not _is_num(bm) or bm < 0 or bm > 1000000:
        return {"error": "The bright mean must be a number from zero to one million."}
    total = dn + bn
    if total == 0:
        return {"error": "The total count must be greater than zero."}
    w0 = _r5(dn / total)
    w1 = _r5(bn / total)
    threshold = _r5((dm + bm) / 2)
    between = _r5(w0 * w1 * (dm - bm) * (dm - bm))
    separation = _r5(abs(dm - bm))
    return {"dark_count": int(dn), "bright_count": int(bn), "dark_mean": dm, "bright_mean": bm,
            "total": total, "threshold": threshold, "between_class": between, "separation": separation}
def _inputs_phrase(inp):
    return f"a picture with {_fmt(inp.get('dark_count'))} dark pixels at {_fmt(inp.get('dark_mean'))} and {_fmt(inp.get('bright_count'))} bright pixels at {_fmt(inp.get('bright_mean'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The threshold is the dark mean plus the bright mean over two, which is {_fmt(res['threshold'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the dark count plus the bright count, which is {_fmt(res['total'])}." , f"The threshold is the dark mean plus the bright mean over two, which is {_fmt(res['threshold'])}." , f"The separation is the bright mean less the dark mean, which is {_fmt(res['separation'])}." ]
def alt_line(inp, res):
    return f"Check the separation the other way: the bright mean less the dark mean is {_fmt(_r5(abs(res['bright_mean'] - res['dark_mean'])))}, which is the separation." 
def alt_agrees(inp, res):
    return abs(res["separation"] - _r5(abs(res["bright_mean"] - res["dark_mean"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"threshold {_fmt(res['threshold'])}", f"between-class spread {_fmt(res['between_class'])}", f"separation {_fmt(res['separation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dn = rng.randrange(0, 1000001)
        bn = rng.randrange(0, 1000001)
        if dn > bn:
            over += 1
    return f'100 seeded pictures: {over} hold more dark pixels than bright and {100 - over} hold bright no fewer than dark.'

inputs = {'dark_count': 40, 'bright_count': 60, 'dark_mean': 50, 'bright_mean': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

