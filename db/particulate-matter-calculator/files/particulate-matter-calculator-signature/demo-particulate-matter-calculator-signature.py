"""Demo program for the Particulate Matter Calculator Database (particulate-matter-calculator-signature).
Run: python3 demo-particulate-matter-calculator-signature.py
The calculator computes from the numbers given.
"""
# particulate-matter-calculator-signature record 1: What A Particulate Matter Calculator Is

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
    f = inp.get("pm25")
    c = inp.get("pm10")
    hr = inp.get("hours")
    br = inp.get("breathing")
    if not _is_num(f) or f < 0 or f > 1000:
        return {"error": "The fine dust must be a number from zero to one thousand."}
    if not _is_num(c) or c < 0 or c > 1000:
        return {"error": "The coarse dust must be a number from zero to one thousand."}
    if not _is_num(hr) or hr < 0 or hr > 24:
        return {"error": "The exposure hours must be a number from zero to twenty-four."}
    if not _is_num(br) or br < 0 or br > 10:
        return {"error": "The breathing rate must be a number from zero to ten."}
    ratio = _r5(f / c) if c > 0 else 0
    dose = _r5(f * br * hr)
    index = _r5(f / 35 * 100)
    return {"pm25": f, "pm10": c, "hours": hr, "breathing": br,
            "ratio": ratio, "dose": dose, "index": index}
def _inputs_phrase(inp):
    return f"a fine dust of {_fmt(inp.get('pm25'))}, a coarse dust of {_fmt(inp.get('pm10'))}, exposure hours of {_fmt(inp.get('hours'))}, and a breathing rate of {_fmt(inp.get('breathing'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fine fraction is the fine dust over the coarse dust, which is {_fmt(res['ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fine fraction is the fine dust over the coarse dust, which is {_fmt(res['ratio'])}." , f"The inhaled dose is the fine dust times the breathing rate times the exposure hours, which is {_fmt(res['dose'])}." , f"The air quality index is the fine dust over thirty-five times one hundred, which is {_fmt(res['index'])}." ]
def alt_line(inp, res):
    return f"Check the inhaled dose the other way: the fine dust times the breathing rate times the exposure hours is {_fmt(_r5(inp.get('pm25') * inp.get('breathing') * inp.get('hours')))}, which is the inhaled dose." 
def alt_agrees(inp, res):
    return abs(res["dose"] - _r5(inp["pm25"] * inp["breathing"] * inp["hours"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fine fraction {_fmt(res['ratio'])}", f"inhaled dose {_fmt(res['dose'])}", f"air quality index {_fmt(res['index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'pm25': 35, 'pm10': 80, 'hours': 8, 'breathing': 0.5}
    ref = calc_compute(tb)['ratio']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'pm25': round(rng.uniform(0, 1000), 2), 'pm10': round(rng.uniform(0, 1000), 2), 'hours': round(rng.uniform(0, 24), 2), 'breathing': round(rng.uniform(0, 10), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['ratio'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a fine fraction above the textbook set and {100 - over} give one at or below it.'

inputs = {'pm25': 35, 'pm10': 80, 'hours': 8, 'breathing': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

