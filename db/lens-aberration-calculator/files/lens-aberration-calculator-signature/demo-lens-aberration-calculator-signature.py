"""Demo program for the Lens Aberration Calculator Database (lens-aberration-calculator-signature).
Run: python3 demo-lens-aberration-calculator-signature.py
The calculator computes from the numbers given.
"""
# lens-aberration-calculator-signature record 1: What A Lens Aberration Calculator Is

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
    F = inp.get("focal_length_mm")
    A = inp.get("aperture_mm")
    lam = inp.get("wavelength_nm")
    field = inp.get("field_deg")
    if not _is_num(F) or F < 1 or F > 1000:
        return {"error": "The focal length must be a number from one to one thousand."}
    if not _is_num(A) or A < 1 or A > 500:
        return {"error": "The aperture must be a number from one to five hundred."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_num(field) or field < 0 or field > 90:
        return {"error": "The field angle must be a number from zero to ninety."}
    fnum = _r5(F / A)
    airy = _r5(1.22 * lam * fnum / 1000)
    spherical = _r5(A ** 3 / F ** 2 * 10)
    coma = _r5(field * A / F * 10)
    return {"focal_length_mm": F, "aperture_mm": A, "wavelength_nm": lam, "field_deg": field,
            "f_number": fnum, "airy_disk_um": airy, "spherical_aberration": spherical,
            "coma": coma}
def _inputs_phrase(inp):
    return f"a lens of {_fmt(inp.get('focal_length_mm'))} focal length and {_fmt(inp.get('aperture_mm'))} aperture at {_fmt(inp.get('wavelength_nm'))} nanometres over a field of {_fmt(inp.get('field_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The f number is the focal length over the aperture, which is {_fmt(res['f_number'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The f number is {_fmt(inp.get('focal_length_mm'))} over {_fmt(inp.get('aperture_mm'))}, which is {_fmt(res['f_number'])}." , f"The Airy disk is one and twenty-two hundredths times {_fmt(inp.get('wavelength_nm'))} times {_fmt(res['f_number'])} over one thousand, which is {_fmt(res['airy_disk_um'])}." , f"The spherical aberration is {_fmt(inp.get('aperture_mm'))} cubed over {_fmt(inp.get('focal_length_mm'))} squared times ten, which is {_fmt(res['spherical_aberration'])}." ]
def alt_line(inp, res):
    return f"Check the coma the other way: the field times the aperture over the focal length times ten is {_fmt(_r5(inp.get('field_deg') * inp.get('aperture_mm') / inp.get('focal_length_mm') * 10))}, which is the coma." 
def alt_agrees(inp, res):
    return abs(res["coma"] - inp["field_deg"] * inp["aperture_mm"] / inp["focal_length_mm"] * 10) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"f number {_fmt(res['f_number'])}", f"Airy disk {_fmt(res['airy_disk_um'])}", f"spherical aberration {_fmt(res['spherical_aberration'])}", f"coma {_fmt(res['coma'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        F = rng.randrange(1, 1001)
        A = rng.randrange(1, 501)
        if A ** 3 / F ** 2 * 10 > 100:
            over += 1
    return f'100 seeded lenses: {over} with spherical aberration over one hundred and {100 - over} at or under it.'

inputs = {'focal_length_mm': 50, 'aperture_mm': 25, 'wavelength_nm': 550, 'field_deg': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

