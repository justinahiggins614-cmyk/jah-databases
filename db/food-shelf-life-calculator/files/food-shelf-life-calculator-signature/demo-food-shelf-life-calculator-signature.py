"""Demo program for the Food Shelf-Life Calculator Database (food-shelf-life-calculator-signature).
Run: python3 demo-food-shelf-life-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-shelf-life-calculator-signature record 1: What A Food Shelf-Life Calculator Is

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
    ref = inp.get("shelf_days_ref")
    tref = inp.get("temp_ref_c")
    tact = inp.get("temp_actual_c")
    if not _is_whole(ref) or ref < 1 or ref > 3650:
        return {"error": "The reference shelf life must be a whole number from one to three thousand six hundred fifty."}
    if not _is_num(tref) or tref < 0 or tref > 40:
        return {"error": "The reference temperature must be a number from zero to forty."}
    if not _is_num(tact) or tact < -20 or tact > 60:
        return {"error": "The actual temperature must be a number from minus twenty to sixty."}
    actual = _r5(ref * (2 ** ((tref - tact) / 10)))
    weeks = _r5(actual / 7)
    months = _r5(actual / 30)
    ext = _r5((actual - ref) / ref * 100)
    return {"shelf_days_ref": int(ref), "temp_ref_c": tref, "temp_actual_c": tact,
            "actual_days": actual, "actual_weeks": weeks,
            "actual_months": months, "extension_pct": ext}
def _inputs_phrase(inp):
    return f"a food lasting {_fmt(inp.get('shelf_days_ref'))} days at {_fmt(inp.get('temp_ref_c'))} degrees, stored at {_fmt(inp.get('temp_actual_c'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The actual life is the reference life times two to the power of the reference temperature minus the actual temperature over ten, which is {_fmt(res['actual_days'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The actual life is {_fmt(inp.get('shelf_days_ref'))} times two to the power of {_fmt(inp.get('temp_ref_c'))} minus {_fmt(inp.get('temp_actual_c'))} over ten, which is {_fmt(res['actual_days'])}." , f"The weeks are {_fmt(res['actual_days'])} over seven, which is {_fmt(res['actual_weeks'])}." , f"The months are {_fmt(res['actual_days'])} over thirty, which is {_fmt(res['actual_months'])}." ]
def alt_line(inp, res):
    return f"Check the extension the other way: the actual minus the reference over the reference times one hundred is {_fmt(_r5((res['actual_days'] - res['shelf_days_ref']) / res['shelf_days_ref'] * 100))}, which is the extension." 
def alt_agrees(inp, res):
    return abs(res["extension_pct"] - (res["actual_days"] - res["shelf_days_ref"]) / res["shelf_days_ref"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"actual days {_fmt(res['actual_days'])}", f"actual weeks {_fmt(res['actual_weeks'])}", f"actual months {_fmt(res['actual_months'])}", f"extension {_fmt(res['extension_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ref = rng.randrange(1, 3651)
        tr = rng.randrange(0, 401) / 10
        ta = rng.randrange(-200, 601) / 10
        if ref * (2 ** ((tr - ta) / 10)) > 100:
            over += 1
    return f'100 seeded foods: {over} with an actual life over one hundred days and {100 - over} at or under it.'

inputs = {'shelf_days_ref': 30, 'temp_ref_c': 20, 'temp_actual_c': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

