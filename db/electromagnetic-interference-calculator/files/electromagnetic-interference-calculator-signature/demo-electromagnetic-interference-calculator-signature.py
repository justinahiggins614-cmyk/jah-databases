"""Demo program for the Electromagnetic Interference Calculator Database (electromagnetic-interference-calculator-signature).
Run: python3 demo-electromagnetic-interference-calculator-signature.py
The calculator computes from the numbers given.
"""
# electromagnetic-interference-calculator-signature record 1: What An Electromagnetic Interference Calculator Is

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
    field_uv_m = inp.get("field_uv_m")
    victim_threshold_dbuv_m = inp.get("victim_threshold_dbuv_m")
    interference_dbuv_m = inp.get("interference_dbuv_m")
    source_db = inp.get("source_db")
    if not _is_num(field_uv_m) or field_uv_m <= 0 or field_uv_m > 1000000:
        return {"error": "The field strength must be a number greater than zero and no more than one million."}
    if not _is_num(victim_threshold_dbuv_m) or victim_threshold_dbuv_m < 0 or victim_threshold_dbuv_m > 200:
        return {"error": "The victim threshold must be a number from zero to two hundred."}
    if not _is_num(interference_dbuv_m) or interference_dbuv_m < 0 or interference_dbuv_m > 200:
        return {"error": "The interference level must be a number from zero to two hundred."}
    if not _is_num(source_db) or source_db < 0 or source_db > 200:
        return {"error": "The source level must be a number from zero to two hundred."}
    field_dbuv_m = _r5(20 * math.log10(field_uv_m))
    power_density_uw_m2 = _r5((field_uv_m * 1e-6) * (field_uv_m * 1e-6) / 377 * 1e6)
    margin_db = _r5(victim_threshold_dbuv_m - interference_dbuv_m)
    coupling_loss_db = _r5(20 * math.log10(max(1e-9, source_db / max(1e-9, victim_threshold_dbuv_m))))
    return {"field_uv_m": field_uv_m, "victim_threshold_dbuv_m": victim_threshold_dbuv_m, "interference_dbuv_m": interference_dbuv_m, "source_db": source_db, "field_dbuv_m": field_dbuv_m, "power_density_uw_m2": power_density_uw_m2, "margin_db": margin_db, "coupling_loss_db": coupling_loss_db}
def _inputs_phrase(inp):
    return f"a electromagnetic interference with {_fmt(inp.get('field_uv_m'))} microvolts per metre, {_fmt(inp.get('victim_threshold_dbuv_m'))} decibel-microvolts per metre, {_fmt(inp.get('interference_dbuv_m'))} decibel-microvolts per metre and {_fmt(inp.get('source_db'))} decibels" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The field in decibels is twenty times the log of the field strength, which is {_fmt(res['field_dbuv_m'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The field in decibels is twenty times the log of the field strength, which is {_fmt(res['field_dbuv_m'])}" , f"The power density is the field squared over three hundred seventy-seven, in microwatts per square metre, which is {_fmt(res['power_density_uw_m2'])}" , f"The interference margin is the victim threshold minus the interference level, which is {_fmt(res['margin_db'])}" ]
def alt_line(inp, res):
    return f"Check the interference margin the other way: the victim threshold minus the interference level is {_fmt(_r5(res['victim_threshold_dbuv_m'] - res['interference_dbuv_m']))}, which is the interference margin." 
def alt_agrees(inp, res):
    return abs(res["margin_db"] - (res["victim_threshold_dbuv_m"] - res["interference_dbuv_m"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"field in decibels {_fmt(res['field_dbuv_m'])}", f"power density {_fmt(res['power_density_uw_m2'])}", f"interference margin {_fmt(res['margin_db'])}", f"coupling loss {_fmt(res['coupling_loss_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['field_uv_m'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        d['victim_threshold_dbuv_m'] = rng.randrange(int(0 * 100), int(200 * 100) + 1) / 100.0
        d['interference_dbuv_m'] = rng.randrange(int(0 * 100), int(200 * 100) + 1) / 100.0
        d['source_db'] = rng.randrange(int(0 * 100), int(200 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['field_dbuv_m'] > 40.0:
            over += 1
    return f'100 seeded electromagnetic interference: {over} with field in decibels over {_fmt(40.0)} and {100 - over} at or under it.'

inputs = {'field_uv_m': 100, 'victim_threshold_dbuv_m': 60, 'interference_dbuv_m': 40, 'source_db': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

