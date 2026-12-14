"""Demo program for the Photochemical Reaction Calculator Database (photochemical-reaction-calculator-signature).
Run: python3 demo-photochemical-reaction-calculator-signature.py
The calculator computes from the numbers given.
"""
# photochemical-reaction-calculator-signature record 1: What A Photochemical Reaction Calculator Is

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
    lam = inp.get("wavelength_nm")
    P = inp.get("power_w")
    t = inp.get("time_s")
    moles = inp.get("moles_product")
    if not _is_num(lam) or lam < 100 or lam > 1000:
        return {"error": "The wavelength must be a number from one hundred to one thousand."}
    if not _is_num(P) or P < 0.1 or P > 1000:
        return {"error": "The power must be a number from one tenth to one thousand."}
    if not _is_num(t) or t < 100 or t > 100000:
        return {"error": "The time must be a number from one hundred to one hundred thousand."}
    if not _is_num(moles) or moles < 0.000001 or moles > 1:
        return {"error": "The moles of product must be a number from one millionth to one."}
    E = _r5(1239.84193 / lam)
    phot = _r5(P * t * lam * 1e-9 / (6.626e-34 * 2.998e8 * 6.022e23))
    phi = _r5(moles / phot)
    energy = _r5(P * t)
    return {"wavelength_nm": lam, "power_w": P, "time_s": t,
            "moles_product": moles, "photon_energy_ev": E,
            "photons_mol": phot, "quantum_yield": phi, "energy_in_j": energy}
def _inputs_phrase(inp):
    return f"a wavelength of {_fmt(inp.get('wavelength_nm'))} nanometers, a power of {_fmt(inp.get('power_w'))} watts, a time of {_fmt(inp.get('time_s'))} seconds, and {_fmt(inp.get('moles_product'))} moles of product" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The photon energy is {_fmt(res['photon_energy_ev'])} electron volts." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The photon energy is a constant over the wavelength, which is {_fmt(res['photon_energy_ev'])} electron volts." , f"The photons swallowed are {_fmt(res['photons_mol'])} moles." , f"The quantum yield is {_fmt(res['quantum_yield'])}, and the energy in is {_fmt(res['energy_in_j'])} joules." ]
def alt_line(inp, res):
    return f"Check the energy in the other way: the power times the time is {_fmt(_r5(inp.get('power_w') * inp.get('time_s')))}, which is the energy in." 
def alt_agrees(inp, res):
    return abs(res["energy_in_j"] - inp.get("power_w") * inp.get("time_s")) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"photon energy {_fmt(res['photon_energy_ev'])}", f"photons {_fmt(res['photons_mol'])}", f"quantum yield {_fmt(res['quantum_yield'])}", f"energy in {_fmt(res['energy_in_j'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.randrange(100, 1001)
        P = rng.randrange(1, 1000001) / 1000
        t = rng.randrange(1, 100001)
        moles = rng.randrange(1, 1000001) / 1000000
        phot = P * t * lam * 1e-9 / (6.626e-34 * 2.998e8 * 6.022e23)
        if moles / phot < 1:
            over += 1
    return f'100 seeded photochemical reactions: {over} have a quantum yield below one and {100 - over} do not.'

inputs = {'wavelength_nm': 500, 'power_w': 1, 'time_s': 200, 'moles_product': 5e-05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

