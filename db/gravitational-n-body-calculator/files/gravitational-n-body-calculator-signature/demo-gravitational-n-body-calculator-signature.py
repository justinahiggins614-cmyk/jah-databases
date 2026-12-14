"""Demo program for the Gravitational N-Body Calculator Database (gravitational-n-body-calculator-signature).
Run: python3 demo-gravitational-n-body-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravitational-n-body-calculator-signature record 1: What A Gravitational N-Body Calculator Is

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
    n = inp.get("bodies_n")
    m = inp.get("mass_each_solar")
    R = inp.get("radius_pc")
    if not _is_whole(n) or n < 2 or n > 1000000:
        return {"error": "The bodies must be a whole number from two to one million."}
    if not _is_num(m) or m < 0.1 or m > 100:
        return {"error": "The mass each must be a number from one tenth to one hundred."}
    if not _is_num(R) or R < 0.1 or R > 10000:
        return {"error": "The radius must be a number from one tenth to ten thousand."}
    total = _r5(n * m)
    crossing = _r5(14.91 * math.sqrt(R * R * R / total))
    relaxation = _r5(0.1 * n / math.log(n) * crossing)
    virial = _r5(math.sqrt(4.3009e-3 * total / R))
    return {"bodies_n": int(n), "mass_each_solar": m, "radius_pc": R,
            "total_mass_solar": total, "crossing_myr": crossing,
            "relaxation_myr": relaxation, "virial_km_s": virial}
def _inputs_phrase(inp):
    return f"a cluster of {_fmt(inp.get('bodies_n'))} bodies of {_fmt(inp.get('mass_each_solar'))} Sun masses each, spread over {_fmt(inp.get('radius_pc'))} parsecs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total mass is {_fmt(inp.get('bodies_n'))} times {_fmt(inp.get('mass_each_solar'))}, which is {_fmt(res['total_mass_solar'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total mass is {_fmt(inp.get('bodies_n'))} times {_fmt(inp.get('mass_each_solar'))}, which is {_fmt(res['total_mass_solar'])}." , f"The crossing time is fourteen point nine one times the square root of {_fmt(inp.get('radius_pc'))} cubed over {_fmt(res['total_mass_solar'])}, which is {_fmt(res['crossing_myr'])} million years." , f"The relaxation time is one tenth times {_fmt(inp.get('bodies_n'))} over the log of {_fmt(inp.get('bodies_n'))} times {_fmt(res['crossing_myr'])}, which is {_fmt(res['relaxation_myr'])} million years." ]
def alt_line(inp, res):
    return f"Check the crossing time the other way: the crossing time squared times the total mass over the radius cubed is {_fmt(_r5(res['crossing_myr'] * res['crossing_myr'] * res['total_mass_solar'] / (res['radius_pc'] * res['radius_pc'] * res['radius_pc'])))} , which is fourteen point nine one squared." 
def alt_agrees(inp, res):
    return abs(res["crossing_myr"] * res["crossing_myr"] * res["total_mass_solar"] / (res["radius_pc"] * res["radius_pc"] * res["radius_pc"]) - 14.91 * 14.91) / (14.91 * 14.91) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total mass {_fmt(res['total_mass_solar'])}", f"crossing time {_fmt(res['crossing_myr'])}", f"relaxation time {_fmt(res['relaxation_myr'])}", f"virial velocity {_fmt(res['virial_km_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 1000001)
        if n > 1000:
            over += 1
    return f'100 seeded clusters: {over} with more than one thousand bodies and {100 - over} at or under it.'

inputs = {'bodies_n': 1000, 'mass_each_solar': 1, 'radius_pc': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

