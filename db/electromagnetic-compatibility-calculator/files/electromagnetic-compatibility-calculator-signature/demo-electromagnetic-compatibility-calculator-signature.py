"""Demo program for the Electromagnetic Compatibility Calculator Database (electromagnetic-compatibility-calculator-signature).
Run: python3 demo-electromagnetic-compatibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# electromagnetic-compatibility-calculator-signature record 1: What An Electromagnetic Compatibility Calculator Is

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
    measured_dbuv_m = inp.get("measured_dbuv_m")
    limit_dbuv_m = inp.get("limit_dbuv_m")
    field_without_db = inp.get("field_without_db")
    field_with_db = inp.get("field_with_db")
    if not _is_num(measured_dbuv_m) or measured_dbuv_m < 0 or measured_dbuv_m > 200:
        return {"error": "The measured emission must be a number from zero to two hundred."}
    if not _is_num(limit_dbuv_m) or limit_dbuv_m <= 0 or limit_dbuv_m > 200:
        return {"error": "The limit must be a number greater than zero and no more than two hundred."}
    if not _is_num(field_without_db) or field_without_db < 0 or field_without_db > 200:
        return {"error": "The field without shield must be a number from zero to two hundred."}
    if not _is_num(field_with_db) or field_with_db < 0 or field_with_db > 200:
        return {"error": "The field with shield must be a number from zero to two hundred."}
    emission_db = _r5(20 * math.log10(max(1e-9, measured_dbuv_m / limit_dbuv_m)))
    margin_db = _r5(limit_dbuv_m - measured_dbuv_m)
    shielding_db = _r5(field_without_db - field_with_db)
    coupling_db = _r5(20 * math.log10(max(1e-9, field_with_db / max(1e-9, field_without_db))))
    return {"measured_dbuv_m": measured_dbuv_m, "limit_dbuv_m": limit_dbuv_m, "field_without_db": field_without_db, "field_with_db": field_with_db, "emission_db": emission_db, "margin_db": margin_db, "shielding_db": shielding_db, "coupling_db": coupling_db}
def _inputs_phrase(inp):
    return f"a electromagnetic compatibility with {_fmt(inp.get('measured_dbuv_m'))} decibel-microvolts per metre, {_fmt(inp.get('limit_dbuv_m'))} decibel-microvolts per metre, {_fmt(inp.get('field_without_db'))} decibels and {_fmt(inp.get('field_with_db'))} decibels" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The emission is twenty times the log of measured over limit, which is {_fmt(res['emission_db'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The emission is twenty times the log of measured over limit, which is {_fmt(res['emission_db'])}" , f"The margin is the limit minus the measured emission, which is {_fmt(res['margin_db'])}" , f"The shielding effectiveness is the field without shield minus the field with shield, which is {_fmt(res['shielding_db'])}" ]
def alt_line(inp, res):
    return f"Check the margin the other way: the limit minus the measured emission is {_fmt(_r5(res['limit_dbuv_m'] - res['measured_dbuv_m']))}, which is the margin." 
def alt_agrees(inp, res):
    return abs(res["margin_db"] - (res["limit_dbuv_m"] - res["measured_dbuv_m"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"emission {_fmt(res['emission_db'])}", f"margin {_fmt(res['margin_db'])}", f"shielding effectiveness {_fmt(res['shielding_db'])}", f"coupling {_fmt(res['coupling_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['measured_dbuv_m'] = rng.randrange(int(0 * 100), int(200 * 100) + 1) / 100.0
        d['limit_dbuv_m'] = rng.randrange(int(1 * 100), int(200 * 100) + 1) / 100.0
        d['field_without_db'] = rng.randrange(int(0 * 100), int(200 * 100) + 1) / 100.0
        d['field_with_db'] = rng.randrange(int(0 * 100), int(200 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['emission_db'] > -2.49877:
            over += 1
    return f'100 seeded electromagnetic compatibility: {over} with emission over {_fmt(-2.49877)} and {100 - over} at or under it.'

inputs = {'measured_dbuv_m': 30, 'limit_dbuv_m': 40, 'field_without_db': 80, 'field_with_db': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

