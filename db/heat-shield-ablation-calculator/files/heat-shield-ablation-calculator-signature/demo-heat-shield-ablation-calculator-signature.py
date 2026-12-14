"""Demo program for the Heat Shield Ablation Calculator Database (heat-shield-ablation-calculator-signature).
Run: python3 demo-heat-shield-ablation-calculator-signature.py
The calculator computes from the numbers given.
"""
# heat-shield-ablation-calculator-signature record 1: What A Heat Shield Ablation Calculator Is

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
    heat_flux_wcm2 = inp.get("heat_flux_wcm2")
    time_s = inp.get("time_s")
    enthalpy_mjkg = inp.get("enthalpy_mjkg")
    thickness_mm = inp.get("thickness_mm")
    if not _is_num(heat_flux_wcm2) or heat_flux_wcm2 < 10 or heat_flux_wcm2 > 10000:
        return {"error": "The heat flux must be a number from ten to ten thousand."}
    if not _is_num(time_s) or time_s < 1 or time_s > 10000:
        return {"error": "The time must be a number from one to ten thousand."}
    if not _is_num(enthalpy_mjkg) or enthalpy_mjkg < 1 or enthalpy_mjkg > 100:
        return {"error": "The effective enthalpy must be a number from one to one hundred."}
    if not _is_num(thickness_mm) or thickness_mm < 1 or thickness_mm > 1000:
        return {"error": "The thickness must be a number from one to one thousand."}
    mass_loss_kgm2 = _r5(heat_flux_wcm2 * 10000 * time_s / (enthalpy_mjkg * 1000000))
    recession_mm = _r5(mass_loss_kgm2 / 1500 * 1000)
    remaining_mm = _r5(thickness_mm - recession_mm)
    survival_margin = _r5(remaining_mm / recession_mm)
    return {"heat_flux_wcm2": heat_flux_wcm2, "time_s": time_s, "enthalpy_mjkg": enthalpy_mjkg, "thickness_mm": thickness_mm, "mass_loss_kgm2": mass_loss_kgm2, "recession_mm": recession_mm, "remaining_mm": remaining_mm, "survival_margin": survival_margin}
def _inputs_phrase(inp):
    return f"a heat shield ablation calculator with heat flux {_fmt(inp.get('heat_flux_wcm2'))} watts per square centimetre, time {_fmt(inp.get('time_s'))} seconds, effective enthalpy {_fmt(inp.get('enthalpy_mjkg'))} megajoules per kilogram and thickness {_fmt(inp.get('thickness_mm'))} millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From heat flux {_fmt(inp.get('heat_flux_wcm2'))} watts per square centimetre, time {_fmt(inp.get('time_s'))} seconds, effective enthalpy {_fmt(inp.get('enthalpy_mjkg'))} megajoules per kilogram and thickness {_fmt(inp.get('thickness_mm'))} millimetres, the recession depth is {_fmt(res['recession_mm'])} millimetres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Mass loss is the heat flux times the time over the effective enthalpy, which is {_fmt(res['mass_loss_kgm2'])} kilograms per square metre." , f"Recession depth is the mass loss over the density, in millimetres, which is {_fmt(res['recession_mm'])} millimetres." , f"Remaining thickness is the starting thickness less the recession, which is {_fmt(res['remaining_mm'])} millimetres." ]
def alt_line(inp, res):
    return f"Check the recession depth the other way: the mass loss over the density, in millimetres, which is {_fmt(res['mass_loss_kgm2'] / 1500 * 1000)}." 
def alt_agrees(inp, res):
    return abs(res["recession_mm"] - (res['mass_loss_kgm2'] / 1500 * 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mass loss {_fmt(res['mass_loss_kgm2'])}", f"recession depth {_fmt(res['recession_mm'])}", f"remaining thickness {_fmt(res['remaining_mm'])}", f"survival margin {_fmt(res['survival_margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 10001) / 1
        if s > 1000:
            over += 1
    return f'100 seeded heat shield ablation calculators: {over} above 1000 and {100 - over} at or under it.'

inputs = {'heat_flux_wcm2': 1000, 'time_s': 100, 'enthalpy_mjkg': 10, 'thickness_mm': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

