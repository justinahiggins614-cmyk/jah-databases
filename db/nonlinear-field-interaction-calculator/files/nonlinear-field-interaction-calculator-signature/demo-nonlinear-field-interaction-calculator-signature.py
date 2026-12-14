"""Demo program for the Nonlinear Field Interaction Calculator Database (nonlinear-field-interaction-calculator-signature).
Run: python3 demo-nonlinear-field-interaction-calculator-signature.py
The calculator computes from the numbers given.
"""
# nonlinear-field-interaction-calculator-signature record 1: What A Nonlinear Field Interaction Calculator Is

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
    fields = inp.get("fields")
    modes = inp.get("modes")
    couplings = inp.get("couplings")
    harmonics = inp.get("harmonics")
    if not _is_whole(fields) or fields < 2 or fields > 1000:
        return {"error": "The field count must be a whole number from two to one thousand."}
    if not _is_whole(modes) or modes < 2 or modes > 10000:
        return {"error": "The mode count must be a whole number from two to ten thousand."}
    if not _is_whole(couplings) or couplings < 0 or couplings > 100000:
        return {"error": "The coupling count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(harmonics) or harmonics < 0 or harmonics > 10000:
        return {"error": "The harmonic count must be a whole number from zero to ten thousand."}
    modes_per_field = _r5(inp.get("modes") / inp.get("fields") if inp.get("fields") > 0 else 0)
    couplings_per_mode = _r5(inp.get("couplings") / inp.get("modes") if inp.get("modes") > 0 else 0)
    harmonics_per_coupling = _r5(inp.get("harmonics") / inp.get("couplings") if inp.get("couplings") > 0 else 0)
    total_terms = _r5(inp.get("fields") + inp.get("modes"))
    return {"fields": fields, "modes": modes, "couplings": couplings, "harmonics": harmonics, "modes_per_field": modes_per_field, "couplings_per_mode": couplings_per_mode, "harmonics_per_coupling": harmonics_per_coupling, "total_terms": total_terms}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('fields'))}, {_fmt(inp.get('modes'))}, {_fmt(inp.get('couplings'))}, and {_fmt(inp.get('harmonics'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The modes per field is {_fmt(res['modes_per_field'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The modes per field are the modes over the fields, which is {_fmt(res['modes_per_field'])}." , f"The couplings per mode are the couplings over the modes, which is {_fmt(res['couplings_per_mode'])}." , f"The harmonics per coupling are the harmonics over the couplings, which is {_fmt(res['harmonics_per_coupling'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the modes per field times the fields gives {_fmt(_r5(res['modes_per_field'] * (inp.get('fields'))))} which is the mode count." 
def alt_agrees(inp, res):
    return abs(_r5(res['modes_per_field'] * (inp.get('fields'))) - (inp.get('modes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"modes per field {_fmt(res['modes_per_field'])}", f"couplings per mode {_fmt(res['couplings_per_mode'])}", f"harmonics per coupling {_fmt(res['harmonics_per_coupling'])}", f"total terms {_fmt(res['total_terms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'fields': rng.randrange(2, 1001), 'modes': rng.randrange(2, 10001), 'couplings': rng.randrange(0, 100001), 'harmonics': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["modes_per_field"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a modes per field above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'fields': 10, 'modes': 1000, 'couplings': 10000, 'harmonics': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

