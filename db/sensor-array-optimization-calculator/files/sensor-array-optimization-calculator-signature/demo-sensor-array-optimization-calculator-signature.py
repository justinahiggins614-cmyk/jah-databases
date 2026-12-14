"""Demo program for the Sensor Array Optimization Calculator Database (sensor-array-optimization-calculator-signature).
Run: python3 demo-sensor-array-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensor-array-optimization-calculator-signature record 1: What A Sensor Array Optimization Calculator Is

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
    n = inp.get("sensors")
    d = inp.get("spacing")
    lam = inp.get("wavelength")
    if not _is_whole(n) or n < 2 or n > 100:
        return {"error": "The sensors must be a whole number from two to one hundred."}
    if not _is_num(d) or d <= 0 or d > 10:
        return {"error": "The spacing must be a number greater than zero and no more than ten."}
    if not _is_num(lam) or lam <= 0 or lam > 1:
        return {"error": "The wavelength must be a number greater than zero and no more than one."}
    aperture = _r5((n - 1) * d)
    beam = _r5(57.3 * lam / aperture)
    gain = _r5(10 * math.log10(n))
    res = _r5(lam / aperture)
    return {"sensors": int(n), "spacing": d, "wavelength": lam,
            "aperture": aperture, "beamwidth_deg": beam,
            "gain_db": gain, "resolution": res}
def _inputs_phrase(inp):
    return f"an array of {_fmt(inp.get('sensors'))} sensors spaced {_fmt(inp.get('spacing'))} metres apart for a wavelength of {_fmt(inp.get('wavelength'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The aperture is {_fmt(inp.get('sensors'))} minus one times {_fmt(inp.get('spacing'))}, which is {_fmt(res['aperture'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The aperture is {_fmt(inp.get('sensors'))} minus one times {_fmt(inp.get('spacing'))}, which is {_fmt(res['aperture'])}." , f"The beamwidth is fifty-seven point three times {_fmt(inp.get('wavelength'))} over {_fmt(res['aperture'])}, which is {_fmt(res['beamwidth_deg'])}." , f"The gain is ten times the log of {_fmt(inp.get('sensors'))}, which is {_fmt(res['gain_db'])}." ]
def alt_line(inp, res):
    return f"Check the resolution the other way: the wavelength over the aperture is {_fmt(_r5(res['wavelength'] / res['aperture']))}, which is the resolution." 
def alt_agrees(inp, res):
    return abs(res["resolution"] - res["wavelength"] / res["aperture"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"aperture {_fmt(res['aperture'])}", f"beamwidth {_fmt(res['beamwidth_deg'])}", f"gain {_fmt(res['gain_db'])}", f"resolution {_fmt(res['resolution'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 101)
        d = rng.randrange(1, 1001) / 100
        if (n - 1) * d > 10:
            over += 1
    return f'100 seeded arrays: {over} with an aperture over ten and {100 - over} at or under it.'

inputs = {'sensors': 8, 'spacing': 0.5, 'wavelength': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

