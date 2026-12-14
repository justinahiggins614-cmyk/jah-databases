"""Demo program for the Food Preservation Calculator Database (food-preservation-calculator-signature).
Run: python3 demo-food-preservation-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-preservation-calculator-signature record 1: What A Food Preservation Calculator Is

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
    aw = inp.get("water_activity")
    salt = inp.get("salt_pct")
    temp = inp.get("temp_c")
    days = inp.get("base_days")
    if not _is_num(aw) or aw < 0 or aw > 1:
        return {"error": "The water activity must be a number from zero to one."}
    if not _is_num(salt) or salt < 0 or salt > 30:
        return {"error": "The salt must be a number from zero to thirty."}
    if not _is_num(temp) or temp < 0 or temp > 40:
        return {"error": "The temperature must be a number from zero to forty."}
    if not _is_whole(days) or days < 1 or days > 3650:
        return {"error": "The base shelf life must be a whole number from one to three thousand six hundred fifty."}
    risk = _r5(aw * (1 - salt / 100) * ((temp + 5) / 45))
    pf = _r5((1 - aw) + salt / 100)
    mult = _r5(1 + pf * 10)
    extended = _r5(days * mult)
    return {"water_activity": aw, "salt_pct": salt, "temp_c": temp, "base_days": int(days),
            "spoilage_risk": risk, "protection_factor": pf, "shelf_life_multiplier": mult,
            "extended_shelf_life_days": extended}
def _inputs_phrase(inp):
    return f"water activity {_fmt(inp.get('water_activity'))} with {_fmt(inp.get('salt_pct'))} salt at {_fmt(inp.get('temp_c'))} degrees and a base of {_fmt(inp.get('base_days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The extended shelf life is the days times the multiplier, which is {_fmt(res['extended_shelf_life_days'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risk is {_fmt(inp.get('water_activity'))} times one minus {_fmt(inp.get('salt_pct'))} over one hundred times {_fmt(inp.get('temp_c'))} plus five over forty-five, which is {_fmt(res['spoilage_risk'])}." , f"The protection factor is one minus {_fmt(inp.get('water_activity'))} plus {_fmt(inp.get('salt_pct'))} over one hundred, which is {_fmt(res['protection_factor'])}." , f"The multiplier is one plus {_fmt(res['protection_factor'])} times ten, which is {_fmt(res['shelf_life_multiplier'])}." ]
def alt_line(inp, res):
    return f"Check the extended life the other way: the base days times the multiplier is {_fmt(_r5(inp.get('base_days') * res['shelf_life_multiplier']))}, which is the extended shelf life." 
def alt_agrees(inp, res):
    return abs(res["extended_shelf_life_days"] - inp["base_days"] * res["shelf_life_multiplier"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"spoilage risk {_fmt(res['spoilage_risk'])}", f"protection factor {_fmt(res['protection_factor'])}", f"shelf life multiplier {_fmt(res['shelf_life_multiplier'])}", f"extended shelf life {_fmt(res['extended_shelf_life_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        aw = rng.randrange(0, 101) / 100
        s = rng.randrange(0, 301) / 10
        d = rng.randrange(1, 3651)
        pf = (1 - aw) + s / 100
        if d * (1 + pf * 10) > 1000:
            over += 1
    return f'100 seeded foods: {over} with an extended life over one thousand days and {100 - over} at or under it.'

inputs = {'water_activity': 0.45, 'salt_pct': 5, 'temp_c': 20, 'base_days': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

