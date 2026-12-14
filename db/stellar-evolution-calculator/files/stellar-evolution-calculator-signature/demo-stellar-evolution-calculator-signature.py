"""Demo program for the Stellar Evolution Calculator Database (stellar-evolution-calculator-signature).
Run: python3 demo-stellar-evolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# stellar-evolution-calculator-signature record 1: What A Stellar Evolution Calculator Is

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
    m = inp.get("mass_solar")
    if not _is_num(m) or m < 0.1 or m > 100:
        return {"error": "The mass must be a number from one tenth to one hundred."}
    lum = _r5(m * m * m * math.sqrt(m))
    lifetime = _r5(10 / (m * m * math.sqrt(m)))
    fuel = _r5(lifetime * 1000000000)
    return {"mass_solar": m, "luminosity_solar": lum,
            "lifetime_gyr": lifetime, "fuel_years": fuel}
def _inputs_phrase(inp):
    return f"a star of {_fmt(inp.get('mass_solar'))} Sun masses" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The luminosity is {_fmt(inp.get('mass_solar'))} cubed times its square root, which is {_fmt(res['luminosity_solar'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The luminosity is {_fmt(inp.get('mass_solar'))} cubed times its square root, which is {_fmt(res['luminosity_solar'])}." , f"The lifetime is ten over {_fmt(inp.get('mass_solar'))} squared times its square root, which is {_fmt(res['lifetime_gyr'])} billion years." , f"The fuel years are {_fmt(res['lifetime_gyr'])} times one billion, which is {_fmt(res['fuel_years'])}." ]
def alt_line(inp, res):
    return f"Check the lifetime the other way: the luminosity times the lifetime is {_fmt(_r5(res['luminosity_solar'] * res['lifetime_gyr']))}, which is ten times the mass." 
def alt_agrees(inp, res):
    return abs(res["luminosity_solar"] * res["lifetime_gyr"] - 10 * res["mass_solar"]) / (10 * res["mass_solar"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"luminosity {_fmt(res['luminosity_solar'])}", f"lifetime {_fmt(res['lifetime_gyr'])}", f"fuel years {_fmt(res['fuel_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(10, 10001) / 100
        if m > 1:
            over += 1
    return f'100 seeded stars: {over} over one Sun mass and {100 - over} at or under it.'

inputs = {'mass_solar': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

