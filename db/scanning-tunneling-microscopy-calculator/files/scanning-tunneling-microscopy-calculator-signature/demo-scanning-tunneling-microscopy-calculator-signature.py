"""Demo program for the Scanning Tunneling Microscopy Calculator Database (scanning-tunneling-microscopy-calculator-signature).
Run: python3 demo-scanning-tunneling-microscopy-calculator-signature.py
The calculator computes from the numbers given.
"""
# scanning-tunneling-microscopy-calculator-signature record 1: What A Scanning Tunneling Microscopy Calculator Is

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
    vb = inp.get("bias")
    cu = inp.get("current")
    dd = inp.get("distance")
    if not _is_num(vb) or vb < 0 or vb > 1000:
        return {"error": "The bias voltage must be a number from zero to one thousand."}
    if not _is_num(cu) or cu < 0 or cu > 100:
        return {"error": "The tunneling current must be a number from zero to one hundred."}
    if not _is_num(dd) or dd < 0 or dd > 20:
        return {"error": "The tip distance must be a number from zero to twenty."}
    if vb == 0 or cu == 0:
        return {"bias": vb, "current": cu, "distance": dd,
                "conductance": 0, "resistance": 0, "decay": _r5(math.exp(-dd))}
    cond = _r5(cu / vb * 1000)
    res = _r5(vb / cu)
    decay = _r5(math.exp(-dd))
    return {"bias": vb, "current": cu, "distance": dd,
            "conductance": cond, "resistance": res, "decay": decay}
def _inputs_phrase(inp):
    return f"a bias voltage of {_fmt(inp.get('bias'))}, a tunneling current of {_fmt(inp.get('current'))}, and a tip distance of {_fmt(inp.get('distance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conductance is the current over the bias voltage times one thousand, which is {_fmt(res['conductance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conductance is the current over the bias voltage times one thousand, which is {_fmt(res['conductance'])}." , f"The resistance is the bias voltage over the current, which is {_fmt(res['resistance'])}." , f"The decay factor is the exponential of the tip distance with a minus sign, which is {_fmt(res['decay'])}." ]
def alt_line(inp, res):
    return f"Check the resistance the other way: the bias voltage over the current is {_fmt(_r5(inp.get('bias') / inp.get('current')))}, which is the resistance." 
def alt_agrees(inp, res):
    return abs(res["resistance"] - _r5(inp["bias"] / inp["current"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conductance {_fmt(res['conductance'])}", f"resistance {_fmt(res['resistance'])}", f"decay factor {_fmt(res['decay'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'bias': 100, 'current': 1, 'distance': 5}
    ref = calc_compute(tb)['conductance']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'bias': round(rng.uniform(0, 1000), 2), 'current': round(rng.uniform(0, 100), 2), 'distance': round(rng.uniform(0, 20), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['conductance'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a conductance above the textbook set and {100 - over} give one at or below it.'

inputs = {'bias': 100, 'current': 1, 'distance': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

