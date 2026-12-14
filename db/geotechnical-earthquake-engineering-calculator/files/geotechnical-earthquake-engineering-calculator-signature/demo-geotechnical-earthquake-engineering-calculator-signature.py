"""Demo program for the Geotechnical Earthquake Engineering Calculator Database (geotechnical-earthquake-engineering-calculator-signature).
Run: python3 demo-geotechnical-earthquake-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# geotechnical-earthquake-engineering-calculator-signature record 1: What A Geotechnical Earthquake Engineering Calculator Is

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
    vs = inp.get("vs")
    dep = inp.get("depth")
    pga = inp.get("pga")
    if not _is_whole(vs) or vs < 100 or vs > 1000:
        return {"error": "The shear wave velocity must be a whole number from one hundred to one thousand."}
    if not _is_num(dep) or dep < 1 or dep > 100:
        return {"error": "The depth must be a number from one to one hundred."}
    if not _is_num(pga) or pga < 0.05 or pga > 1:
        return {"error": "The peak ground acceleration must be a number from five hundredths to one."}
    ts = _r5(4 * dep / vs)
    amp = _r5(1 + 2.5 * pga)
    design = _r5(pga * amp)
    liq = _r5(pga * dep / vs * 100)
    return {"vs": vs, "depth": dep, "pga": pga,
            "site_period": ts, "amplification": amp,
            "design_accel": design, "liq_index": liq}
def _inputs_phrase(inp):
    return f"a site with shear wave velocity {_fmt(inp.get('vs'))} metres per second, depth {_fmt(inp.get('depth'))} metres, and peak ground acceleration {_fmt(inp.get('pga'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The site period is four times {_fmt(inp.get('depth'))} over {_fmt(inp.get('vs'))}, which is {_fmt(res['site_period'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The site period is four times {_fmt(inp.get('depth'))} over {_fmt(inp.get('vs'))}, which is {_fmt(res['site_period'])}." , f"The amplification is one plus two and a half times {_fmt(inp.get('pga'))}, which is {_fmt(res['amplification'])}." , f"The design acceleration is {_fmt(inp.get('pga'))} times {_fmt(res['amplification'])}, which is {_fmt(res['design_accel'])}." ]
def alt_line(inp, res):
    return f"Check the design acceleration the other way: the peak ground acceleration times the amplification is {_fmt(_r5(res['pga'] * res['amplification']))}, which is the design acceleration." 
def alt_agrees(inp, res):
    return abs(res["design_accel"] - res["pga"] * res["amplification"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"site period {_fmt(res['site_period'])}", f"amplification {_fmt(res['amplification'])}", f"design acceleration {_fmt(res['design_accel'])}", f"liquefaction index {_fmt(res['liq_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"vs": rng.randrange(100, 1001), "depth": rng.randrange(100, 10001) / 100, "pga": rng.randrange(5, 101) / 100}
        res = calc_compute(inp)
        if res["liq_index"] > 5:
            over += 1
    return f'100 seeded geotechnical earthquake engineering calculators: {over} over five in liquefaction index and {100 - over} at or under five in liquefaction index.'

inputs = {'vs': 300, 'depth': 30, 'pga': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

