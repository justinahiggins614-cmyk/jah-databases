"""Demo program for the Seismic Building Design Calculator Database (seismic-building-design-calculator-signature).
Run: python3 demo-seismic-building-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# seismic-building-design-calculator-signature record 1: What A Seismic Building Design Calculator Is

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
    w = inp.get("weight_kips")
    ss = inp.get("spectral_accel_ss")
    fa = inp.get("site_factor_fa")
    r = inp.get("response_factor_r")
    if not _is_num(w) or w <= 0 or w > 100000:
        return {"error": "The weight must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(ss) or ss <= 0 or ss > 3:
        return {"error": "The spectral acceleration must be a number greater than zero and no more than three."}
    if not _is_num(fa) or fa < 0.5 or fa > 2:
        return {"error": "The site factor must be a number from one half to two."}
    if not _is_num(r) or r < 1 or r > 8:
        return {"error": "The response factor must be a number from one to eight."}
    sds = _r5((2 / 3) * ss * fa)
    cs = _r5(sds / r)
    shear = _r5(cs * w)
    pct = _r5(cs * 100)
    return {"weight_kips": w, "spectral_accel_ss": ss, "site_factor_fa": fa,
            "response_factor_r": r, "sds": sds, "seismic_coefficient": cs,
            "base_shear_kips": shear, "shear_pct": pct}
def _inputs_phrase(inp):
    return f"a weight of {_fmt(inp.get('weight_kips'))} kips, a spectral acceleration of {_fmt(inp.get('spectral_accel_ss'))}, a site factor of {_fmt(inp.get('site_factor_fa'))}, and a response factor of {_fmt(inp.get('response_factor_r'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The base shear is {_fmt(res['seismic_coefficient'])} times {_fmt(inp.get('weight_kips'))}, which is {_fmt(res['base_shear_kips'])} kips." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The design acceleration is two thirds times {_fmt(inp.get('spectral_accel_ss'))} times {_fmt(inp.get('site_factor_fa'))}, which is {_fmt(res['sds'])}." , f"The seismic coefficient is {_fmt(res['sds'])} over {_fmt(inp.get('response_factor_r'))}, which is {_fmt(res['seismic_coefficient'])}." , f"The base shear is {_fmt(res['seismic_coefficient'])} times {_fmt(inp.get('weight_kips'))}, which is {_fmt(res['base_shear_kips'])} kips." ]
def alt_line(inp, res):
    return f"Check the base shear the other way: the seismic coefficient times the weight is {_fmt(_r5(res['seismic_coefficient'] * res['weight_kips']))}, which is the base shear." 
def alt_agrees(inp, res):
    return abs(res["base_shear_kips"] - res["seismic_coefficient"] * res["weight_kips"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"design acceleration {_fmt(res['sds'])}", f"seismic coefficient {_fmt(res['seismic_coefficient'])}", f"base shear {_fmt(res['base_shear_kips'])}", f"shear percent {_fmt(res['shear_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(100, 10000001) / 10
        ss = rng.randrange(10, 301) / 100
        if (2 / 3) * ss / 8 * w > 100:
            over += 1
    return f'100 seeded buildings: {over} with a base shear over one hundred kips and {100 - over} at or under it.'

inputs = {'weight_kips': 1000, 'spectral_accel_ss': 1, 'site_factor_fa': 1, 'response_factor_r': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

