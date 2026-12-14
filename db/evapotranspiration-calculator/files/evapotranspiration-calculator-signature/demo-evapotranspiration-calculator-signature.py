"""Demo program for the Evapotranspiration Calculator Database (evapotranspiration-calculator-signature).
Run: python3 demo-evapotranspiration-calculator-signature.py
The calculator computes from the numbers given.
"""
# evapotranspiration-calculator-signature record 1: What An Evapotranspiration Calculator Is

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
    temp = inp.get("temp_c")
    solar = inp.get("solar_mj")
    wind = inp.get("wind_ms")
    if not _is_num(temp) or temp < -10 or temp > 50:
        return {"error": "The temperature must be a number from minus ten to fifty."}
    if not _is_num(solar) or solar < 0 or solar > 40:
        return {"error": "The solar energy must be a number from zero to forty."}
    if not _is_num(wind) or wind < 0 or wind > 20:
        return {"error": "The wind must be a number from zero to twenty."}
    rad = _r5(0.408 * solar)
    adv = _r5(wind * 0.12 * (temp + 10) / 10)
    et0 = _r5(rad + adv)
    weekly = _r5(et0 * 7)
    monthly = _r5(et0 * 30)
    return {"temp_c": temp, "solar_mj": solar, "wind_ms": wind,
            "radiation_mm": rad, "wind_mm": adv, "daily_et_mm": et0,
            "weekly_et_mm": weekly, "monthly_et_mm": monthly}
def _inputs_phrase(inp):
    return f"a day at {_fmt(inp.get('temp_c'))} degrees with {_fmt(inp.get('solar_mj'))} solar energy and {_fmt(inp.get('wind_ms'))} wind" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The daily loss is the radiation term plus the wind term, which is {_fmt(res['daily_et_mm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The radiation term is {_fmt(inp.get('solar_mj'))} times four hundred eight thousandths, which is {_fmt(res['radiation_mm'])}." , f"The wind term is {_fmt(inp.get('wind_ms'))} times twelve hundredths times {_fmt(inp.get('temp_c'))} plus ten over ten, which is {_fmt(res['wind_mm'])}." , f"The daily loss is {_fmt(res['radiation_mm'])} plus {_fmt(res['wind_mm'])}, which is {_fmt(res['daily_et_mm'])}." ]
def alt_line(inp, res):
    return f"Check the weekly loss the other way: the daily loss times seven is {_fmt(_r5(res['daily_et_mm'] * 7))}, which is the weekly loss." 
def alt_agrees(inp, res):
    return abs(res["weekly_et_mm"] - res["daily_et_mm"] * 7) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"radiation term {_fmt(res['radiation_mm'])}", f"wind term {_fmt(res['wind_mm'])}", f"daily loss {_fmt(res['daily_et_mm'])}", f"weekly loss {_fmt(res['weekly_et_mm'])}", f"monthly loss {_fmt(res['monthly_et_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(-100, 501) / 10
        s = rng.randrange(0, 401) / 10
        w = rng.randrange(0, 201) / 10
        if 0.408 * s + w * 0.12 * (t + 10) / 10 > 10:
            over += 1
    return f'100 seeded days: {over} with a daily loss over ten and {100 - over} at or under it.'

inputs = {'temp_c': 25, 'solar_mj': 20, 'wind_ms': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

