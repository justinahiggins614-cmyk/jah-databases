"""Demo program for the Gravitational Lensing Calculator Database (gravitational-lensing-calculator-signature).
Run: python3 demo-gravitational-lensing-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravitational-lensing-calculator-signature record 1: What A Gravitational Lensing Calculator Is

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
    mass = inp.get("lens_mass_solar")
    dl = inp.get("lens_dist_pc")
    ds = inp.get("source_dist_pc")
    if not _is_num(mass) or mass <= 0 or mass > 1000000:
        return {"error": "The lens mass must be a number greater than zero and no more than one million."}
    if not _is_num(dl) or dl < 1 or dl > 1000000:
        return {"error": "The lens distance must be a number from one to one million."}
    if not _is_num(ds) or ds <= dl or ds > 10000000:
        return {"error": "The source distance must be a number greater than the lens distance and no more than ten million."}
    dls = _r5(ds - dl)
    theta_rad = math.sqrt(1.914e-13 * mass * dls / (dl * ds))
    theta = _r5(theta_rad * 206265)
    theta_mas = _r5(theta * 1000)
    radius_au = _r5(theta * dl)
    return {"lens_mass_solar": mass, "lens_dist_pc": dl, "source_dist_pc": ds,
            "dls_pc": dls, "theta_arcsec": theta, "theta_mas": theta_mas,
            "einstein_radius_au": radius_au}
def _inputs_phrase(inp):
    return f"a lens of {_fmt(inp.get('lens_mass_solar'))} Sun masses at {_fmt(inp.get('lens_dist_pc'))} parsecs, bending light from a source at {_fmt(inp.get('source_dist_pc'))} parsecs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Einstein angle is the square root of the lensing constant times the mass times the distances, which is {_fmt(res['theta_arcsec'])} arcseconds." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The lens-source distance is {_fmt(inp.get('source_dist_pc'))} minus {_fmt(inp.get('lens_dist_pc'))}, which is {_fmt(res['dls_pc'])}." , f"The Einstein angle is the square root of the lensing constant times the mass times the distances, which is {_fmt(res['theta_arcsec'])} arcseconds." , f"The Einstein radius is {_fmt(res['theta_arcsec'])} times {_fmt(inp.get('lens_dist_pc'))}, which is {_fmt(res['einstein_radius_au'])}." ]
def alt_line(inp, res):
    return f"Check the angle the other way: the milliarcseconds over one thousand are {_fmt(_r5(res['theta_mas'] / 1000))}, which is the arcseconds." 
def alt_agrees(inp, res):
    return abs(res["theta_mas"] / 1000 - res["theta_arcsec"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lens-source distance {_fmt(res['dls_pc'])}", f"Einstein angle {_fmt(res['theta_arcsec'])}", f"Einstein angle in milliarcseconds {_fmt(res['theta_mas'])}", f"Einstein radius {_fmt(res['einstein_radius_au'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10000001) / 10
        if m > 100:
            over += 1
    return f'100 seeded lenses: {over} over one hundred Sun masses and {100 - over} at or under it.'

inputs = {'lens_mass_solar': 1, 'lens_dist_pc': 1000, 'source_dist_pc': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

