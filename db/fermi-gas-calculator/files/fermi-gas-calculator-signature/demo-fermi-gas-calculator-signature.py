"""Demo program for the Fermi Gas Calculator Database (fermi-gas-calculator-signature).
Run: python3 demo-fermi-gas-calculator-signature.py
The calculator computes from the numbers given.
"""
# fermi-gas-calculator-signature record 1: What A Fermi Gas Calculator Is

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
    particles = inp.get("particles")
    volume = inp.get("volume")
    mass = inp.get("mass")
    if not _is_whole(particles) or particles < 10 or particles > 100000:
        return {"error": "The particles must be a whole number in its working range."}
    if not _is_num(volume) or volume < 1 or volume > 1000:
        return {"error": "The volume must be a number in its working range."}
    if not _is_num(mass) or mass < 0.1 or mass > 100:
        return {"error": "The mass must be a number in its working range."}
    density = _r5(particles / volume)
    fermi_energy = _r5(3.65 * pow(density, 2 / 3) / mass)
    fermi_temp = _r5(fermi_energy * 100)
    pressure = _r5(0.4 * density * fermi_energy)
    return {"particles": int(particles), "volume": volume, "mass": mass, "density": density, "fermi_energy": fermi_energy, "fermi_temp": fermi_temp, "pressure": pressure}
def _inputs_phrase(inp):
    return f"a Fermi gas of {_fmt(inp.get('particles'))} particles, {_fmt(inp.get('volume'))} cubic units and {_fmt(inp.get('mass'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pressure from these inputs is {_fmt(res['pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('particles'))} over {_fmt(inp.get('volume'))}, which is {_fmt(res['density'])}." , f"The Fermi energy is three point six five times {_fmt(res['density'])} to the two thirds over {_fmt(inp.get('mass'))}, which is {_fmt(res['fermi_energy'])}." , f"The Fermi temperature is {_fmt(res['fermi_energy'])} times one hundred, which is {_fmt(res['fermi_temp'])}." ]
def alt_line(inp, res):
    return f"Check the pressure the other way: {_fmt(_r5(0.4 * res['density'] * res['fermi_energy']))} from the rounded measures, which is the pressure." 
def alt_agrees(inp, res):
    return abs(res["pressure"] - _r5(0.4 * res['density'] * res['fermi_energy'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"Fermi energy {_fmt(res['fermi_energy'])}", f"Fermi temperature {_fmt(res['fermi_temp'])}", f"pressure {_fmt(res['pressure'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 100001)
        v1 = rng.randrange(100, 100001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"particles": v0, "volume": v1, "mass": v2})
        if 'density' in r and r['density'] > 5:
            over += 1
    return f'100 seeded fermi gas calculators: {over} with a density over five and {100 - over} at or under it.'

inputs = {'particles': 100, 'volume': 10, 'mass': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

