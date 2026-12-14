"""Demo program for the Nonlinear Optics Calculator Database (nonlinear-optics-calculator-signature).
Run: python3 demo-nonlinear-optics-calculator-signature.py
The calculator computes from the numbers given.
"""
# nonlinear-optics-calculator-signature record 1: What A Nonlinear Optics Calculator Is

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
    P = inp.get("power_w")
    deff = inp.get("deff_pm_v")
    L = inp.get("length_mm")
    lam = inp.get("wavelength_nm")
    waist = inp.get("waist_um")
    if not _is_num(P) or P < 0 or P > 10000:
        return {"error": "The power must be a number from zero to ten thousand."}
    if not _is_num(deff) or deff < 0 or deff > 100:
        return {"error": "The nonlinear coefficient must be a number from zero to one hundred."}
    if not _is_num(L) or L < 0 or L > 100:
        return {"error": "The crystal length must be a number from zero to one hundred."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_num(waist) or waist < 1 or waist > 1000:
        return {"error": "The waist must be a number from one to one thousand."}
    eff = _r5(min(100.0, (deff * L / 100) ** 2 * P * 0.1))
    shg = _r5(P * eff / 100)
    shg_lam = _r5(lam / 2)
    intensity = _r5(P / (math.pi * (waist / 10000) ** 2) / 1000)
    return {"power_w": P, "deff_pm_v": deff, "length_mm": L, "wavelength_nm": lam,
            "waist_um": waist, "efficiency_pct": eff, "shg_power_w": shg,
            "shg_wavelength_nm": shg_lam, "intensity_kw_cm2": intensity}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('power_w'))} watts through a crystal of {_fmt(inp.get('deff_pm_v'))} and {_fmt(inp.get('length_mm'))} millimetres at {_fmt(inp.get('wavelength_nm'))} nanometres with a waist of {_fmt(inp.get('waist_um'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The doubled light is the power times the efficiency over one hundred, which is {_fmt(res['shg_power_w'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The efficiency is {_fmt(inp.get('deff_pm_v'))} times {_fmt(inp.get('length_mm'))} over one hundred squared times {_fmt(inp.get('power_w'))} times one tenth, which is {_fmt(res['efficiency_pct'])}." , f"The doubled light is {_fmt(inp.get('power_w'))} times {_fmt(res['efficiency_pct'])} over one hundred, which is {_fmt(res['shg_power_w'])}." , f"The doubled wavelength is {_fmt(inp.get('wavelength_nm'))} over two, which is {_fmt(res['shg_wavelength_nm'])}." ]
def alt_line(inp, res):
    return f"Check the intensity the other way: the power over pi times the waist over ten thousand squared, over one thousand, is {_fmt(_r5(inp.get('power_w') / (math.pi * (inp.get('waist_um') / 10000) ** 2) / 1000))}, which is the intensity." 
def alt_agrees(inp, res):
    return abs(res["intensity_kw_cm2"] - inp["power_w"] / (math.pi * (inp["waist_um"] / 10000) ** 2) / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"efficiency {_fmt(res['efficiency_pct'])}", f"doubled light {_fmt(res['shg_power_w'])}", f"doubled wavelength {_fmt(res['shg_wavelength_nm'])}", f"intensity {_fmt(res['intensity_kw_cm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 1001) / 10
        L = rng.randrange(0, 1001) / 10
        P = rng.randrange(0, 100001) / 10
        if min(100.0, (d * L / 100) ** 2 * P * 0.1) > 10:
            over += 1
    return f'100 seeded crystals: {over} with efficiency over ten and {100 - over} at or under it.'

inputs = {'power_w': 10, 'deff_pm_v': 10, 'length_mm': 2, 'wavelength_nm': 1064, 'waist_um': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

