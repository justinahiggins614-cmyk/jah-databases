"""Demo program for the Spectral Calibration Calculator Database (spectral-calibration-calculator-signature).
Run: python3 demo-spectral-calibration-calculator-signature.py
The calculator computes from the numbers given.
"""
# spectral-calibration-calculator-signature record 1: What A Spectral Calibration Calculator Is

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
    px = inp.get("pixel")
    sl = inp.get("slope")
    ic = inp.get("intercept")
    if not _is_num(px) or px < 0 or px > 4096:
        return {"error": "The pixel index must be a number from zero to four thousand and ninety-six."}
    if not _is_num(sl) or sl < 0 or sl > 10:
        return {"error": "The calibration slope must be a number from zero to ten."}
    if not _is_num(ic) or ic < 0 or ic > 2000:
        return {"error": "The calibration intercept must be a number from zero to two thousand."}
    wl = _r5(ic + sl * px)
    if wl == 0:
        return {"pixel": px, "slope": sl, "intercept": ic,
                "wavelength": 0, "wavenumber": 0, "energy": 0}
    wn = _r5(10000000 / wl)
    en = _r5(1240 / wl)
    return {"pixel": px, "slope": sl, "intercept": ic,
            "wavelength": wl, "wavenumber": wn, "energy": en}
def _inputs_phrase(inp):
    return f"a pixel index of {_fmt(inp.get('pixel'))}, a calibration slope of {_fmt(inp.get('slope'))}, and a calibration intercept of {_fmt(inp.get('intercept'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is the intercept plus the slope times the pixel index, which is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is the intercept plus the slope times the pixel index, which is {_fmt(res['wavelength'])}." , f"The wavenumber is ten million over the wavelength, which is {_fmt(res['wavenumber'])}." , f"The photon energy is one thousand two hundred and forty over the wavelength, which is {_fmt(res['energy'])}." ]
def alt_line(inp, res):
    return f"Check the photon energy the other way: one thousand two hundred and forty over the wavelength is {_fmt(_r5(1240 / res['wavelength']))}, which is the photon energy." 
def alt_agrees(inp, res):
    return abs(res["energy"] - _r5(1240 / res["wavelength"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}", f"wavenumber {_fmt(res['wavenumber'])}", f"photon energy {_fmt(res['energy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'pixel': 1024, 'slope': 0.5, 'intercept': 400}
    ref = calc_compute(tb)['wavelength']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'pixel': rng.randrange(0, 4097), 'slope': round(rng.uniform(0, 10), 2), 'intercept': round(rng.uniform(0, 2000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['wavelength'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a wavelength above the textbook set and {100 - over} give one at or below it.'

inputs = {'pixel': 1024, 'slope': 0.5, 'intercept': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

