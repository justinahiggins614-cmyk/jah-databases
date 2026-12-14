"""Demo program for the Mach Number Calculator Database (mach-number-calculator-signature).
Run: python3 demo-mach-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# mach-number-calculator-signature record 1: What A Mach Number Calculator Is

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
    velocity_ms = inp.get("velocity_ms")
    temp_k = inp.get("temp_k")
    density_kgm3 = inp.get("density_kgm3")
    if not _is_num(velocity_ms) or velocity_ms < 1 or velocity_ms > 10000:
        return {"error": "The velocity must be a number from one to ten thousand."}
    if not _is_num(temp_k) or temp_k < 100 or temp_k > 1000:
        return {"error": "The temperature must be a number from one hundred to one thousand."}
    if not _is_num(density_kgm3) or density_kgm3 < 0.001 or density_kgm3 > 10:
        return {"error": "The density must be a number from one thousandth to ten."}
    speed_of_sound_ms = _r5(math.sqrt(1.4 * 287.05 * temp_k))
    mach = _r5(velocity_ms / speed_of_sound_ms)
    dynamic_pressure_pa = _r5(0.5 * density_kgm3 * velocity_ms * velocity_ms)
    total_pressure_pa = _r5(density_kgm3 * 287.05 * temp_k + dynamic_pressure_pa)
    return {"velocity_ms": velocity_ms, "temp_k": temp_k, "density_kgm3": density_kgm3, "speed_of_sound_ms": speed_of_sound_ms, "mach": mach, "dynamic_pressure_pa": dynamic_pressure_pa, "total_pressure_pa": total_pressure_pa}
def _inputs_phrase(inp):
    return f"a mach number calculator with velocity {_fmt(inp.get('velocity_ms'))} metres per second, temperature {_fmt(inp.get('temp_k'))} kelvin and density {_fmt(inp.get('density_kgm3'))} kilograms per cubic metre" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From velocity {_fmt(inp.get('velocity_ms'))} metres per second, temperature {_fmt(inp.get('temp_k'))} kelvin and density {_fmt(inp.get('density_kgm3'))} kilograms per cubic metre, the Mach number is {_fmt(res['mach'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Speed of sound is the root of the heat ratio times the gas constant times the temperature, which is {_fmt(res['speed_of_sound_ms'])} metres per second." , f"Mach number is the velocity over the speed of sound, which is {_fmt(res['mach'])}." , f"Dynamic pressure is half the density times the velocity squared, which is {_fmt(res['dynamic_pressure_pa'])} pascals." ]
def alt_line(inp, res):
    return f"Check the Mach number the other way: the velocity over the speed of sound, which is {_fmt(res['velocity_ms'] / res['speed_of_sound_ms'])}." 
def alt_agrees(inp, res):
    return abs(res["mach"] - (res['velocity_ms'] / res['speed_of_sound_ms'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"speed of sound {_fmt(res['speed_of_sound_ms'])}", f"Mach number {_fmt(res['mach'])}", f"dynamic pressure {_fmt(res['dynamic_pressure_pa'])}", f"total pressure {_fmt(res['total_pressure_pa'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001) / 1
        if s > 340:
            over += 1
    return f'100 seeded mach number calculators: {over} above 340 and {100 - over} at or under it.'

inputs = {'velocity_ms': 340, 'temp_k': 288, 'density_kgm3': 1.225}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

