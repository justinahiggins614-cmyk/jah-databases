"""Demo program for the Gravitational Wave Calculator Database (gravitational-wave-calculator-signature).
Run: python3 demo-gravitational-wave-calculator-signature.py
The calculator computes from the numbers given.
"""
# gravitational-wave-calculator-signature record 1: What A Gravitational Wave Calculator Is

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
    mass = inp.get("mass")
    distance = inp.get("distance")
    frequency = inp.get("frequency")
    if not _is_num(mass) or mass < 1 or mass > 100:
        return {"error": "The mass must be a number in its working range."}
    if not _is_num(distance) or distance < 1 or distance > 10000:
        return {"error": "The distance must be a number in its working range."}
    if not _is_num(frequency) or frequency < 1 or frequency > 1000:
        return {"error": "The frequency must be a number in its working range."}
    strain = _r5(mass / distance / 1000)
    chirp = _r5(pow(mass, 5 / 3) * pow(frequency, 2 / 3) / 100)
    power = _r5(mass * mass * frequency / 1000)
    wavelength = _r5(300000 / frequency)
    return {"mass": mass, "distance": distance, "frequency": frequency, "strain": strain, "chirp": chirp, "power": power, "wavelength": wavelength}
def _inputs_phrase(inp):
    return f"a gravitational wave of {_fmt(inp.get('mass'))} units, {_fmt(inp.get('distance'))} units and {_fmt(inp.get('frequency'))} hertz" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength from these inputs is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The strain is {_fmt(inp.get('mass'))} over {_fmt(inp.get('distance'))} over one thousand, which is {_fmt(res['strain'])}." , f"The chirp factor is {_fmt(inp.get('mass'))} to the five thirds times {_fmt(inp.get('frequency'))} to the two thirds over one hundred, which is {_fmt(res['chirp'])}." , f"The power is {_fmt(inp.get('mass'))} squared times {_fmt(inp.get('frequency'))} over one thousand, which is {_fmt(res['power'])}." ]
def alt_line(inp, res):
    return f"Check the wavelength the other way: {_fmt(_r5(300000 / res['frequency']))} from the rounded measures, which is the wavelength." 
def alt_agrees(inp, res):
    return abs(res["wavelength"] - _r5(300000 / res['frequency'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"strain {_fmt(res['strain'])}", f"chirp factor {_fmt(res['chirp'])}", f"power {_fmt(res['power'])}", f"wavelength {_fmt(res['wavelength'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 10001) / 100
        v1 = rng.randrange(100, 1000001) / 100
        v2 = rng.randrange(100, 100001) / 100
        r = calc_compute({"mass": v0, "distance": v1, "frequency": v2})
        if 'strain' in r and r['strain'] > 0.0001:
            over += 1
    return f'100 seeded gravitational wave calculators: {over} with a strain over one ten-thousandth and {100 - over} at or under it.'

inputs = {'mass': 10, 'distance': 1000, 'frequency': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

