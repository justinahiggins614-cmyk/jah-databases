"""Demo program for the Detector Efficiency Calculator Database (detector-efficiency-calculator-signature).
Run: python3 demo-detector-efficiency-calculator-signature.py
The calculator computes from the numbers given.
"""
# detector-efficiency-calculator-signature record 1: What A Detector Efficiency Calculator Is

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
    inc = inp.get("incident")
    det = inp.get("detected")
    drk = inp.get("dark")
    if not _is_num(inc) or inc < 0 or inc > 1000000:
        return {"error": "The incident photons must be a number from zero to one million."}
    if not _is_num(det) or det < 0 or det > 1000000:
        return {"error": "The detected photons must be a number from zero to one million."}
    if not _is_num(drk) or drk < 0 or drk > 100000:
        return {"error": "The dark counts must be a number from zero to one hundred thousand."}
    if inc == 0:
        return {"incident": inc, "detected": det, "dark": drk,
                "efficiency": 0, "net_efficiency": 0, "net": 0}
    eff = _r5(det / inc * 100)
    net = det - drk
    net_eff = _r5(net / inc * 100)
    return {"incident": inc, "detected": det, "dark": drk,
            "efficiency": eff, "net_efficiency": net_eff, "net": net}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('incident'))} incident photons, {_fmt(inp.get('detected'))} detected photons, and {_fmt(inp.get('dark'))} dark counts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The efficiency is the detected photons over the incident photons times one hundred, which is {_fmt(res['efficiency'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The efficiency is the detected photons over the incident photons times one hundred, which is {_fmt(res['efficiency'])}." , f"The net counts are the detected photons less the dark counts, which is {_fmt(res['net'])}." , f"The net efficiency is the net counts over the incident photons times one hundred, which is {_fmt(res['net_efficiency'])}." ]
def alt_line(inp, res):
    return f"Check the net counts the other way: the detected photons less the dark counts are {_fmt(res['detected'] - res['dark'])}, which are the net counts." 
def alt_agrees(inp, res):
    return res["net"] == res["detected"] - res["dark"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"efficiency {_fmt(res['efficiency'])}", f"net efficiency {_fmt(res['net_efficiency'])}", f"net counts {_fmt(res['net'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'incident': 10000, 'detected': 8000, 'dark': 100}
    ref = calc_compute(tb)['efficiency']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'incident': rng.randrange(0, 1000001), 'detected': rng.randrange(0, 1000001), 'dark': rng.randrange(0, 100001)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['efficiency'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a efficiency above the textbook set and {100 - over} give one at or below it.'

inputs = {'incident': 10000, 'detected': 8000, 'dark': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

