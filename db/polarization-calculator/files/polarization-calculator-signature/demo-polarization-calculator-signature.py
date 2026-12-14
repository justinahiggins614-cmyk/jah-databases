"""Demo program for the Polarization Calculator Database (polarization-calculator-signature).
Run: python3 demo-polarization-calculator-signature.py
The calculator computes from the numbers given.
"""
# polarization-calculator-signature record 1: What A Polarization Calculator Is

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
    ang = inp.get("angle_deg")
    I = inp.get("intensity")
    pol = inp.get("polarizer_deg")
    if not _is_num(ang) or ang < 0 or ang > 360:
        return {"error": "The angle must be a number from zero to three hundred sixty."}
    if not _is_num(I) or I < 0 or I > 10000:
        return {"error": "The intensity must be a number from zero to ten thousand."}
    if not _is_num(pol) or pol < 0 or pol > 360:
        return {"error": "The polarizer angle must be a number from zero to three hundred sixty."}
    diff = math.radians(ang - pol)
    tr = _r5(I * math.cos(diff) ** 2)
    ratio = _r5(tr / I) if I > 0 else 0.0
    perp = _r5(I * math.sin(diff) ** 2)
    pct = _r5(tr / I * 100) if I > 0 else 0.0
    return {"angle_deg": ang, "intensity": I, "polarizer_deg": pol,
            "transmitted": tr, "ratio": ratio, "perpendicular": perp,
            "percent": pct}
def _inputs_phrase(inp):
    return f"light at {_fmt(inp.get('angle_deg'))} degrees with an intensity of {_fmt(inp.get('intensity'))} through a polarizer at {_fmt(inp.get('polarizer_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transmitted light is the intensity times cosine squared of the difference, which is {_fmt(res['transmitted'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The transmitted light is {_fmt(inp.get('intensity'))} times cosine squared of {_fmt(inp.get('angle_deg'))} minus {_fmt(inp.get('polarizer_deg'))}, which is {_fmt(res['transmitted'])}." , f"The ratio is {_fmt(res['transmitted'])} over {_fmt(inp.get('intensity'))}, which is {_fmt(res['ratio'])}." , f"The perpendicular light is {_fmt(inp.get('intensity'))} times sine squared of the difference, which is {_fmt(res['perpendicular'])}." ]
def alt_line(inp, res):
    return f"Check the percent the other way: the transmitted over the intensity times one hundred is {_fmt(_r5(res['transmitted'] / inp.get('intensity') * 100)) if inp.get('intensity') > 0 else 0}, which is the percent." 
def alt_agrees(inp, res):
    return abs(res["percent"] - res["transmitted"] / inp["intensity"] * 100) <= 0.00001 if inp["intensity"] > 0 else res["percent"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"transmitted {_fmt(res['transmitted'])}", f"ratio {_fmt(res['ratio'])}", f"perpendicular {_fmt(res['perpendicular'])}", f"percent {_fmt(res['percent'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 3601) / 10
        p = rng.randrange(0, 3601) / 10
        if math.cos(math.radians(a - p)) ** 2 > 0.5:
            over += 1
    return f'100 seeded lights: {over} with more than half transmitted and {100 - over} at or under it.'

inputs = {'angle_deg': 30, 'intensity': 100, 'polarizer_deg': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

