"""Demo program for the Building Code Measurement Calculator Database (building-code-measurement-calculator-signature).
Run: python3 demo-building-code-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# building-code-measurement-calculator-signature record 1: What A Building Code Measurement Calculator Is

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
    mw = inp.get("measured_width_ft")
    rw = inp.get("required_width_ft")
    mh = inp.get("measured_height_ft")
    rh = inp.get("required_height_ft")
    if not _is_num(mw) or mw <= 0 or mw > 1000:
        return {"error": "The measured width must be a number greater than zero and no more than one thousand."}
    if not _is_num(rw) or rw <= 0 or rw > 1000:
        return {"error": "The required width must be a number greater than zero and no more than one thousand."}
    if not _is_num(mh) or mh <= 0 or mh > 1000:
        return {"error": "The measured height must be a number greater than zero and no more than one thousand."}
    if not _is_num(rh) or rh <= 0 or rh > 1000:
        return {"error": "The required height must be a number greater than zero and no more than one thousand."}
    wr = _r5(mw / rw)
    hr = _r5(mh / rh)
    ws = _r5(rw - mw) if mw < rw else 0.0
    hs = _r5(rh - mh) if mh < rh else 0.0
    comp = (1 if mw >= rw else 0) + (1 if mh >= rh else 0)
    ov = _r5((wr + hr) / 2)
    return {"measured_width_ft": mw, "required_width_ft": rw, "measured_height_ft": mh,
            "required_height_ft": rh, "width_ratio": wr, "height_ratio": hr,
            "width_shortfall_ft": ws, "height_shortfall_ft": hs,
            "compliant_measures": comp, "overall_ratio": ov}
def _inputs_phrase(inp):
    return f"a measured width of {_fmt(inp.get('measured_width_ft'))} feet against a required width of {_fmt(inp.get('required_width_ft'))} feet, and a measured height of {_fmt(inp.get('measured_height_ft'))} feet against a required height of {_fmt(inp.get('required_height_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The width ratio is {_fmt(inp.get('measured_width_ft'))} over {_fmt(inp.get('required_width_ft'))}, which is {_fmt(res['width_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The width ratio is {_fmt(inp.get('measured_width_ft'))} over {_fmt(inp.get('required_width_ft'))}, which is {_fmt(res['width_ratio'])}." , f"The height ratio is {_fmt(inp.get('measured_height_ft'))} over {_fmt(inp.get('required_height_ft'))}, which is {_fmt(res['height_ratio'])}." , f"The overall ratio is the width ratio plus the height ratio over two, which is {_fmt(res['overall_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the overall ratio the other way: the width ratio plus the height ratio over two is {_fmt(_r5((res['width_ratio'] + res['height_ratio']) / 2))}, which is the overall ratio." 
def alt_agrees(inp, res):
    return abs(res["overall_ratio"] - (res["width_ratio"] + res["height_ratio"]) / 2) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"width ratio {_fmt(res['width_ratio'])}", f"height ratio {_fmt(res['height_ratio'])}", f"compliant measures {_fmt(res['compliant_measures'])}", f"overall ratio {_fmt(res['overall_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mw = rng.randrange(1, 2001) / 10
        rw = rng.randrange(1, 2001) / 10
        if mw >= rw:
            over += 1
    return f'100 seeded widths: {over} meet or beat the required width and {100 - over} fall short.'

inputs = {'measured_width_ft': 10, 'required_width_ft': 8, 'measured_height_ft': 12, 'required_height_ft': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

