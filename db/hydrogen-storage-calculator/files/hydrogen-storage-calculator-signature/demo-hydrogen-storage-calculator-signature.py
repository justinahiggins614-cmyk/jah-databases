"""Demo program for the Hydrogen Storage Calculator Database (hydrogen-storage-calculator-signature).
Run: python3 demo-hydrogen-storage-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydrogen-storage-calculator-signature record 1: What A Hydrogen Storage Calculator Is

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
    pressure_bar = inp.get("pressure_bar")
    temp_k = inp.get("temp_k")
    if not _is_num(mass_kg) or mass_kg < 1 or mass_kg > 10000:
        return {"error": "The mass must be a number from one to ten thousand."}
    if not _is_num(pressure_bar) or pressure_bar < 1 or pressure_bar > 1000:
        return {"error": "The pressure must be a number from one to one thousand."}
    if not _is_num(temp_k) or temp_k < 100 or temp_k > 400:
        return {"error": "The temperature must be a number from one hundred to four hundred."}
    volume_l = _r5(mass_kg * 1000 / 2.016 * 0.08314 * temp_k / pressure_bar)
    density_kg_l = _r5(mass_kg / volume_l)
    energy_mj = _r5(mass_kg * 120)
    tank_kg = _r5(mass_kg * 0.5)
    return {"mass_kg": mass_kg, "pressure_bar": pressure_bar, "temp_k": temp_k, "volume_l": volume_l, "density_kg_l": density_kg_l, "energy_mj": energy_mj, "tank_kg": tank_kg}
def _inputs_phrase(inp):
    return f"A hydrogen storage calculator with mass {_fmt(inp.get('mass_kg'))} kilograms, pressure {_fmt(inp.get('pressure_bar'))} bar, temperature {_fmt(inp.get('temp_k'))} kelvin"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The volume is {_fmt(inp.get('mass_kg'))} times one thousand over two point nought one six times nought point nought eight three one four times {_fmt(inp.get('temp_k'))} over {_fmt(inp.get('pressure_bar'))}, which is {_fmt(res['volume_l'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is {_fmt(inp.get('mass_kg'))} times one thousand over two point nought one six times nought point nought eight three one four times {_fmt(inp.get('temp_k'))} over {_fmt(inp.get('pressure_bar'))}, which is {_fmt(res['volume_l'])}.", f"The density is {_fmt(inp.get('mass_kg'))} over {_fmt(res['volume_l'])}, which is {_fmt(res['density_kg_l'])}.", f"The stored energy is {_fmt(inp.get('mass_kg'))} times one hundred and twenty, which is {_fmt(res['energy_mj'])}."]
def alt_line(inp, res):
    return f"Check the volume the other way: the mass times one thousand over two point nought one six times the gas constant times the temperature over the pressure is {_fmt(_r5(res['mass_kg'] * 1000 / 2.016 * 0.08314 * res['temp_k'] / res['pressure_bar']))}, which is the volume."
def alt_agrees(inp, res):
    return abs(res['volume_l'] - (res['mass_kg'] * 1000 / 2.016 * 0.08314 * res['temp_k'] / res['pressure_bar'])) <= 0.00001 * max(1, abs(res['volume_l']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_l'])}", f"density {_fmt(res['density_kg_l'])}", f"stored energy {_fmt(res['energy_mj'])}", f"tank mass {_fmt(res['tank_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"mass_kg": rng.randrange(100, 1000001) / 100, "pressure_bar": rng.randrange(100, 100001) / 100, "temp_k": rng.randrange(10000, 40001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['volume_l'] > 2000:
            over += 1
    return f'100 seeded hydrogen storage calculators: {over} with volume over 2000 and {100 - over} at or under it.'

inputs = {'mass_kg': 100, 'pressure_bar': 350, 'temp_k': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

