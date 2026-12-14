"""Demo program for the Plasma Etching Calculator Database (plasma-etching-calculator-signature).
Run: python3 demo-plasma-etching-calculator-signature.py
The calculator computes from the numbers given.
"""
# plasma-etching-calculator-signature record 1: What A Plasma Etching Calculator Is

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
    depth = inp.get("depth_nm")
    time = inp.get("time_min")
    lat = inp.get("lateral_nm")
    mask = inp.get("mask_rate")
    if not _is_num(depth) or depth < 1 or depth > 100000:
        return {"error": "The depth must be a number from one to one hundred thousand."}
    if not _is_num(time) or time < 0.1 or time > 10000:
        return {"error": "The time must be a number from one tenth to ten thousand."}
    if not _is_num(lat) or lat < 0 or lat > 100000 or lat > depth:
        return {"error": "The lateral etch must be a number from zero to the depth."}
    if not _is_num(mask) or mask < 0.1 or mask > 1000:
        return {"error": "The mask rate must be a number from one tenth to one thousand."}
    rate = _r5(depth / time)
    sel = _r5(rate / mask)
    an = _r5(1 - lat / depth)
    return {"depth_nm": depth, "time_min": time, "lateral_nm": lat, "mask_rate": mask,
            "etch_rate": rate, "selectivity": sel, "anisotropy": an}
def _inputs_phrase(inp):
    return f"an etch {_fmt(inp.get('depth_nm'))} deep over {_fmt(inp.get('time_min'))} minutes, lateral {_fmt(inp.get('lateral_nm'))}, mask rate {_fmt(inp.get('mask_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The etch rate is the depth over the time, which is {_fmt(res['etch_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The etch rate is the depth {_fmt(inp.get('depth_nm'))} over the time {_fmt(inp.get('time_min'))}, which is {_fmt(res['etch_rate'])}." , f"The selectivity is the etch rate {_fmt(res['etch_rate'])} over the mask rate {_fmt(inp.get('mask_rate'))}, which is {_fmt(res['selectivity'])}." , f"The anisotropy is one minus the lateral etch {_fmt(inp.get('lateral_nm'))} over the depth {_fmt(inp.get('depth_nm'))}, which is {_fmt(res['anisotropy'])}." ]
def alt_line(inp, res):
    return f"Check the etch rate the other way: the selectivity times the mask rate is {_fmt(_r5(res['selectivity'] * res['mask_rate']))}, which is the etch rate." 
def alt_agrees(inp, res):
    return abs(res["etch_rate"] - _r5(res["selectivity"] * res["mask_rate"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"etch rate {_fmt(res['etch_rate'])}", f"selectivity {_fmt(res['selectivity'])}", f"anisotropy {_fmt(res['anisotropy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        depth = rng.randrange(100, 10000001) / 100
        time = rng.randrange(10, 1000001) / 100
        lat = rng.randrange(0, int(depth * 100) + 1) / 100
        mask = rng.randrange(10, 100001) / 100
        an = _r5(1 - lat / depth)
        if an > 0.8:
            over += 1
    return f'100 seeded samples: {over} over eight tenths anisotropy and {100 - over} at or under eight tenths.'

inputs = {'depth_nm': 500, 'time_min': 10, 'lateral_nm': 50, 'mask_rate': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

