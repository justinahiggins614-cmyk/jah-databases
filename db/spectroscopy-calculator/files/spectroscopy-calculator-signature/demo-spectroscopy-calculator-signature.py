"""Demo program for the Spectroscopy Calculator Database (spectroscopy-calculator-signature).
Run: python3 demo-spectroscopy-calculator-signature.py
The calculator computes from the numbers given.
"""
# spectroscopy-calculator-signature record 1: What A Spectroscopy Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


C_LIGHT = 299792458.0
HC_EV_NM = 1239.84193
EV_TO_KJ_PER_MOL = 96.48533212

def calc_compute(inp):
    lam = inp.get("wavelength_nm")
    if not _is_num(lam) or lam < 0:
        return {"error": "The wavelength must be a number zero or larger."}
    if lam == 0:
        return {"wavelength_nm": 0, "frequency_thz": None, "energy_ev": None,
                "wavenumber_per_cm": None, "energy_kj_per_mol": None}
    freq = C_LIGHT / (lam * 1e-9) / 1e12
    ev = HC_EV_NM / lam
    wn = 1e7 / lam
    kjmol = ev * EV_TO_KJ_PER_MOL
    return {"wavelength_nm": lam, "frequency_thz": _r5(freq),
            "energy_ev": _r5(ev), "wavenumber_per_cm": _r5(wn),
            "energy_kj_per_mol": _r5(kjmol)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["frequency_thz"] is None:
        return ("A wavelength of 0 nm has no light to measure: " +
                ", ".join(segments(res)) + ".")
    return ("Light of wavelength " + _fmt(res["wavelength_nm"]) + " nm gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["frequency_thz"] is None:
        return "A wavelength of zero has no photon energy: there is no wave to measure."
    return ("The photon energy is the constant over the wavelength: the constant "
            "over " + _fmt(res["wavelength_nm"]) + " nm is " +
            _fmt(res["energy_ev"]) + " electron volts.")

def reject_line(inp, res):
    return (f"Light of wavelength {_fmt(inp.get('wavelength_nm'))} nm "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Green light has a wavelength of 500 nm.",
            "The frequency is the speed of light over the wavelength, which is 599.58492 terahertz.",
            "The photon energy is the constant over 500 nm, which is 2.47968 electron volts.",
            "The wavenumber is ten million over 500, which is 20000 per centimetre."]

def alt_line(inp, res):
    return ("The frequency times the wavelength is " +
            _fmt(res["frequency_thz"] * res["wavelength_nm"]) +
            " terahertz nanometres, the speed of light in those units.")

def alt_agrees(inp, res):
    return abs(res["frequency_thz"] * res["wavelength_nm"] - 299792.458) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"frequency {_fmt(res['frequency_thz'])} THz",
            f"energy {_fmt(res['energy_ev'])} eV",
            f"wavenumber {_fmt(res['wavenumber_per_cm'])} per cm",
            f"energy per mole {_fmt(res['energy_kj_per_mol'])} kJ per mol"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.uniform(100.0, 2000.0)
        if 1239.84193 / lam > 2.0:
            over += 1
    return f"100 seeded wavelengths: {over} with a photon energy over 2 and {100 - over} at or under it."

inputs = {'wavelength_nm': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

