"""Demo program for the Electroanalytical Chemistry Calculator Database (electroanalytical-chemistry-calculator-signature).
Run: python3 demo-electroanalytical-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# electroanalytical-chemistry-calculator-signature record 1: What An Electroanalytical Chemistry Calculator Is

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
    i = inp.get("current_ua")
    t = inp.get("time_s")
    n = inp.get("electrons")
    cc = inp.get("concentration_mm")
    if not _is_num(i) or i < 0 or i > 1000000:
        return {"error": "The current must be a number from zero to one million."}
    if not _is_num(t) or t < 0 or t > 1000000:
        return {"error": "The time must be a number from zero to one million."}
    if not _is_whole(n) or n < 1 or n > 10:
        return {"error": "The electrons must be a whole number from one to ten."}
    if not _is_num(cc) or cc < 0 or cc > 1000000:
        return {"error": "The concentration must be a number from zero to one million."}
    charge = _r5(i * t / 1000000)
    moles = _r5(charge / (n * 96485))
    cpe = _r5(charge / n)
    cpc = _r5(i / cc) if cc != 0 else 0.0
    return {"current_ua": i, "time_s": t,
            "electrons": int(n), "concentration_mm": cc,
            "charge_c": charge, "moles": moles,
            "charge_per_electron": cpe, "current_per_concentration": cpc}
def _inputs_phrase(inp):
    return f"an electroanalytical chemistry of current {_fmt(inp.get('current_ua'))} microamperes over {_fmt(inp.get('time_s'))} seconds with {_fmt(inp.get('electrons'))} electrons at concentration {_fmt(inp.get('concentration_mm'))} millimolar" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The charge is {_fmt(inp.get('current_ua'))} times {_fmt(inp.get('time_s'))} over one million, which is {_fmt(res['charge_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The charge is {_fmt(inp.get('current_ua'))} times {_fmt(inp.get('time_s'))} over one million, which is {_fmt(res['charge_c'])}." , f"The moles are {_fmt(res['charge_c'])} over {_fmt(inp.get('electrons'))} times ninety-six thousand four hundred and eighty-five, which is {_fmt(res['moles'])}." , f"The charge per electron is {_fmt(res['charge_c'])} over {_fmt(inp.get('electrons'))}, which is {_fmt(res['charge_per_electron'])}." ]
def alt_line(inp, res):
    return f"Check the charge the other way: the charge per electron times the electrons is {_fmt(_r5(res['charge_per_electron'] * res['electrons']))}, which is the charge." 
def alt_agrees(inp, res):
    return abs(_r5(res["charge_per_electron"] * res["electrons"]) - res["charge_c"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"charge {_fmt(res['charge_c'])}", f"moles {_fmt(res['moles'])}", f"charge per electron {_fmt(res['charge_per_electron'])}", f"current per concentration {_fmt(res['current_per_concentration'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        i = rng.randrange(0, 100000001) / 100
        t = rng.randrange(0, 100000001) / 100
        if i * t / 1000000 > 100:
            over += 1
    return f'100 seeded readings: {over} with a charge over one hundred and {100 - over} at or under it.'

inputs = {'current_ua': 100000, 'time_s': 3600, 'electrons': 2, 'concentration_mm': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

