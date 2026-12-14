"""Demo program for the Aircraft Structural Weight Calculator Database (aircraft-structural-weight-calculator-signature).
Run: python3 demo-aircraft-structural-weight-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-structural-weight-calculator-signature record 1: What An Aircraft Structural Weight Calculator Is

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
    ar = inp.get("area")
    ln = inp.get("length")
    mw = inp.get("mtow")
    if not _is_num(ar) or ar < 0 or ar > 1000:
        return {"error": "The wing area must be a number from zero to one thousand."}
    if not _is_num(ln) or ln < 0 or ln > 100:
        return {"error": "The fuselage length must be a number from zero to one hundred."}
    if not _is_num(mw) or mw < 0 or mw > 500000:
        return {"error": "The maximum takeoff weight must be a number from zero to five hundred thousand."}
    structure = _r5(0.28 * mw)
    per_area = _r5(structure / ar) if ar > 0 else 0
    fraction = _r5(structure / mw * 100) if mw > 0 else 0
    return {"area": ar, "length": ln, "mtow": mw,
            "structure": structure, "per_area": per_area, "fraction": fraction}
def _inputs_phrase(inp):
    return f"a wing area of {_fmt(inp.get('area'))}, a fuselage length of {_fmt(inp.get('length'))}, and a maximum takeoff weight of {_fmt(inp.get('mtow'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The structural weight is nought point two eight times the maximum takeoff weight, which is {_fmt(res['structure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The structural weight is nought point two eight times the maximum takeoff weight, which is {_fmt(res['structure'])}." , f"The weight per area is the structural weight over the wing area, which is {_fmt(res['per_area'])}." , f"The structure fraction is the structural weight over the maximum takeoff weight times one hundred, which is {_fmt(res['fraction'])}." ]
def alt_line(inp, res):
    return f"Check the structural weight the other way: nought point two eight times the maximum takeoff weight is {_fmt(_r5(0.28 * inp.get('mtow')))}, which is the structural weight." 
def alt_agrees(inp, res):
    return abs(res["structure"] - _r5(0.28 * inp["mtow"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"structural weight {_fmt(res['structure'])}", f"weight per area {_fmt(res['per_area'])}", f"structure fraction {_fmt(res['fraction'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'area': 100, 'length': 40, 'mtow': 100000}
    ref = calc_compute(tb)['structure']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'area': round(rng.uniform(0, 1000), 2), 'length': round(rng.uniform(0, 100), 2), 'mtow': round(rng.uniform(0, 500000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['structure'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a structural weight above the textbook set and {100 - over} give one at or below it.'

inputs = {'area': 100, 'length': 40, 'mtow': 100000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

