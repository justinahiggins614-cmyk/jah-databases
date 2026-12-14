"""Demo program for the Quantum Optics Calculator Database (quantum-optics-calculator-signature).
Run: python3 demo-quantum-optics-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantum-optics-calculator-signature record 1: What A Quantum Optics Calculator Is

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
    wavelength_nm = inp.get("wavelength_nm")
    photons = inp.get("photons")
    power_uw = inp.get("power_uw")
    if not _is_num(wavelength_nm) or wavelength_nm < 200 or wavelength_nm > 2000:
        return {"error": "The wavelength must be a number from two hundred to two thousand."}
    if not _is_whole(photons) or photons < 1 or photons > 1000000:
        return {"error": "The photons must be a whole number from one to one million."}
    if not _is_num(power_uw) or power_uw < 0.1 or power_uw > 1000:
        return {"error": "The power must be a number from one tenth to one thousand."}
    photon_energy_ev = _r5(1240 / wavelength_nm)
    energy_aj = _r5(photons * photon_energy_ev * 0.1602)
    shot_noise = _r5(math.sqrt(photons))
    photon_rate_billions = _r5(power_uw / 1000000 / (photon_energy_ev * 0.0000000000000000001602) / 1000000000)
    return {"wavelength_nm": wavelength_nm, "photons": int(photons), "power_uw": power_uw, "photon_energy_ev": photon_energy_ev, "energy_aj": energy_aj, "shot_noise": shot_noise, "photon_rate_billions": photon_rate_billions}
def _inputs_phrase(inp):
    return f"A quantum optics calculator with wavelength {_fmt(inp.get('wavelength_nm'))} nanometres, photons {_fmt(inp.get('photons'))}, power {_fmt(inp.get('power_uw'))} microwatts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The photon energy is one thousand two hundred and forty over {_fmt(inp.get('wavelength_nm'))}, which is {_fmt(res['photon_energy_ev'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The photon energy is one thousand two hundred and forty over {_fmt(inp.get('wavelength_nm'))}, which is {_fmt(res['photon_energy_ev'])}.", f"The total energy is {_fmt(inp.get('photons'))} times {_fmt(res['photon_energy_ev'])} times nought point one six nought two, which is {_fmt(res['energy_aj'])}.", f"The shot noise is the square root of {_fmt(inp.get('photons'))}, which is {_fmt(res['shot_noise'])}."]
def alt_line(inp, res):
    return f"Check the photon energy the other way: one thousand two hundred and forty over the wavelength is {_fmt(_r5(1240 / res['wavelength_nm']))}, which is the photon energy."
def alt_agrees(inp, res):
    return abs(res['photon_energy_ev'] - (1240 / res['wavelength_nm'])) <= 0.00001 * max(1, abs(res['photon_energy_ev']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"photon energy {_fmt(res['photon_energy_ev'])}", f"total energy {_fmt(res['energy_aj'])}", f"shot noise {_fmt(res['shot_noise'])}", f"photon rate {_fmt(res['photon_rate_billions'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"wavelength_nm": rng.randrange(20000, 200001) / 100, "photons": rng.randrange(1, 1000001), "power_uw": rng.randrange(10, 100001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['photon_energy_ev'] > 2:
            over += 1
    return f'100 seeded quantum optics calculators: {over} with photon energy over 2 and {100 - over} at or under it.'

inputs = {'wavelength_nm': 500, 'photons': 1000, 'power_uw': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

