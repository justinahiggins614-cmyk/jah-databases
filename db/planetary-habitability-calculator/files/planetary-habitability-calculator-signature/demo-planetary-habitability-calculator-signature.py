"""Demo program for the Planetary Habitability Calculator Database (planetary-habitability-calculator-signature).
Run: python3 demo-planetary-habitability-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-habitability-calculator-signature record 1: What A Planetary Habitability Calculator Is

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
    r = inp.get("radius_earth")
    T = inp.get("temp_k")
    flux = inp.get("flux_earth")
    if not _is_num(r) or r < 0.1 or r > 10:
        return {"error": "The radius must be a number from one tenth to ten."}
    if not _is_num(T) or T < 100 or T > 1000:
        return {"error": "The temperature must be a number from one hundred to one thousand."}
    if not _is_num(flux) or flux < 0.01 or flux > 10:
        return {"error": "The flux must be a number from one hundredth to ten."}
    esi_r = _r5(1 - abs(r - 1) / (r + 1))
    esi_t = _r5(1 - abs(T - 288) / (T + 288))
    esi_f = _r5(1 - abs(flux - 1) / (flux + 1))
    esi = _r5((esi_r * esi_t * esi_f) ** (1 / 3))
    hab = 1 if 0.5 <= flux <= 1.5 and 273 <= T <= 373 else 0
    return {"radius_earth": r, "temp_k": T, "flux_earth": flux,
            "esi_radius": esi_r, "esi_temp": esi_t, "esi_flux": esi_f,
            "esi": esi, "habitable": hab}
def _inputs_phrase(inp):
    return f"a world of {_fmt(inp.get('radius_earth'))} Earth radii at {_fmt(inp.get('temp_k'))} kelvin with flux {_fmt(inp.get('flux_earth'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The radius similarity is one minus the gap over the sum, which is {_fmt(res['esi_radius'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The radius similarity is one minus the gap over the sum, which is {_fmt(res['esi_radius'])}." , f"The temperature similarity is one minus the gap over the sum, which is {_fmt(res['esi_temp'])}." , f"The index is the cube root of the three similarities multiplied, which is {_fmt(res['esi'])}." ]
def alt_line(inp, res):
    return f"Check the index the other way: the index cubed is {_fmt(_r5(res['esi'] * res['esi'] * res['esi']))}, which is the three similarities multiplied." 
def alt_agrees(inp, res):
    return abs(res["esi"] * res["esi"] * res["esi"] - res["esi_radius"] * res["esi_temp"] * res["esi_flux"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"radius similarity {_fmt(res['esi_radius'])}", f"temperature similarity {_fmt(res['esi_temp'])}", f"flux similarity {_fmt(res['esi_flux'])}", f"Earth similarity index {_fmt(res['esi'])}", f"habitable {_fmt(res['habitable'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(100, 1001)
        if 273 <= T <= 373:
            over += 1
    return f'100 seeded worlds: {over} with a temperature in the liquid-water range and {100 - over} outside it.'

inputs = {'radius_earth': 1, 'temp_k': 288, 'flux_earth': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

