"""Demo program for the Runway Performance Calculator Database (runway-performance-calculator-signature).
Run: python3 demo-runway-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# runway-performance-calculator-signature record 1: What A Runway Performance Calculator Is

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
    ln = inp.get("length")
    wd = inp.get("width")
    el = inp.get("elevation")
    tp = inp.get("temp")
    if not _is_num(ln) or ln < 0 or ln > 5000:
        return {"error": "The runway length must be a number from zero to five thousand."}
    if not _is_num(wd) or wd < 0 or wd > 100:
        return {"error": "The runway width must be a number from zero to one hundred."}
    if not _is_num(el) or el < 0 or el > 5000:
        return {"error": "The elevation must be a number from zero to five thousand."}
    if not _is_num(tp) or tp < 100 or tp > 600:
        return {"error": "The temperature must be a number from one hundred to six hundred."}
    density_alt = _r5(el + 120 * (tp - 288))
    factor = _r5(1 + density_alt / 10000)
    effective = _r5(ln * factor)
    return {"length": ln, "width": wd, "elevation": el, "temp": tp,
            "density_alt": density_alt, "factor": factor, "effective": effective}
def _inputs_phrase(inp):
    return f"a runway length of {_fmt(inp.get('length'))}, a runway width of {_fmt(inp.get('width'))}, an elevation of {_fmt(inp.get('elevation'))}, and a temperature of {_fmt(inp.get('temp'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density altitude is the elevation plus one hundred and twenty times the temperature less two hundred and eighty-eight, which is {_fmt(res['density_alt'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density altitude is the elevation plus one hundred and twenty times the temperature less two hundred and eighty-eight, which is {_fmt(res['density_alt'])}." , f"The length factor is one plus the density altitude over ten thousand, which is {_fmt(res['factor'])}." , f"The effective length is the runway length times the length factor, which is {_fmt(res['effective'])}." ]
def alt_line(inp, res):
    return f"Check the effective length the other way: the runway length times the length factor is {_fmt(_r5(inp.get('length') * res['factor']))}, which is the effective length." 
def alt_agrees(inp, res):
    return abs(res["effective"] - _r5(inp["length"] * res["factor"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density altitude {_fmt(res['density_alt'])}", f"length factor {_fmt(res['factor'])}", f"effective length {_fmt(res['effective'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'length': 2500, 'width': 45, 'elevation': 100, 'temp': 293}
    ref = calc_compute(tb)['density_alt']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'length': round(rng.uniform(0, 5000), 2), 'width': round(rng.uniform(0, 100), 2), 'elevation': round(rng.uniform(0, 5000), 2), 'temp': round(rng.uniform(100, 600), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['density_alt'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a density altitude above the textbook set and {100 - over} give one at or below it.'

inputs = {'length': 2500, 'width': 45, 'elevation': 100, 'temp': 293}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

