"""Demo program for the Acoustical Engineering Calculator Database (acoustical-engineering-calculator-signature).
Run: python3 demo-acoustical-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# acoustical-engineering-calculator-signature record 1: What An Acoustical Engineering Calculator Is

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
    leng = inp.get("length")
    wid = inp.get("width")
    hei = inp.get("height")
    abso = inp.get("absorption")
    if not _is_num(leng) or leng < 1 or leng > 100:
        return {"error": "The length must be a number from one to one hundred."}
    if not _is_num(wid) or wid < 1 or wid > 100:
        return {"error": "The width must be a number from one to one hundred."}
    if not _is_num(hei) or hei < 1 or hei > 50:
        return {"error": "The height must be a number from one to fifty."}
    if not _is_num(abso) or abso < 0.01 or abso > 1:
        return {"error": "The absorption must be a number from one hundredth to one."}
    vol = _r5(leng * wid * hei)
    surf = _r5(2 * (leng * wid + leng * hei + wid * hei))
    abs_area = _r5(surf * abso)
    rt60 = _r5(0.161 * vol / abs_area)
    return {"length": leng, "width": wid, "height": hei, "absorption": abso,
            "volume": vol, "surface": surf,
            "absorption_area": abs_area, "rt60": rt60}
def _inputs_phrase(inp):
    return f"a room {_fmt(inp.get('length'))} metres long, {_fmt(inp.get('width'))} metres wide, and {_fmt(inp.get('height'))} metres high with absorption {_fmt(inp.get('absorption'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The volume is {_fmt(inp.get('length'))} times {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['volume'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is {_fmt(inp.get('length'))} times {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['volume'])}." , f"The surface is twice the sum of the three face areas, which is {_fmt(res['surface'])}." , f"The absorption area is {_fmt(res['surface'])} times {_fmt(inp.get('absorption'))}, which is {_fmt(res['absorption_area'])}." ]
def alt_line(inp, res):
    return f"Check the reverberation time the other way: sixteen hundredths times the volume over the absorption area is {_fmt(_r5(0.161 * res['volume'] / res['absorption_area']))}, which is the reverberation time." 
def alt_agrees(inp, res):
    return abs(res["rt60"] - 0.161 * res["volume"] / res["absorption_area"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume'])}", f"surface {_fmt(res['surface'])}", f"absorption area {_fmt(res['absorption_area'])}", f"reverberation time {_fmt(res['rt60'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"length": rng.randrange(100, 10001) / 100, "width": rng.randrange(100, 10001) / 100, "height": rng.randrange(100, 5001) / 100, "absorption": rng.randrange(1, 101) / 100}
        res = calc_compute(inp)
        if res["rt60"] > 1:
            over += 1
    return f'100 seeded acoustical engineering calculators: {over} over one second of reverberation and {100 - over} at or under one second of reverberation.'

inputs = {'length': 10, 'width': 8, 'height': 3, 'absorption': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

