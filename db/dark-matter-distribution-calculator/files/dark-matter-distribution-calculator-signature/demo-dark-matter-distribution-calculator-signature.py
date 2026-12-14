"""Demo program for the Dark Matter Distribution Calculator Database (dark-matter-distribution-calculator-signature).
Run: python3 demo-dark-matter-distribution-calculator-signature.py
The calculator computes from the numbers given.
"""
# dark-matter-distribution-calculator-signature record 1: What A Dark Matter Distribution Calculator Is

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
    rho0 = inp.get("rho0")
    rs = inp.get("scale_radius_kpc")
    r = inp.get("radius_kpc")
    if not _is_num(rho0) or rho0 <= 0 or rho0 > 100:
        return {"error": "The central density must be a number greater than zero and no more than one hundred."}
    if not _is_num(rs) or rs < 0.1 or rs > 100:
        return {"error": "The scale radius must be a number from one tenth to one hundred."}
    if not _is_num(r) or r < 0.1 or r > 1000:
        return {"error": "The radius must be a number from one tenth to one thousand."}
    x = r / rs
    rho = _r5(rho0 / (x * (1 + x) * (1 + x)))
    mass = _r5(4 * math.pi * rho0 * rs * rs * rs * (math.log(1 + x) - x / (1 + x)))
    return {"rho0": rho0, "scale_radius_kpc": rs, "radius_kpc": r,
            "x": _r5(x), "density": rho, "mass_million_solar": mass}
def _inputs_phrase(inp):
    return f"a dark matter halo with central density {_fmt(inp.get('rho0'))} and scale radius {_fmt(inp.get('scale_radius_kpc'))} kiloparsecs, measured at {_fmt(inp.get('radius_kpc'))} kiloparsecs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scaled radius is {_fmt(inp.get('radius_kpc'))} over {_fmt(inp.get('scale_radius_kpc'))}, which is {_fmt(res['x'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scaled radius is {_fmt(inp.get('radius_kpc'))} over {_fmt(inp.get('scale_radius_kpc'))}, which is {_fmt(res['x'])}." , f"The density is {_fmt(inp.get('rho0'))} over the scaled radius times one plus the scaled radius squared, which is {_fmt(res['density'])}." , f"The enclosed mass is four pi times {_fmt(inp.get('rho0'))} times the scale radius cubed times the log term, which is {_fmt(res['mass_million_solar'])} million Sun masses." ]
def alt_line(inp, res):
    return f"Check the density the other way: the density times the scaled radius times one plus the scaled radius squared is {_fmt(_r5(res['density'] * res['x'] * (1 + res['x']) * (1 + res['x'])))}, which is the central density." 
def alt_agrees(inp, res):
    return abs(res["density"] * res["x"] * (1 + res["x"]) * (1 + res["x"]) - res["rho0"]) / res["rho0"] <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scaled radius {_fmt(res['x'])}", f"density {_fmt(res['density'])}", f"enclosed mass {_fmt(res['mass_million_solar'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 10001) / 10
        if r > 10:
            over += 1
    return f'100 seeded haloes: {over} with a radius over ten kiloparsecs and {100 - over} at or under it.'

inputs = {'rho0': 1, 'scale_radius_kpc': 10, 'radius_kpc': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

