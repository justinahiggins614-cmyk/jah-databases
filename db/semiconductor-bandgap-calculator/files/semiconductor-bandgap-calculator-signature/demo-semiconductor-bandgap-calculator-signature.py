"""Demo program for the Semiconductor Bandgap Calculator Database (semiconductor-bandgap-calculator-signature).
Run: python3 demo-semiconductor-bandgap-calculator-signature.py
The calculator computes from the numbers given.
"""
# semiconductor-bandgap-calculator-signature record 1: What A Semiconductor Bandgap Calculator Is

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
    bandgap = inp.get("bandgap")
    if not _is_num(bandgap) or bandgap < 0.1 or bandgap > 10:
        return {"error": "The bandgap must be a number from one tenth to ten."}
    temp_k = inp.get("temp_k")
    if not _is_whole(temp_k) or temp_k < 1 or temp_k > 1000:
        return {"error": "The temperature must be a whole number from one to one thousand."}
    wavelength_nm = inp.get("wavelength_nm")
    if not _is_whole(wavelength_nm) or wavelength_nm < 100 or wavelength_nm > 2000:
        return {"error": "The wavelength must be a whole number from one hundred to two thousand."}
    cutoff = _r5(1240 / bandgap)
    thermal = _r5(0.00008617 * temp_k)
    ratio = _r5(bandgap / thermal)
    transmission = _r5(wavelength_nm / cutoff)
    return {"bandgap": bandgap, "temp_k": int(temp_k), "wavelength_nm": int(wavelength_nm), "cutoff": cutoff, "thermal": thermal, "ratio": ratio, "transmission": transmission}
def _inputs_phrase(inp):
    return f"a semiconductor bandgap calculator with bandgap {_fmt(inp.get('bandgap'))} electronvolts, temperature {_fmt(inp.get('temp_k'))} kelvin and wavelength {_fmt(inp.get('wavelength_nm'))} nanometres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cutoff wavelength is one thousand two hundred forty over the bandgap, which is {_fmt(res['cutoff'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cutoff wavelength is one thousand two hundred forty over the bandgap, which is {_fmt(res['cutoff'])}.", f"The thermal energy is eight point six one seven hundred-thousandths times the temperature, which is {_fmt(res['thermal'])}.", f"The bandgap ratio is the bandgap over the thermal energy, which is {_fmt(res['ratio'])}."]
def alt_line(inp, res):
    return f"Check the transmission the other way: the wavelength over the cutoff wavelength, which is {_fmt(_r5(res['wavelength_nm'] / res['cutoff']))}."
def alt_agrees(inp, res):
    return abs(res['transmission'] - (_r5(res['wavelength_nm'] / res['cutoff']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cutoff wavelength {_fmt(res['cutoff'])}", f"thermal energy {_fmt(res['thermal'])}", f"bandgap ratio {_fmt(res['ratio'])}", f"transmission {_fmt(res['transmission'])}"]
def seeded_hundred():
    rng = random.Random(1381)
    over = 0
    for _ in range(100):
        bandgap = rng.randrange(10, 1001) / 100
        temp_k = rng.randrange(1, 1001)
        wavelength_nm = rng.randrange(100, 2001)
        s = calc_compute({'bandgap': bandgap, 'temp_k': temp_k, 'wavelength_nm': wavelength_nm})
        if s['cutoff'] > 500:
            over += 1
    return f'100 seeded semiconductor bandgap calculators: {over} with cutoff wavelength over five hundred and {100 - over} at or under it.'

inputs = {'bandgap': 1.1, 'temp_k': 300, 'wavelength_nm': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

