"""Demo program for the Interferometry Calculator Database (interferometry-calculator-signature).
Run: python3 demo-interferometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# interferometry-calculator-signature record 1: What An Interferometry Calculator Is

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
    fringes = inp.get("fringes")
    arm = inp.get("arm_m")
    n = inp.get("refractive_index")
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_whole(fringes) or fringes < 0 or fringes > 1000000:
        return {"error": "The fringes must be a whole number from zero to one million."}
    if not _is_num(arm) or arm < 0 or arm > 100:
        return {"error": "The arm length must be a number from zero to one hundred."}
    if not _is_num(n) or n < 0.5 or n > 3:
        return {"error": "The refractive index must be a number from one half to three."}
    disp_um = _r5(fringes * lam / 2 / 1000)
    disp_nm = _r5(fringes * lam / 2)
    opt = _r5(2 * arm * n)
    phase = _r5(4 * math.pi * n * arm / (lam * 0.000000001))
    return {"wavelength_nm": lam, "fringes": int(fringes), "arm_m": arm, "refractive_index": n,
            "displacement_um": disp_um, "displacement_nm": disp_nm, "optical_path_m": opt,
            "phase_rad": phase}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('fringes'))} fringes at {_fmt(inp.get('wavelength_nm'))} nanometres with an arm of {_fmt(inp.get('arm_m'))} and an index of {_fmt(inp.get('refractive_index'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The displacement in micrometres is the fringes times the wavelength over two over one thousand, which is {_fmt(res['displacement_um'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The displacement in micrometres is {_fmt(inp.get('fringes'))} times {_fmt(inp.get('wavelength_nm'))} over two over one thousand, which is {_fmt(res['displacement_um'])}." , f"The displacement in nanometres is {_fmt(inp.get('fringes'))} times {_fmt(inp.get('wavelength_nm'))} over two, which is {_fmt(res['displacement_nm'])}." , f"The optical path is twice {_fmt(inp.get('arm_m'))} times {_fmt(inp.get('refractive_index'))}, which is {_fmt(res['optical_path_m'])}." ]
def alt_line(inp, res):
    return f"Check the phase the other way: four pi times {_fmt(inp.get('refractive_index'))} times {_fmt(inp.get('arm_m'))} over the wavelength is {_fmt(_r5(4 * math.pi * inp.get('refractive_index') * inp.get('arm_m') / (inp.get('wavelength_nm') * 0.000000001)))}, which is the phase." 
def alt_agrees(inp, res):
    return abs(res["phase_rad"] - 4 * math.pi * inp["refractive_index"] * inp["arm_m"] / (inp["wavelength_nm"] * 0.000000001)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"displacement in micrometres {_fmt(res['displacement_um'])}", f"displacement in nanometres {_fmt(res['displacement_nm'])}", f"optical path {_fmt(res['optical_path_m'])}", f"phase {_fmt(res['phase_rad'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(0, 1000001)
        lam = rng.randrange(100, 10001)
        if f * lam / 2 > 1000000:
            over += 1
    return f'100 seeded interferometers: {over} with a displacement over one million and {100 - over} at or under it.'

inputs = {'wavelength_nm': 632.8, 'fringes': 1000, 'arm_m': 1, 'refractive_index': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

