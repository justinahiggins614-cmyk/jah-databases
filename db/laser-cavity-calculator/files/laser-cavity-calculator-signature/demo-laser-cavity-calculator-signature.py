"""Demo program for the Laser Cavity Calculator Database (laser-cavity-calculator-signature).
Run: python3 demo-laser-cavity-calculator-signature.py
The calculator computes from the numbers given.
"""
# laser-cavity-calculator-signature record 1: What A Laser Cavity Calculator Is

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
    L = inp.get("length_m")
    r1 = inp.get("mirror1")
    r2 = inp.get("mirror2")
    lam = inp.get("wavelength_nm")
    if not _is_num(L) or L < 0.1 or L > 10:
        return {"error": "The length must be a number from one tenth to ten."}
    if not _is_num(r1) or r1 < 0.01 or r1 > 0.99:
        return {"error": "The first mirror must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(r2) or r2 < 0.01 or r2 > 0.99:
        return {"error": "The second mirror must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    loss = _r5(1 - r1 * r2)
    fin = _r5(math.pi * math.sqrt(r1 * r2) / (1 - r1 * r2))
    fsr = _r5(299792458 / (2 * L) / 1000000000)
    freq = 299792458 / (lam * 0.000000001)
    Q = _r5(freq * fin / (fsr * 1000000000))
    return {"length_m": L, "mirror1": r1, "mirror2": r2, "wavelength_nm": lam,
            "loss": loss, "finesse": fin, "fsr_ghz": fsr, "quality_factor": Q}
def _inputs_phrase(inp):
    return f"a cavity {_fmt(inp.get('length_m'))} long with mirrors of {_fmt(inp.get('mirror1'))} and {_fmt(inp.get('mirror2'))} at {_fmt(inp.get('wavelength_nm'))} nanometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The loss is one minus the first mirror times the second, which is {_fmt(res['loss'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The loss is one minus {_fmt(inp.get('mirror1'))} times {_fmt(inp.get('mirror2'))}, which is {_fmt(res['loss'])}." , f"The finesse is pi times the root of {_fmt(inp.get('mirror1'))} times {_fmt(inp.get('mirror2'))}, over {_fmt(res['loss'])}, which is {_fmt(res['finesse'])}." , f"The free spectral range is the speed of light over twice {_fmt(inp.get('length_m'))}, in gigahertz, which is {_fmt(res['fsr_ghz'])}." ]
def alt_line(inp, res):
    return f"Check the quality the other way: the frequency times the finesse over the free spectral range is {_fmt(_r5((299792458 / (inp.get('wavelength_nm') * 0.000000001)) * res['finesse'] / (res['fsr_ghz'] * 1000000000)))}, which is the quality factor." 
def alt_agrees(inp, res):
    return abs(res["quality_factor"] - (299792458 / (inp["wavelength_nm"] * 0.000000001)) * res["finesse"] / (res["fsr_ghz"] * 1000000000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"loss {_fmt(res['loss'])}", f"finesse {_fmt(res['finesse'])}", f"free spectral range {_fmt(res['fsr_ghz'])}", f"quality factor {_fmt(res['quality_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r1 = rng.randrange(1, 100) / 100
        r2 = rng.randrange(1, 100) / 100
        if math.pi * math.sqrt(r1 * r2) / (1 - r1 * r2) > 10:
            over += 1
    return f'100 seeded cavities: {over} with a finesse over ten and {100 - over} at or under it.'

inputs = {'length_m': 0.5, 'mirror1': 0.49, 'mirror2': 0.49, 'wavelength_nm': 1064}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

