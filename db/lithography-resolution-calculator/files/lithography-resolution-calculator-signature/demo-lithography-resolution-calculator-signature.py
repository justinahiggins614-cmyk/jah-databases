"""Demo program for the Lithography Resolution Calculator Database (lithography-resolution-calculator-signature).
Run: python3 demo-lithography-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# lithography-resolution-calculator-signature record 1: What A Lithography Resolution Calculator Is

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
    na = inp.get("numerical_aperture")
    k1 = inp.get("k1")
    k2 = inp.get("k2")
    if not _is_num(lam) or lam < 100 or lam > 1000:
        return {"error": "The wavelength must be a number from one hundred to one thousand."}
    if not _is_num(na) or na < 0.1 or na > 2:
        return {"error": "The numerical aperture must be a number from one tenth to two."}
    if not _is_num(k1) or k1 < 0.1 or k1 > 1:
        return {"error": "K one must be a number from one tenth to one."}
    if not _is_num(k2) or k2 < 0.1 or k2 > 1:
        return {"error": "K two must be a number from one tenth to one."}
    res = _r5(k1 * lam / na)
    dof = _r5(k2 * lam / (na * na))
    return {"wavelength_nm": lam, "numerical_aperture": na, "k1": k1, "k2": k2,
            "resolution_nm": res, "depth_of_focus_nm": dof}
def _inputs_phrase(inp):
    return f"a lens with {_fmt(inp.get('wavelength_nm'))} nanometre light, aperture {_fmt(inp.get('numerical_aperture'))}, k one {_fmt(inp.get('k1'))}, and k two {_fmt(inp.get('k2'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The resolution is k one times the wavelength over the numerical aperture, which is {_fmt(res['resolution_nm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The resolution is k one {_fmt(inp.get('k1'))} times the wavelength {_fmt(inp.get('wavelength_nm'))} over the numerical aperture {_fmt(inp.get('numerical_aperture'))}, which is {_fmt(res['resolution_nm'])}." , f"The depth of focus is k two {_fmt(inp.get('k2'))} times the wavelength {_fmt(inp.get('wavelength_nm'))} over the numerical aperture {_fmt(inp.get('numerical_aperture'))} squared, which is {_fmt(res['depth_of_focus_nm'])}." ]
def alt_line(inp, res):
    return f"Check the depth of focus the other way: the depth of focus times the aperture squared over k two is {_fmt(_r5(res['depth_of_focus_nm'] * res['numerical_aperture'] * res['numerical_aperture'] / res['k2']))}, which is the wavelength." 
def alt_agrees(inp, res):
    return abs(res["wavelength_nm"] - _r5(res["depth_of_focus_nm"] * res["numerical_aperture"] * res["numerical_aperture"] / res["k2"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"resolution {_fmt(res['resolution_nm'])}", f"depth of focus {_fmt(res['depth_of_focus_nm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    under = 0
    for _ in range(100):
        lam = rng.randrange(10000, 100001) / 100
        na = rng.randrange(10, 201) / 100
        k1 = rng.randrange(10, 101) / 100
        k2 = rng.randrange(10, 101) / 100
        res = _r5(k1 * lam / na)
        if res < 50:
            under += 1
    return f'100 seeded samples: {under} under fifty nanometres resolution and {100 - under} at or over fifty.'

inputs = {'wavelength_nm': 200, 'numerical_aperture': 0.9, 'k1': 0.3, 'k2': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

