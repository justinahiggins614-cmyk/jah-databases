"""Demo program for the Watershed Delineation Calculator Database (watershed-delineation-calculator-signature).
Run: python3 demo-watershed-delineation-calculator-signature.py
The calculator computes from the numbers given.
"""
# watershed-delineation-calculator-signature record 1: What A Watershed Delineation Calculator Is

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
    A = inp.get("area")
    i = inp.get("intensity")
    C = inp.get("runoff_coeff")
    d = inp.get("duration")
    if not _is_num(A) or A <= 0 or A > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    if not _is_num(i) or i <= 0 or i > 500:
        return {"error": "The intensity must be a number greater than zero and no more than five hundred."}
    if not _is_num(C) or C <= 0 or C > 1:
        return {"error": "The runoff share must be a number greater than zero and no more than one."}
    if not _is_num(d) or d <= 0 or d > 100:
        return {"error": "The duration must be a number greater than zero and no more than one hundred."}
    Q = _r5(C * i * A / 3.6)
    vol = _r5(C * i * d * A * 1000)
    depth = _r5(C * i * d)
    eff = _r5(C * A)
    return {"area": A, "intensity": i, "runoff_coeff": C, "duration": d,
            "peak_flow": Q, "volume": vol, "runoff_depth": depth, "effective_area": eff}
def _inputs_phrase(inp):
    return f"a watershed of {_fmt(inp.get('area'))} with rain of {_fmt(inp.get('intensity'))}, runoff share {_fmt(inp.get('runoff_coeff'))}, and duration {_fmt(inp.get('duration'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak flow is the runoff share times the intensity times the area over three point six, which is {_fmt(res['peak_flow'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The peak flow is the runoff share times the intensity times the area over three point six, which is {_fmt(res['peak_flow'])}." , f"The volume is the runoff share times the intensity times the duration times the area times one thousand, which is {_fmt(res['volume'])}." , f"The runoff depth is the runoff share times the intensity times the duration, which is {_fmt(res['runoff_depth'])}." ]
def alt_line(inp, res):
    return f"Check the runoff depth the other way: the runoff share times the intensity times the duration is {_fmt(_r5(res['runoff_coeff'] * res['intensity'] * res['duration']))}, which is the runoff depth." 
def alt_agrees(inp, res):
    return abs(res["runoff_depth"] - _r5(res["runoff_coeff"] * res["intensity"] * res["duration"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"peak flow {_fmt(res['peak_flow'])}", f"volume {_fmt(res['volume'])}", f"runoff depth {_fmt(res['runoff_depth'])}", f"effective area {_fmt(res['effective_area'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        C = rng.randrange(1, 101) / 100
        if C * 50 * 10 / 3.6 > 100:
            over += 1
    return f'100 seeded storms: {over} peak above one hundred and {100 - over} peak at or below it.'

inputs = {'area': 10, 'intensity': 50, 'runoff_coeff': 0.5, 'duration': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

