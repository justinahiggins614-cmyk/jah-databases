"""Demo program for the Chemical Process Energy Balance Calculator Database (chemical-process-energy-balance-calculator-signature).
Run: python3 demo-chemical-process-energy-balance-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-process-energy-balance-calculator-signature record 1: What A Chemical Process Energy Balance Calculator Is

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
    m = inp.get("mass_kg")
    cp = inp.get("specific_heat")
    dT = inp.get("delta_t_k")
    lam = inp.get("latent_heat")
    if not _is_num(m) or m < 0.1 or m > 1000:
        return {"error": "The mass must be a number from one tenth to one thousand."}
    if not _is_num(cp) or cp < 0.1 or cp > 10:
        return {"error": "The specific heat must be a number from one tenth to ten."}
    if not _is_num(dT) or dT < 1 or dT > 500:
        return {"error": "The temperature change must be a number from one to five hundred."}
    if not _is_num(lam) or lam < 0 or lam > 3000:
        return {"error": "The latent heat must be a number from zero to three thousand."}
    sens = _r5(m * cp * dT)
    lat = _r5(m * lam)
    total = _r5(sens + lat)
    perkg = _r5(total / m)
    return {"mass_kg": m, "specific_heat": cp, "delta_t_k": dT,
            "latent_heat": lam, "sensible_kj": sens, "latent_kj": lat,
            "total_energy_kj": total, "energy_per_kg": perkg}
def _inputs_phrase(inp):
    return f"a mass of {_fmt(inp.get('mass_kg'))} kilograms, a specific heat of {_fmt(inp.get('specific_heat'))} kilojoules per kilogram kelvin, a temperature change of {_fmt(inp.get('delta_t_k'))} kelvin, and a latent heat of {_fmt(inp.get('latent_heat'))} kilojoules per kilogram" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total energy is {_fmt(res['total_energy_kj'])} kilojoules." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sensible heat is the mass times the specific heat times the temperature change, which is {_fmt(res['sensible_kj'])} kilojoules." , f"The latent heat is the mass times the latent heat per kilogram, which is {_fmt(res['latent_kj'])} kilojoules." , f"The total energy is {_fmt(res['total_energy_kj'])} kilojoules, so the energy per kilogram is {_fmt(res['energy_per_kg'])}." ]
def alt_line(inp, res):
    return f"Check the total energy the other way: the sensible heat plus the latent heat is {_fmt(_r5(res['sensible_kj'] + res['latent_kj']))}, which is the total energy." 
def alt_agrees(inp, res):
    return abs(res["total_energy_kj"] - (res["sensible_kj"] + res["latent_kj"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sensible heat {_fmt(res['sensible_kj'])}", f"latent heat {_fmt(res['latent_kj'])}", f"total energy {_fmt(res['total_energy_kj'])}", f"energy per kilogram {_fmt(res['energy_per_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10001) / 10
        cp = rng.randrange(1, 101) / 10
        dT = rng.randrange(1, 501)
        lam = rng.randrange(0, 30001) / 10
        total = m * cp * dT + m * lam
        if total > 10000:
            over += 1
    return f'100 seeded balances: {over} need more than ten thousand kilojoules and {100 - over} need less.'

inputs = {'mass_kg': 10, 'specific_heat': 4.18, 'delta_t_k': 50, 'latent_heat': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

