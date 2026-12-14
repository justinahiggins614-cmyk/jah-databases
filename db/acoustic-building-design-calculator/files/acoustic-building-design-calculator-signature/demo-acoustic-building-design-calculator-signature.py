"""Demo program for the Acoustic Building Design Calculator Database (acoustic-building-design-calculator-signature).
Run: python3 demo-acoustic-building-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# acoustic-building-design-calculator-signature record 1: What An Acoustic Building Design Calculator Is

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
    vol = inp.get("volume_cuft")
    absorp = inp.get("absorption_sabins")
    src = inp.get("source_db")
    dist = inp.get("distance_ft")
    if not _is_num(vol) or vol <= 0 or vol > 1000000:
        return {"error": "The volume must be a number greater than zero and no more than one million."}
    if not _is_num(absorp) or absorp <= 0 or absorp > 100000:
        return {"error": "The absorption must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(src) or src < 0 or src > 150:
        return {"error": "The source level must be a number from zero to one hundred and fifty."}
    if not _is_num(dist) or dist <= 0 or dist > 1000:
        return {"error": "The distance must be a number greater than zero and no more than one thousand."}
    rt = _r5(0.049 * vol / absorp)
    ar = _r5(absorp / vol)
    level = _r5(src - 20 * math.log10(dist / 3))
    reqabs = _r5(0.049 * vol / 0.5)
    return {"volume_cuft": vol, "absorption_sabins": absorp, "source_db": src,
            "distance_ft": dist, "rt60_sec": rt, "absorption_ratio": ar,
            "level_db": level, "required_absorption_sabins": reqabs}
def _inputs_phrase(inp):
    return f"a volume of {_fmt(inp.get('volume_cuft'))} cubic feet with {_fmt(inp.get('absorption_sabins'))} sabins of absorption, a source of {_fmt(inp.get('source_db'))} decibels, and a distance of {_fmt(inp.get('distance_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reverberation time is forty-nine thousandths times {_fmt(inp.get('volume_cuft'))} over {_fmt(inp.get('absorption_sabins'))}, which is {_fmt(res['rt60_sec'])} seconds." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reverberation time is forty-nine thousandths times {_fmt(inp.get('volume_cuft'))} over {_fmt(inp.get('absorption_sabins'))}, which is {_fmt(res['rt60_sec'])} seconds." , f"The absorption ratio is {_fmt(inp.get('absorption_sabins'))} over {_fmt(inp.get('volume_cuft'))}, which is {_fmt(res['absorption_ratio'])}." , f"The level at distance is {_fmt(inp.get('source_db'))} minus twenty times the log of {_fmt(inp.get('distance_ft'))} over three, which is {_fmt(res['level_db'])}." ]
def alt_line(inp, res):
    return f"Check the reverberation time the other way: the time times the absorption is {_fmt(_r5(res['rt60_sec'] * res['absorption_sabins']))}, which is forty-nine thousandths times the volume." 
def alt_agrees(inp, res):
    return abs(res["rt60_sec"] * res["absorption_sabins"] - 0.049 * res["volume_cuft"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reverberation time {_fmt(res['rt60_sec'])}", f"absorption ratio {_fmt(res['absorption_ratio'])}", f"level {_fmt(res['level_db'])}", f"required absorption {_fmt(res['required_absorption_sabins'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vol = rng.randrange(1000, 10000001) / 10
        absorp = rng.randrange(10, 1000001) / 10
        if 0.049 * vol / absorp > 1:
            over += 1
    return f'100 seeded rooms: {over} with a reverberation time over one second and {100 - over} at or under it.'

inputs = {'volume_cuft': 10000, 'absorption_sabins': 500, 'source_db': 70, 'distance_ft': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

