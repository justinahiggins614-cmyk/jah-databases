"""Demo program for the Bioelectronic Systems Calculator Database (bioelectronic-systems-calculator-signature).
Run: python3 demo-bioelectronic-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# bioelectronic-systems-calculator-signature record 1: What A Bioelectronic Systems Calculator Is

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
    z = inp.get("impedance")
    I = inp.get("current")
    f = inp.get("frequency")
    A = inp.get("area")
    if not _is_num(z) or z <= 0 or z > 1000:
        return {"error": "The impedance must be a number greater than zero and no more than one thousand."}
    if not _is_num(I) or I <= 0 or I > 10000:
        return {"error": "The current must be a number greater than zero and no more than ten thousand."}
    if not _is_num(f) or f <= 0 or f > 100000:
        return {"error": "The frequency must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(A) or A <= 0 or A > 100:
        return {"error": "The area must be a number greater than zero and no more than one hundred."}
    V = _r5(I * z)
    P = _r5(V * I)
    Q = _r5(I / f)
    dens = _r5(I / A)
    return {"impedance": z, "current": I, "frequency": f, "area": A,
            "voltage_mv": V, "power_nw": P,
            "charge_uc": Q, "density": dens}
def _inputs_phrase(inp):
    return f"a contact with an impedance of {_fmt(inp.get('impedance'))} kilo-ohms, a current of {_fmt(inp.get('current'))} microamps, a frequency of {_fmt(inp.get('frequency'))} hertz, and an area of {_fmt(inp.get('area'))} square millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The voltage is {_fmt(inp.get('current'))} times {_fmt(inp.get('impedance'))}, which is {_fmt(res['voltage_mv'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The voltage is {_fmt(inp.get('current'))} times {_fmt(inp.get('impedance'))}, which is {_fmt(res['voltage_mv'])}." , f"The power is {_fmt(res['voltage_mv'])} times {_fmt(inp.get('current'))}, which is {_fmt(res['power_nw'])}." , f"The charge is {_fmt(inp.get('current'))} over {_fmt(inp.get('frequency'))}, which is {_fmt(res['charge_uc'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the current over the area is {_fmt(_r5(res['current'] / res['area']))}, which is the density." 
def alt_agrees(inp, res):
    return abs(res["density"] - res["current"] / res["area"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"voltage {_fmt(res['voltage_mv'])}", f"power {_fmt(res['power_nw'])}", f"charge {_fmt(res['charge_uc'])}", f"density {_fmt(res['density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        I = rng.randrange(10, 1000001) / 100
        z = rng.randrange(10, 100001) / 100
        if I * z > 10000:
            over += 1
    return f'100 seeded contacts: {over} with a voltage over ten thousand and {100 - over} at or under it.'

inputs = {'impedance': 10, 'current': 100, 'frequency': 1000, 'area': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

