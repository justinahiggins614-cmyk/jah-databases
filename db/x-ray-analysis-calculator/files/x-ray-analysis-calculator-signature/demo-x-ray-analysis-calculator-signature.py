"""Demo program for the X-Ray Analysis Calculator Database (x-ray-analysis-calculator-signature).
Run: python3 demo-x-ray-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# x-ray-analysis-calculator-signature record 1: What An X-Ray Analysis Calculator Is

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
    lam = inp.get("wavelength_nm")
    t = inp.get("thickness_mm")
    mu = inp.get("attenuation_per_mm")
    if not _is_num(lam) or lam <= 0:
        return {"error": "The wavelength must be a number greater than zero."}
    if not _is_num(t) or t < 0:
        return {"error": "The thickness must be a number that is not negative."}
    if not _is_num(mu) or mu <= 0:
        return {"error": "The attenuation must be a number greater than zero."}
    energy = _r5(1.2398 / lam)
    transmission = _r5(math.exp(-mu * t))
    return {"wavelength_nm": lam, "thickness_mm": t, "attenuation_per_mm": mu,
            "energy_kev": energy, "transmission": transmission,
            "absorbed_fraction": _r5(1 - transmission),
            "half_thickness_mm": _r5(math.log(2) / mu)}

def _inputs_phrase(inp):
    return (f"A wavelength of {_fmt(inp.get('wavelength_nm'))} nanometres through "
            f"{_fmt(inp.get('thickness_mm'))} millimetres at {_fmt(inp.get('attenuation_per_mm'))} per millimetre")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The energy is the constant over the wavelength, "
            f"which is {_fmt(res['energy_kev'])} kiloelectronvolts.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The energy is the constant over {_fmt(inp.get('wavelength_nm'))}, which is {_fmt(res['energy_kev'])} kiloelectronvolts.",
            f"The transmission is the exponential of minus {_fmt(inp.get('attenuation_per_mm'))} times {_fmt(inp.get('thickness_mm'))}, which is {_fmt(res['transmission'])}.",
            f"The absorbed fraction is one minus {_fmt(res['transmission'])}, which is {_fmt(res['absorbed_fraction'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the transmission plus the absorbed fraction is "
            f"{_fmt(res['transmission'])} plus {_fmt(res['absorbed_fraction'])}, which is "
            f"{_fmt(_r5(res['transmission'] + res['absorbed_fraction']))}, the whole beam.")

def alt_agrees(inp, res):
    return _r5(res["transmission"] + res["absorbed_fraction"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"energy {_fmt(res['energy_kev'])} kiloelectronvolts",
            f"transmission {_fmt(res['transmission'])}",
            f"absorbed fraction {_fmt(res['absorbed_fraction'])}",
            f"half thickness {_fmt(res['half_thickness_mm'])} millimetres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.randrange(1, 21) / 100
        if 1.2398 / lam > 20:
            over += 1
    return f"100 seeded x-ray cases: {over} with an energy above twenty kiloelectronvolts and {100 - over} at or under it."

inputs = {'wavelength_nm': 0.1, 'thickness_mm': 2, 'attenuation_per_mm': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

