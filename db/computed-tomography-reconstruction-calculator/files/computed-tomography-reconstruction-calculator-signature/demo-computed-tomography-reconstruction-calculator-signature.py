"""Demo program for the Computed Tomography Reconstruction Calculator Database (computed-tomography-reconstruction-calculator-signature).
Run: python3 demo-computed-tomography-reconstruction-calculator-signature.py
The calculator computes from the numbers given.
"""
# computed-tomography-reconstruction-calculator-signature record 1: What A Computed Tomography Reconstruction Calculator Is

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
    mu = inp.get("mu")
    mw = inp.get("mu_water")
    th = inp.get("thickness")
    if not _is_num(mu) or mu < 0.0001 or mu > 10:
        return {"error": "The attenuation must be a number from zero point zero zero zero one to ten."}
    if not _is_num(mw) or mw < 0.0001 or mw > 10:
        return {"error": "The water attenuation must be a number from zero point zero zero zero one to ten."}
    if not _is_num(th) or th <= 0 or th > 1000:
        return {"error": "The thickness must be a number greater than zero and no more than one thousand."}
    hu = _r5(1000 * (mu - mw) / mw)
    ratio = _r5(mu / mw)
    diff = _r5((mu - mw) / mw * 100)
    atten = _r5(math.exp(-mu * th / 10))
    return {"mu": mu, "mu_water": mw, "thickness": th,
            "hounsfield": hu, "ratio": ratio, "diff_pct": diff, "attenuation": atten}
def _inputs_phrase(inp):
    return f"a tissue with attenuation {_fmt(inp.get('mu'))} against water at {_fmt(inp.get('mu_water'))} over a thickness of {_fmt(inp.get('thickness'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Hounsfield value is one thousand times the attenuation less the water attenuation over the water attenuation, which is {_fmt(res['hounsfield'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Hounsfield value is one thousand times the attenuation less the water attenuation over the water attenuation, which is {_fmt(res['hounsfield'])}." , f"The ratio is the attenuation over the water attenuation, which is {_fmt(res['ratio'])}." , f"The attenuation is the exponential of the attenuation times the thickness over ten, negated, which is {_fmt(res['attenuation'])}." ]
def alt_line(inp, res):
    return f"Check the difference the other way: the attenuation less the water attenuation over the water attenuation times one hundred is {_fmt(_r5((res['mu'] - res['mu_water']) / res['mu_water'] * 100))}, which is the difference." 
def alt_agrees(inp, res):
    return abs(res["diff_pct"] - _r5((res["mu"] - res["mu_water"]) / res["mu_water"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Hounsfield value {_fmt(res['hounsfield'])}", f"ratio {_fmt(res['ratio'])}", f"difference in percent {_fmt(res['diff_pct'])}", f"attenuation {_fmt(res['attenuation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mu = rng.randrange(1, 1000001) / 100000
        if mu > 0.019:
            over += 1
    return f'100 seeded tissues: {over} are denser than water and {100 - over} are water or lighter.'

inputs = {'mu': 0.02, 'mu_water': 0.019, 'thickness': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

