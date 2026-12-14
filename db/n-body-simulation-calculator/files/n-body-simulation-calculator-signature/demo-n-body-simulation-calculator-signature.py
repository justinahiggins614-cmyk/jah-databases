"""Demo program for the N-Body Simulation Calculator Database (n-body-simulation-calculator-signature).
Run: python3 demo-n-body-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# n-body-simulation-calculator-signature record 1: What An N-Body Simulation Calculator Is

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
    particle_count = inp.get("particle_count")
    total_mass_solar = inp.get("total_mass_solar")
    radius_parsec = inp.get("radius_parsec")
    if not _is_whole(particle_count) or particle_count < 10 or particle_count > 1000000:
        return {"error": "The particle count must be a whole number from ten to one million."}
    if not _is_num(total_mass_solar) or total_mass_solar < 0.1 or total_mass_solar > 10000:
        return {"error": "The total mass must be a number from one tenth to ten thousand."}
    if not _is_num(radius_parsec) or radius_parsec < 0.1 or radius_parsec > 1000:
        return {"error": "The radius must be a number from one tenth to one thousand."}
    mean_separation_pc = _r5(radius_parsec / particle_count ** (1 / 3))
    velocity_dispersion_kms = _r5(math.sqrt(0.00430091 * total_mass_solar / radius_parsec))
    dynamical_time_myr = _r5(math.sqrt(radius_parsec ** 3 / (0.00430091 * total_mass_solar)) * 0.9778)
    mean_density = _r5(total_mass_solar / (4 / 3 * math.pi * radius_parsec ** 3))
    return {"particle_count": int(particle_count), "total_mass_solar": total_mass_solar, "radius_parsec": radius_parsec, "mean_separation_pc": mean_separation_pc, "velocity_dispersion_kms": velocity_dispersion_kms, "dynamical_time_myr": dynamical_time_myr, "mean_density": mean_density}
def _inputs_phrase(inp):
    return f"a n-body simulation calculator with particles {_fmt(inp.get('particle_count'))}, total mass {_fmt(inp.get('total_mass_solar'))} solar masses and radius {_fmt(inp.get('radius_parsec'))} parsecs" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From particles {_fmt(inp.get('particle_count'))}, total mass {_fmt(inp.get('total_mass_solar'))} solar masses and radius {_fmt(inp.get('radius_parsec'))} parsecs, the dynamical time is {_fmt(res['dynamical_time_myr'])} million years." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Mean separation is the radius over the cube root of the particle count, which is {_fmt(res['mean_separation_pc'])} parsecs." , f"Velocity dispersion is the root of the gravitational constant times the total mass over the radius, which is {_fmt(res['velocity_dispersion_kms'])} kilometres per second." , f"Dynamical time is the root of the radius cubed over the gravitational constant times the total mass, times the year conversion, which is {_fmt(res['dynamical_time_myr'])} million years." ]
def alt_line(inp, res):
    return f"Check the dynamical time the other way: the root of the radius cubed over the gravitational constant times the total mass, times the year conversion, which is {_fmt(math.sqrt(res['radius_parsec'] ** 3 / (0.00430091 * res['total_mass_solar'])) * 0.9778)}." 
def alt_agrees(inp, res):
    return abs(res["dynamical_time_myr"] - (math.sqrt(res['radius_parsec'] ** 3 / (0.00430091 * res['total_mass_solar'])) * 0.9778)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean separation {_fmt(res['mean_separation_pc'])}", f"velocity dispersion {_fmt(res['velocity_dispersion_kms'])}", f"dynamical time {_fmt(res['dynamical_time_myr'])}", f"mean density {_fmt(res['mean_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 1000001)
        if s > 1000:
            over += 1
    return f'100 seeded n-body simulation calculators: {over} above 1000 and {100 - over} at or under it.'

inputs = {'particle_count': 1000, 'total_mass_solar': 100, 'radius_parsec': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

