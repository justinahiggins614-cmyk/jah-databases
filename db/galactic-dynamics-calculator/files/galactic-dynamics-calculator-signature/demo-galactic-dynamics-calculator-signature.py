"""Demo program for the Galactic Dynamics Calculator Database (galactic-dynamics-calculator-signature).
Run: python3 demo-galactic-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# galactic-dynamics-calculator-signature record 1: What A Galactic Dynamics Calculator Is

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
    mass = inp.get("mass_billion_solar")
    r = inp.get("radius_kpc")
    if not _is_num(mass) or mass < 0.1 or mass > 1000000:
        return {"error": "The mass must be a number from one tenth to one million."}
    if not _is_num(r) or r < 0.1 or r > 1000:
        return {"error": "The radius must be a number from one tenth to one thousand."}
    v = _r5(math.sqrt(4300.9 * mass / r))
    period = _r5(2 * math.pi * r * 0.9778 / v)
    escape = _r5(v * math.sqrt(2))
    return {"mass_billion_solar": mass, "radius_kpc": r,
            "velocity_km_s": v, "period_gyr": period,
            "escape_km_s": escape}
def _inputs_phrase(inp):
    return f"a galaxy of {_fmt(inp.get('mass_billion_solar'))} billion Sun masses measured at {_fmt(inp.get('radius_kpc'))} kiloparsecs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The velocity is the square root of the gravity constant times {_fmt(inp.get('mass_billion_solar'))} over {_fmt(inp.get('radius_kpc'))}, which is {_fmt(res['velocity_km_s'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The velocity is the square root of the gravity constant times {_fmt(inp.get('mass_billion_solar'))} over {_fmt(inp.get('radius_kpc'))}, which is {_fmt(res['velocity_km_s'])}." , f"The period is two pi times {_fmt(inp.get('radius_kpc'))} times the kiloparsec-year factor over {_fmt(res['velocity_km_s'])}, which is {_fmt(res['period_gyr'])} billion years." , f"The escape velocity is {_fmt(res['velocity_km_s'])} times the square root of two, which is {_fmt(res['escape_km_s'])}." ]
def alt_line(inp, res):
    return f"Check the velocity the other way: the velocity squared times the radius over the gravity constant is {_fmt(_r5(res['velocity_km_s'] * res['velocity_km_s'] * res['radius_kpc'] / 4300.9))}, which is the mass." 
def alt_agrees(inp, res):
    return abs(res["velocity_km_s"] * res["velocity_km_s"] * res["radius_kpc"] / 4300.9 - res["mass_billion_solar"]) / res["mass_billion_solar"] <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"velocity {_fmt(res['velocity_km_s'])}", f"period {_fmt(res['period_gyr'])}", f"escape velocity {_fmt(res['escape_km_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10000001) / 10
        if m > 100:
            over += 1
    return f'100 seeded galaxies: {over} over one hundred billion Sun masses and {100 - over} at or under it.'

inputs = {'mass_billion_solar': 100, 'radius_kpc': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

