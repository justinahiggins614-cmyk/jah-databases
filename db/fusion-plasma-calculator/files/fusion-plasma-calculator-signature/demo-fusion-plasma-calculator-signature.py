"""Demo program for the Fusion Plasma Calculator Database (fusion-plasma-calculator-signature).
Run: python3 demo-fusion-plasma-calculator-signature.py
The calculator computes from the numbers given.
"""
# fusion-plasma-calculator-signature record 1: What A Fusion Plasma Calculator Is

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
    temp_kev = inp.get("temp_kev")
    density = inp.get("density")
    volume_m3 = inp.get("volume_m3")
    if not _is_num(temp_kev) or temp_kev < 1 or temp_kev > 100:
        return {"error": "The temperature must be a number from one to one hundred."}
    if not _is_num(density) or density < 0.1 or density > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    if not _is_num(volume_m3) or volume_m3 < 1 or volume_m3 > 1000:
        return {"error": "The volume must be a number from one to one thousand."}
    pressure_mpa = _r5(density * temp_kev * 0.16)
    energy_mj = _r5(pressure_mpa * volume_m3 * 1.5)
    triple_product = _r5(density * temp_kev * 1)
    fusion_power_mw = _r5(density * density * temp_kev * temp_kev * 0.001)
    return {"temp_kev": temp_kev, "density": density, "volume_m3": volume_m3, "pressure_mpa": pressure_mpa, "energy_mj": energy_mj, "triple_product": triple_product, "fusion_power_mw": fusion_power_mw}
def _inputs_phrase(inp):
    return f"A fusion plasma calculator with temperature {_fmt(inp.get('temp_kev'))} kiloelectronvolts, density {_fmt(inp.get('density'))}, volume {_fmt(inp.get('volume_m3'))} cubic metres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pressure is {_fmt(inp.get('density'))} times {_fmt(inp.get('temp_kev'))} times nought point one six, which is {_fmt(res['pressure_mpa'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pressure is {_fmt(inp.get('density'))} times {_fmt(inp.get('temp_kev'))} times nought point one six, which is {_fmt(res['pressure_mpa'])}.", f"The stored energy is {_fmt(res['pressure_mpa'])} times {_fmt(inp.get('volume_m3'))} times one and one half, which is {_fmt(res['energy_mj'])}.", f"The fusion power is {_fmt(inp.get('density'))} squared times {_fmt(inp.get('temp_kev'))} squared times nought point nought nought one, which is {_fmt(res['fusion_power_mw'])}."]
def alt_line(inp, res):
    return f"Check the pressure the other way: the density times the temperature times nought point one six is {_fmt(_r5(res['density'] * res['temp_kev'] * 0.16))}, which is the pressure."
def alt_agrees(inp, res):
    return abs(res['pressure_mpa'] - (res['density'] * res['temp_kev'] * 0.16)) <= 0.00001 * max(1, abs(res['pressure_mpa']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pressure {_fmt(res['pressure_mpa'])}", f"stored energy {_fmt(res['energy_mj'])}", f"triple product {_fmt(res['triple_product'])}", f"fusion power {_fmt(res['fusion_power_mw'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"temp_kev": rng.randrange(100, 10001) / 100, "density": rng.randrange(10, 10001) / 100, "volume_m3": rng.randrange(100, 100001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['pressure_mpa'] > 15:
            over += 1
    return f'100 seeded fusion plasma calculators: {over} with pressure over 15 and {100 - over} at or under it.'

inputs = {'temp_kev': 10, 'density': 10, 'volume_m3': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

