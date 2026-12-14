"""Demo program for the Geostatistics Calculator Database (geostatistics-calculator-signature).
Run: python3 demo-geostatistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# geostatistics-calculator-signature record 1: What A Geostatistics Calculator Is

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
    range_m = inp.get("range_m")
    sill = inp.get("sill")
    nugget = inp.get("nugget")
    if not _is_num(range_m) or range_m < 1 or range_m > 10000:
        return {"error": "The range must be a number in its working range."}
    if not _is_num(sill) or sill < 0.1 or sill > 100:
        return {"error": "The sill must be a number in its working range."}
    if not _is_num(nugget) or nugget < 0 or nugget > 10:
        return {"error": "The nugget must be a number in its working range."}
    variogram = _r5(nugget + sill * (1 - math.exp(-10 / range_m)))
    total_sill = _r5(nugget + sill)
    proportion = _r5(nugget / (nugget + sill))
    correlation = _r5(math.exp(-10 / range_m))
    return {"range_m": range_m, "sill": sill, "nugget": nugget, "variogram": variogram, "total_sill": total_sill, "proportion": proportion, "correlation": correlation}
def _inputs_phrase(inp):
    return f"a geostatistics of {_fmt(inp.get('range_m'))} units, {_fmt(inp.get('sill'))} units and {_fmt(inp.get('nugget'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The correlation from these inputs is {_fmt(res['correlation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The variogram is {_fmt(inp.get('nugget'))} plus {_fmt(inp.get('sill'))} times one minus the exponential of minus ten over {_fmt(inp.get('range_m'))}, which is {_fmt(res['variogram'])}." , f"The total sill is {_fmt(inp.get('nugget'))} plus {_fmt(inp.get('sill'))}, which is {_fmt(res['total_sill'])}." , f"The nugget proportion is {_fmt(inp.get('nugget'))} over {_fmt(inp.get('nugget'))} plus {_fmt(inp.get('sill'))}, which is {_fmt(res['proportion'])}." ]
def alt_line(inp, res):
    return f"Check the correlation the other way: {_fmt(_r5(math.exp(-10 / res['range_m'])))} from the rounded measures, which is the correlation." 
def alt_agrees(inp, res):
    return abs(res["correlation"] - _r5(math.exp(-10 / res['range_m']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"variogram {_fmt(res['variogram'])}", f"total sill {_fmt(res['total_sill'])}", f"nugget proportion {_fmt(res['proportion'])}", f"correlation {_fmt(res['correlation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 1000001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(0, 1001) / 100
        r = calc_compute({"range_m": v0, "sill": v1, "nugget": v2})
        if 'variogram' in r and r['variogram'] > 1:
            over += 1
    return f'100 seeded geostatistics calculators: {over} with a variogram over one and {100 - over} at or under it.'

inputs = {'range_m': 100, 'sill': 10, 'nugget': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

