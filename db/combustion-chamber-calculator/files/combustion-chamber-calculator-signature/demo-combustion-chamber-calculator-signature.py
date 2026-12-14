"""Demo program for the Combustion Chamber Calculator Database (combustion-chamber-calculator-signature).
Run: python3 demo-combustion-chamber-calculator-signature.py
The calculator computes from the numbers given.
"""
# combustion-chamber-calculator-signature record 1: What A Combustion Chamber Calculator Is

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
    mass_flow_kgs = inp.get("mass_flow_kgs")
    chamber_pressure_kpa = inp.get("chamber_pressure_kpa")
    temp_k = inp.get("temp_k")
    c_star_ms = inp.get("c_star_ms")
    if not _is_num(mass_flow_kgs) or mass_flow_kgs < 0.1 or mass_flow_kgs > 10000:
        return {"error": "The mass flow must be a number from one tenth to ten thousand."}
    if not _is_whole(chamber_pressure_kpa) or chamber_pressure_kpa < 100 or chamber_pressure_kpa > 50000:
        return {"error": "The chamber pressure must be a whole number from one hundred to fifty thousand."}
    if not _is_whole(temp_k) or temp_k < 500 or temp_k > 10000:
        return {"error": "The temperature must be a whole number from five hundred to ten thousand."}
    if not _is_whole(c_star_ms) or c_star_ms < 500 or c_star_ms > 5000:
        return {"error": "The characteristic velocity must be a whole number from five hundred to five thousand."}
    throat_area_m2 = _r5(mass_flow_kgs * c_star_ms / (chamber_pressure_kpa * 1000))
    chamber_volume_m3 = _r5(throat_area_m2 * 1)
    density_kgm3 = _r5(chamber_pressure_kpa * 1000 / (287.05 * temp_k))
    residence_time_s = _r5(chamber_volume_m3 * density_kgm3 / mass_flow_kgs)
    return {"mass_flow_kgs": mass_flow_kgs, "chamber_pressure_kpa": int(chamber_pressure_kpa), "temp_k": int(temp_k), "c_star_ms": int(c_star_ms), "throat_area_m2": throat_area_m2, "chamber_volume_m3": chamber_volume_m3, "density_kgm3": density_kgm3, "residence_time_s": residence_time_s}
def _inputs_phrase(inp):
    return f"a combustion chamber calculator with mass flow {_fmt(inp.get('mass_flow_kgs'))} kilograms per second, chamber pressure {_fmt(inp.get('chamber_pressure_kpa'))} kilopascals, temperature {_fmt(inp.get('temp_k'))} kelvin and characteristic velocity {_fmt(inp.get('c_star_ms'))} metres per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mass flow {_fmt(inp.get('mass_flow_kgs'))} kilograms per second, chamber pressure {_fmt(inp.get('chamber_pressure_kpa'))} kilopascals, temperature {_fmt(inp.get('temp_k'))} kelvin and characteristic velocity {_fmt(inp.get('c_star_ms'))} metres per second, the throat area is {_fmt(res['throat_area_m2'])} square metres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Throat area is the mass flow times the characteristic velocity over the chamber pressure, which is {_fmt(res['throat_area_m2'])} square metres." , f"Chamber volume is the throat area times a one-metre characteristic length, which is {_fmt(res['chamber_volume_m3'])} cubic metres." , f"Gas density is the chamber pressure over the gas constant times the temperature, which is {_fmt(res['density_kgm3'])} kilograms per cubic metre." ]
def alt_line(inp, res):
    return f"Check the throat area the other way: the mass flow times the characteristic velocity over the chamber pressure, which is {_fmt(res['mass_flow_kgs'] * res['c_star_ms'] / (res['chamber_pressure_kpa'] * 1000))}." 
def alt_agrees(inp, res):
    return abs(res["throat_area_m2"] - (res['mass_flow_kgs'] * res['c_star_ms'] / (res['chamber_pressure_kpa'] * 1000))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"throat area {_fmt(res['throat_area_m2'])}", f"chamber volume {_fmt(res['chamber_volume_m3'])}", f"gas density {_fmt(res['density_kgm3'])}", f"residence time {_fmt(res['residence_time_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 10
        if s > 10:
            over += 1
    return f'100 seeded combustion chamber calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'mass_flow_kgs': 10, 'chamber_pressure_kpa': 5000, 'temp_k': 3000, 'c_star_ms': 1500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

