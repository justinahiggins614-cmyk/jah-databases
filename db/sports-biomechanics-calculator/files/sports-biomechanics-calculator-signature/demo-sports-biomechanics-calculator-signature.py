"""Demo program for the Sports Biomechanics Calculator Database (sports-biomechanics-calculator-signature).
Run: python3 demo-sports-biomechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# sports-biomechanics-calculator-signature record 1: What A Sports Biomechanics Calculator Is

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
    mass_kg = inp.get("mass_kg")
    if not _is_num(mass_kg) or mass_kg < 30 or mass_kg > 200:
        return {"error": "The mass in kilograms must be a number from thirty to two hundred."}
    velocity = inp.get("velocity")
    if not _is_num(velocity) or velocity < 1 or velocity > 30:
        return {"error": "The velocity must be a number from one to thirty."}
    height_m = inp.get("height_m")
    if not _is_num(height_m) or height_m < 0.5 or height_m > 3:
        return {"error": "The height in metres must be a number from one half to three."}
    mom = _r5(mass_kg * velocity)
    kin = _r5(0.5 * mass_kg * velocity * velocity)
    pot = _r5(mass_kg * 9.8 * height_m)
    tot = _r5(kin + pot)
    return {"mass_kg": mass_kg, "velocity": velocity, "height_m": height_m, "momentum": mom, "kinetic": kin, "potential": pot, "total_energy": tot}
def _inputs_phrase(inp):
    return f"an athlete of {_fmt(inp.get('mass_kg'))} kilograms moving at {_fmt(inp.get('velocity'))} metres per second from a height of {_fmt(inp.get('height_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The momentum is {_fmt(inp.get('mass_kg'))} times {_fmt(inp.get('velocity'))}, which is {_fmt(res['momentum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The momentum is {_fmt(inp.get('mass_kg'))} times {_fmt(inp.get('velocity'))}, which is {_fmt(res['momentum'])}." , f"The kinetic energy is one half of {_fmt(inp.get('mass_kg'))} times {_fmt(inp.get('velocity'))} times {_fmt(inp.get('velocity'))}, which is {_fmt(res['kinetic'])}." , f"The total energy is {_fmt(res['kinetic'])} plus {_fmt(res['potential'])}, which is {_fmt(res['total_energy'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the kinetic energy plus the potential energy is {_fmt(_r5(res['kinetic'] + res['potential']))}, which is the total energy." 
def alt_agrees(inp, res):
    return abs(res["total_energy"] - (res["kinetic"] + res["potential"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"momentum {_fmt(res['momentum'])}", f"kinetic energy {_fmt(res['kinetic'])}", f"potential energy {_fmt(res['potential'])}", f"total energy {_fmt(res['total_energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(3000, 20001) / 100.0
        v = rng.randrange(100, 3001) / 100.0
        if m * v > 800:
            over += 1
    return f'100 seeded athletes: {over} with momentum over eight hundred and {100 - over} at or under eight hundred.'

inputs = {'mass_kg': 80, 'velocity': 10, 'height_m': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

