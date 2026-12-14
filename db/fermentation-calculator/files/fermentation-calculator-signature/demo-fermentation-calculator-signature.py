"""Demo program for the Fermentation Calculator Database (fermentation-calculator-signature).
Run: python3 demo-fermentation-calculator-signature.py
The calculator computes from the numbers given.
"""
# fermentation-calculator-signature record 1: What A Fermentation Calculator Is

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
    sugar = inp.get("sugar_g")
    yeast = inp.get("yeast_g")
    temp = inp.get("temp_c")
    hours = inp.get("hours")
    if not _is_num(sugar) or sugar < 0 or sugar > 10000:
        return {"error": "The sugar must be a number from zero to ten thousand."}
    if not _is_num(yeast) or yeast < 0 or yeast > 1000:
        return {"error": "The yeast must be a number from zero to one thousand."}
    if not _is_num(temp) or temp < 0 or temp > 40:
        return {"error": "The temperature must be a number from zero to forty."}
    if not _is_num(hours) or hours < 0 or hours > 720:
        return {"error": "The hours must be a number from zero to seven hundred twenty."}
    eff = _r5(max(0.5, 0.9 - abs(temp - 30) * 0.01))
    conv = _r5(min(1.0, hours / 48))
    ethanol = _r5(sugar * 0.51 * eff * conv)
    co2 = _r5(ethanol * 44 / 46)
    remaining = _r5(sugar * (1 - conv))
    rate = _r5(ethanol / hours) if hours > 0 else 0.0
    yeast_pct = _r5(yeast / sugar * 100) if sugar > 0 else 0.0
    return {"sugar_g": sugar, "yeast_g": yeast, "temp_c": temp, "hours": hours,
            "efficiency": eff, "conversion": conv, "ethanol_g": ethanol,
            "co2_g": co2, "remaining_sugar_g": remaining, "rate_g_h": rate,
            "yeast_pct": yeast_pct}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('sugar_g'))} grams of sugar with {_fmt(inp.get('yeast_g'))} grams of yeast at {_fmt(inp.get('temp_c'))} degrees for {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ethanol is the sugar times fifty-one hundredths times the efficiency times the conversion, which is {_fmt(res['ethanol_g'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The efficiency is nine tenths minus {_fmt(inp.get('temp_c'))} from thirty times one hundredth, which is {_fmt(res['efficiency'])}." , f"The conversion is {_fmt(inp.get('hours'))} over forty-eight, which is {_fmt(res['conversion'])}." , f"The ethanol is {_fmt(inp.get('sugar_g'))} times fifty-one hundredths times {_fmt(res['efficiency'])} times {_fmt(res['conversion'])}, which is {_fmt(res['ethanol_g'])}." ]
def alt_line(inp, res):
    return f"Check the carbon dioxide the other way: the ethanol times forty-four over forty-six is {_fmt(_r5(res['ethanol_g'] * 44 / 46))}, which is the carbon dioxide." 
def alt_agrees(inp, res):
    return abs(res["co2_g"] - res["ethanol_g"] * 44 / 46) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"efficiency {_fmt(res['efficiency'])}", f"conversion {_fmt(res['conversion'])}", f"ethanol {_fmt(res['ethanol_g'])}", f"carbon dioxide {_fmt(res['co2_g'])}", f"remaining sugar {_fmt(res['remaining_sugar_g'])}", f"rate {_fmt(res['rate_g_h'])}", f"yeast share {_fmt(res['yeast_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 10001) / 10
        t = rng.randrange(0, 401) / 10
        h = rng.randrange(0, 7201) / 10
        eff = max(0.5, 0.9 - abs(t - 30) * 0.01)
        conv = min(1.0, h / 48)
        if s * 0.51 * eff * conv > 500:
            over += 1
    return f'100 seeded brews: {over} with ethanol over five hundred and {100 - over} at or under it.'

inputs = {'sugar_g': 1000, 'yeast_g': 10, 'temp_c': 15, 'hours': 48}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

