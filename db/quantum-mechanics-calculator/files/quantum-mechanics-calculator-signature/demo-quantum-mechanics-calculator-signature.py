"""Demo program for the Quantum Mechanics Calculator Database (quantum-mechanics-calculator-signature).
Run: python3 demo-quantum-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-mechanics-calculator-signature record 1: What A Quantum Mechanics Calculator Is

import math, re, random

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
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _close(a, b):
    return abs(a - b) <= 0.0001 * max(1.0, abs(b))


G_CONST = 6.67430e-11
C_LIGHT = 299792458
M_EARTH = 5.972e24
M_SUN = 1.98847e30
GM_EARTH = G_CONST * M_EARTH
H_PLANCK = 6.62607015e-34
H_BAR = 1.054571817e-34
M_ELECTRON = 9.1093837015e-31
E_CHARGE = 1.602176634e-19


def calc_compute(inp):
    me = inp.get("mass_e")
    v = inp.get("v")
    L = inp.get("L_nm")
    n = inp.get("n")
    if not _is_num(me) or me <= 0:
        return {"error": "The mass must be a number greater than zero, in electron masses."}
    if not _is_num(v) or v < 0:
        return {"error": "The velocity must be a number zero or larger."}
    if not _is_num(L) or L <= 0:
        return {"error": "The box length must be a number greater than zero, in nanometres."}
    if not _is_num(n) or n < 1 or n != int(n):
        return {"error": "The level must be a whole number one or larger."}
    m = me * M_ELECTRON
    lam = None
    if v > 0:
        lam = _r5(H_PLANCK / (m * v) * 1e9)
    ebox = _r5(n * n * H_PLANCK * H_PLANCK / (8.0 * m * (L * 1e-9) ** 2) / E_CHARGE)
    dp = _r5(H_BAR / (2.0 * L * 1e-9) / 1e-25)
    eph = None
    if lam is not None:
        eph = _r5(H_PLANCK * C_LIGHT / (lam * 1e-9) / E_CHARGE)
    return {"mass_e": me, "v": v, "L_nm": L, "n": n, "wavelength_nm": lam,
            "energy_level_eV": ebox, "momentum_uncertainty": dp,
            "photon_energy_eV": eph}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"An electron mass of {_fmt(res['mass_e'])} moving at {_fmt(res['v'])} "
            f"with a box of {_fmt(res['L_nm'])} nanometres at level {_fmt(res['n'])} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["wavelength_nm"] is None:
        return ("At rest the wavelength is not defined; the energy level is the level "
                "squared times the Planck constant squared over eight times the mass "
                "times the box length squared.")
    return ("The wavelength is the Planck constant over the mass times the velocity; "
            "the energy level is the level squared times the Planck constant squared "
            "over eight times the mass times the box length squared.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('mass_e'))} electron masses with velocity "
            f"{_fmt(inp.get('v'))}, box {_fmt(inp.get('L_nm'))} nanometres, and level "
            f"{_fmt(inp.get('n'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return [f"The wavelength is the Planck constant over the mass times the velocity, which is {_fmt(res['wavelength_nm'])} nanometres.",
            f"The energy level is the level squared times the Planck constant squared over eight times the mass times the box length squared, which is {_fmt(res['energy_level_eV'])} electronvolts.",
            f"The momentum uncertainty is the reduced Planck constant over twice the box length, which is {_fmt(res['momentum_uncertainty'])} in units of ten to the minus twenty-fifth kilogram metres per second."]

def alt_line(inp, res):
    return (f"Check by the photon: the Planck constant times the speed of light over "
            f"the wavelength is {_fmt(res['photon_energy_eV'])} electronvolts.")

def alt_agrees(inp, res):
    if res["wavelength_nm"] is None:
        return res["photon_energy_eV"] is None
    return _r5(H_PLANCK * C_LIGHT / (res["wavelength_nm"] * 1e-9) / E_CHARGE) == _r5(res["photon_energy_eV"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    w = ("wavelength not defined" if res["wavelength_nm"] is None
         else f"wavelength {_fmt(res['wavelength_nm'])} nanometres")
    e = ("photon energy not defined" if res["photon_energy_eV"] is None
         else f"photon energy {_fmt(res['photon_energy_eV'])} electronvolts")
    return [w, f"energy level {_fmt(res['energy_level_eV'])} electronvolts",
            f"momentum uncertainty {_fmt(res['momentum_uncertainty'])}", e]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 6)
        L = rng.randrange(1, 6)
        e = n * n * H_PLANCK * H_PLANCK / (8.0 * M_ELECTRON * (L * 1e-9) ** 2) / E_CHARGE
        if e > 1:
            over += 1
    return f"100 seeded boxes: {over} with an energy level over 1 electronvolt and {100 - over} at or under it."

inputs = {'mass_e': 1, 'v': 1000000, 'L_nm': 1, 'n': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

