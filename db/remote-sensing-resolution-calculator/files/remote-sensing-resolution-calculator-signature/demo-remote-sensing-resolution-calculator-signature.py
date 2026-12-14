"""Demo program for the Remote Sensing Resolution Calculator Database (remote-sensing-resolution-calculator-signature).
Run: python3 demo-remote-sensing-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# remote-sensing-resolution-calculator-signature record 1: What A Remote Sensing Resolution Calculator Is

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
    px = inp.get("pixel_um")
    alt = inp.get("altitude")
    f = inp.get("focal_mm")
    n = inp.get("swath_pixels")
    if not _is_num(px) or px <= 0 or px > 100:
        return {"error": "The pixel size must be a number greater than zero and no more than one hundred."}
    if not _is_num(alt) or alt <= 0 or alt > 100000:
        return {"error": "The altitude must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(f) or f <= 0 or f > 1000:
        return {"error": "The focal length must be a number greater than zero and no more than one thousand."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The swath pixels must be a whole number from one to one hundred thousand."}
    gsd = _r5(px * alt / (f * 1000))
    cm = _r5(gsd * 100)
    swath = _r5(gsd * n)
    area = _r5(gsd * gsd)
    return {"pixel_um": px, "altitude": alt, "focal_mm": f, "swath_pixels": int(n),
            "gsd_m": gsd, "gsd_cm": cm, "swath_m": swath, "pixel_area": area}
def _inputs_phrase(inp):
    return f"a camera with pixels of {_fmt(inp.get('pixel_um'))}, altitude {_fmt(inp.get('altitude'))}, focal length {_fmt(inp.get('focal_mm'))}, and {_fmt(inp.get('swath_pixels'))} pixels across" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ground sample distance is the pixel times the altitude over the focal length times one thousand, which is {_fmt(res['gsd_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ground sample distance is the pixel times the altitude over the focal length times one thousand, which is {_fmt(res['gsd_m'])}." , f"The swath is the ground sample distance times the pixels across, which is {_fmt(res['swath_m'])}." , f"The pixel area is the ground sample distance squared, which is {_fmt(res['pixel_area'])}." ]
def alt_line(inp, res):
    return f"Check the swath the other way: the ground sample distance times the pixels across is {_fmt(_r5(res['gsd_m'] * res['swath_pixels']))}, which is the swath." 
def alt_agrees(inp, res):
    return abs(res["swath_m"] - _r5(res["gsd_m"] * res["swath_pixels"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ground sample distance {_fmt(res['gsd_m'])}", f"ground sample distance in centimetres {_fmt(res['gsd_cm'])}", f"swath {_fmt(res['swath_m'])}", f"pixel area {_fmt(res['pixel_area'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        alt = rng.randrange(1, 10000001) / 100
        if 5 * alt / (50 * 1000) < 1:
            over += 1
    return f'100 seeded flights: {over} resolve finer than one and {100 - over} resolve one or coarser.'

inputs = {'pixel_um': 5, 'altitude': 1000, 'focal_mm': 50, 'swath_pixels': 4000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

