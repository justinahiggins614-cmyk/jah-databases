"""Demo program for the Planetary Surface Temperature Calculator Database (planetary-surface-temperature-calculator-signature).
Run: python3 demo-planetary-surface-temperature-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-surface-temperature-calculator-signature record 1: What A Planetary Surface Temperature Calculator Is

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
    alb = inp.get("albedo")
    dist = inp.get("distance_au")
    gh = inp.get("greenhouse_k")
    if not _is_num(alb) or alb < 0 or alb > 0.99:
        return {"error": "The albedo must be a number from zero to ninety-nine hundredths."}
    if not _is_num(dist) or dist < 0.1 or dist > 100:
        return {"error": "The distance must be a number from one tenth to one hundred."}
    if not _is_num(gh) or gh < 0 or gh > 200:
        return {"error": "The greenhouse warming must be a number from zero to two hundred."}
    flux = _r5((1 - alb) / (dist * dist))
    teq = _r5(278 * (flux ** 0.25))
    surf = _r5(teq + gh)
    return {"albedo": alb, "distance_au": dist, "greenhouse_k": gh,
            "flux_earth": flux, "teq_k": teq, "surface_temp_k": surf}
def _inputs_phrase(inp):
    return f"a world with albedo {_fmt(inp.get('albedo'))} at {_fmt(inp.get('distance_au'))} astronomical units, with {_fmt(inp.get('greenhouse_k'))} kelvin of greenhouse warming" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The flux is one minus {_fmt(inp.get('albedo'))} over {_fmt(inp.get('distance_au'))} squared, which is {_fmt(res['flux_earth'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flux is one minus {_fmt(inp.get('albedo'))} over {_fmt(inp.get('distance_au'))} squared, which is {_fmt(res['flux_earth'])}." , f"The equilibrium temperature is two hundred and seventy-eight times the fourth root of {_fmt(res['flux_earth'])}, which is {_fmt(res['teq_k'])}." , f"The surface temperature is {_fmt(res['teq_k'])} plus {_fmt(inp.get('greenhouse_k'))}, which is {_fmt(res['surface_temp_k'])}." ]
def alt_line(inp, res):
    return f"Check the surface the other way: the surface temperature minus the greenhouse warming is {_fmt(_r5(res['surface_temp_k'] - res['greenhouse_k']))}, which is the equilibrium temperature." 
def alt_agrees(inp, res):
    return abs((res["surface_temp_k"] - res["greenhouse_k"]) - res["teq_k"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flux {_fmt(res['flux_earth'])}", f"equilibrium temperature {_fmt(res['teq_k'])}", f"surface temperature {_fmt(res['surface_temp_k'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 100) / 100
        if a > 0.3:
            over += 1
    return f'100 seeded worlds: {over} with an albedo over three tenths and {100 - over} at or under it.'

inputs = {'albedo': 0.3, 'distance_au': 1, 'greenhouse_k': 33}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

