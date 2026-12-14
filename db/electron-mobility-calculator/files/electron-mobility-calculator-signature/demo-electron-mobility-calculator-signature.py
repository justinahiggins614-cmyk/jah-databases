"""Demo program for the Electron Mobility Calculator Database (electron-mobility-calculator-signature).
Run: python3 demo-electron-mobility-calculator-signature.py
The calculator computes from the numbers given.
"""
# electron-mobility-calculator-signature record 1: What An Electron Mobility Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    velocity = inp.get("velocity")
    if not _is_whole(velocity) or velocity < 1 or velocity > 100000:
        return {"error": "The drift velocity must be a whole number from one to one hundred thousand."}
    field = inp.get("field")
    if not _is_whole(field) or field < 1 or field > 1000000:
        return {"error": "The electric field must be a whole number from one to one million."}
    length_um = inp.get("length_um")
    if not _is_whole(length_um) or length_um < 1 or length_um > 1000:
        return {"error": "The length must be a whole number from one to one thousand."}
    temp_k = inp.get("temp_k")
    if not _is_whole(temp_k) or temp_k < 1 or temp_k > 1000:
        return {"error": "The temperature must be a whole number from one to one thousand."}
    mobility = _r5(velocity / field)
    thermal = _r5(0.00008617 * temp_k)
    diffusion = _r5(mobility * thermal)
    transit_ns = _r5(length_um / 1000000 / velocity * 1000000000)
    return {"velocity": int(velocity), "field": int(field), "length_um": int(length_um), "temp_k": int(temp_k), "mobility": mobility, "thermal": thermal, "diffusion": diffusion, "transit_ns": transit_ns}
def _inputs_phrase(inp):
    return f"a electron mobility calculator with drift velocity {_fmt(inp.get('velocity'))} metres per second, electric field {_fmt(inp.get('field'))} volts per metre, length {_fmt(inp.get('length_um'))} micrometres and temperature {_fmt(inp.get('temp_k'))} kelvin"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mobility is the drift velocity over the electric field, which is {_fmt(res['mobility'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mobility is the drift velocity over the electric field, which is {_fmt(res['mobility'])}.", f"The thermal energy is eight point six one seven hundred-thousandths times the temperature, which is {_fmt(res['thermal'])}.", f"The diffusion is the mobility times the thermal energy, which is {_fmt(res['diffusion'])}."]
def alt_line(inp, res):
    return f"Check the diffusion the other way: the mobility times the thermal energy, which is {_fmt(_r5(res['mobility'] * res['thermal']))}."
def alt_agrees(inp, res):
    return abs(res['diffusion'] - (_r5(res['mobility'] * res['thermal']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mobility {_fmt(res['mobility'])}", f"thermal energy {_fmt(res['thermal'])}", f"diffusion {_fmt(res['diffusion'])}", f"transit time {_fmt(res['transit_ns'])}"]
def seeded_hundred():
    rng = random.Random(1382)
    over = 0
    for _ in range(100):
        velocity = rng.randrange(1, 100001)
        field = rng.randrange(1, 1000001)
        length_um = rng.randrange(1, 1001)
        temp_k = rng.randrange(1, 1001)
        s = calc_compute({'velocity': velocity, 'field': field, 'length_um': length_um, 'temp_k': temp_k})
        if s['mobility'] > 0.05:
            over += 1
    return f'100 seeded electron mobility calculators: {over} with mobility over five hundredths and {100 - over} at or under it.'

inputs = {'velocity': 1000, 'field': 10000, 'length_um': 10, 'temp_k': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

