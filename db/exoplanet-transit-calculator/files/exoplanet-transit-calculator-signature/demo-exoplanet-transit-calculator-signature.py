"""Demo program for the Exoplanet Transit Calculator Database (exoplanet-transit-calculator-signature).
Run: python3 demo-exoplanet-transit-calculator-signature.py
The calculator computes from the numbers given.
"""
# exoplanet-transit-calculator-signature record 1: What An Exoplanet Transit Calculator Is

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
    rp = inp.get("planet_radius_earth")
    rs = inp.get("star_radius_sun")
    period = inp.get("period_days")
    a = inp.get("semi_major_au")
    if not _is_num(rp) or rp < 0.1 or rp > 100:
        return {"error": "The planet radius must be a number from one tenth to one hundred."}
    if not _is_num(rs) or rs < 0.1 or rs > 100:
        return {"error": "The star radius must be a number from one tenth to one hundred."}
    if not _is_num(period) or period < 0.1 or period > 10000:
        return {"error": "The period must be a number from one tenth to ten thousand."}
    if not _is_num(a) or a < 0.01 or a > 100:
        return {"error": "The semi-major axis must be a number from one hundredth to one hundred."}
    ratio = (rp * 6371) / (rs * 696000)
    depth = _r5(ratio * ratio * 100)
    prob = _r5((rs * 696000) / (a * 149597870.7) * 100)
    duration = _r5(period * 24 / math.pi * ((rs * 696000) / (a * 149597870.7)))
    return {"planet_radius_earth": rp, "star_radius_sun": rs,
            "period_days": period, "semi_major_au": a,
            "depth_pct": depth, "transit_prob_pct": prob,
            "duration_h": duration}
def _inputs_phrase(inp):
    return f"a planet of {_fmt(inp.get('planet_radius_earth'))} Earth radii crossing a star of {_fmt(inp.get('star_radius_sun'))} Sun radii every {_fmt(inp.get('period_days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The depth is the planet radius over the star radius squared times one hundred, which is {_fmt(res['depth_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The depth is the planet radius over the star radius squared times one hundred, which is {_fmt(res['depth_pct'])}." , f"The probability is the star radius over the orbit radius times one hundred, which is {_fmt(res['transit_prob_pct'])}." , f"The duration is the period times twenty-four over pi times the star-to-orbit radius ratio, which is {_fmt(res['duration_h'])} hours." ]
def alt_line(inp, res):
    return f"Check the depth the other way: the square root of the depth over one hundred is {_fmt(_r5(math.sqrt(res['depth_pct'] / 100)))}, which is the radius ratio." 
def alt_agrees(inp, res):
    return abs(math.sqrt(res["depth_pct"] / 100) - (res["planet_radius_earth"] * 6371) / (res["star_radius_sun"] * 696000)) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"depth {_fmt(res['depth_pct'])}", f"transit probability {_fmt(res['transit_prob_pct'])}", f"duration {_fmt(res['duration_h'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 100001) / 10
        if p > 365:
            over += 1
    return f'100 seeded planets: {over} with a period over three hundred and sixty-five days and {100 - over} at or under it.'

inputs = {'planet_radius_earth': 1, 'star_radius_sun': 1, 'period_days': 365, 'semi_major_au': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

