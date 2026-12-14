"""Demo program for the Agricultural Remote Sensing Calculator Database (agricultural-remote-sensing-calculator-signature).
Run: python3 demo-agricultural-remote-sensing-calculator-signature.py
The calculator computes from the numbers given.
"""
# agricultural-remote-sensing-calculator-signature record 1: What An Agricultural Remote Sensing Calculator Is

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
    ndvi = inp.get("ndvi")
    field = inp.get("field_ha")
    pixels = inp.get("pixels")
    if not _is_num(ndvi) or ndvi < -1 or ndvi > 1:
        return {"error": "The greenness index must be a number from minus one to one."}
    if not _is_num(field) or field <= 0 or field > 1000:
        return {"error": "The field must be a number greater than zero and no more than one thousand."}
    if not _is_whole(pixels) or pixels < 1 or pixels > 100000:
        return {"error": "The pixels must be a whole number from one to one hundred thousand."}
    health = _r5((ndvi + 1) / 2 * 100)
    stressed = _r5(field * (1 - health / 100))
    healthy = _r5(field - stressed)
    pph = _r5(pixels / field)
    return {"ndvi": ndvi, "field_ha": field, "pixels": int(pixels),
            "health_pct": health, "stressed_ha": stressed,
            "healthy_ha": healthy, "pixels_per_ha": pph}
def _inputs_phrase(inp):
    return f"a field of {_fmt(inp.get('field_ha'))} hectares with a greenness index of {_fmt(inp.get('ndvi'))} and {_fmt(inp.get('pixels'))} pixels" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The health is the greenness index plus one over two times one hundred, which is {_fmt(res['health_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The health is {_fmt(inp.get('ndvi'))} plus one over two times one hundred, which is {_fmt(res['health_pct'])}." , f"The stressed ground is {_fmt(inp.get('field_ha'))} times one minus {_fmt(res['health_pct'])} over one hundred, which is {_fmt(res['stressed_ha'])}." , f"The pixels per hectare are {_fmt(inp.get('pixels'))} over {_fmt(inp.get('field_ha'))}, which is {_fmt(res['pixels_per_ha'])}." ]
def alt_line(inp, res):
    return f"Check the healthy ground the other way: the field minus the stressed ground is {_fmt(_r5(inp.get('field_ha') - res['stressed_ha']))}, which is the healthy ground." 
def alt_agrees(inp, res):
    return abs(res["healthy_ha"] - (res["field_ha"] - res["stressed_ha"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"health {_fmt(res['health_pct'])}", f"stressed ground {_fmt(res['stressed_ha'])}", f"healthy ground {_fmt(res['healthy_ha'])}", f"pixels per hectare {_fmt(res['pixels_per_ha'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(-100, 101) / 100
        if (n + 1) / 2 * 100 > 70:
            over += 1
    return f'100 seeded fields: {over} with a health over seventy and {100 - over} at or under it.'

inputs = {'ndvi': 0.4, 'field_ha': 100, 'pixels': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

