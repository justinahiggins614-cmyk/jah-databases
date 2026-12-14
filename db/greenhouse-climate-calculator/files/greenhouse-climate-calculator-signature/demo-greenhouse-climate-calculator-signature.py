"""Demo program for the Greenhouse Climate Calculator Database (greenhouse-climate-calculator-signature).
Run: python3 demo-greenhouse-climate-calculator-signature.py
The calculator computes from the numbers given.
"""
# greenhouse-climate-calculator-signature record 1: What A Greenhouse Climate Calculator Is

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
    volume = inp.get("volume_m3")
    tin = inp.get("temp_in_c")
    tout = inp.get("temp_out_c")
    ach = inp.get("air_changes")
    if not _is_num(volume) or volume < 1 or volume > 100000:
        return {"error": "The volume must be a number from one to one hundred thousand."}
    if not _is_num(tin) or tin < 0 or tin > 50:
        return {"error": "The inside temperature must be a number from zero to fifty."}
    if not _is_num(tout) or tout < -20 or tout > 50:
        return {"error": "The outside temperature must be a number from minus twenty to fifty."}
    if not _is_num(ach) or ach < 0 or ach > 20:
        return {"error": "The air changes must be a number from zero to twenty."}
    diff = _r5(tin - tout)
    loss = _r5(volume * ach * 0.33 * diff / 1000)
    daily = _r5(loss * 24)
    air = _r5(volume * ach)
    return {"volume_m3": volume, "temp_in_c": tin, "temp_out_c": tout,
            "air_changes": ach, "temp_diff_c": diff, "heat_loss_kw": loss,
            "daily_heat_kwh": daily, "air_m3_h": air}
def _inputs_phrase(inp):
    return f"a house of {_fmt(inp.get('volume_m3'))} cubic metres at {_fmt(inp.get('temp_in_c'))} degrees inside and {_fmt(inp.get('temp_out_c'))} outside, changing its air {_fmt(inp.get('air_changes'))} times an hour" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat loss is the volume times the air changes times thirty-three hundredths times the difference over one thousand, which is {_fmt(res['heat_loss_kw'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The difference is {_fmt(inp.get('temp_in_c'))} minus {_fmt(inp.get('temp_out_c'))}, which is {_fmt(res['temp_diff_c'])}." , f"The heat loss is {_fmt(inp.get('volume_m3'))} times {_fmt(inp.get('air_changes'))} times thirty-three hundredths times {_fmt(res['temp_diff_c'])} over one thousand, which is {_fmt(res['heat_loss_kw'])}." , f"The daily heat is {_fmt(res['heat_loss_kw'])} times twenty-four, which is {_fmt(res['daily_heat_kwh'])}." ]
def alt_line(inp, res):
    return f"Check the air moved the other way: the volume times the air changes is {_fmt(_r5(inp.get('volume_m3') * inp.get('air_changes')))}, which is the air moved." 
def alt_agrees(inp, res):
    return abs(res["air_m3_h"] - res["volume_m3"] * res["air_changes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"difference {_fmt(res['temp_diff_c'])}", f"heat loss {_fmt(res['heat_loss_kw'])}", f"daily heat {_fmt(res['daily_heat_kwh'])}", f"air moved {_fmt(res['air_m3_h'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(1, 100001)
        a = rng.randrange(0, 201) / 10
        d = rng.randrange(0, 701) / 10
        if v * a * 0.33 * d / 1000 > 100:
            over += 1
    return f'100 seeded houses: {over} with a heat loss over one hundred and {100 - over} at or under it.'

inputs = {'volume_m3': 1000, 'temp_in_c': 22, 'temp_out_c': 5, 'air_changes': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

